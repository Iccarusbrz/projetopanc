import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, FileText, AlertTriangle, CheckCircle2, ChevronDown, Leaf, Instagram, Mail } from 'lucide-react';
import { TermosContent, LgpdContent } from './LegalDocsContent';

interface TermsGateProps {
  onAccept: () => void;
}

export const TermsGate: React.FC<TermsGateProps> = ({ onAccept }) => {
  const [scrolledToBottom, setScrolledToBottom] = useState(false);
  const [checked, setChecked] = useState(false);
  const [activeDoc, setActiveDoc] = useState<'termos' | 'lgpd'>('termos');
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const atBottom = el.scrollHeight - el.scrollTop - el.clientHeight < 40;
    if (atBottom) setScrolledToBottom(true);
  };

  const canAccept = scrolledToBottom && checked;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="fixed inset-0 z-[500] bg-ink flex items-center justify-center p-4"
      >
        {/* Decorative background pattern */}
        <div
          className="absolute inset-0 opacity-[0.04]"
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
          <div className="bg-ink border-b-4 border-neon-green p-5 shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-neon-green border-2 border-ink flex items-center justify-center shrink-0">
                <Leaf size={26} className="text-ink" />
              </div>
              <div>
                <p className="text-neon-green text-[10px] font-black uppercase tracking-[0.3em]">Pancs no Quintal Sorocaba</p>
                <h1 className="text-white text-xl font-black uppercase leading-tight">
                  Antes de continuar
                </h1>
              </div>
            </div>
          </div>

          {/* ── Warning banner ── */}
          <div className="bg-amber-400 border-b-4 border-ink px-5 py-3 flex items-start gap-3 shrink-0">
            <AlertTriangle size={20} className="text-ink mt-0.5 shrink-0" />
            <p className="text-ink text-xs font-bold leading-snug">
              Para usar este aplicativo você precisa ler e aceitar nossos Termos de Uso e Política de Privacidade (LGPD).
              Role até o final do documento para liberar o aceite.
            </p>
          </div>

          {/* ── Tab selector ── */}
          <div className="flex border-b-4 border-ink shrink-0">
            <button
              onClick={() => { setActiveDoc('termos'); setScrolledToBottom(false); if (scrollRef.current) scrollRef.current.scrollTop = 0; }}
              className={`flex-1 py-3 px-4 text-xs font-black uppercase tracking-wider transition-colors cursor-pointer flex items-center justify-center gap-2 ${
                activeDoc === 'termos' ? 'bg-ink text-neon-green' : 'bg-white/60 text-ink hover:bg-white'
              }`}
            >
              <FileText size={14} /> Termos de Uso
            </button>
            <button
              onClick={() => { setActiveDoc('lgpd'); setScrolledToBottom(false); if (scrollRef.current) scrollRef.current.scrollTop = 0; }}
              className={`flex-1 py-3 px-4 text-xs font-black uppercase tracking-wider transition-colors cursor-pointer flex items-center justify-center gap-2 ${
                activeDoc === 'lgpd' ? 'bg-ink text-neon-green' : 'bg-white/60 text-ink hover:bg-white'
              }`}
            >
              <ShieldCheck size={14} /> Privacidade & LGPD
            </button>
          </div>

          {/* ── Scrollable content ── */}
          <div
            ref={scrollRef}
            onScroll={handleScroll}
            className="overflow-y-auto flex-1 p-5 text-sm text-ink/85 leading-relaxed space-y-5"
          >
            {activeDoc === 'termos' ? <TermosContent /> : <LgpdContent />}

            {/* Bottom sentinel with scroll prompt */}
            {!scrolledToBottom && (
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 1.2, repeat: Infinity }}
                className="flex flex-col items-center gap-1 text-ink/40 pt-4"
              >
                <ChevronDown size={22} />
                <span className="text-[10px] uppercase font-bold tracking-widest">Role até o final</span>
              </motion.div>
            )}

            {scrolledToBottom && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2 text-emerald-700 pt-2 border-t-2 border-emerald-300"
              >
                <CheckCircle2 size={16} className="shrink-0" />
                <span className="text-xs font-bold">Você leu o documento completo!</span>
              </motion.div>
            )}
          </div>

          {/* ── Accept section ── */}
          <div className="border-t-4 border-ink p-5 bg-paper shrink-0 space-y-4">
            {/* Checkbox */}
            <label className={`flex items-start gap-3 cursor-pointer group ${!scrolledToBottom ? 'opacity-40 pointer-events-none' : ''}`}>
              <div
                onClick={() => scrolledToBottom && setChecked(!checked)}
                className={`w-5 h-5 border-2 border-ink shrink-0 mt-0.5 flex items-center justify-center transition-colors cursor-pointer ${
                  checked ? 'bg-ink' : 'bg-white group-hover:bg-ink/10'
                }`}
              >
                {checked && <CheckCircle2 size={12} className="text-neon-green" />}
              </div>
              <span className="text-xs font-bold text-ink leading-snug">
                Li e concordo com os <strong>Termos de Uso</strong> e a{' '}
                <strong>Política de Privacidade & LGPD</strong> do Pancs no Quintal Sorocaba.
                Compreendo que as informações sobre plantas têm caráter educacional e não
                substituem orientação de profissionais de saúde.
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
                ? '☑️ Marque a caixa acima para aceitar'
                : '✅ Aceito — Entrar no Pancs no Quintal'}
            </motion.button>

            <p className="text-[10px] text-center text-ink/40 font-bold">
              Esta aceitação fica registrada localmente no seu dispositivo. · Maio de 2026
            </p>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

// Shared legal document contents are imported from `./LegalDocsContent`
