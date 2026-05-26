import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Info, Droplets, Star } from 'lucide-react';
import { Planta } from './HortaVirtualPlanta';
import { calcularGrowth } from '../constants';

interface Horta2DProps {
  plantas: Planta[];
  onRegar: (id: number) => void;
}

// ─── Terracotta Pot ───────────────────────────────────────────────────────────

const PotSVG = ({
  isThirsty,
  isWatering,
  sinergiaAtiva,
  scale = 1,
}: {
  isThirsty: boolean;
  isWatering: boolean;
  sinergiaAtiva?: boolean;
  scale?: number;
}) => (
  <motion.div
    style={{ display: 'inline-block', originX: '50%', originY: '100%' }}
    animate={
      isWatering
        ? { x: [-5, 5, -4, 3, -1, 0], scaleY: [1, 0.90, 1.08, 0.96, 1.02, 1] }
        : { scaleX: [1, 1.007, 1], scaleY: [1, 0.996, 1] }
    }
    transition={
      isWatering
        ? { duration: 0.65, ease: [0.36, 0.07, 0.19, 0.97] }
        : { duration: 5.5, repeat: Infinity, ease: 'easeInOut', repeatType: 'mirror' }
    }
  >
    <svg viewBox="0 0 80 72" width={80 * scale} height={72 * scale}>
      {/* drop shadow */}
      <ellipse cx="40" cy="70" rx="24" ry="4.5" fill="rgba(0,0,0,0.22)" />

      {/* pot body */}
      <path
        d="M 14 27 Q 11 43 9 57 Q 9 64 18 67 L 62 67 Q 71 64 71 57 Q 69 43 66 27 Z"
        fill="#c0714a"
      />

      {/* right shadow */}
      <path
        d="M 54 27 Q 62 43 66 57 Q 67 63 62 67 L 63 67 Q 71 63 71 57 Q 69 43 66 27 Z"
        fill="rgba(0,0,0,0.19)"
      />

      {/* left highlight */}
      <path
        d="M 26 27 Q 17 43 13 57 Q 12 62 18 67 L 17 67 Q 9 63 9 57 Q 11 43 14 27 Z"
        fill="rgba(255,200,150,0.26)"
      />

      {/* horizontal texture band */}
      <path
        d="M 12 43 Q 40 45 68 43 L 68 47 Q 40 49 12 47 Z"
        fill="rgba(0,0,0,0.09)"
      />

      {/* second band */}
      <path
        d="M 10 56 Q 40 57.5 70 56 L 71 59 Q 40 60.5 9 59 Z"
        fill="rgba(0,0,0,0.06)"
      />

      {/* rim */}
      <rect x="6" y="18" width="68" height="12" rx="6" fill="#d4845a" />
      <rect x="6" y="18" width="68" height="5.5" rx="4.5" fill="rgba(255,255,255,0.23)" />
      <rect x="6" y="26" width="68" height="4" rx="3" fill="rgba(0,0,0,0.11)" />

      {/* soil surface */}
      <motion.ellipse
        cx="40" cy="22" rx="28" ry="6.5"
        animate={{ fill: isThirsty ? '#9e7b6e' : '#2a160a' }}
        transition={{ duration: 1.5, ease: 'easeOut' }}
      />

      {/* moisture sheen */}
      <AnimatePresence>
        {!isThirsty && (
          <motion.ellipse
            cx="35" cy="21" rx="10" ry="3"
            fill="rgba(120,210,255,0.32)"
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: [0.4, 1, 0.4], scaleX: 1 }}
            exit={{ opacity: 0, scaleX: 0 }}
            transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
          />
        )}
      </AnimatePresence>

      {/* dry crack lines */}
      {isThirsty && (
        <motion.g
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.65 }}
          transition={{ duration: 1.2 }}
        >
          <path d="M 33 20 L 36 25 L 42 22" stroke="#7b5448" strokeWidth="1.1" fill="none" strokeLinecap="round" />
          <path d="M 44 21 L 47 26" stroke="#7b5448" strokeWidth="0.9" fill="none" strokeLinecap="round" />
          <path d="M 29 23 L 27 27 L 30 28" stroke="#7b5448" strokeWidth="0.9" fill="none" strokeLinecap="round" />
          <path d="M 49 23 L 51 26" stroke="#7b5448" strokeWidth="0.7" fill="none" strokeLinecap="round" />
        </motion.g>
      )}

      {/* drainage hole */}
      <ellipse cx="40" cy="67" rx="3.5" ry="1.3" fill="rgba(0,0,0,0.28)" />

      {/* synergy gold ring */}
      {sinergiaAtiva && (
        <motion.g
          style={{ transformOrigin: '40px 22px' }}
          animate={{ scale: [1, 1.06, 1], opacity: [0.25, 1, 0.25] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ellipse cx="40" cy="22" rx="29" ry="7" fill="none" stroke="#ffd700" strokeWidth="2" />
        </motion.g>
      )}
    </svg>
  </motion.div>
);

// ─── Plant Sprites ─────────────────────────────────────────────────────────────

// Stage 0 — Seed: a seed cracking open in the soil
const SeedSprite = ({ isThirsty }: { isThirsty: boolean }) => {
  const seedColor = isThirsty ? '#a1887f' : '#8d6e63';
  return (
    <svg viewBox="0 0 60 50" width="48" height="40">
      <defs>
        <linearGradient id="h2dSeedGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={seedColor} />
          <stop offset="100%" stopColor="#5d4037" />
        </linearGradient>
      </defs>
      <motion.g
        style={{ transformOrigin: '30px 34px' }}
        animate={{ y: [0, -1.5, 0], rotate: [-2, 2, -2] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <ellipse cx="30" cy="34" rx="5.5" ry="4" fill="url(#h2dSeedGrad)" stroke="#3e2723" strokeWidth="1.3" />
        <motion.path
          d="M 28 32 Q 30 30 32 32"
          stroke="#a5d6a7"
          strokeWidth="1"
          fill="none"
          strokeLinecap="round"
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.path
          d="M 30 31 Q 29 27 30 25"
          stroke="#66bb6a"
          strokeWidth="1.8"
          fill="none"
          strokeLinecap="round"
          animate={{ pathLength: [0.2, 0.9, 0.2], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.g>
      <circle cx="22" cy="40" r="1.8" fill="#4e342e" opacity="0.45" />
      <circle cx="38" cy="41" r="1.3" fill="#5d4037" opacity="0.35" />
    </svg>
  );
};

// Stage 1 — Seedling: two cotyledon leaves + apical bud
const SeedlingSprite = ({ isThirsty }: { isThirsty: boolean }) => {
  const leaf = isThirsty ? '#aed581' : '#66bb6a';
  const hi   = isThirsty ? '#c5e1a5' : '#c8e6c9';
  return (
    <svg viewBox="0 0 60 88" width="56" height="56">
      {/* stem */}
      <line x1="30" y1="86" x2="30" y2="60" stroke="#795548" strokeWidth="3.5" strokeLinecap="round" />

      {/* left leaf */}
      <motion.g
        style={{ transformOrigin: '30px 68px' }}
        animate={{ rotate: [-15, -6, -15] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut', repeatType: 'mirror' }}
      >
        <path d="M 30 68 Q 15 57 9 62 Q 13 49 30 60 Z" fill={leaf} />
        <path d="M 30 67 Q 17 60 11 63" stroke={hi} strokeWidth="0.9" fill="none" opacity="0.75" />
      </motion.g>

      {/* right leaf */}
      <motion.g
        style={{ transformOrigin: '30px 68px' }}
        animate={{ rotate: [15, 6, 15] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut', repeatType: 'mirror', delay: 0.35 }}
      >
        <path d="M 30 68 Q 45 57 51 62 Q 47 49 30 60 Z" fill={leaf} />
        <path d="M 30 67 Q 43 60 49 63" stroke={hi} strokeWidth="0.9" fill="none" opacity="0.75" />
      </motion.g>

      {/* apical bud */}
      <motion.g
        style={{ transformOrigin: '30px 55px' }}
        animate={{ scale: [1, 1.12, 1], y: [0, -1.5, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <circle cx="30" cy="54" r="8" fill={leaf} />
        <circle cx="30" cy="54" r="5.5" fill={hi} />
        <circle cx="28" cy="52" r="2.2" fill="rgba(255,255,255,0.38)" />
      </motion.g>
    </svg>
  );
};

// Stage 2 — Herb: erect stem + 4 offset leaves + terminal bud
const HerbSprite = ({ isThirsty }: { isThirsty: boolean }) => {
  const c1 = isThirsty ? '#9ccc65' : '#43a047';
  const c2 = isThirsty ? '#aed581' : '#66bb6a';
  const c3 = isThirsty ? '#c5e1a5' : '#a5d6a7';
  return (
    <svg viewBox="0 0 60 90" width="70" height="70">
      {/* main stem */}
      <path
        d="M 30 88 Q 28 72 30 50 Q 31 28 30 14"
        stroke="#5d4037" strokeWidth="3.5" fill="none" strokeLinecap="round"
      />

      {/* lower-left leaf */}
      <motion.g
        style={{ transformOrigin: '30px 72px' }}
        animate={{ rotate: [-16, -7, -16] }}
        transition={{ duration: 3.3, repeat: Infinity, ease: 'easeInOut', repeatType: 'mirror' }}
      >
        <path d="M 30 72 Q 13 61 7 65 Q 11 53 30 63 Z" fill={c1} />
        <line x1="30" y1="72" x2="11" y2="65" stroke={c3} strokeWidth="0.9" opacity="0.65" />
      </motion.g>

      {/* lower-right leaf */}
      <motion.g
        style={{ transformOrigin: '30px 68px' }}
        animate={{ rotate: [18, 8, 18] }}
        transition={{ duration: 3.0, repeat: Infinity, ease: 'easeInOut', repeatType: 'mirror', delay: 0.45 }}
      >
        <path d="M 30 68 Q 47 57 53 61 Q 49 49 30 59 Z" fill={c1} />
        <line x1="30" y1="68" x2="49" y2="61" stroke={c3} strokeWidth="0.9" opacity="0.65" />
      </motion.g>

      {/* mid-left leaf */}
      <motion.g
        style={{ transformOrigin: '30px 50px' }}
        animate={{ rotate: [-12, -4, -12] }}
        transition={{ duration: 3.7, repeat: Infinity, ease: 'easeInOut', repeatType: 'mirror', delay: 0.9 }}
      >
        <path d="M 30 50 Q 15 39 9 43 Q 13 31 30 41 Z" fill={c2} />
        <line x1="30" y1="50" x2="12" y2="43" stroke={c3} strokeWidth="0.8" opacity="0.65" />
      </motion.g>

      {/* mid-right leaf */}
      <motion.g
        style={{ transformOrigin: '30px 46px' }}
        animate={{ rotate: [14, 5, 14] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut', repeatType: 'mirror', delay: 0.2 }}
      >
        <path d="M 30 46 Q 45 35 51 39 Q 47 27 30 37 Z" fill={c2} />
        <line x1="30" y1="46" x2="48" y2="39" stroke={c3} strokeWidth="0.8" opacity="0.65" />
      </motion.g>

      {/* terminal bud */}
      <motion.g
        style={{ transformOrigin: '30px 20px' }}
        animate={{ rotate: [-5, 5, -5], scale: [1, 1.07, 1] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut', repeatType: 'mirror' }}
      >
        <path d="M 30 28 Q 19 16 30 10 Q 41 16 30 28 Z" fill={c2} />
        <circle cx="30" cy="10" r="5.5" fill={c3} />
        <circle cx="28.5" cy="8.5" r="2" fill="rgba(255,255,255,0.42)" />
      </motion.g>
    </svg>
  );
};

// Stage 3 — Bush: dense multi-cluster foliage
const BushSprite = ({ isThirsty }: { isThirsty: boolean }) => {
  const c1 = isThirsty ? '#7cb342' : '#388e3c';
  const c2 = isThirsty ? '#9ccc65' : '#43a047';
  const c3 = isThirsty ? '#aed581' : '#66bb6a';
  const c4 = isThirsty ? '#c5e1a5' : '#a5d6a7';
  return (
    <svg viewBox="0 0 80 90" width="82" height="82">
      {/* trunk + branch stubs */}
      <path d="M 40 88 Q 39 78 40 68" stroke="#5d4037" strokeWidth="4.5" fill="none" strokeLinecap="round" />
      <path d="M 40 76 Q 27 70 23 73" stroke="#5d4037" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M 40 72 Q 53 66 57 69" stroke="#5d4037" strokeWidth="2.5" fill="none" strokeLinecap="round" />

      {/* back main mass */}
      <motion.g
        style={{ transformOrigin: '40px 62px' }}
        animate={{ rotate: [-2, 2, -2] }}
        transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', repeatType: 'mirror' }}
      >
        <ellipse cx="40" cy="52" rx="28" ry="20" fill={c1} />
      </motion.g>

      {/* left cluster */}
      <motion.g
        style={{ transformOrigin: '23px 62px' }}
        animate={{ rotate: [-10, -3, -10] }}
        transition={{ duration: 3.7, repeat: Infinity, ease: 'easeInOut', repeatType: 'mirror', delay: 0.3 }}
      >
        <ellipse cx="17" cy="53" rx="18" ry="14" fill={c2} />
        <ellipse cx="12" cy="46" rx="12" ry="9" fill={c3} />
      </motion.g>

      {/* right cluster */}
      <motion.g
        style={{ transformOrigin: '57px 62px' }}
        animate={{ rotate: [10, 3, 10] }}
        transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut', repeatType: 'mirror', delay: 0.6 }}
      >
        <ellipse cx="63" cy="53" rx="18" ry="14" fill={c2} />
        <ellipse cx="68" cy="46" rx="12" ry="9" fill={c3} />
      </motion.g>

      {/* center top dome */}
      <motion.g
        style={{ transformOrigin: '40px 44px' }}
        animate={{ scale: [1, 1.04, 1], rotate: [-4, 4, -4] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut', repeatType: 'mirror', delay: 0.15 }}
      >
        <ellipse cx="40" cy="38" rx="22" ry="17" fill={c3} />
        <ellipse cx="40" cy="29" rx="13" ry="10" fill={c4} />
        <circle cx="37" cy="26" r="5" fill="rgba(255,255,255,0.2)" />
      </motion.g>

      {/* highlight specular dots */}
      <circle cx="21" cy="40" r="3.5" fill={c4} opacity="0.65" />
      <circle cx="59" cy="39" r="3" fill={c4} opacity="0.55" />
      <circle cx="40" cy="58" r="2.5" fill={c4} opacity="0.45" />
    </svg>
  );
};

// Stage 4 — Sunflower: swaying stem, side leaves, pulsing petals
const SunflowerSprite = ({ isThirsty }: { isThirsty: boolean }) => {
  const leafColor  = isThirsty ? '#9ccc65' : '#558b2f';
  const petalA     = isThirsty ? '#ffee58' : '#ffca28';
  const petalB     = isThirsty ? '#ffe082' : '#fff59d';
  const petalBrown = isThirsty ? '#6d4c41' : '#4e342e';
  const angles = [0, 45, 90, 135, 180, 225, 270, 315];
  return (
    <svg viewBox="0 0 60 90" width="90" height="90">
      {/* whole stem + leaves sway together */}
      <motion.g
        style={{ transformOrigin: '30px 88px' }}
        animate={{ rotate: [-3, 3, -3] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut', repeatType: 'mirror' }}
      >
        <path d="M 30 88 Q 28 72 30 50 Q 31 30 30 20" stroke="#4caf50" strokeWidth="4.5" fill="none" strokeLinecap="round" />

        {/* left leaf */}
        <motion.g
          style={{ transformOrigin: '30px 64px' }}
          animate={{ rotate: [-14, -5, -14] }}
          transition={{ duration: 3.3, repeat: Infinity, ease: 'easeInOut', repeatType: 'mirror', delay: 0.2 }}
        >
          <path d="M 30 64 Q 16 56 10 60 Q 14 49 30 56 Z" fill={leafColor} />
          <line x1="30" y1="64" x2="13" y2="60" stroke="rgba(255,255,255,0.32)" strokeWidth="0.9" />
        </motion.g>

        {/* right leaf */}
        <motion.g
          style={{ transformOrigin: '30px 57px' }}
          animate={{ rotate: [12, 4, 12] }}
          transition={{ duration: 2.9, repeat: Infinity, ease: 'easeInOut', repeatType: 'mirror', delay: 0.65 }}
        >
          <path d="M 30 57 Q 44 49 50 53 Q 46 42 30 49 Z" fill={leafColor} />
          <line x1="30" y1="57" x2="47" y2="53" stroke="rgba(255,255,255,0.32)" strokeWidth="0.9" />
        </motion.g>
      </motion.g>

      {/* flower head — independent sway at different frequency */}
      <motion.g
        style={{ transformOrigin: '30px 28px' }}
        animate={{ rotate: [-5, 5, -5] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', repeatType: 'mirror' }}
      >
        {/* petals with staggered pulse */}
        {angles.map((angle, i) => {
          const rad = (angle * Math.PI) / 180;
          const px = 30 + 13.5 * Math.cos(rad);
          const py = 22 + 13.5 * Math.sin(rad);
          return (
            <motion.ellipse
              key={i}
              cx={px} cy={py} rx="5.5" ry="3"
              fill={i % 2 === 0 ? petalA : petalB}
              transform={`rotate(${angle} ${px} ${py})`}
              animate={{ rx: [5.5, 6.8, 5.5], opacity: [0.9, 1, 0.9] }}
              transition={{ duration: 1.8, delay: i * 0.19, repeat: Infinity, ease: 'easeInOut', repeatType: 'mirror' }}
            />
          );
        })}

        {/* disk center */}
        <circle cx="30" cy="22" r="11" fill={petalBrown} />
        <circle cx="30" cy="22" r="8.5" fill={isThirsty ? '#6d4c41' : '#5d4037'} />

        {/* seed pattern */}
        {[...Array(8)].map((_, i) => {
          const a = (i / 8) * Math.PI * 2;
          return <circle key={i} cx={30 + 5 * Math.cos(a)} cy={22 + 5 * Math.sin(a)} r="1.4" fill="#a1887f" />;
        })}
        {[...Array(4)].map((_, i) => {
          const a = (i / 4) * Math.PI * 2 + 0.4;
          return <circle key={i} cx={30 + 2 * Math.cos(a)} cy={22 + 2 * Math.sin(a)} r="1" fill="#8d6e63" />;
        })}
        <circle cx="30" cy="22" r="2" fill={isThirsty ? '#795548' : '#6d4c41'} />

        {/* specular */}
        <circle cx="27" cy="19" r="2.5" fill="rgba(255,255,255,0.2)" />
      </motion.g>
    </svg>
  );
};

// ─── Watering Can ─────────────────────────────────────────────────────────────

type CanState = 'hidden' | 'approaching' | 'pouring' | 'retreating';

const WateringCanSVG = () => (
  <svg viewBox="0 0 82 70" width="80" height="70">
    {/* body */}
    <path
      d="M 22 12 L 60 12 L 65 55 L 17 55 Z"
      fill="#4fc3f7" stroke="#0277bd" strokeWidth="2.2" strokeLinejoin="round"
    />

    {/* handle arc */}
    <path
      d="M 60 18 Q 78 32 60 50"
      fill="none" stroke="#0277bd" strokeWidth="5" strokeLinecap="round"
    />

    {/* spout tube */}
    <path
      d="M 22 39 Q 7 48 1 62"
      fill="none" stroke="#0277bd" strokeWidth="6" strokeLinecap="round"
    />

    {/* rose head (perforated disk) */}
    <circle cx="0" cy="63" r="8" fill="#0288d1" />
    <circle cx="-2" cy="61" r="1.1" fill="rgba(255,255,255,0.6)" />
    <circle cx="2" cy="60" r="1.1" fill="rgba(255,255,255,0.6)" />
    <circle cx="3.5" cy="63.5" r="1.1" fill="rgba(255,255,255,0.6)" />
    <circle cx="0.5" cy="66" r="1.1" fill="rgba(255,255,255,0.6)" />
    <circle cx="-3" cy="65" r="1.1" fill="rgba(255,255,255,0.6)" />

    {/* top opening */}
    <ellipse cx="41" cy="12" rx="20" ry="5" fill="#b3e5fc" />
    <ellipse cx="41" cy="12" rx="20" ry="3.2" fill="rgba(255,255,255,0.3)" />

    {/* water fill tint */}
    <path d="M 22 12 L 60 12 L 63 36 L 19 36 Z" fill="rgba(3,105,161,0.16)" />

    {/* left-side shine */}
    <path d="M 27 17 L 29 51" stroke="rgba(255,255,255,0.45)" strokeWidth="3.5" strokeLinecap="round" />

    {/* right-side shadow */}
    <path d="M 58 17 L 60 51" stroke="rgba(0,0,120,0.08)" strokeWidth="3" strokeLinecap="round" />
  </svg>
);

const WateringCan = ({ state }: { state: CanState }) => {
  const visible = state !== 'hidden';
  const angle = state === 'pouring' ? -62 : state === 'approaching' ? -22 : -16;
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="absolute pointer-events-none z-30"
          style={{ top: -18, right: -28 }}
          initial={{ x: 60, opacity: 0, rotate: -16 }}
          animate={{ x: 0, opacity: 1, rotate: angle }}
          exit={{ x: 60, opacity: 0, rotate: -16 }}
          transition={{
            duration:
              state === 'approaching' ? 0.48
              : state === 'pouring' ? 0.32
              : 0.28,
            ease:
              state === 'approaching' ? [0.34, 1.56, 0.64, 1] : 'easeInOut',
          }}
        >
          <WateringCanSVG />
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// ─── Water Stream Arc ────────────────────────────────────────────────────────
// Bezier arc from can spout (~90,50 in card space) → pot rim center (~65,130)

const WaterStream = ({ active }: { active: boolean }) => {
  const arc = 'M 90 50 Q 66 88 65 130';
  return (
    <AnimatePresence>
      {active && (
        <svg
          className="absolute inset-0 pointer-events-none z-19"
          width="130" height="205"
          style={{ overflow: 'visible' }}
        >
          {/* outer glow */}
          <motion.path
            d={arc} fill="none"
            stroke="rgba(147,210,255,0.35)" strokeWidth="6" strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            exit={{ pathLength: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
          />
          {/* core flowing dashes */}
          <motion.path
            d={arc} fill="none"
            stroke="rgba(96,165,250,0.92)" strokeWidth="2.5" strokeLinecap="round"
            strokeDasharray="5 4"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            exit={{ pathLength: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
          />
          {/* animated dash flow overlay */}
          <motion.path
            d={arc} fill="none"
            stroke="rgba(186,230,253,0.8)" strokeWidth="1.5" strokeLinecap="round"
            strokeDasharray="3 6"
            animate={{ strokeDashoffset: [9, 0] }}
            transition={{ duration: 0.35, repeat: Infinity, ease: 'linear' }}
            opacity={active ? 1 : 0}
          />
        </svg>
      )}
    </AnimatePresence>
  );
};

// ─── Water Drops ─────────────────────────────────────────────────────────────
// Realistic teardrops arcing from spout to pot with gravity-like acceleration

const WaterDrops = ({ active }: { active: boolean }) => (
  <AnimatePresence>
    {active && (
      <motion.div
        className="absolute inset-0 pointer-events-none z-20"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        {[...Array(9)].map((_, i) => {
          const startX = 87 + (i % 3) * 2.5;
          const startY = 48 + (i % 4) * 3;
          const endDx = -22 - (i % 3) * 3;  // arc leftward
          const endDy = 82 + (i % 3) * 4;   // fall to pot rim
          return (
            <motion.div
              key={i}
              className="absolute"
              style={{
                width: 5,
                height: 8,
                left: startX,
                top: startY,
                borderRadius: '50% 50% 50% 50% / 55% 55% 45% 45%',
                background: 'radial-gradient(circle at 40% 30%, #bfdbfe, #3b82f6)',
              }}
              animate={{
                x: [0, endDx * 0.3, endDx],
                y: [0, endDy * 0.35, endDy],
                opacity: [0, 1, 1, 0],
                scale: [0.4, 1, 0.9, 0.2],
                rotate: [-10, 0, 15],
              }}
              transition={{
                duration: 0.46,
                delay: (i * 0.068) % 0.65,
                ease: 'easeIn',
                repeat: Infinity,
                repeatDelay: 0.22,
              }}
            />
          );
        })}
      </motion.div>
    )}
  </AnimatePresence>
);

// ─── Soil Ripple (splash on pot rim) ─────────────────────────────────────────

const SoilRipple = ({ active }: { active: boolean }) => (
  <AnimatePresence>
    {active && (
      <motion.div
        className="absolute pointer-events-none z-20"
        style={{ bottom: 76, left: 0, right: 0 }}
      >
        <div className="flex justify-center relative">
          {[0, 1, 2].map(i => (
            <motion.div
              key={i}
              className="absolute border border-blue-400/70 rounded-full"
              style={{ width: 14, height: 5, marginLeft: -7, marginTop: -2.5 }}
              initial={{ scaleX: 0.4, scaleY: 0.4, opacity: 0.85 }}
              animate={{ scaleX: 4, scaleY: 2.5, opacity: 0 }}
              transition={{
                duration: 0.55,
                delay: i * 0.18,
                repeat: Infinity,
                repeatDelay: 0.45,
                ease: 'easeOut',
              }}
            />
          ))}
        </div>
      </motion.div>
    )}
  </AnimatePresence>
);

// ─── Steam Wisps (after watering) ────────────────────────────────────────────

const SteamWisps = ({ active }: { active: boolean }) => (
  <AnimatePresence>
    {active && (
      <motion.div
        className="absolute pointer-events-none z-20"
        style={{ bottom: 78, left: 0, right: 0 }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <div className="flex justify-center relative">
          {[-12, 0, 12].map((offset, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full"
              style={{
                width: 6,
                height: 20,
                left: offset,
                background: 'radial-gradient(circle, rgba(255,255,255,0.6), transparent)',
                filter: 'blur(2px)',
              }}
              initial={{ y: 0, opacity: 0.7, scaleX: 1 }}
              animate={{ y: -50, opacity: 0, scaleX: 2.5, skewX: (i - 1) * 8 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.4, delay: i * 0.18, ease: 'easeOut' }}
            />
          ))}
        </div>
      </motion.div>
    )}
  </AnimatePresence>
);

// ─── Sparkle Burst ────────────────────────────────────────────────────────────

const SparkleBurst = ({ active }: { active: boolean }) => (
  <AnimatePresence>
    {active && (
      <motion.div
        className="absolute pointer-events-none z-30"
        style={{ bottom: 95, left: '50%', transform: 'translateX(-50%)' }}
      >
        {[...Array(10)].map((_, i) => {
          const angle = (i / 10) * 360;
          const rad   = (angle * Math.PI) / 180;
          const dist  = 30 + (i % 3) * 12;
          const colors = ['#ffd700', '#7fff00', '#00e5ff', '#ff6b6b', '#ffd700'];
          return (
            <motion.div
              key={i}
              className="absolute rounded-full"
              style={{ width: 7, height: 7, left: -3.5, top: -3.5, background: colors[i % colors.length] }}
              initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
              animate={{
                x: dist * Math.cos(rad),
                y: dist * Math.sin(rad),
                opacity: 0,
                scale: 0.15,
              }}
              exit={{}}
              transition={{ duration: 0.6, delay: i * 0.035, ease: 'easeOut' }}
            />
          );
        })}
        <motion.div
          className="absolute text-xl select-none"
          style={{ left: -12, top: -36 }}
          initial={{ y: 0, opacity: 1, scale: 0.5 }}
          animate={{ y: -30, opacity: 0, scale: 1.3 }}
          exit={{}}
          transition={{ duration: 0.75, ease: 'easeOut' }}
        >
          💧
        </motion.div>
      </motion.div>
    )}
  </AnimatePresence>
);

// ─── Micro Bug ────────────────────────────────────────────────────────────────

const MicroBug = ({ type, delay }: { type: 'bee' | 'butterfly'; delay: number }) => {
  const isDay = new Date().getHours() >= 6 && new Date().getHours() < 19;
  if (!isDay) return null;
  return (
    <motion.div
      className="absolute pointer-events-none z-20 select-none text-xl"
      initial={{ x: '5%', y: '65%', opacity: 0 }}
      animate={{
        x: ['5%', '40%', '72%', '85%', '55%', '22%', '5%'],
        y: ['65%', '22%', '48%', '12%', '38%', '54%', '65%'],
        opacity: [0, 1, 1, 1, 1, 1, 0],
      }}
      transition={{ duration: 18 + delay * 4, delay, repeat: Infinity, ease: 'easeInOut' }}
    >
      {type === 'bee' ? '🐝' : '🦋'}
    </motion.div>
  );
};

// ─── Rain Overlay ─────────────────────────────────────────────────────────────

const RainOverlay = ({ active }: { active: boolean }) => (
  <AnimatePresence>
    {active && (
      <motion.div
        className="absolute inset-0 pointer-events-none z-30 overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute bg-blue-300/70 rounded-full"
            style={{
              left: `${(i * 3.4 + (i % 3)) % 100}%`,
              width: '1px',
              height: `${11 + (i % 3) * 6}px`,
              top: '-20px',
            }}
            animate={{ y: ['0px', '700px'], opacity: [0, 0.85, 0] }}
            transition={{
              duration: 0.65 + (i % 4) * 0.12,
              delay: (i * 0.07) % 2,
              repeat: Infinity,
              ease: 'linear',
            }}
          />
        ))}
      </motion.div>
    )}
  </AnimatePresence>
);

// ─── Individual Plant Card ─────────────────────────────────────────────────────

const Plant2D = ({ planta, onRegar }: { planta: Planta; onRegar: (id: number) => void }) => {
  const [canState, setCanState]     = useState<CanState>('hidden');
  const [showTooltip, setShowTooltip] = useState(false);
  const [justWatered, setJustWatered] = useState(false);
  const [isWatering, setIsWatering]  = useState(false);

  const hoje    = new Date(); hoje.setHours(0, 0, 0, 0);
  const plantio = new Date(planta.dataPlantio + 'T00:00:00');
  const diasPlantio = Math.floor(Math.abs(hoje.getTime() - plantio.getTime()) / 86400000);
  const growth  = Math.min(1, calcularGrowth(diasPlantio, planta.regasCount, planta.pancId, planta.sinergiaAtiva) / 100);

  const ultimaRega    = planta.dataUltimaRega ? new Date(planta.dataUltimaRega + 'T00:00:00') : plantio;
  const diasDesdeRega = Math.floor(Math.abs(hoje.getTime() - ultimaRega.getTime()) / 86400000);
  const freq          = typeof planta.frequenciaRega === 'string'
    ? parseInt(planta.frequenciaRega) || 1
    : planta.frequenciaRega || 1;
  const isThirsty = diasDesdeRega >= freq;

  const handleWater = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!isThirsty || isWatering) return;
    setIsWatering(true);
    setCanState('approaching');
    setTimeout(() => setCanState('pouring'),                                   460);
    setTimeout(() => { setCanState('retreating'); setJustWatered(true); },     1350);
    setTimeout(() => {
      setCanState('hidden');
      setIsWatering(false);
      onRegar(planta.id);
      setTimeout(() => setJustWatered(false), 950);
    }, 1850);
  };

  const PlantSprite = growth < 0.10 ? SeedSprite
    : growth < 0.25 ? SeedlingSprite
    : growth < 0.55 ? HerbSprite
    : growth < 0.85 ? BushSprite
    : SunflowerSprite;

  const potScale  = 0.78 + growth * 0.22;
  const swayAmt   = isThirsty ? 11 : 3 + growth * 4;
  const swayDur   = isThirsty ? 1.6 : 3.8 + growth;
  const potBottom = 22;
  const plantBottom = potBottom + 54 * potScale - 8;

  return (
    <div
      className="relative cursor-pointer group select-none"
      style={{ width: 130, height: 205 }}
      onMouseEnter={() => setShowTooltip(true)}
      onMouseLeave={() => setShowTooltip(false)}
      onClick={handleWater}
    >
      {/* ── Watering can (absolute, can overflow card) */}
      <WateringCan state={canState} />

      {/* ── Water stream arc (can spout → pot rim) */}
      <WaterStream active={canState === 'pouring'} />

      {/* ── Water drops (realistic teardrops along arc) */}
      <WaterDrops active={canState === 'pouring'} />

      {/* ── Soil splash ripples at pot rim */}
      <SoilRipple active={canState === 'pouring'} />

      {/* ── Steam wisps rising from moist soil */}
      <SteamWisps active={justWatered} />

      {/* ── Sparkle burst after watering */}
      <SparkleBurst active={justWatered} />

      {/* ── Plant sprite (outer: wind sway; inner: joy bounce) */}
      <div
        className="absolute z-10"
        style={{ bottom: plantBottom, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}
      >
        <motion.div
          style={{ originX: '50%', originY: '100%' }}
          animate={{ rotate: [-swayAmt, swayAmt, -swayAmt] }}
          transition={{ duration: swayDur, repeat: Infinity, ease: 'easeInOut', repeatType: 'mirror' }}
        >
          <motion.div
            animate={
              justWatered
                ? { y: [0, -18, 6, -9, 2, 0], scale: [1, 1.14, 0.93, 1.07, 0.98, 1] }
                : { y: 0, scale: 1 }
            }
            transition={{ duration: 0.78, ease: 'easeOut' }}
          >
            <PlantSprite isThirsty={isThirsty} />
          </motion.div>
        </motion.div>
      </div>

      {/* ── Pot */}
      <div
        className="absolute z-10"
        style={{ bottom: potBottom, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}
      >
        <PotSVG
          isThirsty={isThirsty}
          isWatering={isWatering}
          sinergiaAtiva={planta.sinergiaAtiva}
          scale={potScale}
        />
      </div>

      {/* ── Thirst badge */}
      {isThirsty && !isWatering && (
        <motion.div
          className="absolute top-2 right-2 bg-blue-500 p-1.5 rounded-full border-2 border-white shadow-lg z-20 text-white"
          animate={{ y: [0, -5, 0], scale: [1, 1.15, 1] }}
          transition={{ duration: 1.3, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Droplets size={14} fill="white" />
        </motion.div>
      )}

      {/* ── Synergy glow */}
      {planta.sinergiaAtiva && (
        <motion.div
          className="absolute inset-0 pointer-events-none rounded-xl z-0"
          animate={{
            boxShadow: [
              '0 0 0 0 rgba(255,215,0,0)',
              '0 0 26px 12px rgba(255,215,0,0.28)',
              '0 0 0 0 rgba(255,215,0,0)',
            ],
          }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
        />
      )}

      {/* ── Tooltip */}
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            className="absolute bottom-full mb-2 z-50 bg-ink text-white p-3 border-2 border-neon-green shadow-[4px_4px_0px_rgba(34,197,94,1)] min-w-[130px] pointer-events-none"
            initial={{ opacity: 0, y: 8, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.9 }}
            transition={{ duration: 0.14 }}
          >
            <p className="text-[10px] font-black uppercase tracking-tighter text-neon-green mb-2">
              {planta.nome}
            </p>
            <div className="flex flex-col gap-1">
              <div className="flex items-center justify-between text-[9px] font-bold">
                <span className="opacity-70">CRESCIMENTO</span>
                <span className="text-neon-green">{Math.floor(growth * 100)}%</span>
              </div>
              <div className="h-1.5 bg-white/20 rounded-full overflow-hidden mt-0.5">
                <div
                  className="h-full bg-neon-green rounded-full transition-all duration-500"
                  style={{ width: `${Math.floor(growth * 100)}%` }}
                />
              </div>
              <div className="flex items-center justify-between text-[9px] font-bold mt-1">
                <span className="opacity-70">STATUS</span>
                <span className={isThirsty ? 'text-red-400' : 'text-blue-400'}>
                  {isThirsty ? 'COM SEDE' : 'HIDRATADA'}
                </span>
              </div>
              {planta.sinergiaAtiva && (
                <div className="flex items-center gap-1 text-[9px] font-black text-yellow-400 mt-1">
                  <Star size={9} fill="currentColor" /> SINERGIA ATIVA
                </div>
              )}
              {isThirsty && !isWatering && (
                <p className="text-[9px] text-blue-300 mt-1 italic">Clique para regar!</p>
              )}
            </div>
            <div className="absolute bottom-[-6px] left-1/2 -translate-x-1/2 w-3 h-3 bg-ink border-r-2 border-b-2 border-neon-green rotate-45" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Plant name */}
      <span className="absolute bottom-2 left-1/2 -translate-x-1/2 text-[10px] font-black uppercase tracking-widest text-ink/55 group-hover:text-ink transition-colors whitespace-nowrap">
        {planta.nomePersonalizado || planta.nome}
      </span>
    </div>
  );
};

// ─── Main Horta2D ─────────────────────────────────────────────────────────────

export const Horta2D = ({ plantas, onRegar }: Horta2DProps) => {
  const hour    = new Date().getHours();
  const isNight = hour < 6 || hour >= 19;

  const isRaining = plantas.some(p => {
    if (!p.dataUltimaRega) return false;
    const hoje  = new Date(); hoje.setHours(0, 0, 0, 0);
    const ultima = new Date(p.dataUltimaRega + 'T00:00:00');
    return Math.floor(Math.abs(hoje.getTime() - ultima.getTime()) / 86400000) === 0;
  });

  return (
    <div
      className={`w-full min-h-[540px] border-4 border-ink shadow-[12px_12px_0px_rgba(0,0,0,1)] relative overflow-hidden rounded-xl transition-colors duration-1000 ${
        isNight ? 'bg-[#0d1b2a]' : 'bg-[#e8f5e9]'
      }`}
    >
      {/* dot grid */}
      <div
        className="absolute inset-0 opacity-[0.055] pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)',
          backgroundSize: '40px 40px',
        }}
      />

      {/* ground gradient */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{
          background: isNight
            ? 'linear-gradient(to top, rgba(5,10,20,0.9), transparent)'
            : 'linear-gradient(to top, rgba(78,52,38,0.5), transparent)',
        }}
      />

      {/* sun glow */}
      {!isNight && (
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse at 78% 0%, rgba(255,230,100,0.2) 0%, transparent 50%)' }}
        />
      )}

      {/* moving clouds */}
      {!isNight && (
        <div className="absolute top-5 left-0 right-0 h-16 pointer-events-none overflow-hidden">
          {([90, 120, 65] as const).map((w, i) => (
            <motion.div
              key={i}
              className="absolute h-8 rounded-full"
              style={{ top: `${i * 18}px`, width: `${w}px`, background: 'rgba(255,255,255,0.48)', filter: 'blur(7px)' }}
              initial={{ x: `${i * 38 - 20}%` }}
              animate={{ x: '125%' }}
              transition={{ duration: 32 + i * 18, delay: i * 9, repeat: Infinity, ease: 'linear' }}
            />
          ))}
        </div>
      )}

      {/* stars + moon */}
      {isNight && (
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-white rounded-full"
              style={{ left: `${(i * 5.3 + 2) % 97}%`, top: `${(i * 7.1 + 1) % 40}%` }}
              animate={{ opacity: [0.12, 1, 0.12] }}
              transition={{ duration: 2.5 + i * 0.22, repeat: Infinity, delay: i * 0.17 }}
            />
          ))}
          <motion.div
            className="absolute top-8 right-16 w-11 h-11 rounded-full bg-yellow-50"
            style={{ boxShadow: '0 0 24px rgba(255,255,190,0.5)' }}
            animate={{ opacity: [0.78, 1, 0.78] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>
      )}

      {/* insects (daytime only) */}
      {plantas.length > 0 && !isNight && (
        <>
          <MicroBug type="bee"       delay={0} />
          <MicroBug type="butterfly" delay={7} />
          <MicroBug type="bee"       delay={14} />
        </>
      )}

      <RainOverlay active={isRaining} />

      {/* plant grid */}
      <div className="relative z-10 p-8 md:p-12 pt-16 pb-24">
        {plantas.length > 0 ? (
          <div className="flex flex-wrap gap-x-10 gap-y-14 justify-center">
            {plantas.map(p => (
              <Plant2D key={p.id} planta={p} onRegar={onRegar} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center opacity-40">
            <div className="w-20 h-20 border-4 border-dashed border-ink rounded-full flex items-center justify-center mb-4">
              <PlusIcon />
            </div>
            <p className="font-black uppercase tracking-widest text-sm">Seu quintal está vazio</p>
            <p className="text-[10px] font-bold max-w-[200px] mt-2 italic px-4">
              Adicione plantas no botão acima para começar o simulador!
            </p>
          </div>
        )}
      </div>

      {/* HUD */}
      <div className="absolute bottom-6 left-6 right-6 pointer-events-none flex justify-between items-end z-20">
        <div className="bg-ink/80 backdrop-blur-md border-2 border-neon-green p-3 text-white inline-block shadow-[4px_4px_0px_rgba(34,197,94,1)] pointer-events-auto">
          <p className="text-[10px] font-black uppercase tracking-widest opacity-70">Plantação Virtual 2D</p>
          <h4 className="text-sm font-black uppercase flex items-center gap-2">
            <Info size={14} className="text-neon-green" />
            Clique na planta seca para regar
          </h4>
        </div>
        <div className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-3 py-1 text-[10px] font-black uppercase rounded-full shadow-lg">
          {isNight ? '🌙 Fase Noturna' : '☀ Dia em Sorocaba'}
        </div>
      </div>
    </div>
  );
};

const PlusIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);
