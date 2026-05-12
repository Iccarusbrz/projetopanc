import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, Droplets, Plus, Star, Camera, Sprout } from 'lucide-react';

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
}

interface HortaPlantaProps {
  planta: Planta;
  onUpdateFoto: (id: number, e: any) => void;
  onDelete: (id: number) => void;
  onRegar: (id: number) => void;
  onAddCompanion?: (id: number) => void;
}

// ─── Mini Plant Sprites (animated, earthy) ────────────────────────────────────

const MiniSeedling = ({ isThirsty }: { isThirsty: boolean }) => {
  const leaf = isThirsty ? '#aed581' : '#66bb6a';
  const hi   = isThirsty ? '#c5e1a5' : '#c8e6c9';
  return (
    <svg viewBox="0 0 60 80" width="70" height="70">
      <line x1="30" y1="78" x2="30" y2="54" stroke="#795548" strokeWidth="3.5" strokeLinecap="round" />
      <motion.g style={{ transformOrigin: '30px 62px' }}
        animate={{ rotate: [-13, -5, -13] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut', repeatType: 'mirror' }}>
        <path d="M 30 62 Q 15 52 9 56 Q 13 44 30 54 Z" fill={leaf} />
        <path d="M 30 61 Q 17 54 11 57" stroke={hi} strokeWidth="0.9" fill="none" opacity="0.7" />
      </motion.g>
      <motion.g style={{ transformOrigin: '30px 62px' }}
        animate={{ rotate: [13, 5, 13] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut', repeatType: 'mirror', delay: 0.35 }}>
        <path d="M 30 62 Q 45 52 51 56 Q 47 44 30 54 Z" fill={leaf} />
        <path d="M 30 61 Q 43 54 49 57" stroke={hi} strokeWidth="0.9" fill="none" opacity="0.7" />
      </motion.g>
      <motion.g style={{ transformOrigin: '30px 50px' }}
        animate={{ scale: [1, 1.1, 1], y: [0, -1, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}>
        <circle cx="30" cy="48" r="8" fill={leaf} />
        <circle cx="30" cy="48" r="5.5" fill={hi} />
        <circle cx="28" cy="46" r="2" fill="rgba(255,255,255,0.4)" />
      </motion.g>
    </svg>
  );
};

const MiniHerb = ({ isThirsty }: { isThirsty: boolean }) => {
  const c1 = isThirsty ? '#9ccc65' : '#43a047';
  const c2 = isThirsty ? '#aed581' : '#66bb6a';
  const c3 = isThirsty ? '#c5e1a5' : '#a5d6a7';
  return (
    <svg viewBox="0 0 60 90" width="78" height="78">
      <path d="M 30 88 Q 28 72 30 50 Q 31 28 30 14" stroke="#5d4037" strokeWidth="3" fill="none" strokeLinecap="round" />
      <motion.g style={{ transformOrigin: '30px 70px' }} animate={{ rotate: [-14, -6, -14] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut', repeatType: 'mirror' }}>
        <path d="M 30 70 Q 14 60 8 64 Q 12 52 30 62 Z" fill={c1} />
        <line x1="30" y1="70" x2="12" y2="64" stroke={c3} strokeWidth="0.8" opacity="0.6" />
      </motion.g>
      <motion.g style={{ transformOrigin: '30px 64px' }} animate={{ rotate: [16, 7, 16] }}
        transition={{ duration: 2.9, repeat: Infinity, ease: 'easeInOut', repeatType: 'mirror', delay: 0.4 }}>
        <path d="M 30 64 Q 46 54 52 58 Q 48 46 30 56 Z" fill={c1} />
        <line x1="30" y1="64" x2="48" y2="58" stroke={c3} strokeWidth="0.8" opacity="0.6" />
      </motion.g>
      <motion.g style={{ transformOrigin: '30px 48px' }} animate={{ rotate: [-11, -4, -11] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', repeatType: 'mirror', delay: 0.8 }}>
        <path d="M 30 48 Q 15 38 9 42 Q 13 30 30 40 Z" fill={c2} />
      </motion.g>
      <motion.g style={{ transformOrigin: '30px 44px' }} animate={{ rotate: [13, 5, 13] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', repeatType: 'mirror', delay: 0.2 }}>
        <path d="M 30 44 Q 45 34 51 38 Q 47 26 30 36 Z" fill={c2} />
      </motion.g>
      <motion.g style={{ transformOrigin: '30px 16px' }} animate={{ scale: [1, 1.07, 1], rotate: [-4, 4, -4] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut', repeatType: 'mirror' }}>
        <path d="M 30 26 Q 20 14 30 8 Q 40 14 30 26 Z" fill={c2} />
        <circle cx="30" cy="8" r="5.5" fill={c3} />
        <circle cx="28.5" cy="6.5" r="2" fill="rgba(255,255,255,0.42)" />
      </motion.g>
    </svg>
  );
};

const MiniBush = ({ isThirsty }: { isThirsty: boolean }) => {
  const c1 = isThirsty ? '#7cb342' : '#388e3c';
  const c2 = isThirsty ? '#9ccc65' : '#43a047';
  const c3 = isThirsty ? '#aed581' : '#66bb6a';
  const c4 = isThirsty ? '#c5e1a5' : '#a5d6a7';
  return (
    <svg viewBox="0 0 80 90" width="90" height="90">
      <path d="M 40 88 Q 39 78 40 68" stroke="#5d4037" strokeWidth="4" fill="none" strokeLinecap="round" />
      <motion.g style={{ transformOrigin: '40px 62px' }} animate={{ rotate: [-2, 2, -2] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', repeatType: 'mirror' }}>
        <ellipse cx="40" cy="52" rx="27" ry="19" fill={c1} />
      </motion.g>
      <motion.g style={{ transformOrigin: '22px 60px' }} animate={{ rotate: [-9, -3, -9] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', repeatType: 'mirror', delay: 0.3 }}>
        <ellipse cx="17" cy="52" rx="17" ry="13" fill={c2} />
        <ellipse cx="12" cy="46" rx="11" ry="8" fill={c3} />
      </motion.g>
      <motion.g style={{ transformOrigin: '58px 60px' }} animate={{ rotate: [9, 3, 9] }}
        transition={{ duration: 3.3, repeat: Infinity, ease: 'easeInOut', repeatType: 'mirror', delay: 0.6 }}>
        <ellipse cx="63" cy="52" rx="17" ry="13" fill={c2} />
        <ellipse cx="68" cy="46" rx="11" ry="8" fill={c3} />
      </motion.g>
      <motion.g style={{ transformOrigin: '40px 44px' }} animate={{ scale: [1, 1.04, 1], rotate: [-3, 3, -3] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', repeatType: 'mirror', delay: 0.15 }}>
        <ellipse cx="40" cy="38" rx="21" ry="16" fill={c3} />
        <ellipse cx="40" cy="30" rx="13" ry="10" fill={c4} />
        <circle cx="37" cy="27" r="4.5" fill="rgba(255,255,255,0.2)" />
      </motion.g>
    </svg>
  );
};

const MiniSunflower = ({ isThirsty }: { isThirsty: boolean }) => {
  const leafColor = isThirsty ? '#9ccc65' : '#558b2f';
  const petalA = isThirsty ? '#ffee58' : '#ffca28';
  const petalB = isThirsty ? '#ffe082' : '#fff59d';
  const angles = [0, 45, 90, 135, 180, 225, 270, 315];
  return (
    <svg viewBox="0 0 60 90" width="94" height="94">
      <motion.g style={{ transformOrigin: '30px 88px' }} animate={{ rotate: [-2.5, 2.5, -2.5] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut', repeatType: 'mirror' }}>
        <path d="M 30 88 Q 28 72 30 50 Q 31 30 30 20" stroke="#4caf50" strokeWidth="4.5" fill="none" strokeLinecap="round" />
        <motion.g style={{ transformOrigin: '30px 63px' }} animate={{ rotate: [-13, -4, -13] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut', repeatType: 'mirror', delay: 0.2 }}>
          <path d="M 30 63 Q 16 55 10 59 Q 14 48 30 55 Z" fill={leafColor} />
        </motion.g>
        <motion.g style={{ transformOrigin: '30px 56px' }} animate={{ rotate: [11, 3, 11] }}
          transition={{ duration: 2.9, repeat: Infinity, ease: 'easeInOut', repeatType: 'mirror', delay: 0.65 }}>
          <path d="M 30 56 Q 44 48 50 52 Q 46 41 30 48 Z" fill={leafColor} />
        </motion.g>
      </motion.g>
      <motion.g style={{ transformOrigin: '30px 22px' }} animate={{ rotate: [-5, 5, -5] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', repeatType: 'mirror' }}>
        {angles.map((angle, i) => {
          const rad = (angle * Math.PI) / 180;
          const px = 30 + 13.5 * Math.cos(rad);
          const py = 22 + 13.5 * Math.sin(rad);
          return (
            <motion.ellipse key={i} cx={px} cy={py} rx="5.5" ry="3"
              fill={i % 2 === 0 ? petalA : petalB}
              transform={`rotate(${angle} ${px} ${py})`}
              animate={{ rx: [5.5, 6.8, 5.5] }}
              transition={{ duration: 1.8, delay: i * 0.19, repeat: Infinity, repeatType: 'mirror' }}
            />
          );
        })}
        <circle cx="30" cy="22" r="11" fill="#4e342e" />
        <circle cx="30" cy="22" r="8.5" fill="#6d4c41" />
        {[...Array(8)].map((_, i) => {
          const a = (i / 8) * Math.PI * 2;
          return <circle key={i} cx={30 + 5 * Math.cos(a)} cy={22 + 5 * Math.sin(a)} r="1.4" fill="#a1887f" />;
        })}
        <circle cx="27" cy="19" r="2.5" fill="rgba(255,255,255,0.2)" />
      </motion.g>
    </svg>
  );
};

// ─── Mini Pot ─────────────────────────────────────────────────────────────────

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
    <svg viewBox="0 0 80 65" width="88" height="65">
      <ellipse cx="40" cy="63" rx="22" ry="4" fill="rgba(0,0,0,0.18)" />
      <path d="M 14 24 Q 11 38 10 51 Q 10 58 18 61 L 62 61 Q 70 58 70 51 Q 69 38 66 24 Z" fill="#c0714a" />
      <path d="M 54 24 Q 62 38 66 51 Q 67 57 62 61 L 63 61 Q 70 57 70 51 Q 69 38 66 24 Z" fill="rgba(0,0,0,0.18)" />
      <path d="M 26 24 Q 17 38 13 51 Q 12 57 18 61 L 17 61 Q 10 57 10 51 Q 11 38 14 24 Z" fill="rgba(255,200,150,0.25)" />
      <path d="M 12 39 Q 40 41 68 39 L 68 43 Q 40 45 12 43 Z" fill="rgba(0,0,0,0.08)" />
      <rect x="6" y="15" width="68" height="11" rx="5.5" fill="#d4845a" />
      <rect x="6" y="15" width="68" height="5" rx="4" fill="rgba(255,255,255,0.22)" />
      <motion.ellipse cx="40" cy="19" rx="27" ry="6"
        animate={{ fill: isThirsty ? '#9e7b6e' : '#2a160a' }}
        transition={{ duration: 1.5 }}
      />
      {!isThirsty && <ellipse cx="34" cy="18" rx="9" ry="2.5" fill="rgba(120,210,255,0.28)" />}
      {isThirsty && (
        <g opacity="0.6">
          <path d="M 32 18 L 35 22 L 40 20" stroke="#7b5448" strokeWidth="1" fill="none" strokeLinecap="round" />
          <path d="M 43 19 L 45 23" stroke="#7b5448" strokeWidth="0.9" fill="none" strokeLinecap="round" />
        </g>
      )}
      <ellipse cx="40" cy="61" rx="3" ry="1.2" fill="rgba(0,0,0,0.25)" />
    </svg>
  </motion.div>
);

// ─── Stat Bar ─────────────────────────────────────────────────────────────────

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
      {/* tick marks */}
      {[25, 50, 75].map(t => (
        <div key={t} className="absolute top-0 bottom-0 w-px bg-ink/20" style={{ left: `${t}%` }} />
      ))}
    </div>
  </div>
);

// ─── Watering Ripple ──────────────────────────────────────────────────────────

const WateringRipple = ({ active }: { active: boolean }) => (
  <AnimatePresence>
    {active && (
      <motion.div
        className="absolute inset-0 pointer-events-none z-20 overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        {/* rain streaks */}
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
        {/* splash ripples at bottom */}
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

// ─── Main Component ───────────────────────────────────────────────────────────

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
  const growth = Math.min(100, (diasPlantio / 30) * 100);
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

  const PlantSprite = growth < 25 ? MiniSeedling
    : growth < 55 ? MiniHerb
    : growth < 85 ? MiniBush
    : MiniSunflower;

  const formatDate = (dStr: string) => {
    const d = new Date(dStr + 'T00:00:00');
    return `${String(d.getDate()).padStart(2,'0')}/${String(d.getMonth()+1).padStart(2,'0')}`;
  };

  // Day-time sky color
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
            className="p-2 bg-red-500/15 text-red-400 hover:bg-red-500 hover:text-white border border-red-500/30 hover:border-red-500 transition-colors"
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
        {/* clouds / stars ambient */}
        {!isNight && (
          <motion.div
            className="absolute top-4 left-8 w-16 h-5 rounded-full bg-white/50"
            style={{ filter: 'blur(5px)' }}
            animate={{ x: [-8, 8, -8] }}
            transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          />
        )}

        {/* background photo */}
        {planta.fotoUrl && (
          <img
            src={planta.fotoUrl}
            alt={planta.nome}
            className="absolute inset-0 w-full h-full object-cover opacity-30"
          />
        )}

        {/* watering rain overlay */}
        <WateringRipple active={isWatering} />

        {/* just-watered sparkles */}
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
                    exit={{}}
                    transition={{ duration: 0.65, delay: i * 0.04, ease: 'easeOut' }}
                  />
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>

        {/* plant + pot centered */}
        <div className="relative flex flex-col items-center z-10">
          {/* thirst alert pill */}
          {isThirsty && !isWatering && (
            <motion.div
              className="mb-2 px-3 py-1 bg-red-500 text-white text-[9px] font-black uppercase tracking-widest border-2 border-white shadow-[2px_2px_0px_rgba(0,0,0,1)]"
              animate={{ opacity: [1, 0.4, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              💧 Sede crítica
            </motion.div>
          )}

          {/* plant sprite with overall wind sway */}
          <motion.div
            style={{ originX: '50%', originY: '100%' }}
            animate={{
              rotate: isThirsty ? [-10, 10, -10] : [-3, 3, -3],
              y: justWatered ? [0, -16, 5, -8, 2, 0] : 0,
              scale: justWatered ? [1, 1.1, 0.95, 1.05, 1] : 1,
            }}
            transition={
              justWatered
                ? { duration: 0.75, ease: 'easeOut' }
                : { duration: isThirsty ? 1.7 : 4, repeat: Infinity, ease: 'easeInOut', repeatType: 'mirror' }
            }
          >
            <PlantSprite isThirsty={isThirsty} />
          </motion.div>

          {/* pot */}
          <div className="mt-[-8px]">
            <MiniPot isThirsty={isThirsty} isWatering={isWatering} />
          </div>
        </div>

        {/* photo upload overlay */}
        <label
          className="absolute inset-0 cursor-pointer z-30 flex items-start justify-end p-3"
          onMouseEnter={() => setHovering(true)}
          onMouseLeave={() => setHovering(false)}
          title="Atualizar foto"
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

        {/* date chips */}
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
        {/* water button */}
        <motion.button
          onClick={handleWater}
          disabled={isWatering || (!isThirsty && hydration > 80)}
          className={`w-full py-3.5 border-4 border-b-[6px] font-black uppercase tracking-widest flex items-center justify-center gap-2.5 text-base transition-all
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

        {/* companion + days info row */}
        <div className="flex gap-2">
          {onAddCompanion && !planta.companheiraNome && (
            <button
              onClick={() => onAddCompanion(planta.id)}
              className="flex-1 py-2 border-2 border-ink text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-1.5 hover:bg-ink hover:text-white transition-colors"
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
