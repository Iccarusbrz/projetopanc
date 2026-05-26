import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, Droplets, Plus, Star, Camera, Sprout } from 'lucide-react';
import { calcularGrowth } from '../constants';

export interface Planta {
  id: number;
  pancId: string;
  nome: string;
  nomePersonalizado?: string;
  dataPlantio: string;
  dataUltimaRega: string;
  frequenciaRega: number | string;
  fotoUrl?: string;
  nota?: string;
  historicoFotos?: string[];
  companheiraId?: string;
  companheiraNome?: string;
  sinergiaAtiva?: boolean;
  regasCount?: number;
}

interface HortaPlantaProps {
  planta: Planta;
  onUpdateFoto: (id: number, e: any) => void;
  onDelete: (id: number) => void;
  onRegar: (id: number) => void;
  onAddCompanion?: (id: number) => void;
}

// ─── 1. SPECIES-SPECIFIC 2D SPRITES (HIGH-FIDELITY VECTOR ART) ───────────────────

// ─── BEGÔNIA SPRITE ───
const BegoniaSprite = ({ growth, isThirsty }: { growth: number; isThirsty: boolean }) => {
  const leafCol = isThirsty ? '#5d4e45' : '#3c4d37';
  const leafEdge = isThirsty ? '#b83b5e' : '#e91e63';
  const leafHi = isThirsty ? '#7a685e' : '#81c784';

  if (growth < 55) {
    return (
      <svg viewBox="0 0 80 80" width="80" height="80">
        <defs>
          <linearGradient id="begLeafYoung" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={leafCol} />
            <stop offset="100%" stopColor="#1a1c18" />
          </linearGradient>
        </defs>
        <path d="M 40 78 Q 38 55 40 40" stroke="#795548" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        <motion.g style={{ transformOrigin: '40px 58px' }} animate={{ rotate: [-6, 6, -6] }} transition={{ duration: 3, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }}>
          <path d="M 40 58 C 22 50 15 62 25 72 C 35 80 40 68 40 58 Z" fill="url(#begLeafYoung)" stroke={leafEdge} strokeWidth="1.2" />
        </motion.g>
        <motion.g style={{ transformOrigin: '40px 50px' }} animate={{ rotate: [8, -8, 8] }} transition={{ duration: 2.7, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut', delay: 0.2 }}>
          <path d="M 40 50 C 58 42 65 54 55 64 C 45 72 40 60 40 50 Z" fill="url(#begLeafYoung)" stroke={leafEdge} strokeWidth="1.2" />
        </motion.g>
        <motion.g style={{ transformOrigin: '40px 42px' }} animate={{ scale: [1, 1.08, 1] }} transition={{ duration: 2.2, repeat: Infinity }}>
          <path d="M 40 42 C 30 25 50 20 40 42 Z" fill="url(#begLeafYoung)" stroke={leafEdge} strokeWidth="1" />
        </motion.g>
      </svg>
    );
  }

  if (growth < 85) {
    return (
      <svg viewBox="0 0 90 90" width="85" height="85">
        <defs>
          <linearGradient id="begLeafMed" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={leafCol} />
            <stop offset="100%" stopColor="#121411" />
          </linearGradient>
        </defs>
        <path d="M 45 88 Q 40 60 30 45" stroke="#795548" strokeWidth="3.5" fill="none" />
        <path d="M 45 88 Q 50 55 60 42" stroke="#795548" strokeWidth="3" fill="none" />
        <motion.g style={{ transformOrigin: '30px 45px' }} animate={{ rotate: [-8, 4, -8] }} transition={{ duration: 3.2, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }}>
          <path d="M 30 45 C 10 35 5 50 18 62 C 30 72 30 55 30 45 Z" fill="url(#begLeafMed)" stroke={leafEdge} strokeWidth="1.5" />
        </motion.g>
        <motion.g style={{ transformOrigin: '60px 42px' }} animate={{ rotate: [10, -4, 10] }} transition={{ duration: 2.8, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut', delay: 0.3 }}>
          <path d="M 60 42 C 80 32 85 47 72 59 C 60 69 60 52 60 42 Z" fill="url(#begLeafMed)" stroke={leafEdge} strokeWidth="1.5" />
        </motion.g>
        <motion.g style={{ transformOrigin: '45px 55px' }} animate={{ rotate: [-4, 6, -4] }} transition={{ duration: 3.6, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut', delay: 0.6 }}>
          <path d="M 45 55 C 32 40 58 40 45 55 Z" fill="url(#begLeafMed)" stroke={leafEdge} strokeWidth="1.5" />
        </motion.g>
        <motion.circle cx="45" cy="30" r="4.5" fill="#f50057" stroke="#1a120b" strokeWidth="1.2" animate={{ y: [-1, 2, -1] }} transition={{ duration: 2, repeat: Infinity }} />
        <motion.circle cx="38" cy="34" r="3.5" fill="#ff4081" stroke="#1a120b" strokeWidth="1" animate={{ y: [1, -2, 1] }} transition={{ duration: 2.2, repeat: Infinity }} />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 100 100" width="96" height="96">
      <defs>
        <linearGradient id="begLeafAdult" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={leafCol} />
          <stop offset="60%" stopColor="#22331e" />
          <stop offset="100%" stopColor="#14020a" />
        </linearGradient>
        <linearGradient id="begPetal" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ff80ab" />
          <stop offset="100%" stopColor="#d81b60" />
        </linearGradient>
      </defs>
      <path d="M 50 96 C 45 68 35 48 25 35" stroke="#795548" strokeWidth="4.5" fill="none" strokeLinecap="round" />
      <path d="M 50 96 C 52 65 65 48 75 38" stroke="#795548" strokeWidth="3.5" fill="none" strokeLinecap="round" />
      <path d="M 50 96 Q 50 50 50 25" stroke="#795548" strokeWidth="3" fill="none" strokeLinecap="round" />

      <motion.g style={{ transformOrigin: '25px 35px' }} animate={{ rotate: [-6, 2, -6] }} transition={{ duration: 4, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }}>
        <path d="M 25 35 C 2 25 -5 45 10 60 C 25 72 25 50 25 35 Z" fill="url(#begLeafAdult)" stroke={leafEdge} strokeWidth="1.8" />
        <path d="M 25 35 Q 12 45 10 60" stroke={leafHi} strokeWidth="0.8" fill="none" opacity="0.35" />
        <path d="M 22 42 Q 10 40 8 41" stroke={leafHi} strokeWidth="0.6" fill="none" opacity="0.3" />
      </motion.g>

      <motion.g style={{ transformOrigin: '75px 38px' }} animate={{ rotate: [6, -2, 6] }} transition={{ duration: 3.8, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut', delay: 0.2 }}>
        <path d="M 75 38 C 98 28 105 48 90 63 C 75 75 75 53 75 38 Z" fill="url(#begLeafAdult)" stroke={leafEdge} strokeWidth="1.8" />
        <path d="M 75 38 Q 88 48 90 63" stroke={leafHi} strokeWidth="0.8" fill="none" opacity="0.35" />
      </motion.g>

      <motion.g style={{ transformOrigin: '50px 65px' }} animate={{ scale: [1, 1.03, 1] }} transition={{ duration: 4.5, repeat: Infinity }}>
        <path d="M 50 65 C 32 50 68 50 50 65 Z" fill="url(#begLeafAdult)" stroke={leafEdge} strokeWidth="1.5" />
      </motion.g>

      <motion.g style={{ transformOrigin: '38px 60px' }} animate={{ rotate: [-4, 4, -4] }} transition={{ duration: 3.5, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut', delay: 0.5 }}>
        <path d="M 38 60 C 22 50 18 68 30 75 Z" fill="url(#begLeafAdult)" stroke={leafEdge} strokeWidth="1.5" />
      </motion.g>

      <motion.g style={{ transformOrigin: '62px 60px' }} animate={{ rotate: [4, -4, 4] }} transition={{ duration: 3.3, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut', delay: 0.7 }}>
        <path d="M 62 60 C 78 50 82 68 70 75 Z" fill="url(#begLeafAdult)" stroke={leafEdge} strokeWidth="1.5" />
      </motion.g>

      <motion.g style={{ transformOrigin: '50px 25px' }} animate={{ y: [-1.5, 1.5, -1.5], scale: [1, 1.05, 1] }} transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}>
        <path d="M 50 25 Q 40 12 50 8 Q 60 12 50 25 Z" fill="url(#begPetal)" stroke="#1a120b" strokeWidth="1.2" />
        <path d="M 50 25 Q 37 25 39 16 Q 50 20 50 25 Z" fill="url(#begPetal)" stroke="#1a120b" strokeWidth="1.2" />
        <path d="M 50 25 Q 63 25 61 16 Q 50 20 50 25 Z" fill="url(#begPetal)" stroke="#1a120b" strokeWidth="1.2" />
        <path d="M 50 25 Q 40 38 50 33 Q 60 38 50 25 Z" fill="url(#begPetal)" stroke="#1a120b" strokeWidth="1.2" />
        <circle cx="50" cy="22" r="3.5" fill="#ffd54f" stroke="#1a120b" strokeWidth="0.8" />
      </motion.g>

      <motion.g style={{ transformOrigin: '25px 35px' }} animate={{ y: [1, -2, 1] }} transition={{ duration: 3.3, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}>
        <circle cx="25" cy="30" r="7" fill="url(#begPetal)" stroke="#1a120b" strokeWidth="1" />
        <circle cx="25" cy="30" r="2.5" fill="#ffd54f" stroke="#1a120b" strokeWidth="0.7" />
      </motion.g>

      <motion.g style={{ transformOrigin: '75px 38px' }} animate={{ y: [-1, 2, -1] }} transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}>
        <circle cx="75" cy="32" r="6" fill="url(#begPetal)" stroke="#1a120b" strokeWidth="1" />
        <circle cx="75" cy="32" r="2" fill="#ffd54f" stroke="#1a120b" strokeWidth="0.7" />
      </motion.g>
    </svg>
  );
};

// ─── TAIOBA SPRITE ───
const TaiobaSprite = ({ growth, isThirsty }: { growth: number; isThirsty: boolean }) => {
  const leafColor = isThirsty ? '#7cb342' : '#388e3c';
  const leafDark = isThirsty ? '#689f38' : '#1b5e20';
  const leafHi = isThirsty ? '#d4e157' : '#a5d6a7';

  if (growth < 55) {
    return (
      <svg viewBox="0 0 80 80" width="80" height="80">
        <defs>
          <linearGradient id="taioLeafYoung" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={leafColor} />
            <stop offset="100%" stopColor={leafDark} />
          </linearGradient>
        </defs>
        <path d="M 40 76 L 40 50" stroke="#7cb342" strokeWidth="4.5" strokeLinecap="round" />
        <motion.g style={{ transformOrigin: '40px 50px' }} animate={{ rotate: [-8, 8, -8] }} transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', repeatType: 'mirror' }}>
          <path d="M 40 50 C 20 40 25 15 40 34 C 55 15 60 40 40 50 Z" fill="url(#taioLeafYoung)" stroke="#1b5e20" strokeWidth="1.8" />
          <path d="M 40 50 L 40 34" stroke={leafHi} strokeWidth="1.2" opacity="0.6" />
        </motion.g>
      </svg>
    );
  }

  if (growth < 85) {
    return (
      <svg viewBox="0 0 90 90" width="85" height="85">
        <defs>
          <linearGradient id="taioLeafMed" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={leafColor} />
            <stop offset="100%" stopColor={leafDark} />
          </linearGradient>
        </defs>
        <path d="M 45 88 Q 38 60 25 50" stroke="#81c784" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M 45 88 Q 52 58 65 48" stroke="#81c784" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        
        <motion.g style={{ transformOrigin: '25px 50px' }} animate={{ rotate: [-6, 3, -6] }} transition={{ duration: 5, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }}>
          <path d="M 25 50 C 0 35 10 10 25 30 C 40 10 50 35 25 50 Z" fill="url(#taioLeafMed)" stroke="#1a5e20" strokeWidth="1.8" />
          <path d="M 25 50 L 25 30" stroke={leafHi} strokeWidth="1.2" opacity="0.6" />
        </motion.g>
        
        <motion.g style={{ transformOrigin: '65px 48px' }} animate={{ rotate: [6, -3, 6] }} transition={{ duration: 4.8, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut', delay: 0.35 }}>
          <path d="M 65 48 C 45 33 55 8 65 28 C 75 8 85 33 65 48 Z" fill="url(#taioLeafMed)" stroke="#1a5e20" strokeWidth="1.8" />
          <path d="M 65 48 L 65 28" stroke={leafHi} strokeWidth="1.2" opacity="0.6" />
        </motion.g>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 100 100" width="98" height="98">
      <defs>
        <linearGradient id="taioLeafAdult" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={leafColor} />
          <stop offset="80%" stopColor={leafDark} />
          <stop offset="100%" stopColor="#0a2a0a" />
        </linearGradient>
      </defs>
      <path d="M 50 96 Q 44 65 30 45" stroke="#81c784" strokeWidth="5.5" strokeLinecap="round" fill="none" />
      <path d="M 50 96 Q 56 62 70 42" stroke="#81c784" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      <path d="M 50 96 Q 50 55 50 35" stroke="#81c784" strokeWidth="4" strokeLinecap="round" fill="none" />

      {/* Left Huge Elephant Ear Leaf */}
      <motion.g style={{ transformOrigin: '30px 45px' }} animate={{ rotate: [-4, 2, -4], y: [-2, 2, -2] }} transition={{ duration: 6, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }}>
        <path d="M 30 45 C -15 25 0 -10 30 20 C 60 -10 75 25 30 45 Z" fill="url(#taioLeafAdult)" stroke="#113f11" strokeWidth="2.2" />
        <path d="M 30 45 L 30 20" stroke={leafHi} strokeWidth="1.8" opacity="0.75" />
        {/* Veins */}
        <path d="M 30 38 Q 15 32 8 33" stroke={leafHi} strokeWidth="1" opacity="0.5" fill="none" />
        <path d="M 30 38 Q 45 32 52 33" stroke={leafHi} strokeWidth="1" opacity="0.5" fill="none" />
        <path d="M 30 28 Q 10 20 5 18" stroke={leafHi} strokeWidth="1" opacity="0.5" fill="none" />
        <path d="M 30 28 Q 50 20 55 18" stroke={leafHi} strokeWidth="1" opacity="0.5" fill="none" />
      </motion.g>

      {/* Right Huge Elephant Ear Leaf */}
      <motion.g style={{ transformOrigin: '70px 42px' }} animate={{ rotate: [4, -2, 4], y: [2, -2, 2] }} transition={{ duration: 5.6, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut', delay: 0.4 }}>
        <path d="M 70 42 C 25 22 40 -13 70 17 C 100 -13 115 22 70 42 Z" fill="url(#taioLeafAdult)" stroke="#113f11" strokeWidth="2.2" />
        <path d="M 70 42 L 70 17" stroke={leafHi} strokeWidth="1.8" opacity="0.75" />
        <path d="M 70 35 Q 55 29 48 30" stroke={leafHi} strokeWidth="1" opacity="0.5" fill="none" />
        <path d="M 70 35 Q 85 29 92 30" stroke={leafHi} strokeWidth="1" opacity="0.5" fill="none" />
      </motion.g>

      {/* Top Giant Leaf */}
      <motion.g style={{ transformOrigin: '50px 35px' }} animate={{ scaleY: [1, 1.04, 1], rotate: [-2, 2, -2] }} transition={{ duration: 6.2, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut', delay: 0.8 }}>
        <path d="M 50 35 C 10 15 25 -20 50 10 C 75 -20 90 15 50 35 Z" fill="url(#taioLeafAdult)" stroke="#113f11" strokeWidth="2.2" />
        <path d="M 50 35 L 50 10" stroke={leafHi} strokeWidth="1.8" opacity="0.75" />
      </motion.g>
    </svg>
  );
};

// ─── ORA-PRO-NÓBIS SPRITE ───
const OraProNobisSprite = ({ growth, isThirsty }: { growth: number; isThirsty: boolean }) => {
  const leafCol = isThirsty ? '#aed581' : '#4caf50';
  const leafDark = isThirsty ? '#7cb342' : '#2e7d32';

  if (growth < 55) {
    return (
      <svg viewBox="0 0 80 80" width="80" height="80">
        <path d="M 40 78 Q 39 50 40 32" stroke="#5d4037" strokeWidth="3" fill="none" strokeLinecap="round" />
        {/* Thorns */}
        <line x1="39" y1="56" x2="33" y2="53" stroke="#4e342e" strokeWidth="1.5" />
        <line x1="41" y1="46" x2="47" y2="43" stroke="#4e342e" strokeWidth="1.5" />
        {/* Pointed Leaves */}
        <motion.g style={{ transformOrigin: '40px 54px' }} animate={{ rotate: [-10, 5, -10] }} transition={{ duration: 3, repeat: Infinity, repeatType: 'mirror' }}>
          <path d="M 40 54 Q 22 45 15 48 Q 23 35 40 46 Z" fill={leafCol} stroke={leafDark} strokeWidth="1" />
        </motion.g>
        <motion.g style={{ transformOrigin: '40px 42px' }} animate={{ rotate: [10, -5, 10] }} transition={{ duration: 2.8, repeat: Infinity, repeatType: 'mirror', delay: 0.35 }}>
          <path d="M 40 42 Q 58 33 65 36 Q 57 23 40 34 Z" fill={leafCol} stroke={leafDark} strokeWidth="1" />
        </motion.g>
      </svg>
    );
  }

  if (growth < 85) {
    return (
      <svg viewBox="0 0 90 90" width="85" height="85">
        <defs>
          <linearGradient id="opnGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={leafCol} />
            <stop offset="100%" stopColor={leafDark} />
          </linearGradient>
        </defs>
        <path d="M 45 88 Q 38 60 28 42" stroke="#4e342e" strokeWidth="3.5" fill="none" />
        <path d="M 45 88 Q 52 55 62 38" stroke="#4e342e" strokeWidth="3" fill="none" />
        {/* Leaves */}
        <motion.g style={{ transformOrigin: '28px 42px' }} animate={{ rotate: [-8, 6, -8] }} transition={{ duration: 3.4, repeat: Infinity, repeatType: 'mirror' }}>
          <path d="M 28 42 Q 10 32 3 36 Q 10 20 28 32 Z" fill="url(#opnGrad)" stroke={leafDark} strokeWidth="1" />
        </motion.g>
        <motion.g style={{ transformOrigin: '62px 38px' }} animate={{ rotate: [8, -6, 8] }} transition={{ duration: 3.1, repeat: Infinity, repeatType: 'mirror', delay: 0.4 }}>
          <path d="M 62 38 Q 80 28 87 32 Q 80 16 62 28 Z" fill="url(#opnGrad)" stroke={leafDark} strokeWidth="1" />
        </motion.g>
        {/* Thorns */}
        <line x1="43" y1="62" x2="49" y2="60" stroke="#4e342e" strokeWidth="1.5" />
        <line x1="39" y1="52" x2="33" y2="49" stroke="#4e342e" strokeWidth="1.5" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 100 100" width="94" height="94">
      <defs>
        <linearGradient id="opnLeaf" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={leafCol} />
          <stop offset="80%" stopColor={leafDark} />
          <stop offset="100%" stopColor="#1b3f11" />
        </linearGradient>
      </defs>
      {/* Branches */}
      <path d="M 50 96 C 45 68 32 50 20 38" stroke="#5d4037" strokeWidth="4.5" fill="none" strokeLinecap="round" />
      <path d="M 50 96 C 53 65 68 48 80 34" stroke="#5d4037" strokeWidth="3.5" fill="none" strokeLinecap="round" />
      <path d="M 50 96 Q 50 50 50 25" stroke="#5d4037" strokeWidth="3" fill="none" strokeLinecap="round" />

      {/* Thorns */}
      <line x1="48" y1="78" x2="41" y2="76" stroke="#4e342e" strokeWidth="1.8" />
      <line x1="52" y1="68" x2="59" y2="66" stroke="#4e342e" strokeWidth="1.8" />
      <line x1="45" y1="54" x2="38" y2="52" stroke="#4e342e" strokeWidth="1.8" />
      <line x1="55" y1="46" x2="62" y2="44" stroke="#4e342e" strokeWidth="1.8" />

      {/* Lanceolate pointed leaves */}
      <motion.g style={{ transformOrigin: '20px 38px' }} animate={{ rotate: [-6, 3, -6] }} transition={{ duration: 4.2, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }}>
        <path d="M 20 38 Q -2 28 -10 32 Q -2 12 20 26 Z" fill="url(#opnLeaf)" stroke="#113009" strokeWidth="1.5" />
        <line x1="20" y1="38" x2="-2" y2="28" stroke="#c8e6c9" strokeWidth="0.8" opacity="0.4" />
      </motion.g>

      <motion.g style={{ transformOrigin: '80px 34px' }} animate={{ rotate: [6, -3, 6] }} transition={{ duration: 3.9, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut', delay: 0.35 }}>
        <path d="M 80 34 Q 102 24 110 28 Q 102 8 80 22 Z" fill="url(#opnLeaf)" stroke="#113009" strokeWidth="1.5" />
        <line x1="80" y1="34" x2="102" y2="24" stroke="#c8e6c9" strokeWidth="0.8" opacity="0.4" />
      </motion.g>

      <motion.g style={{ transformOrigin: '50px 25px' }} animate={{ rotate: [-4, 4, -4] }} transition={{ duration: 4.5, repeat: Infinity, repeatType: 'mirror', delay: 0.75 }}>
        <path d="M 50 25 Q 32 10 30 0 Q 45 5 50 18 Z" fill="url(#opnLeaf)" stroke="#113009" strokeWidth="1.2" />
      </motion.g>

      {/* Flowers Star-shaped (Ora-pro-nóbis blooming) */}
      <motion.g style={{ transformOrigin: '50px 25px' }} animate={{ scale: [1, 1.06, 1], y: [-1, 1, -1] }} transition={{ duration: 3.5, repeat: Infinity }}>
        {/* White star petals */}
        {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
          <path
            key={i}
            d="M 50 25 Q 47 11 50 8 Q 53 11 50 25"
            fill="#ffffff"
            stroke="#e0e0e0"
            strokeWidth="0.7"
            transform={`rotate(${angle} 50 25)`}
          />
        ))}
        {/* Orange-yellow core */}
        <circle cx="50" cy="25" r="4.5" fill="#e65100" />
        <circle cx="50" cy="25" r="2.8" fill="#ffd54f" />
      </motion.g>
    </svg>
  );
};

// ─── PEIXINHO-DA-HORTA SPRITE ───
const PeixinhoSprite = ({ growth, isThirsty }: { growth: number; isThirsty: boolean }) => {
  const baseCol = isThirsty ? '#90a4ae' : '#cfd8dc';
  const strokeCol = isThirsty ? '#78909c' : '#eceff1';

  if (growth < 85) {
    return (
      <svg viewBox="0 0 80 80" width="80" height="80">
        <path d="M 40 76 L 40 50" stroke="#78909c" strokeWidth="3" strokeLinecap="round" />
        {/* 3 Silvery Fuzzy Leaves */}
        <motion.g style={{ transformOrigin: '40px 50px' }} animate={{ rotate: [-10, 4, -10] }} transition={{ duration: 3.5, repeat: Infinity, repeatType: 'mirror' }}>
          <path d="M 40 50 Q 20 30 15 35 Q 25 15 40 45 Z" fill={baseCol} stroke="#546e7a" strokeWidth="1.5" />
          <path d="M 40 48 Q 28 32 21 33" stroke={strokeCol} strokeWidth="1.2" fill="none" />
        </motion.g>
        <motion.g style={{ transformOrigin: '40px 50px' }} animate={{ rotate: [10, -4, 10] }} transition={{ duration: 3.2, repeat: Infinity, repeatType: 'mirror', delay: 0.3 }}>
          <path d="M 40 50 Q 60 30 65 35 Q 55 15 40 45 Z" fill={baseCol} stroke="#546e7a" strokeWidth="1.5" />
          <path d="M 40 48 Q 52 32 59 33" stroke={strokeCol} strokeWidth="1.2" fill="none" />
        </motion.g>
        <circle cx="40" cy="38" r="6" fill={strokeCol} opacity="0.8" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 100 100" width="94" height="94">
      <defs>
        <linearGradient id="peixGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#eceff1" />
          <stop offset="60%" stopColor="#b0bec5" />
          <stop offset="100%" stopColor="#607d8b" />
        </linearGradient>
      </defs>
      <path d="M 50 96 L 50 60" stroke="#78909c" strokeWidth="4.5" fill="none" />

      {/* Fuzzy Leaves Rosette (Velvety highlights) */}
      {[-35, -15, 0, 15, 35].map((rot, i) => (
        <motion.g
          key={i}
          style={{ transformOrigin: '50px 65px' }}
          animate={{ rotate: [rot, rot + 2.5, rot] }}
          transition={{ duration: 4, delay: i * 0.25, repeat: Infinity }}
        >
          <path
            d="M 50 65 C 20 30 30 10 50 15 C 70 10 80 30 50 65 Z"
            fill="url(#peixGrad)"
            stroke="#455a64"
            strokeWidth="2"
            transform={`rotate(${rot} 50 65)`}
          />
          {/* Velvety highlight ribs */}
          <path
            d="M 50 60 Q 42 35 44 20"
            stroke="#ffffff"
            strokeWidth="1.2"
            fill="none"
            opacity="0.75"
            transform={`rotate(${rot} 50 65)`}
          />
          <path
            d="M 50 60 Q 58 35 56 20"
            stroke="#ffffff"
            strokeWidth="0.8"
            fill="none"
            opacity="0.5"
            transform={`rotate(${rot} 50 65)`}
          />
        </motion.g>
      ))}
    </svg>
  );
};

// ─── CAPUCHINHA SPRITE ───
const CapuchinhaSprite = ({ growth, isThirsty }: { growth: number; isThirsty: boolean }) => {
  const leafCol = isThirsty ? '#8d9b6a' : '#81c784';
  const leafDark = isThirsty ? '#5d683d' : '#2e7d32';

  if (growth < 85) {
    return (
      <svg viewBox="0 0 80 80" width="80" height="80">
        <path d="M 40 76 Q 37 55 40 42" stroke="#5d4037" strokeWidth="2.5" fill="none" />
        {/* Round shield leaves */}
        <motion.g style={{ transformOrigin: '40px 42px' }} animate={{ scale: [1, 1.06, 1] }} transition={{ duration: 3, repeat: Infinity }}>
          <circle cx="40" cy="38" r="14" fill={leafCol} stroke={leafDark} strokeWidth="1.5" />
          {/* Radial veins */}
          {[0, 60, 120, 180, 240, 300].map((angle, i) => (
            <line
              key={i}
              x1="40"
              y1="38"
              x2={40 + 11 * Math.cos((angle * Math.PI) / 180)}
              y2={38 + 11 * Math.sin((angle * Math.PI) / 180)}
              stroke={leafDark}
              strokeWidth="0.7"
              opacity="0.5"
            />
          ))}
        </motion.g>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 100 100" width="94" height="94">
      <defs>
        <linearGradient id="capLeaf" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#a5d6a7" />
          <stop offset="50%" stopColor={leafCol} />
          <stop offset="100%" stopColor={leafDark} />
        </linearGradient>
        <linearGradient id="capFlor" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ffb74d" />
          <stop offset="100%" stopColor="#e65100" />
        </linearGradient>
      </defs>

      {/* Trailing stems */}
      <path d="M 50 96 C 42 78 30 65 25 50" stroke="#714f2e" strokeWidth="3" fill="none" />
      <path d="M 50 96 C 58 75 70 60 75 42" stroke="#714f2e" strokeWidth="2.5" fill="none" />

      {/* Shield-like peltate leaves */}
      {[[25, 50, 16], [75, 42, 18], [48, 62, 14]].map(([x, y, r], idx) => (
        <motion.g
          key={idx}
          style={{ transformOrigin: `${x}px ${y}px` }}
          animate={{ rotate: [-4, 4, -4] }}
          transition={{ duration: 4.5 + idx * 0.5, repeat: Infinity, repeatType: 'mirror' }}
        >
          <circle cx={x} cy={y} r={r} fill="url(#capLeaf)" stroke={leafDark} strokeWidth="1.8" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
            <line
              key={i}
              x1={x}
              y1={y}
              x2={x + (r - 3) * Math.cos((angle * Math.PI) / 180)}
              y2={y + (r - 3) * Math.sin((angle * Math.PI) / 180)}
              stroke="#ffffff"
              strokeWidth="0.8"
              opacity="0.4"
            />
          ))}
          <circle cx={x} cy={y} r="2.2" fill="#fff9c4" />
        </motion.g>
      ))}

      {/* Orange trumpet flowers */}
      <motion.g style={{ transformOrigin: '55px 35px' }} animate={{ y: [-1, 2, -1], rotate: [-5, 5, -5] }} transition={{ duration: 3.2, repeat: Infinity }}>
        {/* Flower petals */}
        <circle cx="55" cy="35" r="9" fill="url(#capFlor)" stroke="#1a120b" strokeWidth="1" />
        <circle cx="52" cy="32" r="3.5" fill="#ffeb3b" />
        <path d="M 55 35 L 43 23" stroke="#e65100" strokeWidth="2.5" strokeLinecap="round" />
      </motion.g>
    </svg>
  );
};

// ─── BELDROEGA SPRITE ───
const BeldroegaSprite = ({ growth, isThirsty }: { growth: number; isThirsty: boolean }) => {
  const stemCol = '#ad1457'; // reddish-purple succulent stems
  const leafCol = isThirsty ? '#9ccc65' : '#4caf50';

  if (growth < 85) {
    return (
      <svg viewBox="0 0 80 80" width="80" height="80">
        {/* Red succulent branching */}
        <path d="M 40 76 Q 38 60 25 52" stroke={stemCol} strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path d="M 40 76 Q 42 58 55 48" stroke={stemCol} strokeWidth="4" strokeLinecap="round" fill="none" />
        {/* Thick succulent leaves */}
        <circle cx="25" cy="52" r="6" fill={leafCol} stroke="#1b5e20" strokeWidth="1" />
        <circle cx="55" cy="48" r="6" fill={leafCol} stroke="#1b5e20" strokeWidth="1" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 100 100" width="94" height="94">
      {/* Low-lying sprawling succulent stems */}
      <path d="M 50 96 C 45 80 20 70 8 72" stroke={stemCol} strokeWidth="5.5" strokeLinecap="round" fill="none" />
      <path d="M 50 96 C 55 78 80 65 92 68" stroke={stemCol} strokeWidth="5" strokeLinecap="round" fill="none" />
      <path d="M 50 96 C 48 70 38 52 48 38" stroke={stemCol} strokeWidth="4" strokeLinecap="round" fill="none" />

      {/* Fleshy leaves at nodes */}
      {[[8, 72], [22, 73], [36, 75], [92, 68], [76, 70], [60, 72], [48, 38]].map(([x, y], i) => (
        <g key={i}>
          <motion.ellipse
            cx={x}
            cy={y - 5}
            rx="6.5"
            ry="4.5"
            fill={leafCol}
            stroke="#1b5e20"
            strokeWidth="1.5"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2.5 + (i % 2) * 0.5, repeat: Infinity }}
          />
        </g>
      ))}

      {/* Tiny yellow flowers */}
      {[[36, 70], [76, 65], [48, 32]].map(([x, y], i) => (
        <motion.g
          key={i}
          style={{ transformOrigin: `${x}px ${y}px` }}
          animate={{ scale: [0.9, 1.1, 0.9] }}
          transition={{ duration: 2, delay: i * 0.3, repeat: Infinity }}
        >
          <path d={`M ${x} ${y} L ${x - 3} ${y - 3} L ${x} ${y - 6} L ${x + 3} ${y - 3} Z`} fill="#fbc02d" stroke="#f57f17" strokeWidth="0.8" />
          <circle cx={x} cy={y - 3} r="1.5" fill="#fff59d" />
        </motion.g>
      ))}
    </svg>
  );
};

// ─── DENTE-DE-LEÃO / SERRALHA SPRITE ───
const DenteDeLeaoSprite = ({ growth, isThirsty }: { growth: number; isThirsty: boolean }) => {
  const leafCol = isThirsty ? '#7cb342' : '#558b2f';

  if (growth < 85) {
    return (
      <svg viewBox="0 0 80 80" width="80" height="80">
        {/* Rosette of jagged leaves */}
        <motion.g style={{ transformOrigin: '40px 76px' }} animate={{ rotate: [-3, 3, -3] }} transition={{ duration: 4, repeat: Infinity, repeatType: 'mirror' }}>
          {/* Jagged shape */}
          <path d="M 40 76 C 25 74 15 62 18 45 L 30 55 L 26 35 L 40 76 Z" fill={leafCol} stroke="#33691e" strokeWidth="1.2" />
          <path d="M 40 76 C 55 74 65 62 62 45 L 50 55 L 54 35 L 40 76 Z" fill={leafCol} stroke="#33691e" strokeWidth="1.2" />
        </motion.g>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 100 100" width="94" height="94">
      {/* Rosette baseline jagged leaves */}
      {[-45, -20, 0, 20, 45].map((rot, i) => (
        <path
          key={i}
          d="M 50 96 C 25 90 28 65 30 45 L 44 65 L 40 38 L 50 96 Z"
          fill={leafCol}
          stroke="#1b5e20"
          strokeWidth="1.5"
          transform={`rotate(${rot} 50 96)`}
          opacity="0.9"
        />
      ))}

      {/* Flower stems */}
      <path d="M 50 96 Q 38 60 40 30" stroke="#7cb342" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M 50 96 Q 58 64 65 24" stroke="#7cb342" strokeWidth="2" fill="none" strokeLinecap="round" />

      {/* Yellow dandelion bloom */}
      <motion.g style={{ transformOrigin: '40px 30px' }} animate={{ y: [-1, 1, -1] }} transition={{ duration: 2.8, repeat: Infinity }}>
        <circle cx="40" cy="30" r="11" fill="#fbc02d" stroke="#f57f17" strokeWidth="1" />
        <circle cx="40" cy="30" r="8" fill="#ffd54f" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
          <line
            key={i}
            x1="40"
            y1="30"
            x2={40 + 13 * Math.cos((angle * Math.PI) / 180)}
            y2={30 + 13 * Math.sin((angle * Math.PI) / 180)}
            stroke="#ffeb3b"
            strokeWidth="1.2"
          />
        ))}
      </motion.g>

      {/* White Puffball head (Dente de leao seed head) */}
      <motion.g style={{ transformOrigin: '65px 24px' }} animate={{ scale: [1, 1.05, 1] }} transition={{ duration: 3.5, repeat: Infinity }}>
        <circle cx="65" cy="24" r="10" fill="#f5f5f5" stroke="#e0e0e0" strokeWidth="1.2" opacity="0.8" />
        <circle cx="65" cy="24" r="3" fill="#8d6e63" />
        {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle, i) => (
          <line
            key={i}
            x1="65"
            y1="24"
            x2={65 + 9.5 * Math.cos((angle * Math.PI) / 180)}
            y2={24 + 9.5 * Math.sin((angle * Math.PI) / 180)}
            stroke="#ffffff"
            strokeWidth="0.6"
            opacity="0.9"
          />
        ))}
      </motion.g>
    </svg>
  );
};

// ─── GENERAL FALLBACK SPRITE ───
const GenericPancSprite = ({ growth, isThirsty }: { growth: number; isThirsty: boolean }) => {
  const leafCol = isThirsty ? '#9ccc65' : '#43a047';
  const leafDark = isThirsty ? '#7cb342' : '#2e7d32';

  if (growth < 55) {
    return (
      <svg viewBox="0 0 60 80" width="70" height="70">
        <path d="M 30 76 Q 29 55 30 40" stroke="#795548" strokeWidth="3" fill="none" />
        <motion.g style={{ transformOrigin: '30px 52px' }} animate={{ rotate: [-10, 5, -10] }} transition={{ duration: 3, repeat: Infinity, repeatType: 'mirror' }}>
          <path d="M 30 52 C 12 42 16 58 24 64 Z" fill={leafCol} stroke={leafDark} strokeWidth="1" />
        </motion.g>
        <motion.g style={{ transformOrigin: '30px 45px' }} animate={{ rotate: [10, -5, 10] }} transition={{ duration: 2.8, repeat: Infinity, repeatType: 'mirror', delay: 0.3 }}>
          <path d="M 30 45 C 48 35 44 51 36 57 Z" fill={leafCol} stroke={leafDark} strokeWidth="1" />
        </motion.g>
      </svg>
    );
  }

  if (growth < 85) {
    return (
      <svg viewBox="0 0 80 80" width="80" height="80">
        <defs>
          <linearGradient id="genGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={leafCol} />
            <stop offset="100%" stopColor={leafDark} />
          </linearGradient>
        </defs>
        <path d="M 40 78 Q 35 55 25 42" stroke="#795548" strokeWidth="3.5" fill="none" />
        <path d="M 40 78 Q 45 52 55 38" stroke="#795548" strokeWidth="3" fill="none" />
        
        <motion.g style={{ transformOrigin: '25px 42px' }} animate={{ rotate: [-6, 6, -6] }} transition={{ duration: 3.4, repeat: Infinity, repeatType: 'mirror' }}>
          <path d="M 25 42 C 5 30 8 48 18 54 Z" fill="url(#genGrad)" stroke={leafDark} strokeWidth="1.2" />
        </motion.g>
        <motion.g style={{ transformOrigin: '55px 38px' }} animate={{ rotate: [8, -4, 8] }} transition={{ duration: 3.1, repeat: Infinity, repeatType: 'mirror', delay: 0.3 }}>
          <path d="M 55 38 C 75 26 72 44 62 50 Z" fill="url(#genGrad)" stroke={leafDark} strokeWidth="1.2" />
        </motion.g>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 100 100" width="94" height="94">
      <defs>
        <linearGradient id="genLeaf" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#a5d6a7" />
          <stop offset="60%" stopColor={leafCol} />
          <stop offset="100%" stopColor={leafDark} />
        </linearGradient>
      </defs>
      <path d="M 50 96 C 45 72 32 50 20 38" stroke="#795548" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M 50 96 C 53 65 68 48 80 34" stroke="#795548" strokeWidth="3.5" fill="none" strokeLinecap="round" />
      <path d="M 50 96 Q 50 50 50 25" stroke="#795548" strokeWidth="3" fill="none" strokeLinecap="round" />

      {/* Bushy leaves fallback */}
      <motion.g style={{ transformOrigin: '20px 38px' }} animate={{ rotate: [-5, 2, -5] }} transition={{ duration: 4.2, repeat: Infinity, repeatType: 'mirror' }}>
        <path d="M 20 38 C -5 22 -8 44 10 52 Z" fill="url(#genLeaf)" stroke={leafDark} strokeWidth="1.5" />
        <path d="M 20 38 Q 8 32 10 52" stroke="#e8f5e9" strokeWidth="0.7" fill="none" opacity="0.3" />
      </motion.g>

      <motion.g style={{ transformOrigin: '80px 34px' }} animate={{ rotate: [5, -2, 5] }} transition={{ duration: 3.9, repeat: Infinity, repeatType: 'mirror', delay: 0.35 }}>
        <path d="M 80 34 C 105 18 108 40 90 48 Z" fill="url(#genLeaf)" stroke={leafDark} strokeWidth="1.5" />
      </motion.g>

      <motion.g style={{ transformOrigin: '50px 25px' }} animate={{ rotate: [-3, 3, -3] }} transition={{ duration: 4.5, repeat: Infinity, repeatType: 'mirror', delay: 0.7 }}>
        <path d="M 50 25 C 32 10 68 10 50 25 Z" fill="url(#genLeaf)" stroke={leafDark} strokeWidth="1.2" />
      </motion.g>

      {/* Little blooming white flowers to suggest high growth maturity */}
      <circle cx="50" cy="12" r="3" fill="#ffffff" stroke="#1a120b" strokeWidth="0.8" />
      <circle cx="50" cy="12" r="1" fill="#ffeb3b" />

      <circle cx="28" cy="24" r="2.5" fill="#ffffff" stroke="#1a120b" strokeWidth="0.8" />
      <circle cx="28" cy="24" r="0.8" fill="#ffeb3b" />
    </svg>
  );
};


// ─── STAGE SELECTOR WRAPPER ───
const PancPlantSprite = ({ pancId, growth, isThirsty }: { pancId: string; growth: number; isThirsty: boolean }) => {
  const leafColor = isThirsty ? '#aed581' : '#4caf50';
  const leafLight = isThirsty ? '#d4e157' : '#81c784';

  // ── SEED STAGE (0-10%): just soil with a tiny seed cracking open ──
  if (growth < 10) {
    return (
      <svg viewBox="0 0 60 50" width="60" height="50">
        <defs>
          <linearGradient id="seedGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8d6e63" />
            <stop offset="100%" stopColor="#5d4037" />
          </linearGradient>
        </defs>
        {/* seed body */}
        <motion.g
          style={{ transformOrigin: '30px 34px' }}
          animate={{ y: [0, -2, 0], rotate: [-3, 3, -3] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ellipse cx="30" cy="34" rx="6" ry="4.5" fill="url(#seedGrad)" stroke="#3e2723" strokeWidth="1.5" />
          {/* crack line */}
          <motion.path
            d="M 28 32 Q 30 30 32 32"
            stroke="#a5d6a7"
            strokeWidth="1.2"
            fill="none"
            strokeLinecap="round"
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          />
          {/* tiny green nub emerging */}
          <motion.path
            d="M 30 30 Q 29 26 30 24"
            stroke="#66bb6a"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
            animate={{ pathLength: [0.2, 1, 0.2], opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.g>
        {/* soil particles */}
        <circle cx="22" cy="40" r="2" fill="#4e342e" opacity="0.5" />
        <circle cx="38" cy="42" r="1.5" fill="#5d4037" opacity="0.4" />
        <circle cx="30" cy="44" r="1.8" fill="#4e342e" opacity="0.3" />
      </svg>
    );
  }

  // ── SPROUT STAGE (10-25%): cotyledons emerging ──
  if (growth < 25) {
    let seedlingLeafColor = leafColor;
    let seedlingLeafLight = leafLight;
    if (pancId === 'begonia') {
      seedlingLeafColor = '#880e4f';
      seedlingLeafLight = '#d81b60';
    } else if (pancId === 'peixinho') {
      seedlingLeafColor = '#b0bec5';
      seedlingLeafLight = '#eceff1';
    } else if (pancId === 'taioba') {
      seedlingLeafColor = '#2e7d32';
      seedlingLeafLight = '#4caf50';
    }

    return (
      <svg viewBox="0 0 60 80" width="70" height="70">
        <line x1="30" y1="78" x2="30" y2="52" stroke="#5d4037" strokeWidth="4" strokeLinecap="round" />
        <motion.g style={{ transformOrigin: '30px 58px' }} animate={{ rotate: [-12, -4, -12] }} transition={{ duration: 2.5, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }}>
          <path d="M 30 58 Q 15 48 9 52 Q 13 40 30 50 Z" fill={seedlingLeafColor} stroke="#1a120b" strokeWidth="1.5" />
          <path d="M 30 57 Q 18 50 12 53" stroke={seedlingLeafLight} strokeWidth="0.8" fill="none" opacity="0.7" />
        </motion.g>
        <motion.g style={{ transformOrigin: '30px 58px' }} animate={{ rotate: [12, 4, 12] }} transition={{ duration: 2.5, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut', delay: 0.3 }}>
          <path d="M 30 58 Q 45 48 51 52 Q 47 40 30 50 Z" fill={seedlingLeafColor} stroke="#1a120b" strokeWidth="1.5" />
          <path d="M 30 57 Q 42 50 48 53" stroke={seedlingLeafLight} strokeWidth="0.8" fill="none" opacity="0.7" />
        </motion.g>
        <circle cx="30" cy="46" r="4.5" fill={seedlingLeafLight} stroke="#1a120b" strokeWidth="1.5" />
      </svg>
    );
  }

  // Choose species-specific sprite after sprout stage
  switch (pancId) {
    case 'begonia':
      return <BegoniaSprite growth={growth} isThirsty={isThirsty} />;
    case 'ora-pro-nobis':
      return <OraProNobisSprite growth={growth} isThirsty={isThirsty} />;
    case 'taioba':
    case 'capeba':
      return <TaiobaSprite growth={growth} isThirsty={isThirsty} />;
    case 'peixinho':
      return <PeixinhoSprite growth={growth} isThirsty={isThirsty} />;
    case 'capuchinha':
      return <CapuchinhaSprite growth={growth} isThirsty={isThirsty} />;
    case 'beldroega':
      return <BeldroegaSprite growth={growth} isThirsty={isThirsty} />;
    case 'dente-de-leao':
    case 'serralha':
      return <DenteDeLeaoSprite growth={growth} isThirsty={isThirsty} />;
    default:
      return <GenericPancSprite growth={growth} isThirsty={isThirsty} />;
  }
};

// ─── 2. PREMIUM TERRACÕTA CLAY POT ───────────────────────────────────────────────

const MiniPot = ({ isThirsty, isWatering }: { isThirsty: boolean; isWatering: boolean }) => (
  <motion.div
    style={{ display: 'inline-block', originX: '50%', originY: '100%' }}
    animate={
      isWatering
        ? { x: [-3, 3, -2, 2, 0], scaleY: [1, 0.93, 1.05, 0.98, 1] }
        : { scaleX: [1, 1.006, 1], scaleY: [1, 0.997, 1] }
    }
    transition={
      isWatering
        ? { duration: 0.6, ease: [0.36, 0.07, 0.19, 0.97] }
        : { duration: 5.5, repeat: Infinity, ease: 'easeInOut', repeatType: 'mirror' }
    }
  >
    <svg viewBox="0 0 90 70" width="100" height="75">
      {/* Contact ground shadow */}
      <ellipse cx="45" cy="64" rx="25" ry="4" fill="rgba(0,0,0,0.22)" />
      
      <defs>
        <linearGradient id="clayGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#e57c4c" />
          <stop offset="30%" stopColor="#d46b3b" />
          <stop offset="70%" stopColor="#b24f21" />
          <stop offset="100%" stopColor="#8d370f" />
        </linearGradient>
      </defs>

      {/* Main pot body */}
      <path 
        d="M 16 26 L 22 58 Q 23 63 29 63 L 61 63 Q 67 63 68 58 L 74 26 Z" 
        fill="url(#clayGradient)" 
        stroke="#1a120b" 
        strokeWidth="3.5" 
        strokeLinejoin="round"
      />

      {/* Back rim inside shadow */}
      <ellipse cx="45" cy="26" rx="27" ry="6" fill="#1b0c03" />

      {/* Soil (animated hydration shade) */}
      <motion.ellipse 
        cx="45" 
        cy="26" 
        rx="26" 
        ry="5"
        animate={{ fill: isThirsty ? '#8d6d60' : '#3e2723' }}
        transition={{ duration: 1.5 }}
        stroke="#1a120b" 
        strokeWidth="1.5"
      />

      {/* Rim Lip */}
      <rect 
        x="10" 
        y="17" 
        width="70" 
        height="11" 
        rx="4.5" 
        fill="#e57c4c" 
        stroke="#1a120b" 
        strokeWidth="3.5" 
      />
      
      {/* Rim highlights and shades */}
      <rect x="13" y="19.5" width="64" height="2.5" rx="1" fill="rgba(255,255,255,0.28)" />
      <path d="M 16 28 Q 45 32 74 28" stroke="rgba(0,0,0,0.24)" strokeWidth="3" fill="none" />
      <path d="M 21 30 L 26 56" stroke="rgba(255,255,255,0.18)" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      <path d="M 69 30 L 64 56" stroke="rgba(0,0,0,0.18)" strokeWidth="4.5" strokeLinecap="round" fill="none" />

      {/* Retro moss patch on left edge */}
      <path d="M 21 52 Q 24 53 23 58 Q 21 62 25 62" stroke="#4caf50" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.85" />
    </svg>
  </motion.div>
);

// ─── STAT BAR ───
const StatBar = ({
  label, value, color, icon,
}: {
  label: string;
  value: number;
  color: string;
  icon: React.ReactNode;
}) => (
  <div>
    <div className="flex items-center justify-between mb-1.5">
      <div className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest text-ink/60">
        {icon}
        {label}
      </div>
      <span className="text-[11px] font-black text-ink tabular-nums">{Math.round(value)}%</span>
    </div>
    <div className="h-3 border-2 border-ink bg-white relative overflow-hidden">
      <motion.div
        className={`h-full ${color}`}
        initial={{ width: 0 }}
        animate={{ width: `${Math.min(100, Math.max(0, value))}%` }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
      />
      {/* ticks */}
      {[25, 50, 75].map(t => (
        <div key={t} className="absolute top-0 bottom-0 w-px bg-ink/20" style={{ left: `${t}%` }} />
      ))}
    </div>
  </div>
);

// ─── WATERING EFFECT ───
const WateringRipple = ({ active }: { active: boolean }) => (
  <AnimatePresence>
    {active && (
      <motion.div
        className="absolute inset-0 pointer-events-none z-20 overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        {/* rain drops */}
        {[...Array(22)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute bg-blue-400/60"
            style={{
              width: '1.5px',
              height: `${10 + (i % 3) * 6}px`,
              left: `${(i * 4.7 + (i % 4)) % 96}%`,
              top: '-14px',
              borderRadius: '1px',
            }}
            animate={{ y: ['0px', '500px'], opacity: [0, 0.9, 0] }}
            transition={{
              duration: 0.55 + (i % 4) * 0.1,
              delay: (i * 0.055) % 1.5,
              repeat: Infinity,
              ease: 'linear',
            }}
          />
        ))}
        {/* contact splash waves */}
        {[0, 1, 2].map(i => (
          <motion.div
            key={i}
            className="absolute border-2 border-blue-400/50 rounded-full"
            style={{ bottom: 78, left: '50%', translateX: '-50%', width: 12, height: 5 }}
            initial={{ scaleX: 0.3, scaleY: 0.3, opacity: 0.9 }}
            animate={{ scaleX: 4, scaleY: 2.5, opacity: 0 }}
            transition={{ duration: 0.7, delay: i * 0.22, repeat: Infinity, ease: 'easeOut' }}
          />
        ))}
      </motion.div>
    )}
  </AnimatePresence>
);

// ─── MAIN PLANT CONTAINER ───
export const HortaVirtualPlanta: React.FC<HortaPlantaProps> = ({
  planta,
  onUpdateFoto,
  onDelete,
  onRegar,
  onAddCompanion,
}) => {
  const [isWatering, setIsWatering] = useState(false);
  const [justWatered, setJustWatered] = useState(false);
  const [hovering, setHovering] = useState(false);

  const hoje = new Date(); hoje.setHours(0, 0, 0, 0);
  const plantio = new Date(planta.dataPlantio + 'T00:00:00');
  const diasPlantio = Math.floor(Math.abs(hoje.getTime() - plantio.getTime()) / 86400000);

  const ultimaRega = planta.dataUltimaRega
    ? new Date(planta.dataUltimaRega + 'T00:00:00')
    : plantio;
  const diasDesdeRega = Math.floor(Math.abs(hoje.getTime() - ultimaRega.getTime()) / 86400000);
  const freq = typeof planta.frequenciaRega === 'string'
    ? parseInt(planta.frequenciaRega) || 1
    : planta.frequenciaRega || 1;

  const isThirsty = diasDesdeRega >= freq;
  const growth = calcularGrowth(diasPlantio, planta.regasCount, planta.pancId, planta.sinergiaAtiva);
  const hydration = Math.max(0, Math.min(100, 100 - (diasDesdeRega / freq) * 100));

  const handleWater = () => {
    if (isWatering) return;
    setIsWatering(true);
    setJustWatered(false);
    setTimeout(() => {
      setIsWatering(false);
      setJustWatered(true);
      onRegar(planta.id);
      setTimeout(() => setJustWatered(false), 1200);
    }, 1600);
  };

  const formatDate = (dStr: string) => {
    const d = new Date(dStr + 'T00:00:00');
    return `${String(d.getDate()).padStart(2,'0')}/${String(d.getMonth()+1).padStart(2,'0')}`;
  };

  const hour = new Date().getHours();
  const isNight = hour < 6 || hour >= 19;
  const skyBg = isNight
    ? 'from-[#1a2a3a] to-[#0d1b2a]'
    : 'from-[#dceefb] via-[#e8f5e9] to-[#c8e6c9]';

  return (
    <div className="w-full h-full flex flex-col border-4 border-ink overflow-hidden bg-[#fef9f0] relative">

      {/* ── HEADER BAND ── */}
      <div className={`flex-none px-4 py-3 border-b-4 border-ink flex items-start justify-between gap-3 ${planta.sinergiaAtiva ? 'bg-yellow-900' : 'bg-ink'}`}>
        <div className="min-w-0">
          <h2 className={`font-black uppercase tracking-tight text-xl leading-tight truncate ${planta.sinergiaAtiva ? 'text-yellow-300' : 'text-white'}`}>
            {planta.nomePersonalizado || planta.nome}
          </h2>
          {planta.companheiraNome ? (
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="text-[9px] font-black uppercase tracking-widest text-emerald-400">Consórcio</span>
              <span className="text-[10px] font-bold text-white/80 truncate">{planta.companheiraNome}</span>
              {planta.sinergiaAtiva && <Star size={10} fill="currentColor" className="text-yellow-400 flex-shrink-0" />}
            </div>
          ) : (
            <p className="text-[9px] font-bold text-white/40 uppercase tracking-widest mt-0.5">
              {planta.nota || 'Plantio solo'}
            </p>
          )}
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          {planta.sinergiaAtiva && (
            <div className="flex items-center gap-1 bg-yellow-500/20 border border-yellow-400/40 px-2 py-1 text-[9px] font-black uppercase tracking-wider text-yellow-300">
              <Star size={9} fill="currentColor" /> +10 XP
            </div>
          )}
          <button
            onClick={() => onDelete(planta.id)}
            className="p-2 bg-red-500/15 text-red-400 hover:bg-red-500 hover:text-white border border-red-500/30 hover:border-red-500 transition-colors cursor-pointer"
            title="Remover planta"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      {/* ── PLANT PORTRAIT ── */}
      <div
        className={`flex-1 relative bg-gradient-to-b ${skyBg} border-b-4 border-ink overflow-hidden flex items-end justify-center pb-2`}
        style={{ minHeight: 0 }}
      >
        {/* ambient clouds */}
        {!isNight && (
          <motion.div
            className="absolute top-4 left-8 w-16 h-5 rounded-full bg-white/50"
            style={{ filter: 'blur(5px)' }}
            animate={{ x: [-8, 8, -8] }}
            transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          />
        )}

        {/* uploaded snapshot photo background */}
        {planta.fotoUrl && (
          <img
            src={planta.fotoUrl}
            alt={planta.nome}
            className="absolute inset-0 w-full h-full object-cover opacity-35"
          />
        )}

        {/* rain animation */}
        <WateringRipple active={isWatering} />

        {/* hydration bursts */}
        <AnimatePresence>
          {justWatered && (
            <motion.div className="absolute inset-0 pointer-events-none z-20">
              {[...Array(8)].map((_, i) => {
                const angle = (i / 8) * 360;
                const rad = (angle * Math.PI) / 180;
                return (
                  <motion.div
                    key={i}
                    className="absolute w-2.5 h-2.5 rounded-full"
                    style={{
                      bottom: '40%',
                      left: '50%',
                      background: i % 2 === 0 ? '#ffd700' : '#7fff00',
                    }}
                    initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                    animate={{ x: 40 * Math.cos(rad), y: 40 * Math.sin(rad), opacity: 0, scale: 0.2 }}
                    transition={{ duration: 0.65, delay: i * 0.04, ease: 'easeOut' }}
                  />
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>

        {/* plant in pot */}
        <div className="relative flex flex-col items-center z-10">
          {isThirsty && !isWatering && (
            <motion.div
              className="mb-2 px-3 py-1 bg-red-500 text-white text-[9px] font-black uppercase tracking-widest border-2 border-white shadow-[2px_2px_0px_rgba(0,0,0,1)]"
              animate={{ opacity: [1, 0.4, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              💧 Sede crítica
            </motion.div>
          )}

          {/* Plant Sprite selector with wind animation */}
          <motion.div
            style={{ originX: '50%', originY: '100%' }}
            animate={{
              rotate: isThirsty ? [-8, 8, -8] : [-2.5, 2.5, -2.5],
              y: justWatered ? [0, -16, 5, -8, 2, 0] : 0,
              scale: justWatered ? [1, 1.1, 0.95, 1.05, 1] : 1,
            }}
            transition={
              justWatered
                ? { duration: 0.75, ease: 'easeOut' }
                : { duration: isThirsty ? 1.8 : 4.5, repeat: Infinity, ease: 'easeInOut', repeatType: 'mirror' }
            }
          >
            <PancPlantSprite pancId={planta.pancId} growth={growth} isThirsty={isThirsty} />
          </motion.div>

          {/* Detailed pot */}
          <div className="mt-[-30px]">
            <MiniPot isThirsty={isThirsty} isWatering={isWatering} />
          </div>
        </div>

        {/* upload photo overlay */}
        <label
          className="absolute inset-0 cursor-pointer z-30 flex items-start justify-end p-3"
          onMouseEnter={() => setHovering(true)}
          onMouseLeave={() => setHovering(false)}
          title="Atualizar foto real"
        >
          <AnimatePresence>
            {hovering && (
              <motion.div
                className="flex items-center gap-1.5 bg-ink/80 text-white px-2 py-1 text-[9px] font-black uppercase tracking-widest border border-white/20"
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
              >
                <Camera size={11} /> Foto
              </motion.div>
            )}
          </AnimatePresence>
          <input
            type="file"
            accept="image/*"
            capture="environment"
            onChange={(e) => onUpdateFoto(planta.id, e)}
            className="hidden"
          />
        </label>

        {/* status chips */}
        <div className="absolute bottom-2 left-2 right-2 flex gap-2 justify-between pointer-events-none z-10">
          <div className="bg-ink/75 backdrop-blur-sm text-white px-2 py-1 text-[9px] font-black uppercase tracking-widest flex items-center gap-1">
            <Sprout size={9} className="text-neon-green" />
            Plantio {formatDate(planta.dataPlantio)}
          </div>
          <div className={`px-2 py-1 text-[9px] font-black uppercase tracking-widest flex items-center gap-1 ${isThirsty ? 'bg-red-500/80 text-white' : 'bg-blue-500/70 backdrop-blur-sm text-white'}`}>
            <Droplets size={9} />
            {diasDesdeRega === 0 ? 'Hoje' : `${diasDesdeRega}d atrás`}
          </div>
        </div>
      </div>

      {/* ── VITALS ── */}
      <div className="flex-none px-4 py-3 border-b-4 border-ink bg-[#fef9f0] space-y-2.5">
        <StatBar
          label="Crescimento"
          value={growth}
          color="bg-emerald-500"
          icon={<Sprout size={10} className="text-emerald-600" />}
        />
        <StatBar
          label="Hidratação"
          value={hydration}
          color={isThirsty ? 'bg-red-400' : 'bg-blue-400'}
          icon={<Droplets size={10} className={isThirsty ? 'text-red-500' : 'text-blue-500'} />}
        />
      </div>

      {/* ── ACTIONS ── */}
      <div className="flex-none px-4 pt-3 pb-4 space-y-2 bg-[#fef9f0]">
        <motion.button
          onClick={handleWater}
          disabled={isWatering || (!isThirsty && hydration > 80)}
          className={`w-full py-3.5 border-4 border-b-[6px] font-black uppercase tracking-widest flex items-center justify-center gap-2.5 text-base transition-all cursor-pointer
            ${isWatering
              ? 'bg-blue-600 border-blue-900 text-white translate-y-[2px] border-b-4 shadow-inner'
              : isThirsty
                ? 'bg-blue-500 hover:bg-blue-400 border-ink text-white active:translate-y-[2px] active:border-b-4 shadow-[0_6px_0px_rgba(0,0,0,1)]'
                : 'bg-[#e8f5e9] border-ink/30 text-ink/30 cursor-not-allowed'
            }`}
          whileTap={isThirsty && !isWatering ? { scale: 0.97 } : {}}
        >
          <motion.div
            animate={isThirsty && !isWatering ? { y: [-3, 3, -3] } : {}}
            transition={{ repeat: Infinity, duration: 0.9, ease: 'easeInOut' }}
          >
            <Droplets size={22} fill={isThirsty || isWatering ? 'white' : 'transparent'} />
          </motion.div>
          {isWatering ? 'Regando...' : isThirsty ? 'Regar Agora' : 'Planta Hidratada'}
        </motion.button>

        <div className="flex gap-2">
          {onAddCompanion && !planta.companheiraNome && (
            <button
              onClick={() => onAddCompanion(planta.id)}
              className="flex-1 py-2 border-2 border-ink text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-1.5 hover:bg-ink hover:text-white transition-colors cursor-pointer"
            >
              <Plus size={11} /> Consórcio
            </button>
          )}
          <div className="flex-1 py-2 border-2 border-ink/20 text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-1.5 text-ink/50 select-none">
            <Sprout size={10} />
            {diasPlantio} {diasPlantio === 1 ? 'dia' : 'dias'} de vida
          </div>
        </div>
      </div>
    </div>
  );
};
