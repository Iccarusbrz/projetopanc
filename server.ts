import express, { Request, Response, NextFunction } from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { GoogleGenAI } from '@google/genai';
import 'dotenv/config';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ─── PANC catalog for server-side prompt (API key never leaves server) ────────

const PANC_CATALOG_PROMPT = `
- ora-pro-nobis (Ora-pro-nóbis): Fleshy oval leaves, may have thorns on stems, succulent-like | SE/MG/SP all year | LOOKALIKES: none
- peixinho (Peixinho-da-horta): DENSELY SILVERY-GRAY PUBESCENT — thick woolly velvet coating, almost white | SE cool months (inverno/outono) | LOOKALIKES: none if pubescence verified
- azedinha (Azedinha): COMPLETELY SMOOTH GLABROUS — no hair, arrow-shaped, shiny bright green | SE/Sul cool months | LOOKALIKES: Rumex crispus (curly dock, mildly toxic raw)
- beldroega (Beldroega): Prostrate succulent, paddle-shaped fleshy leaves, reddish stems | ALL regions year-round | LOOKALIKES: Euphorbia thymifolia (milky sap = avoid)
- serralha (Serralha): Deeply lobed jagged leaves, milky sap, hollow stem | ALL/SE | LOOKALIKES: Cirsium spp. (thistles, spiny, not edible)
- taioba (Taioba): Very large arrow/heart-shaped tropical leaves, prominent midrib | SE/Norte humid, warm | LOOKALIKES: CRITICAL — raw wild Colocasia causes severe throat burning; ALWAYS cook
- trapoeraba (Trapoeraba): Oval leaves clasping stem, purple underside possible | ALL year-round | LOOKALIKES: none
- almeirao-roxo (Almeirão-roxo): Purple/red radicchio-like rosette, bitter | SE/Sul cool months | LOOKALIKES: none
- capuchinha (Capuchinha): Round shield-like leaves, central stalk, orange/yellow flowers | ALL | LOOKALIKES: none
- bertalha (Bertalha): Thick glossy oval leaves, climbing vine | SE/NE warm months | LOOKALIKES: none
- dente-de-leao (Dente-de-leão): Basal rosette, deeply jagged leaves, yellow flowers, milky sap | ALL | LOOKALIKES: none
- jambu (Jambu): Oval dark green leaves, small button flowers, numbing sensation | Norte/NE, cultivated SE | LOOKALIKES: none if numbing sensation confirmed
- caruru (Caruru): Diamond/rhomboid leaves, prominent veins, upright amaranth | ALL warm | LOOKALIKES: Amaranthus spinosus (thorny axils)
- palma (Palma): Flat oval cactus paddles, spines or spineless | NE/SE dry | LOOKALIKES: none if cactus confirmed
- capeba (Capeba): Large rounded tropical leaves, pepper family | Norte/NE/SE humid | LOOKALIKES: none
- vinagreira (Vinagreira): Red calyces, deep-lobed leaves, hibiscus | NE/Norte/SE warm | LOOKALIKES: none
- physalis (Physalis): Papery lantern husks around round fruit, hairy stems | ALL cultivated | LOOKALIKES: CRITICAL — Nicandra physalodes (toxic) has green-purple husk and bitter smell
- major-gomes (Major-gomes): Tiny fleshy cylindrical leaves, moss-like, bright flowers | ALL urban | LOOKALIKES: none
- mandioca-mansa (Mandioca-mansa): Palmate cassava leaves (hand shape), woody stem | ALL cultivated | LOOKALIKES: CRITICAL — bitter cassava identical visually; ALWAYS cook; never eat raw
- maxixe (Maxixe): Spiny cucumber-like fruit, lobed leaves, vine | NE/SE warm | LOOKALIKES: none
`.trim();

function buildServerPrompt(ctx: ContextBody, isSecondary: boolean, secondaryHint: string | null): string {
  const pass = isSecondary
    ? `SECOND PASS — close-up requested for: "${secondaryHint}".`
    : 'FIRST PASS — initial photo.';

  return `You are a safety-critical botanical expert for Non-Conventional Food Plants (PANCs) of Brazil.
Your output is read by NON-EXPERTS who may eat the plant. Errors cause poisoning. Be conservative.

${pass}

USER CONTEXT (cross-reference this):
- Region: ${ctx.region}
- Season: ${ctx.season}
- Environment: ${ctx.environment}
- Morphology: ${ctx.morphology}

PANC CATALOG (id | name | features | occurrence | lookalikes):
${PANC_CATALOG_PROMPT}

SAFETY RULES — MANDATORY:
1. REGIONALITY: If occurrence does not match user region, lower confidence by ≥25 and set regional_warning_pt.
2. SEASONALITY: If season doesn't match, note in reasoning_pt.
3. LOOKALIKES: Always mention toxic lookalikes in reasoning_pt. Set safety_flag = "danger" if lookalikes exist.
4. TAIOBA/MANDIOCA: Always safety_flag = "danger" regardless of confidence.
5. confidence < 70 → needs_secondary_check = true.
6. Unknown plant → identified = false, safety_flag = "danger".

PEIXINHO vs AZEDINHA:
★ Peixinho: SILVER-GRAY WOOLLY/FLUFFY — like velvet plush toy. Dense thick hair.
★ Azedinha: SMOOTH SHINY GREEN — zero hairs. Arrow-shaped. Check pubescence first.

Output ONLY valid JSON — no markdown, no fences:
{
  "identified": boolean,
  "pancId": string | null,
  "confidence": integer 0-100,
  "reasoning_pt": string (3-4 sentences in Portuguese: visual features + regionality + lookalike check),
  "traits_pt": string[] (2-4 traits in Portuguese, max 8 words each),
  "needs_secondary_check": boolean,
  "secondary_check_prompt_pt": string | null,
  "regional_warning_pt": string | null,
  "safety_flag": "safe" | "caution" | "danger"
}`;
}

// ─── Input shape ──────────────────────────────────────────────────────────────

interface ContextBody {
  region: string;
  season: string;
  environment: string;
  morphology: string;
}

interface IdentifyBody {
  imageBase64: string;
  mimeType: string;
  context: ContextBody;
  isSecondary: boolean;
  secondaryHint: string | null;
}

// ─── Allowed values (prevent prompt injection via enum) ───────────────────────

const ALLOWED_REGIONS   = new Set(['sp_sorocaba','sp_capital','mg','rj','sul','nordeste','norte','centro']);
const ALLOWED_SEASONS   = new Set(['verao','outono','inverno','primavera']);
const ALLOWED_ENVS      = new Set(['solo_jardim','solo_nativo','vaso','horta','umido','calcada']);
const ALLOWED_MORPHS    = new Set(['ereto_herbaceo','arbusto','rasteiro','trepador','roseta','suculenta','cactacea','tuberosa']);
const ALLOWED_MIMETYPES = new Set(['image/jpeg','image/png','image/webp']);

function validateIdentifyBody(body: unknown): body is IdentifyBody {
  if (!body || typeof body !== 'object') return false;
  const b = body as Record<string, unknown>;

  if (typeof b.imageBase64 !== 'string') return false;
  if (typeof b.mimeType !== 'string' || !ALLOWED_MIMETYPES.has(b.mimeType)) return false;
  if (typeof b.isSecondary !== 'boolean') return false;
  if (b.secondaryHint !== null && typeof b.secondaryHint !== 'string') return false;

  const ctx = b.context as Record<string, unknown> | null;
  if (!ctx || typeof ctx !== 'object') return false;
  if (!ALLOWED_REGIONS.has(ctx.region as string)) return false;
  if (!ALLOWED_SEASONS.has(ctx.season as string)) return false;
  if (!ALLOWED_ENVS.has(ctx.environment as string)) return false;
  if (!ALLOWED_MORPHS.has(ctx.morphology as string)) return false;

  // Validate base64 size: reject > 10 MB of raw image data
  const byteLength = (b.imageBase64 as string).length * 0.75;
  if (byteLength > 10 * 1024 * 1024) return false;

  // Basic base64 format check
  if (!/^[A-Za-z0-9+/]+=*$/.test((b.imageBase64 as string).slice(0, 100))) return false;

  return true;
}

// ─── App setup ────────────────────────────────────────────────────────────────

async function startServer() {
  const app = express();
  const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;
  const isProd = process.env.NODE_ENV === 'production';

  // ── 1. Trust proxy (needed for accurate IP behind Nginx/Cloudflare) ──
  app.set('trust proxy', 1);

  // ── 2. Body parser with strict size limits ──
  app.use(express.json({ limit: '12mb' }));  // base64 images are ~33% larger than binary
  app.use(express.urlencoded({ extended: false, limit: '1mb' }));

  // ── 3. Security headers via Helmet ──
  app.use(helmet({
    // CSP: strict in production, disabled in dev (Vite HMR needs unsafe-eval + websockets)
    contentSecurityPolicy: isProd
      ? {
          directives: {
            defaultSrc:     ["'none'"],
            scriptSrc:      ["'self'"],
            styleSrc:       ["'self'", "'unsafe-inline'"],
            imgSrc:         ["'self'", 'data:', 'blob:', 'https://*.supabase.co'],
            connectSrc:     ["'self'", 'https://*.supabase.co'],
            fontSrc:        ["'self'", 'fonts.gstatic.com'],
            mediaSrc:       ["'self'", 'blob:'],
            workerSrc:      ["'self'", 'blob:'],
            frameSrc:       ["'self'", 'https://www.youtube.com', 'https://www.youtube-nocookie.com'],
            manifestSrc:    ["'self'"],
            frameAncestors: ["'none'"],
            baseUri:        ["'none'"],
            formAction:     ["'self'"],
            objectSrc:      ["'none'"],
            upgradeInsecureRequests: [],
          },
        }
      : false, // disabled in development
    crossOriginEmbedderPolicy: false, // required for camera API (getUserMedia)
    hsts: isProd
      ? { maxAge: 63072000, includeSubDomains: true, preload: true }
      : false,
  }));

  // Remove fingerprinting header that Helmet doesn't strip
  app.use((_req, res, next) => {
    res.removeHeader('X-Powered-By');
    next();
  });

  // ── 4. CORS — allowlist only ──
  const ALLOWED_ORIGINS = new Set([
    'http://localhost:3000',
    'http://localhost:5173',
    'http://localhost:5174',
    'http://localhost:5175',
    ...(process.env.APP_URL ? [process.env.APP_URL] : []),
  ]);

  app.use((req: Request, res: Response, next: NextFunction) => {
    const origin = req.headers.origin;
    if (origin && ALLOWED_ORIGINS.has(origin)) {
      res.setHeader('Access-Control-Allow-Origin', origin);
      res.setHeader('Vary', 'Origin');
    }
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    res.setHeader('Access-Control-Max-Age', '600');
    if (req.method === 'OPTIONS') { res.sendStatus(204); return; }
    next();
  });

  // ── 5. Rate limiters ──

  // General: 120 requests / 15 min per IP
  app.use('/api/', rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 120,
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: 'Muitas requisições. Tente novamente em alguns minutos.' },
    skip: (req) => req.method === 'OPTIONS',
  }));

  // Identify endpoint: 8 requests / 5 min (protects Gemini quota + billing)
  const identifyLimiter = rateLimit({
    windowMs: 5 * 60 * 1000,
    max: 8,
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: 'Limite de identificações atingido. Aguarde 5 minutos.' },
  });

  // ── 6. API routes ──

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ status: 'ok' });
  });

  app.get('/api/kpis', (_req: Request, res: Response) => {
    res.json([
      { label: 'Pessoas Formadas', value: 1240, target: 2000 },
      { label: 'Hortas Ativas',    value: 42,   target: 50   },
      { label: 'Microprojetos',    value: 15,   target: 20   },
      { label: 'Territórios',      value: 8,    target: 12   },
    ]);
  });

  // ── 7. Gemini proxy — the API key NEVER reaches the browser ──
  app.post('/api/identify', identifyLimiter, async (req: Request, res: Response): Promise<void> => {
    // Validate API key is configured
    if (!process.env.GEMINI_API_KEY) {
      res.status(503).json({ error: 'Serviço de identificação não configurado.' });
      return;
    }

    // Strict input validation
    if (!validateIdentifyBody(req.body)) {
      res.status(400).json({ error: 'Dados inválidos.' });
      return;
    }

    const { imageBase64, mimeType, context, isSecondary, secondaryHint } = req.body;

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const prompt = buildServerPrompt(context, isSecondary, secondaryHint);

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: [{
          parts: [
            { text: prompt },
            { inlineData: { mimeType, data: imageBase64 } },
          ],
        }],
      });

      const raw = (response.text ?? '').replace(/```json\s*/gi, '').replace(/```\s*/g, '').trim();

      let parsed: unknown;
      try {
        parsed = JSON.parse(raw);
      } catch {
        res.status(502).json({ error: 'Resposta da IA inválida. Tente novamente.' });
        return;
      }

      // Re-validate the AI's JSON output before forwarding to client
      const p = parsed as Record<string, unknown>;
      const result = {
        identified:               Boolean(p.identified),
        pancId:                   typeof p.pancId === 'string' ? p.pancId : null,
        confidence:               Math.min(100, Math.max(0, Number(p.confidence) || 0)),
        reasoning_pt:             typeof p.reasoning_pt === 'string' ? p.reasoning_pt : '',
        traits_pt:                Array.isArray(p.traits_pt) ? (p.traits_pt as unknown[]).map(String) : [],
        needs_secondary_check:    Boolean(p.needs_secondary_check),
        secondary_check_prompt_pt: typeof p.secondary_check_prompt_pt === 'string' ? p.secondary_check_prompt_pt : null,
        regional_warning_pt:      typeof p.regional_warning_pt === 'string' ? p.regional_warning_pt : null,
        safety_flag:              (['safe','caution','danger'].includes(p.safety_flag as string) ? p.safety_flag : 'caution') as string,
      };

      res.json(result);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Erro desconhecido';
      console.error('[identify]', msg);
      // Never leak internal errors to the client
      res.status(500).json({ error: 'Falha na análise. Verifique sua conexão e tente novamente.' });
    }
  });

  // ── 8. Vite dev middleware (dev only) ──
  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    // Production: serve built files
    const distPath = path.join(path.resolve(), 'dist');
    app.use(express.static(distPath, {
      maxAge: '1y',
      etag: true,
      setHeaders(res, filePath) {
        // HTML must never be cached (it references hashed assets)
        if (filePath.endsWith('.html')) {
          res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
        }
      },
    }));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`\n  Server: http://localhost:${PORT}`);
    console.log(`  Gemini proxy: /api/identify (rate-limited, key server-side)\n`);
  });
}

startServer();
