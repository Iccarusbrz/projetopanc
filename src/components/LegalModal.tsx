import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShieldCheck, FileText, Mail, Instagram } from 'lucide-react';
import { LgpdContent, TermosContent } from './LegalDocsContent';

// ─── SHARED MODAL WRAPPER ──────────────────────────────────────────────────────

interface ModalWrapperProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

const ModalWrapper: React.FC<ModalWrapperProps> = ({ isOpen, onClose, children }) => {
  if (!isOpen) return null;
  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-[300] flex items-center justify-center p-4 bg-ink/80 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, y: 20, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          exit={{ scale: 0.9, y: 20, opacity: 0 }}
          className="bg-paper border-4 border-ink max-w-2xl w-full relative shadow-[12px_12px_0px_rgba(0,0,0,1)] overflow-hidden flex flex-col max-h-[90vh]"
          onClick={(e) => e.stopPropagation()}
        >
          {children}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

// ─── SECTION COMPONENT ────────────────────────────────────────────────────────

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div className="mb-6">
    <h3 className="font-black uppercase text-xs tracking-widest text-ink border-l-4 border-neon-green pl-3 mb-3">
      {title}
    </h3>
    <div className="text-sm text-ink/80 leading-relaxed space-y-2">
      {children}
    </div>
  </div>
);

// ─── LGPD / PRIVACY POLICY MODAL ──────────────────────────────────────────────

interface LgpdModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LgpdModal: React.FC<LgpdModalProps> = ({ isOpen, onClose }) => (
  <ModalWrapper isOpen={isOpen} onClose={onClose}>
    {/* Close */}
    <button
      onClick={onClose}
      className="absolute top-4 right-4 p-2 bg-ink text-white hover:bg-red-600 transition-colors z-10 cursor-pointer"
      aria-label="Fechar"
    >
      <X size={18} />
    </button>

    {/* Header */}
    <div className="bg-emerald-400 border-b-4 border-ink p-6 shrink-0">
      <div className="flex items-center gap-3">
        <ShieldCheck size={34} className="text-ink shrink-0" />
        <div>
          <h2 className="text-2xl font-black uppercase text-ink leading-none">
            Privacidade & LGPD
          </h2>
          <p className="text-emerald-950 font-bold text-xs mt-1.5">
            Em conformidade com a Lei nº 13.709/2018 — Lei Geral de Proteção de Dados
          </p>
        </div>
      </div>
    </div>

    {/* Content */}
    <div className="overflow-y-auto p-6">
      <LgpdContent />
    </div>
  </ModalWrapper>
);

// ─── TERMS OF USE MODAL ───────────────────────────────────────────────────────

interface TermosModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TermosModal: React.FC<TermosModalProps> = ({ isOpen, onClose }) => (
  <ModalWrapper isOpen={isOpen} onClose={onClose}>
    {/* Close */}
    <button
      onClick={onClose}
      className="absolute top-4 right-4 p-2 bg-ink text-white hover:bg-red-600 transition-colors z-10 cursor-pointer"
      aria-label="Fechar"
    >
      <X size={18} />
    </button>

    {/* Header */}
    <div className="bg-amber-400 border-b-4 border-ink p-6 shrink-0">
      <div className="flex items-center gap-3">
        <FileText size={34} className="text-ink shrink-0" />
        <div>
          <h2 className="text-2xl font-black uppercase text-ink leading-none">
            Termos de Uso
          </h2>
          <p className="text-amber-950 font-bold text-xs mt-1.5">
            Ao usar o aplicativo, você concorda com estes termos.
          </p>
        </div>
      </div>
    </div>

    {/* Content */}
    <div className="overflow-y-auto p-6">
      <TermosContent />
    </div>
  </ModalWrapper>
);
