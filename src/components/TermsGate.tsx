import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, FileText, CheckCircle2, ChevronDown, Leaf } from 'lucide-react';
import { TermosContent, LgpdContent, ResumoDidaticoContent } from './LegalDocsContent';

interface TermsGateProps {
  onAccept: () => void;
}

export const TermsGate: React.FC<TermsGateProps> = ({ onAccept }) => {
  const [scrolledToBottom, setScrolledToBottom] = useState(false);
  const [checked, setChecked] = useState(false);
  const [activeDoc, setActiveDoc] = useState<'resumo' | 'termos' | 'lgpd'>('resumo');
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const atBottom = el.scrollHeight - el.scrollTop - el.clientHeight < 45;
    if (atBottom) setScrolledToBottom(true);
  };

  // Efeito para verificar se o conteúdo cabe inteiro sem rolagem
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    
    // Pequeno delay para garantir que o layout renderizou
    const timer = setTimeout(() => {
      if (el.scrollHeight <= el.clientHeight + 10) {
        setScrolledToBottom(true);
      } else {
        setScrolledToBottom(false);
      }
    }, 100);
    
    return () => clearTimeout(timer);
  }, [activeDoc]);

  const canAccept = scrolledToBottom && checked;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="fixed inset-0 z-[500] bg-ink/75 backdrop-blur-md flex items-center justify-center p-2 sm:p-4"
      >
        {/* Decorative background pattern */}
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage: 'repeating-linear-gradient(45deg, #39ff14 0, #39ff14 1px, transparent 0, transparent 50%)',
            backgroundSize: '20px 20px',
          }}
        />

        <motion.div
          initial={{ scale: 0.94, y: 15, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 220, damping: 24 }}
          className="relative bg-paper border-3 sm:border-4 border-ink w-full max-w-2xl flex flex-col shadow-[8px_8px_0px_#39ff14] sm:shadow-[16px_16px_0px_#39ff14] max-h-[96vh] sm:max-h-[92vh]"
        >
          {/* ── Header (Compacto no Mobile) ── */}
          <div className="bg-neon-green border-b-3 sm:border-b-4 border-ink p-3 sm:p-5 shrink-0">
            <div className="flex items-center gap-2.5 sm:gap-3">
              <div className="w-8 h-8 sm:w-12 sm:h-12 bg-ink border-2 border-ink flex items-center justify-center shrink-0">
                <Leaf size={16} className="text-neon-green sm:hidden" />
                <Leaf size={26} className="text-neon-green hidden sm:block" />
              </div>
              <div>
                <p className="text-ink/60 text-[8px] sm:text-[10px] font-black uppercase tracking-[0.2em] leading-none">Pancs no Quintal Sorocaba</p>
                <h1 className="text-ink text-sm sm:text-xl font-black uppercase leading-tight mt-0.5 sm:mt-1">
                  Sua jornada começa aqui! 🌱
                </h1>
              </div>
            </div>
          </div>

          {/* ── Welcome banner (Super Compacto no Mobile) ── */}
          <div className="bg-emerald-50 border-b-3 sm:border-b-4 border-ink px-3 sm:px-5 py-1.5 sm:py-3.5 flex items-center gap-2 shrink-0">
            <span className="text-xs sm:text-sm shrink-0">🌱</span>
            <p className="text-emerald-950 text-[10px] sm:text-xs font-semibold leading-normal sm:leading-relaxed">
              <strong>Boas-vindas, Explorador!</strong> Preparamos este resumo didático rápido para você. Termos jurídicos completos nas abas abaixo.
            </p>
          </div>

          {/* ── Tab selector (Compacto no Mobile) ── */}
          <div className="flex border-b-3 sm:border-b-4 border-ink shrink-0 bg-white/40">
            <button
              onClick={() => { setActiveDoc('resumo'); setChecked(false); if (scrollRef.current) scrollRef.current.scrollTop = 0; }}
              className={`flex-1 py-2 sm:py-3 px-1 text-[9px] sm:text-xs font-black uppercase tracking-wider transition-colors cursor-pointer flex items-center justify-center gap-1 ${
                activeDoc === 'resumo' ? 'bg-ink text-neon-green' : 'text-ink hover:bg-white/80'
              }`}
            >
              🌱 Guia Rápido
            </button>
            <button
              onClick={() => { setActiveDoc('termos'); setChecked(false); if (scrollRef.current) scrollRef.current.scrollTop = 0; }}
              className={`flex-1 py-2 sm:py-3 px-1 text-[9px] sm:text-xs font-black uppercase tracking-wider transition-colors cursor-pointer flex items-center justify-center gap-1 ${
                activeDoc === 'termos' ? 'bg-ink text-neon-green' : 'text-ink hover:bg-white/80'
              }`}
            >
              <FileText size={11} className="sm:w-[13px] sm:h-[13px]" /> Termos
            </button>
            <button
              onClick={() => { setActiveDoc('lgpd'); setChecked(false); if (scrollRef.current) scrollRef.current.scrollTop = 0; }}
              className={`flex-1 py-2 sm:py-3 px-1 text-[9px] sm:text-xs font-black uppercase tracking-wider transition-colors cursor-pointer flex items-center justify-center gap-1 ${
                activeDoc === 'lgpd' ? 'bg-ink text-neon-green' : 'text-ink hover:bg-white/80'
              }`}
            >
              <ShieldCheck size={11} className="sm:w-[13px] sm:h-[13px]" /> LGPD
            </button>
          </div>

          {/* ── Scrollable content ── */}
          <div
            ref={scrollRef}
            onScroll={handleScroll}
            className="overflow-y-auto flex-1 p-3.5 sm:p-6 text-sm text-ink leading-relaxed space-y-4 sm:space-y-5 bg-paper"
          >
            {activeDoc === 'resumo' && <ResumoDidaticoContent />}
            {activeDoc === 'termos' && <TermosContent />}
            {activeDoc === 'lgpd' && <LgpdContent />}

            {/* Bottom sentinel with scroll prompt */}
            {!scrolledToBottom && (
              <motion.div
                animate={{ y: [0, 4, 0] }}
                transition={{ duration: 1.2, repeat: Infinity }}
                className="flex flex-col items-center gap-0.5 text-emerald-800 pt-2"
              >
                <ChevronDown size={18} className="text-emerald-600" />
                <span className="text-[9px] uppercase font-black tracking-widest text-emerald-700">Role para continuar lendo</span>
              </motion.div>
            )}

            {scrolledToBottom && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-1.5 text-emerald-700 pt-2.5 border-t-2 border-emerald-300"
              >
                <CheckCircle2 size={14} className="shrink-0 text-emerald-600" />
                <span className="text-[10px] sm:text-xs font-black uppercase tracking-wider">Leitura concluída! Agora você já pode aceitar.</span>
              </motion.div>
            )}
          </div>

          {/* ── Accept section (Compacto no Mobile) ── */}
          <div className="border-t-3 sm:border-t-4 border-ink p-3 sm:p-5 bg-paper shrink-0 space-y-2.5 sm:space-y-4">
            {/* Checkbox */}
            <label className={`flex items-start gap-2.5 cursor-pointer group ${!scrolledToBottom ? 'opacity-50 pointer-events-none' : ''}`}>
              <div
                onClick={() => scrolledToBottom && setChecked(!checked)}
                className={`w-4.5 h-4.5 sm:w-5.5 sm:h-5.5 border-2 border-ink shrink-0 mt-0.5 flex items-center justify-center transition-colors cursor-pointer ${
                  checked ? 'bg-ink' : 'bg-white group-hover:bg-ink/10'
                }`}
              >
                {checked && <CheckCircle2 size={11} className="text-neon-green" />}
              </div>
              <span className="text-[10.5px] sm:text-xs font-bold text-ink leading-tight">
                Li o resumo didático e concordo com os <strong>Termos de Uso</strong> e <strong>Privacidade & LGPD</strong> na íntegra.
              </span>
            </label>

            {/* Accept button */}
            <motion.button
              onClick={() => canAccept && onAccept()}
              disabled={!canAccept}
              whileTap={canAccept ? { scale: 0.96 } : {}}
              className={`w-full py-2.5 sm:py-3.5 text-xs sm:text-sm font-black uppercase tracking-widest border-2 sm:border-4 border-ink transition-all cursor-pointer ${
                canAccept
                  ? 'bg-neon-green text-ink shadow-[4px_4px_0px_rgba(0,0,0,1)] sm:shadow-[6px_6px_0px_rgba(0,0,0,1)] hover:shadow-[1px_1px_0px_rgba(0,0,0,1)] hover:translate-x-0.5 hover:translate-y-0.5'
                  : 'bg-ink/20 text-ink/40 cursor-not-allowed shadow-none'
              }`}
            >
              {!scrolledToBottom
                ? '⬇️ Role para ler e liberar'
                : !checked
                ? '☑️ Marque a caixinha acima'
                : '🌱 Aceitar & Começar!'}
            </motion.button>

            <p className="text-[8px] sm:text-[10px] text-center text-ink/40 font-bold">
              Consentimento registrado localmente no seu dispositivo.
            </p>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

// Shared legal document contents are imported from `./LegalDocsContent`
