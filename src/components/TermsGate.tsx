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
    }, 150);
    
    return () => clearTimeout(timer);
  }, [activeDoc]);

  const canAccept = scrolledToBottom && checked;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="fixed inset-0 z-[500] bg-ink/75 backdrop-blur-md flex items-center justify-center p-4"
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
          initial={{ scale: 0.92, y: 30, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          transition={{ delay: 0.1, type: 'spring', stiffness: 200, damping: 22 }}
          className="relative bg-paper border-4 border-ink w-full max-w-2xl flex flex-col shadow-[16px_16px_0px_#39ff14] max-h-[92vh]"
        >
          {/* ── Header ── */}
          <div className="bg-neon-green border-b-4 border-ink p-5 shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-ink border-2 border-ink flex items-center justify-center shrink-0">
                <Leaf size={26} className="text-neon-green" />
              </div>
              <div>
                <p className="text-ink/60 text-[10px] font-black uppercase tracking-[0.2em] leading-none">Pancs no Quintal Sorocaba</p>
                <h1 className="text-ink text-xl font-black uppercase leading-tight mt-1">
                  Sua jornada começa aqui! 🌱
                </h1>
              </div>
            </div>
          </div>

          {/* ── Welcome banner ── */}
          <div className="bg-emerald-50 border-b-4 border-ink px-5 py-4 flex items-start gap-3 shrink-0">
            <div className="w-6 h-6 bg-emerald-500 border border-ink rounded-full flex items-center justify-center text-white shrink-0 mt-0.5 animate-bounce">
              🌱
            </div>
            <p className="text-emerald-950 text-xs font-semibold leading-relaxed">
              <strong>Boas-vindas, Explorador!</strong> Preparamos este resumo didático para você entender o projeto de forma rápida e segura. Se preferir ler os termos jurídicos completos, eles estão disponíveis nas abas abaixo!
            </p>
          </div>

          {/* ── Tab selector ── */}
          <div className="flex border-b-4 border-ink shrink-0">
            <button
              onClick={() => { setActiveDoc('resumo'); setChecked(false); if (scrollRef.current) scrollRef.current.scrollTop = 0; }}
              className={`flex-1 py-3.5 px-2 text-[10px] sm:text-xs font-black uppercase tracking-wider transition-colors cursor-pointer flex items-center justify-center gap-1.5 ${
                activeDoc === 'resumo' ? 'bg-ink text-neon-green' : 'bg-white/60 text-ink hover:bg-white'
              }`}
            >
              🌱 Guia Rápido
            </button>
            <button
              onClick={() => { setActiveDoc('termos'); setChecked(false); if (scrollRef.current) scrollRef.current.scrollTop = 0; }}
              className={`flex-1 py-3.5 px-2 text-[10px] sm:text-xs font-black uppercase tracking-wider transition-colors cursor-pointer flex items-center justify-center gap-1.5 ${
                activeDoc === 'termos' ? 'bg-ink text-neon-green' : 'bg-white/60 text-ink hover:bg-white'
              }`}
            >
              <FileText size={13} /> Termos de Uso
            </button>
            <button
              onClick={() => { setActiveDoc('lgpd'); setChecked(false); if (scrollRef.current) scrollRef.current.scrollTop = 0; }}
              className={`flex-1 py-3.5 px-2 text-[10px] sm:text-xs font-black uppercase tracking-wider transition-colors cursor-pointer flex items-center justify-center gap-1.5 ${
                activeDoc === 'lgpd' ? 'bg-ink text-neon-green' : 'bg-white/60 text-ink hover:bg-white'
              }`}
            >
              <ShieldCheck size={13} /> Privacidade & LGPD
            </button>
          </div>

          {/* ── Scrollable content ── */}
          <div
            ref={scrollRef}
            onScroll={handleScroll}
            className="overflow-y-auto flex-1 p-6 text-sm text-ink/85 leading-relaxed space-y-5"
          >
            {activeDoc === 'resumo' && <ResumoDidaticoContent />}
            {activeDoc === 'termos' && <TermosContent />}
            {activeDoc === 'lgpd' && <LgpdContent />}

            {/* Bottom sentinel with scroll prompt */}
            {!scrolledToBottom && (
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 1.2, repeat: Infinity }}
                className="flex flex-col items-center gap-1 text-emerald-800 pt-4"
              >
                <ChevronDown size={22} className="text-emerald-600" />
                <span className="text-[10px] uppercase font-black tracking-widest text-emerald-700">Role para continuar lendo</span>
              </motion.div>
            )}

            {scrolledToBottom && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2 text-emerald-700 pt-3 border-t-2 border-emerald-300"
              >
                <CheckCircle2 size={16} className="shrink-0 text-emerald-600" />
                <span className="text-xs font-black uppercase tracking-wider">Leitura concluída! Agora você já pode aceitar.</span>
              </motion.div>
            )}
          </div>

          {/* ── Accept section ── */}
          <div className="border-t-4 border-ink p-5 bg-paper shrink-0 space-y-4">
            {/* Checkbox */}
            <label className={`flex items-start gap-3 cursor-pointer group ${!scrolledToBottom ? 'opacity-50 pointer-events-none' : ''}`}>
              <div
                onClick={() => scrolledToBottom && setChecked(!checked)}
                className={`w-5.5 h-5.5 border-2 border-ink shrink-0 mt-0.5 flex items-center justify-center transition-colors cursor-pointer ${
                  checked ? 'bg-ink' : 'bg-white group-hover:bg-ink/10'
                }`}
              >
                {checked && <CheckCircle2 size={12} className="text-neon-green" />}
              </div>
              <span className="text-xs font-bold text-ink leading-snug">
                Li o resumo didático e concordo com os <strong>Termos de Uso</strong> e a{' '}
                <strong>Política de Privacidade & LGPD</strong> em sua totalidade.
              </span>
            </label>

            {/* Accept button */}
            <motion.button
              onClick={() => canAccept && onAccept()}
              disabled={!canAccept}
              whileTap={canAccept ? { scale: 0.96 } : {}}
              className={`w-full py-4 text-sm font-black uppercase tracking-widest border-4 border-ink transition-all cursor-pointer ${
                canAccept
                  ? 'bg-neon-green text-ink shadow-[6px_6px_0px_rgba(0,0,0,1)] hover:shadow-[2px_2px_0px_rgba(0,0,0,1)] hover:translate-x-1 hover:translate-y-1'
                  : 'bg-ink/20 text-ink/40 cursor-not-allowed shadow-none'
              }`}
            >
              {!scrolledToBottom
                ? '⬇️ Role o documento para continuar'
                : !checked
                ? '☑️ Marque a caixinha acima para aceitar'
                : '🌱 Aceito — Começar minha jornada!'}
            </motion.button>

            <p className="text-[10px] text-center text-ink/40 font-bold">
              Seu consentimento é registrado localmente no seu dispositivo. · Maio de 2026
            </p>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

// Shared legal document contents are imported from `./LegalDocsContent`
