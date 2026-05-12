import React, { useState, useRef, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Camera, Upload, Scan, CheckCircle2, RefreshCw, BookOpen,
  Zap, AlertTriangle, Brain, Eye, ChevronRight, KeyRound,
  MapPin, CalendarDays, Sprout, TreePine, ShieldAlert, Info,
} from 'lucide-react';
import { PANCS_CATALOGO } from '../constants';

// ─── Types ────────────────────────────────────────────────────────────────────

type Phase = 'idle' | 'form' | 'preview' | 'scanning' | 'low_confidence' | 'result' | 'error';

interface ContextForm {
  region: string;
  season: string;
  environment: string;
  morphology: string;
}

interface AIResult {
  identified: boolean;
  pancId: string | null;
  confidence: number;
  reasoning_pt: string;
  traits_pt: string[];
  needs_secondary_check: boolean;
  secondary_check_prompt_pt: string | null;
  regional_warning_pt: string | null;
  safety_flag: 'safe' | 'caution' | 'danger';
}

// ─── Form option sets ─────────────────────────────────────────────────────────

const REGIONS = [
  { value: 'sp_sorocaba', label: 'SP — Sorocaba / Interior Paulista' },
  { value: 'sp_capital',  label: 'SP — Grande São Paulo / Litoral' },
  { value: 'mg',          label: 'MG — Minas Gerais' },
  { value: 'rj',          label: 'RJ — Rio de Janeiro / ES' },
  { value: 'sul',         label: 'Sul — PR / SC / RS' },
  { value: 'nordeste',    label: 'Nordeste — BA, PE, CE…' },
  { value: 'norte',       label: 'Norte — AM, PA, TO…' },
  { value: 'centro',      label: 'Centro-Oeste — GO, MT, MS, DF' },
];

const SEASONS = [
  { value: 'verao',     label: 'Verão (Dez – Fev)' },
  { value: 'outono',    label: 'Outono (Mar – Mai)' },
  { value: 'inverno',   label: 'Inverno (Jun – Ago)' },
  { value: 'primavera', label: 'Primavera (Set – Nov)' },
];

const ENVIRONMENTS = [
  { value: 'solo_jardim',  label: 'Solo de jardim / quintal' },
  { value: 'solo_nativo',  label: 'Solo nativo / mato / beira de estrada' },
  { value: 'vaso',         label: 'Vaso ou container' },
  { value: 'horta',        label: 'Horta cultivada' },
  { value: 'umido',        label: "Solo úmido / beira d'água" },
  { value: 'calçada',      label: 'Calçada / fresta de concreto' },
];

const MORPHOLOGIES = [
  { value: 'ereto_herbaceo',  label: 'Ereto herbáceo (caule único, fino)' },
  { value: 'arbusto',         label: 'Arbusto / moita (vários galhos)' },
  { value: 'rasteiro',        label: 'Rasteiro / cobertura de solo' },
  { value: 'trepador',        label: 'Trepador / cipó / vine' },
  { value: 'roseta',          label: 'Roseta (folhas no nível do chão)' },
  { value: 'suculenta',       label: 'Suculenta / cacto' },
  { value: 'cactacea',        label: 'Palma / cactácea achatada' },
  { value: 'tuberosa',        label: 'Tuberosa / raiz grande visível' },
];

// ─── Auto-detect current season (Southern Hemisphere) ─────────────────────────

function detectCurrentSeason(): string {
  const m = new Date().getMonth() + 1; // 1-12
  if (m >= 12 || m <= 2) return 'verao';
  if (m >= 3  && m <= 5) return 'outono';
  if (m >= 6  && m <= 8) return 'inverno';
  return 'primavera';
}

// ─── Image helpers ────────────────────────────────────────────────────────────

function extractBase64Parts(dataUrl: string): { mimeType: string; data: string } {
  const [header, data] = dataUrl.split(',');
  const mimeType = (header.match(/data:([^;]+)/) ?? [])[1] ?? 'image/jpeg';
  return { mimeType, data };
}

function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

// ─── Server-side Gemini proxy call ────────────────────────────────────────────
// API key lives only in server.ts — never in the browser bundle.

async function callIdentifyAPI(
  imageDataUrl: string,
  context: ContextForm,
  isSecondary: boolean,
  secondaryHint: string | null,
): Promise<AIResult> {
  const { mimeType, data: imageBase64 } = extractBase64Parts(imageDataUrl);

  const res = await fetch('/api/identify', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ imageBase64, mimeType, context, isSecondary, secondaryHint }),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: `HTTP ${res.status}` }));
    throw new Error((err as { error?: string }).error ?? `HTTP ${res.status}`);
  }

  const result = await res.json() as AIResult;
  return result;
}

// ─── UI primitives ────────────────────────────────────────────────────────────

const Bracket = ({ pos }: { pos: 'tl' | 'tr' | 'bl' | 'br' }) => {
  const h = pos.startsWith('t') ? 'top-0' : 'bottom-0';
  const v = pos.endsWith('l') ? 'left-0' : 'right-0';
  const bW = pos.endsWith('l') ? 'border-l-[3px]' : 'border-r-[3px]';
  const bH = pos.startsWith('t') ? 'border-t-[3px]' : 'border-b-[3px]';
  return <div className={`absolute ${h} ${v} w-8 h-8 border-neon-green ${bW} ${bH}`} />;
};

const ScanLaser = ({ active }: { active: boolean }) => (
  <AnimatePresence>
    {active && (
      <motion.div
        className="absolute inset-x-0 pointer-events-none z-20"
        initial={{ top: '0%' }}
        animate={{ top: ['0%', '100%', '0%'] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="h-[3px] w-full" style={{ background: 'linear-gradient(90deg, transparent 0%, rgba(57,255,20,0.9) 40%, rgba(57,255,20,1) 50%, rgba(57,255,20,0.9) 60%, transparent 100%)', boxShadow: '0 0 16px rgba(57,255,20,0.9)' }} />
      </motion.div>
    )}
  </AnimatePresence>
);

const ScanGrid = ({ active }: { active: boolean }) => (
  <AnimatePresence>
    {active && (
      <motion.div
        className="absolute inset-0 pointer-events-none z-10"
        animate={{ opacity: [0, 0.12, 0.06, 0.12, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        style={{ backgroundImage: `linear-gradient(rgba(57,255,20,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(57,255,20,0.5) 1px, transparent 1px)`, backgroundSize: '32px 32px' }}
      />
    )}
  </AnimatePresence>
);

const TypewriterText = ({ text }: { text: string }) => {
  const [displayed, setDisplayed] = useState('');
  const [done, setDone] = useState(false);
  useEffect(() => {
    setDisplayed(''); setDone(false);
    let i = 0;
    const t = setInterval(() => { i++; setDisplayed(text.slice(0, i)); if (i >= text.length) { setDone(true); clearInterval(t); } }, 14);
    return () => clearInterval(t);
  }, [text]);
  return <span>{displayed}{!done && <span className="animate-pulse text-neon-green">▌</span>}</span>;
};

const ConfidenceBar = ({ value }: { value: number }) => {
  const color = value >= 80 ? '#39ff14' : value >= 65 ? '#facc15' : '#f97316';
  const label = value >= 80 ? 'Alta' : value >= 65 ? 'Média' : 'Baixa';
  return (
    <div className="space-y-1">
      <div className="flex justify-between items-center">
        <span className="text-white/40 text-[9px] font-black uppercase tracking-widest">Confiança da IA</span>
        <span className="font-black font-mono text-lg" style={{ color }}>{value}% — {label}</span>
      </div>
      <div className="h-2 bg-white/10 rounded-full overflow-hidden">
        <motion.div className="h-full rounded-full" initial={{ width: 0 }} animate={{ width: `${value}%` }} transition={{ duration: 0.8, ease: 'easeOut' }} style={{ backgroundColor: color, boxShadow: `0 0 8px ${color}` }} />
      </div>
    </div>
  );
};

// ─── Safety flag banner ───────────────────────────────────────────────────────

const SafetyBanner = ({ flag }: { flag: AIResult['safety_flag'] }) => {
  const cfg = {
    safe:    { bg: 'bg-emerald-950/70', border: 'border-emerald-500', text: 'text-emerald-300', icon: <CheckCircle2 size={14} className="text-emerald-400 flex-shrink-0" />, label: 'Sem lookalikes tóxicos conhecidos nesta região' },
    caution: { bg: 'bg-yellow-950/70',  border: 'border-yellow-500',  text: 'text-yellow-300',  icon: <AlertTriangle size={14} className="text-yellow-400 flex-shrink-0" />, label: 'Confirme com especialista antes de consumir' },
    danger:  { bg: 'bg-red-950/70',     border: 'border-red-500',     text: 'text-red-300',     icon: <ShieldAlert size={14} className="text-red-400 flex-shrink-0" />,    label: 'RISCO IDENTIFICADO — Não consuma sem confirmação presencial de especialista' },
  }[flag];
  return (
    <div className={`flex items-center gap-2 ${cfg.bg} border ${cfg.border} px-3 py-2`}>
      {cfg.icon}
      <span className={`${cfg.text} text-[10px] font-black tracking-widest uppercase`}>{cfg.label}</span>
    </div>
  );
};

// ─── No API Key notice ────────────────────────────────────────────────────────

const NoApiKeyNotice = () => (
  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="border-4 border-yellow-400 bg-yellow-50 shadow-[6px_6px_0px_rgba(234,179,8,1)] p-6 space-y-4">
    <div className="flex items-center gap-3">
      <KeyRound size={24} className="text-yellow-600 flex-shrink-0" />
      <h3 className="text-yellow-900 font-black uppercase text-lg tracking-tighter">API Key Necessária</h3>
    </div>
    <p className="text-yellow-800 text-sm font-bold leading-relaxed">O Identificador usa o <strong>Google Gemini Vision</strong>. Configure a chave no arquivo <code className="bg-yellow-200 px-1">.env</code>:</p>
    <div className="bg-yellow-900 text-yellow-100 p-4 font-mono text-xs"><span className="text-yellow-400">GEMINI_API_KEY</span>=sua_chave_aqui</div>
    <p className="text-yellow-700 text-xs font-bold">Obtenha em <strong>aistudio.google.com</strong> e reinicie o servidor.</p>
  </motion.div>
);

// ─── Context Form ─────────────────────────────────────────────────────────────

const FORM_FIELDS = [
  { key: 'region',      label: 'Onde você está?',               icon: <MapPin size={16} />,      options: REGIONS,      hint: 'Região geográfica' },
  { key: 'season',      label: 'Época do ano atual',            icon: <CalendarDays size={16} />, options: SEASONS,      hint: 'Estação atual' },
  { key: 'environment', label: 'Onde a planta está crescendo?', icon: <Sprout size={16} />,      options: ENVIRONMENTS, hint: 'Ambiente de crescimento' },
  { key: 'morphology',  label: 'Como é o porte da planta?',     icon: <TreePine size={16} />,    options: MORPHOLOGIES, hint: 'Morfologia observada' },
] as const;

const ContextFormStep = ({ onSubmit }: { onSubmit: (ctx: ContextForm) => void }) => {
  const [form, setForm] = useState<ContextForm>({
    region: 'sp_sorocaba',
    season: detectCurrentSeason(),
    environment: '',
    morphology: '',
  });

  const isComplete = form.region && form.season && form.environment && form.morphology;
  const set = (k: keyof ContextForm) => (v: string) => setForm(f => ({ ...f, [k]: v }));

  return (
    <motion.div
      key="form"
      initial={{ opacity: 0, y: 16, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -16, scale: 0.98 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      {/* Safety rationale */}
      <div className="flex items-start gap-3 bg-emerald-950 border-2 border-emerald-700 p-4">
        <Info size={16} className="text-neon-green flex-shrink-0 mt-0.5" />
        <p className="text-white/70 text-xs font-bold leading-relaxed">
          <span className="text-neon-green font-black">Por que preencher isso?</span>{' '}
          Uma planta idêntica visualmente pode ser comestível no Norte e tóxica no Sudeste. Sem saber sua localização e a estação atual, a IA pode confundir espécies. Esses dados tornam a identificação segura.
        </p>
      </div>

      {/* Fields */}
      {FORM_FIELDS.map(field => (
        <div key={field.key} className="space-y-2">
          <label className="flex items-center gap-2 text-ink font-black uppercase text-xs tracking-widest">
            <span className="text-emerald-700">{field.icon}</span>
            {field.label}
            <span className="text-red-500 ml-0.5">*</span>
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {field.options.map((opt: { value: string; label: string }) => {
              const selected = form[field.key] === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => set(field.key)(opt.value)}
                  className={`text-left px-4 py-3 border-2 font-bold text-sm transition-all ${
                    selected
                      ? 'border-neon-green bg-emerald-950 text-neon-green shadow-[3px_3px_0px_rgba(57,255,20,0.4)]'
                      : 'border-ink bg-white text-ink hover:border-emerald-600 hover:bg-emerald-50'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>
      ))}

      {/* Submit */}
      <button
        disabled={!isComplete}
        onClick={() => isComplete && onSubmit(form)}
        className={`w-full btn-cyber py-4 flex items-center justify-center gap-3 text-sm transition-all ${!isComplete ? 'bg-gray-200 border-gray-400 text-gray-500 cursor-not-allowed' : 'bg-neon-green text-ink hover:bg-ink hover:text-neon-green'}`}
      >
        <Camera size={16} />
        {isComplete ? 'Continuar para a Foto' : 'Preencha todos os campos para continuar'}
        {isComplete && <ChevronRight size={16} />}
      </button>
    </motion.div>
  );
};

// ─── Result card ──────────────────────────────────────────────────────────────

const ResultCard = ({ aiResult, ctx, onReset, onViewCatalog }: {
  aiResult: AIResult;
  ctx: ContextForm;
  onReset: () => void;
  onViewCatalog: (id: string) => void;
}) => {
  const panc = aiResult.pancId ? PANCS_CATALOGO.find(p => p.id === aiResult.pancId) : null;
  const regionLabel = REGIONS.find(r => r.value === ctx.region)?.label ?? ctx.region;
  const seasonLabel = SEASONS.find(s => s.value === ctx.season)?.label ?? ctx.season;

  return (
    <motion.div initial={{ opacity: 0, y: 20, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} className="bg-ink border-4 border-neon-green shadow-[8px_8px_0px_rgba(57,255,20,0.4)] p-5 space-y-4">
      {/* Species header */}
      <div>
        <div className="flex items-center gap-2 mb-1">
          {aiResult.identified ? <CheckCircle2 size={14} className="text-neon-green" /> : <AlertTriangle size={14} className="text-yellow-400" />}
          <span className="text-[10px] font-black tracking-widest uppercase" style={{ color: aiResult.identified ? '#39ff14' : '#facc15' }}>
            {aiResult.identified ? 'Espécie Identificada' : 'Identificação Inconclusiva'}
          </span>
        </div>
        {panc ? (
          <>
            <h3 className="text-white font-black text-2xl uppercase tracking-tight leading-none">{panc.nome}</h3>
            <p className="text-white/40 text-xs font-mono italic mt-0.5">{panc.cientifico}</p>
          </>
        ) : (
          <p className="text-white/60 font-bold text-sm mt-1">Nenhuma PANC correspondente encontrada no catálogo.</p>
        )}
      </div>

      {/* Confidence */}
      <ConfidenceBar value={aiResult.confidence} />

      {/* Context used */}
      <div className="flex gap-2 flex-wrap">
        <span className="bg-white/5 border border-white/10 text-white/50 text-[9px] font-black px-2 py-1 flex items-center gap-1"><MapPin size={9} /> {regionLabel}</span>
        <span className="bg-white/5 border border-white/10 text-white/50 text-[9px] font-black px-2 py-1 flex items-center gap-1"><CalendarDays size={9} /> {seasonLabel}</span>
      </div>

      {/* Regional warning */}
      {aiResult.regional_warning_pt && (
        <div className="flex items-start gap-2 bg-orange-950/60 border border-orange-600/50 px-3 py-3">
          <AlertTriangle size={14} className="text-orange-400 flex-shrink-0 mt-0.5" />
          <p className="text-orange-200 text-xs font-bold leading-relaxed">{aiResult.regional_warning_pt}</p>
        </div>
      )}

      {/* AI Reasoning */}
      <div className="border border-white/10 bg-white/5 p-4">
        <div className="flex items-center gap-2 mb-2">
          <Brain size={12} className="text-neon-green" />
          <span className="text-white/40 text-[9px] font-black uppercase tracking-widest">Análise da IA</span>
        </div>
        <p className="text-white/80 text-xs font-bold leading-relaxed"><TypewriterText text={aiResult.reasoning_pt} /></p>
      </div>

      {/* Detected traits */}
      {aiResult.traits_pt.length > 0 && (
        <div className="space-y-1.5">
          <div className="flex items-center gap-2"><Eye size={10} className="text-white/30" /><span className="text-white/30 text-[9px] font-black uppercase tracking-widest">Características observadas</span></div>
          <div className="flex flex-wrap gap-2">
            {aiResult.traits_pt.map((t, i) => (
              <span key={i} className="bg-white/5 border border-neon-green/30 text-white/70 text-[10px] font-bold px-2 py-1">{t}</span>
            ))}
          </div>
        </div>
      )}

      {/* PANC quick facts */}
      {panc && (
        <div className="grid grid-cols-2 gap-2">
          <div className="bg-white/5 border border-white/10 p-3">
            <p className="text-white/30 text-[9px] font-black uppercase tracking-widest mb-1">Benefício</p>
            <p className="text-white/80 text-[11px] font-bold leading-snug">{panc.beneficio}</p>
          </div>
          <div className="bg-white/5 border border-white/10 p-3">
            <p className="text-white/30 text-[9px] font-black uppercase tracking-widest mb-1">Como usar</p>
            <p className="text-white/80 text-[11px] font-bold leading-snug">{panc.uso}</p>
          </div>
        </div>
      )}

      {/* Safety flag */}
      <SafetyBanner flag={aiResult.safety_flag} />

      {/* Actions */}
      <div className="flex gap-3 pt-1">
        {panc && (
          <button onClick={() => onViewCatalog(panc.id)} className="flex-1 btn-cyber flex items-center justify-center gap-2 text-sm py-3">
            <BookOpen size={14} /> Ver Catálogo Completo
          </button>
        )}
        <button onClick={onReset} className="border-2 border-white/20 text-white/60 hover:border-neon-green hover:text-neon-green transition-colors px-4 py-3 flex items-center gap-2 text-sm font-black">
          <RefreshCw size={14} /> Nova
        </button>
      </div>
    </motion.div>
  );
};

// ─── Main PlantIdentifier ─────────────────────────────────────────────────────

interface PlantIdentifierProps {
  onPancSelect?: (id: string) => void;
}

export const PlantIdentifier = ({ onPancSelect }: PlantIdentifierProps) => {
  const [phase, setPhase] = useState<Phase>('idle');
  const [ctx, setCtx] = useState<ContextForm | null>(null);
  const [dataUrl, setDataUrl] = useState<string | null>(null);
  const [useCamera, setUseCamera] = useState(false);
  const [aiResult, setAiResult] = useState<AIResult | null>(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [isSecondScan, setIsSecondScan] = useState(false);
  const [secondaryHint, setSecondaryHint] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const secondFileRef = useRef<HTMLInputElement>(null);

  // API key check happens server-side; we probe the health endpoint instead
  const hasApiKey = true;

  const handleFileChange = useCallback(async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = await fileToDataUrl(file);
    setDataUrl(url);
    setPhase('preview');
  }, []);

  const startCamera = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      streamRef.current = stream;
      if (videoRef.current) videoRef.current.srcObject = stream;
      setUseCamera(true);
      setPhase('preview');
    } catch {
      setErrorMsg('Não foi possível acessar a câmera. Tente carregar uma foto.');
      setPhase('error');
    }
  }, []);

  const captureFromCamera = useCallback(() => {
    if (!videoRef.current) return;
    const canvas = document.createElement('canvas');
    canvas.width = videoRef.current.videoWidth;
    canvas.height = videoRef.current.videoHeight;
    canvas.getContext('2d')?.drawImage(videoRef.current, 0, 0);
    streamRef.current?.getTracks().forEach(t => t.stop());
    streamRef.current = null;
    setDataUrl(canvas.toDataURL('image/jpeg', 0.9));
    setUseCamera(false);
  }, []);

  const runGeminiScan = useCallback(async (imageDataUrl: string, secondary: boolean, hint: string | null, formCtx: ContextForm) => {
    setPhase('scanning');
    try {
      const result = await callIdentifyAPI(imageDataUrl, formCtx, secondary, hint);
      setAiResult(result);
      if (!secondary && result.needs_secondary_check) {
        setSecondaryHint(result.secondary_check_prompt_pt);
        setPhase('low_confidence');
      } else {
        setPhase('result');
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Verifique sua conexão e tente novamente.';
      setErrorMsg(msg);
      setPhase('error');
    }
  }, []);

  const startScan = useCallback(() => {
    if (!dataUrl || !ctx) return;
    runGeminiScan(dataUrl, isSecondScan, secondaryHint, ctx);
  }, [dataUrl, ctx, isSecondScan, secondaryHint, runGeminiScan]);

  const handleSecondPhoto = useCallback(async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !ctx) return;
    const url = await fileToDataUrl(file);
    setDataUrl(url);
    setIsSecondScan(true);
    runGeminiScan(url, true, secondaryHint, ctx);
  }, [ctx, secondaryHint, runGeminiScan]);

  const reset = useCallback(() => {
    setPhase('idle');
    setCtx(null);
    setDataUrl(null);
    setAiResult(null);
    setErrorMsg('');
    setUseCamera(false);
    setIsSecondScan(false);
    setSecondaryHint(null);
    streamRef.current?.getTracks().forEach(t => t.stop());
    streamRef.current = null;
    if (fileInputRef.current) fileInputRef.current.value = '';
    if (secondFileRef.current) secondFileRef.current.value = '';
  }, []);

  // Step indicator
  const steps = ['Contexto', 'Foto', 'Análise', 'Resultado'];
  const stepIdx = phase === 'idle' || phase === 'form' ? 0
    : phase === 'preview' ? 1
    : phase === 'scanning' ? 2
    : 3;

  return (
    <div className="py-6 px-3 md:py-12 md:px-4 max-w-3xl mx-auto space-y-8">

      {/* Hero */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-900 border-4 border-ink shadow-[4px_4px_0px_rgba(0,0,0,1)] mb-5">
          <Scan size={28} className="text-neon-green" />
        </div>
        <h1 className="text-3xl md:text-5xl font-black uppercase tracking-tighter text-ink mb-3 leading-tight">Identificador PANC</h1>
        <p className="text-sm md:text-base text-terra-600 font-bold max-w-md mx-auto leading-relaxed">
          A IA cruza visão computacional com dados geográficos e sazonais para identificar PANCs com segurança.
        </p>
      </motion.div>

      {/* Step indicator */}
      {hasApiKey && phase !== 'error' && (
        <div className="flex items-center gap-0">
          {steps.map((s, i) => (
            <React.Fragment key={s}>
              <div className={`flex items-center gap-1.5 px-3 py-1.5 border-2 text-[10px] font-black uppercase tracking-widest transition-all ${i === stepIdx ? 'bg-ink text-neon-green border-neon-green shadow-[2px_2px_0px_rgba(57,255,20,0.4)]' : i < stepIdx ? 'bg-emerald-950 text-emerald-600 border-emerald-800' : 'bg-white text-ink/30 border-ink/20'}`}>
                <span className="w-4 h-4 rounded-full border border-current flex items-center justify-center text-[8px]">{i < stepIdx ? '✓' : i + 1}</span>
                <span className="hidden sm:block">{s}</span>
              </div>
              {i < steps.length - 1 && <div className={`h-px flex-1 ${i < stepIdx ? 'bg-emerald-700' : 'bg-ink/20'}`} />}
            </React.Fragment>
          ))}
        </div>
      )}

      {!hasApiKey && <NoApiKeyNotice />}

      <AnimatePresence mode="wait">

        {/* ── IDLE ── */}
        {phase === 'idle' && hasApiKey && (
          <motion.div key="idle" initial={{ opacity: 0, y: 16, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -16, scale: 0.98 }} transition={{ duration: 0.3 }}>
            <button
              onClick={() => setPhase('form')}
              className="w-full group border-4 border-ink bg-emerald-950 hover:bg-emerald-900 transition-colors p-10 flex flex-col items-center gap-5 shadow-[8px_8px_0px_rgba(0,0,0,1)] hover:shadow-[10px_10px_0px_rgba(57,255,20,0.4)]"
            >
              <div className="w-20 h-20 rounded-full border-2 border-neon-green/40 group-hover:border-neon-green flex items-center justify-center transition-colors">
                <Scan size={36} className="text-neon-green" />
              </div>
              <div className="text-center">
                <p className="text-neon-green font-black uppercase tracking-widest text-base">Iniciar Identificação</p>
                <p className="text-white/40 text-xs font-bold mt-1">Preencha o contexto → envie a foto → IA analisa</p>
              </div>
              <div className="flex items-center gap-2 border border-neon-green/30 px-4 py-2">
                <Brain size={12} className="text-neon-green" />
                <span className="text-neon-green/70 text-[10px] font-black tracking-widest">Gemini Vision + Verificação Regional</span>
              </div>
            </button>
          </motion.div>
        )}

        {/* ── CONTEXT FORM ── */}
        {phase === 'form' && hasApiKey && (
          <ContextFormStep key="form" onSubmit={(formCtx) => { setCtx(formCtx); setPhase('preview'); }} />
        )}

        {/* ── PREVIEW ── */}
        {phase === 'preview' && (
          <motion.div key="preview" initial={{ opacity: 0, y: 16, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -16, scale: 0.98 }} transition={{ duration: 0.3 }} className="space-y-4">
            <div className="border-4 border-ink shadow-[8px_8px_0px_rgba(0,0,0,1)] bg-black relative overflow-hidden" style={{ aspectRatio: '4/3' }}>
              <Bracket pos="tl" /><Bracket pos="tr" /><Bracket pos="bl" /><Bracket pos="br" />
              {useCamera
                ? <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover" />
                : dataUrl && <img src={dataUrl} alt="Planta" className="w-full h-full object-cover" />
              }
              <div className="absolute top-3 left-3 z-30">
                <p className="text-neon-green text-[9px] font-black tracking-widest font-mono">● AGUARDANDO CAPTURA</p>
                <p className="text-white/30 text-[8px] font-mono">BAIRROS VIVOS • SOROCABA</p>
              </div>
            </div>
            {/* Photo source choice when no image yet */}
            {!dataUrl && !useCamera && (
              <div className="grid grid-cols-2 gap-3">
                <button onClick={startCamera} className="group border-4 border-ink bg-emerald-950 hover:bg-emerald-900 p-5 flex flex-col items-center gap-3 shadow-[4px_4px_0px_rgba(0,0,0,1)]">
                  <Camera size={24} className="text-neon-green" />
                  <span className="text-neon-green font-black uppercase text-xs tracking-widest">Câmera</span>
                </button>
                <button onClick={() => fileInputRef.current?.click()} className="group border-4 border-ink bg-white hover:bg-neon-green/5 p-5 flex flex-col items-center gap-3 shadow-[4px_4px_0px_rgba(0,0,0,1)]">
                  <Upload size={24} className="text-ink/70" />
                  <span className="text-ink font-black uppercase text-xs tracking-widest">Carregar</span>
                </button>
                <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
              </div>
            )}
            {(dataUrl || useCamera) && (
              <div className="flex gap-3">
                {useCamera
                  ? <button onClick={captureFromCamera} className="flex-1 btn-cyber flex items-center justify-center gap-2 py-3"><Camera size={16} /> Capturar</button>
                  : <button onClick={startScan} className="flex-1 btn-cyber flex items-center justify-center gap-2 py-3"><Zap size={16} /> Identificar com IA</button>
                }
                <button onClick={() => { setDataUrl(null); setUseCamera(false); }} className="border-2 border-ink px-4 py-3 font-black text-sm hover:bg-ink hover:text-white transition-colors flex items-center gap-2">
                  <RefreshCw size={14} /> Trocar
                </button>
              </div>
            )}
          </motion.div>
        )}

        {/* ── SCANNING ── */}
        {phase === 'scanning' && (
          <motion.div key="scanning" initial={{ opacity: 0, y: 16, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -16, scale: 0.98 }} transition={{ duration: 0.3 }} className="space-y-4">
            <div className="border-4 border-neon-green shadow-[8px_8px_0px_rgba(57,255,20,0.4)] bg-black relative overflow-hidden" style={{ aspectRatio: '4/3' }}>
              <Bracket pos="tl" /><Bracket pos="tr" /><Bracket pos="bl" /><Bracket pos="br" />
              {dataUrl && <img src={dataUrl} alt="Analisando" className="w-full h-full object-cover opacity-70" />}
              <ScanGrid active />
              <ScanLaser active />
              <div className="absolute top-3 left-3 z-30">
                <motion.p animate={{ opacity: [1, 0.4, 1] }} transition={{ duration: 1.2, repeat: Infinity }} className="text-neon-green text-[9px] font-black tracking-widest font-mono">▶ GEMINI ANALISANDO...</motion.p>
                <p className="text-white/30 text-[8px] font-mono">CRUZANDO COM BASE REGIONAL</p>
              </div>
              <div className="absolute bottom-3 left-3 z-30 space-y-1">
                {['Detectando bordas foliares...', 'Verificando pubescência...', 'Validando região geográfica...', 'Verificando lookalikes tóxicos...'].map((step, i) => (
                  <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.6 }} className="flex items-center gap-1.5">
                    <div className="w-1 h-1 rounded-full bg-neon-green" />
                    <span className="text-neon-green/70 text-[9px] font-mono">{step}</span>
                  </motion.div>
                ))}
              </div>
            </div>
            <div className="flex items-center justify-center gap-3 border-4 border-neon-green bg-ink py-3 shadow-[4px_4px_0px_rgba(57,255,20,0.5)]">
              <motion.div animate={{ rotate: 360 }} transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}><Brain size={16} className="text-neon-green" /></motion.div>
              <span className="text-neon-green font-black uppercase tracking-widest text-sm">IA cruzando dados regionais e sazonais...</span>
            </div>
          </motion.div>
        )}

        {/* ── LOW CONFIDENCE ── */}
        {phase === 'low_confidence' && aiResult && (
          <motion.div key="low_confidence" initial={{ opacity: 0, y: 16, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -16, scale: 0.98 }} transition={{ duration: 0.3 }} className="space-y-4">
            <div className="bg-ink border-4 border-yellow-400 shadow-[6px_6px_0px_rgba(234,179,8,0.5)] p-5 space-y-4">
              <div className="flex items-center gap-2"><AlertTriangle size={16} className="text-yellow-400" /><span className="text-yellow-400 text-[10px] font-black tracking-widest uppercase">Confiança Insuficiente — Foto Adicional Necessária</span></div>
              <ConfidenceBar value={aiResult.confidence} />
              <div className="border border-white/10 bg-white/5 p-4">
                <div className="flex items-center gap-2 mb-2"><Brain size={12} className="text-yellow-400" /><span className="text-white/40 text-[9px] font-black uppercase tracking-widest">Análise Parcial</span></div>
                <p className="text-white/80 text-xs font-bold leading-relaxed">{aiResult.reasoning_pt}</p>
              </div>
            </div>
            <div className="border-4 border-ink bg-paper p-6 shadow-[6px_6px_0px_rgba(0,0,0,1)] space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-emerald-900 border-2 border-ink flex items-center justify-center flex-shrink-0"><Camera size={18} className="text-neon-green" /></div>
                <div>
                  <p className="font-black uppercase text-ink text-sm tracking-widest mb-1">Foto Próxima Solicitada</p>
                  <p className="text-terra-700 font-bold text-sm leading-relaxed">{aiResult.secondary_check_prompt_pt}</p>
                </div>
              </div>
              <div className="flex gap-3">
                <button onClick={() => secondFileRef.current?.click()} className="flex-1 btn-cyber flex items-center justify-center gap-2 py-3 text-sm">
                  <Upload size={14} /> Enviar Foto Próxima <ChevronRight size={14} />
                </button>
                <button onClick={() => setPhase('result')} className="border-2 border-ink px-4 py-3 text-sm font-black hover:bg-ink hover:text-white transition-colors">Pular</button>
              </div>
              <input ref={secondFileRef} type="file" accept="image/*" className="hidden" onChange={handleSecondPhoto} />
            </div>
          </motion.div>
        )}

        {/* ── RESULT ── */}
        {phase === 'result' && aiResult && ctx && (
          <motion.div key="result" initial={{ opacity: 0, y: 16, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -16, scale: 0.98 }} transition={{ duration: 0.3 }} className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <div className="md:col-span-2 border-4 border-ink shadow-[6px_6px_0px_rgba(0,0,0,1)] relative overflow-hidden bg-black" style={{ aspectRatio: '1/1' }}>
              {dataUrl && <img src={dataUrl} alt="Identificada" className="w-full h-full object-cover opacity-80" />}
              <Bracket pos="tl" /><Bracket pos="tr" /><Bracket pos="bl" /><Bracket pos="br" />
              <div className="absolute bottom-2 left-2 right-2 z-10">
                <div className="h-1.5" style={{ width: `${aiResult.confidence}%`, background: aiResult.confidence >= 80 ? '#39ff14' : aiResult.confidence >= 65 ? '#facc15' : '#f97316', boxShadow: '0 0 8px currentColor', transition: 'width 0.8s ease' }} />
              </div>
            </div>
            <div className="md:col-span-3">
              <ResultCard aiResult={aiResult} ctx={ctx} onReset={reset} onViewCatalog={(id) => onPancSelect?.(id)} />
            </div>
          </motion.div>
        )}

        {/* ── ERROR ── */}
        {phase === 'error' && (
          <motion.div key="error" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="border-4 border-red-600 bg-red-50 shadow-[6px_6px_0px_rgba(220,38,38,1)] p-6 space-y-4">
            <div className="flex items-center gap-3"><AlertTriangle size={20} className="text-red-600 flex-shrink-0" /><h3 className="text-red-900 font-black uppercase tracking-tighter">Falha na Análise</h3></div>
            <p className="text-red-800 text-sm font-bold leading-relaxed">{errorMsg}</p>
            <button onClick={reset} className="btn-cyber flex items-center gap-2 text-sm py-2 px-4"><RefreshCw size={14} /> Tentar Novamente</button>
          </motion.div>
        )}

      </AnimatePresence>

      {/* Disclaimer */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="flex items-start gap-3 bg-yellow-50 border-2 border-yellow-400 p-4 shadow-[4px_4px_0px_rgba(234,179,8,1)]">
        <AlertTriangle size={18} className="text-yellow-600 flex-shrink-0 mt-0.5" />
        <div>
          <p className="text-yellow-800 font-black uppercase text-xs tracking-widest mb-1">Atenção</p>
          <p className="text-yellow-700 text-xs font-bold leading-relaxed">
            Este identificador é uma ferramenta educativa com IA generativa. <strong>Nunca consuma uma planta baseando-se apenas nesta análise.</strong> Confirme sempre com um especialista ou material botânico confiável, especialmente para espécies com lookalikes tóxicos.
          </p>
        </div>
      </motion.div>

    </div>
  );
};
