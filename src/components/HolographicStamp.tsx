import React, { useRef, useState, useCallback, useEffect } from 'react';
import { motion } from 'motion/react';

interface HolographicStampProps {
  icon: React.ReactNode;
  name: string;
  desc: string;
  unlocked: boolean;
  rarity?: 'common' | 'rare' | 'epic' | 'legendary';
  index?: number;
}

// Deterministic pseudo-random from string seed
const hashSeed = (str: string) => {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = ((h << 5) - h + str.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
};

const RARITY_CONFIG = {
  common: {
    label: 'Comum',
    border: 'border-gray-400',
    bg: 'from-gray-100 to-gray-200',
    glow: 'rgba(156,163,175,0.3)',
    holoColors: ['#a8a8a8', '#c0c0c0', '#d4d4d4'],
    shine: 'linear-gradient(125deg, rgba(180,180,180,0.0) 0%, rgba(200,200,200,0.4) 40%, rgba(220,220,220,0.0) 60%)',
  },
  rare: {
    label: 'Raro',
    border: 'border-blue-400',
    bg: 'from-blue-100 to-indigo-200',
    glow: 'rgba(99,102,241,0.4)',
    holoColors: ['#818cf8', '#6366f1', '#a5b4fc'],
    shine: 'linear-gradient(125deg, rgba(99,102,241,0.0) 0%, rgba(129,140,248,0.5) 40%, rgba(165,180,252,0.0) 60%)',
  },
  epic: {
    label: 'Épico',
    border: 'border-purple-400',
    bg: 'from-purple-100 to-fuchsia-200',
    glow: 'rgba(168,85,247,0.5)',
    holoColors: ['#c084fc', '#a855f7', '#e879f9'],
    shine: 'linear-gradient(125deg, rgba(168,85,247,0.0) 0%, rgba(192,132,252,0.6) 40%, rgba(232,121,249,0.0) 60%)',
  },
  legendary: {
    label: 'Lendário',
    border: 'border-yellow-400',
    bg: 'from-yellow-100 to-amber-200',
    glow: 'rgba(245,158,11,0.6)',
    holoColors: ['#fbbf24', '#f59e0b', '#fcd34d'],
    shine: 'linear-gradient(125deg, rgba(245,158,11,0.0) 0%, rgba(251,191,36,0.7) 40%, rgba(252,211,77,0.0) 60%)',
  },
};

export const HolographicStamp: React.FC<HolographicStampProps> = ({
  icon,
  name,
  desc,
  unlocked,
  rarity = 'common',
  index = 0,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [gyroSupported, setGyroSupported] = useState(false);
  const rafRef = useRef<number | undefined>(undefined);
  const config = RARITY_CONFIG[rarity];
  const seed = hashSeed(name);

  // Generate unique particle positions from name seed
  const particles = Array.from({ length: rarity === 'legendary' ? 12 : rarity === 'epic' ? 8 : 5 }, (_, i) => ({
    x: ((seed * (i + 1) * 7) % 100),
    y: ((seed * (i + 1) * 13) % 100),
    delay: ((seed * (i + 1)) % 30) / 10,
    size: 1 + ((seed * (i + 1)) % 3),
  }));

  // Mouse tilt handler
  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const mouseX = e.clientX - centerX;
    const mouseY = e.clientY - centerY;
    // Normalize to -1 to 1
    const tiltX = -(mouseY / (rect.height / 2)) * 20; // max 20deg
    const tiltY = (mouseX / (rect.width / 2)) * 20;
    setTilt({ x: tiltX, y: tiltY });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setTilt({ x: 0, y: 0 });
    setIsHovering(false);
  }, []);

  const handleMouseEnter = useCallback(() => {
    setIsHovering(true);
  }, []);

  // Gyroscope / Device orientation support for mobile
  useEffect(() => {
    if (!unlocked) return;

    const handleOrientation = (e: DeviceOrientationEvent) => {
      const beta = e.beta ?? 0;   // -180 to 180 (front-to-back tilt)
      const gamma = e.gamma ?? 0; // -90 to 90 (left-to-right tilt)
      setGyroSupported(true);
      setTilt({
        x: Math.max(-25, Math.min(25, beta - 45)),  // centered at 45° (natural holding angle)
        y: Math.max(-25, Math.min(25, gamma)),
      });
    };

    window.addEventListener('deviceorientation', handleOrientation, true);
    return () => window.removeEventListener('deviceorientation', handleOrientation, true);
  }, [unlocked]);

  // Idle shimmer animation when not interacting
  useEffect(() => {
    if (!unlocked || isHovering || gyroSupported) return;
    let startTime = Date.now();
    const animate = () => {
      const elapsed = (Date.now() - startTime) / 1000;
      const idleX = Math.sin(elapsed * 0.3 + index) * 5;
      const idleY = Math.cos(elapsed * 0.4 + index) * 5;
      setTilt({ x: idleX, y: idleY });
      rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [unlocked, isHovering, gyroSupported, index]);

  // Calculate holographic gradient angle from tilt
  const holoAngle = 135 + tilt.y * 2 + tilt.x;
  const shineX = 50 + tilt.y * 2;
  const shineY = 50 + tilt.x * 2;

  if (!unlocked) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.06, type: 'spring', stiffness: 200, damping: 20 }}
        className="flex items-center gap-3 p-3 border-2 border-dashed border-terra-300 bg-terra-50/80 opacity-60 transition-all"
      >
        <div className="w-12 h-12 border-2 border-terra-300 bg-terra-100 flex items-center justify-center flex-shrink-0 rounded-lg">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-terra-400">
            <rect width="18" height="11" x="3" y="11" rx="2" ry="2"/>
            <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
          </svg>
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="font-black text-xs uppercase text-terra-400 line-clamp-1">{name}</h4>
          <p className="text-[10px] font-bold text-terra-400">{desc}</p>
        </div>
        <span className="text-[9px] font-black uppercase text-terra-400 px-2 py-0.5 border border-terra-300 bg-terra-100 rounded-full whitespace-nowrap">
          🔒 Bloqueado
        </span>
      </motion.div>
    );
  }

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 15, scale: 0.85 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: index * 0.08, type: 'spring', stiffness: 250, damping: 20 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="relative group cursor-pointer select-none"
      style={{ perspective: '800px' }}
    >
      <motion.div
        animate={{
          rotateX: tilt.x,
          rotateY: tilt.y,
        }}
      transition={{ delay: index * 0.08, type: 'spring', stiffness: 200, damping: 18 }}
        className={`relative overflow-hidden rounded-xl border-2 ${config.border} p-4 shadow-lg`}
        style={{
          transformStyle: 'preserve-3d',
          background: `linear-gradient(${holoAngle}deg, ${config.holoColors[0]}15, ${config.holoColors[1]}08, ${config.holoColors[2]}15)`,
        }}
      >
        {/* ── Base gradient layer ── */}
        <div
          className={`absolute inset-0 bg-gradient-to-br ${config.bg} opacity-60 rounded-xl`}
          style={{ transform: 'translateZ(0)' }}
        />

        {/* ── Holographic rainbow shimmer ── */}
        <div
          className="absolute inset-0 rounded-xl pointer-events-none transition-opacity duration-300"
          style={{
            opacity: isHovering ? 0.9 : 0.5,
            background: `
              linear-gradient(
                ${holoAngle}deg,
                rgba(255,0,0,0.08) 0%,
                rgba(255,154,0,0.08) 10%,
                rgba(208,222,33,0.10) 20%,
                rgba(79,220,74,0.10) 30%,
                rgba(63,218,216,0.10) 40%,
                rgba(47,201,226,0.10) 50%,
                rgba(28,127,238,0.10) 60%,
                rgba(95,21,242,0.08) 70%,
                rgba(186,12,248,0.08) 80%,
                rgba(251,7,217,0.06) 90%,
                rgba(255,0,0,0.06) 100%
              )
            `,
            backgroundSize: '200% 200%',
            backgroundPosition: `${shineX}% ${shineY}%`,
            mixBlendMode: 'color-dodge',
            transform: 'translateZ(1px)',
          }}
        />

        {/* ── Shine / glare spot ── */}
        <div
          className="absolute inset-0 rounded-xl pointer-events-none"
          style={{
            opacity: isHovering ? 0.7 : 0.3,
            background: `radial-gradient(circle at ${shineX}% ${shineY}%, rgba(255,255,255,0.8) 0%, rgba(255,255,255,0) 60%)`,
            transform: 'translateZ(2px)',
            transition: 'opacity 0.3s ease',
          }}
        />

        {/* ── Prismatic micro-lines texture ── */}
        <div
          className="absolute inset-0 rounded-xl pointer-events-none"
          style={{
            opacity: 0.15,
            backgroundImage: `repeating-linear-gradient(
              ${holoAngle + 90}deg,
              transparent,
              transparent 2px,
              rgba(255,255,255,0.3) 2px,
              rgba(255,255,255,0.3) 3px
            )`,
            transform: 'translateZ(1px)',
          }}
        />

        {/* ── Floating sparkle particles ── */}
        {particles.map((p, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full pointer-events-none"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: p.size,
              height: p.size,
              background: config.holoColors[i % config.holoColors.length],
              boxShadow: `0 0 ${p.size * 3}px ${config.holoColors[i % config.holoColors.length]}`,
              transform: 'translateZ(3px)',
            }}
            animate={{
              opacity: [0, 1, 0],
              scale: [0.5, 1.5, 0.5],
            }}
            transition={{
              repeat: Infinity,
              duration: 2 + p.delay,
              delay: p.delay,
              ease: 'easeInOut',
            }}
          />
        ))}

        {/* ── Content ── */}
        <div className="relative flex items-center gap-3" style={{ transform: 'translateZ(4px)' }}>
          {/* Icon container with inner glow */}
          <div
            className="w-12 h-12 border-2 border-white/50 bg-white/80 backdrop-blur-sm flex items-center justify-center flex-shrink-0 rounded-lg relative overflow-hidden"
            style={{
              boxShadow: `0 0 20px ${config.glow}, inset 0 0 20px ${config.glow}`,
            }}
          >
            {/* Icon inner shimmer */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: `radial-gradient(circle at ${shineX}% ${shineY}%, ${config.holoColors[0]}40 0%, transparent 70%)`,
              }}
            />
            <div className="relative z-10">{icon}</div>
          </div>

          <div className="flex-1 min-w-0">
            <h4 className="font-black text-xs uppercase text-ink line-clamp-1 drop-shadow-sm">{name}</h4>
            <p className="text-[10px] font-bold text-terra-600 line-clamp-1">{desc}</p>
          </div>

          {/* Rarity badge */}
          <div className="flex flex-col items-end gap-1 flex-shrink-0">
            <span
              className="text-[8px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full border backdrop-blur-sm"
              style={{
                borderColor: config.holoColors[0],
                background: `${config.holoColors[0]}20`,
                color: config.holoColors[1],
                boxShadow: `0 0 8px ${config.glow}`,
              }}
            >
              ✦ {config.label}
            </span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-emerald-500">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
              <polyline points="22 4 12 14.01 9 11.01"/>
            </svg>
          </div>
        </div>

        {/* ── Edge glow on hover ── */}
        <motion.div
          className="absolute inset-0 rounded-xl pointer-events-none border-2"
          style={{
            borderColor: config.holoColors[0],
            boxShadow: `0 0 15px ${config.glow}, inset 0 0 15px ${config.glow}`,
            transform: 'translateZ(0)',
          }}
          animate={{ opacity: isHovering ? 0.8 : 0.2 }}
          transition={{ duration: 0.3 }}
        />
      </motion.div>
    </motion.div>
  );
};

export default HolographicStamp;
