import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Video, AlertTriangle, CheckCircle2, Droplets, Wifi, WifiOff } from 'lucide-react';

// ─── Camera feed definitions ──────────────────────────────────────────────────

interface CameraFeed {
  id: string;
  label: string;
  location: string;
  color: string; // CSS color for the scene tint
  icon: string;
  alertType?: 'watering' | 'activity' | null;
}

const FEEDS: CameraFeed[] = [
  { id: 'cam01', label: 'CAM 01', location: 'HORTA CENTRAL', color: '#1a2f1a', icon: '🌿', alertType: null },
  { id: 'cam02', label: 'CAM 02', location: 'CANTEIRO NORTE', color: '#1a1a2f', icon: '🌻', alertType: 'watering' },
  { id: 'cam03', label: 'CAM 03', location: 'ESTUFA SUL', color: '#2f1a1a', icon: '🪴', alertType: 'activity' },
  { id: 'cam04', label: 'CAM 04', location: 'PÁTIO EXTERNO', color: '#1a2b2b', icon: '🌱', alertType: null },
];

// ─── Scanlines + grain overlay ────────────────────────────────────────────────

const CRTOverlay = () => (
  <>
    {/* Scanlines */}
    <div
      className="absolute inset-0 pointer-events-none z-20"
      style={{
        backgroundImage: 'repeating-linear-gradient(0deg, rgba(0,0,0,0.12) 0px, rgba(0,0,0,0.12) 1px, transparent 1px, transparent 3px)',
        backgroundSize: '100% 3px',
      }}
    />
    {/* Chromatic aberration vignette */}
    <div
      className="absolute inset-0 pointer-events-none z-20 rounded-md"
      style={{
        boxShadow: 'inset 0 0 60px rgba(0,255,100,0.08), inset 0 0 120px rgba(0,0,0,0.6)',
      }}
    />
    {/* Grain */}
    <motion.div
      className="absolute inset-0 pointer-events-none z-20 opacity-5"
      animate={{ backgroundPosition: ['0% 0%', '100% 100%', '0% 100%', '100% 0%', '0% 0%'] }}
      transition={{ duration: 0.12, repeat: Infinity, ease: 'linear' }}
      style={{
        backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'200\' height=\'200\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'200\' height=\'200\' filter=\'url(%23n)\' opacity=\'1\'/%3E%3C/svg%3E")',
        backgroundSize: '200px 200px',
      }}
    />
  </>
);

// ─── REC indicator ────────────────────────────────────────────────────────────

const RecDot = () => {
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const t = setInterval(() => setVisible(v => !v), 900);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="flex items-center gap-1.5">
      <div className={`w-2.5 h-2.5 rounded-full bg-red-500 transition-opacity duration-200 ${visible ? 'opacity-100' : 'opacity-0'}`} style={{ boxShadow: '0 0 6px rgba(239,68,68,0.9)' }} />
      <span className="text-red-400 text-[10px] font-black tracking-widest">REC</span>
    </div>
  );
};

// ─── Simulated garden scene ───────────────────────────────────────────────────

const GardenScene = ({ feed, isActive }: { feed: CameraFeed; isActive: boolean }) => {
  const now = new Date();
  const timeStr = now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  const dateStr = now.toLocaleDateString('pt-BR');

  return (
    <div
      className="relative w-full overflow-hidden rounded-md select-none"
      style={{
        aspectRatio: '16/9',
        background: `radial-gradient(ellipse at 60% 40%, ${feed.color} 0%, #050a05 100%)`,
        fontFamily: 'monospace',
      }}
    >
      <CRTOverlay />

      {/* Simulated garden scene */}
      <div className="absolute inset-0 flex items-end justify-around pb-6 px-4 z-10">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="text-3xl"
            animate={{ rotate: [-3, 3, -3], y: [0, -2, 0] }}
            transition={{ duration: 2.5 + i * 0.4, repeat: Infinity, ease: 'easeInOut', delay: i * 0.3 }}
          >
            {[feed.icon, '🌿', '🌱', '🪴', feed.icon][i]}
          </motion.div>
        ))}
      </div>

      {/* Ground line */}
      <div className="absolute bottom-0 left-0 right-0 h-10 z-10" style={{ background: 'linear-gradient(to top, rgba(30,15,0,0.9), transparent)' }} />

      {/* HUD top bar */}
      <div className="absolute top-2 left-2 right-2 flex justify-between items-center z-30">
        <div className="flex items-center gap-3">
          <RecDot />
          <span className="text-green-400 text-[10px] font-black tracking-widest">{feed.label}</span>
          <span className="text-white/60 text-[9px] font-bold tracking-widest">|</span>
          <span className="text-white/80 text-[9px] font-bold tracking-wider">{feed.location}</span>
        </div>
        <div className="flex items-center gap-2">
          <Wifi size={10} className="text-green-400" />
          <span className="text-white/50 text-[9px] font-mono">{dateStr} {timeStr}</span>
        </div>
      </div>

      {/* Alert badge */}
      <AnimatePresence>
        {feed.alertType && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="absolute bottom-12 left-2 z-30 flex items-center gap-2 px-2 py-1 border border-yellow-400/60 bg-black/70"
          >
            {feed.alertType === 'watering' ? (
              <>
                <Droplets size={12} className="text-blue-400" />
                <span className="text-blue-300 text-[9px] font-black tracking-widest uppercase">⚠ PRECISA DE ÁGUA</span>
              </>
            ) : (
              <>
                <AlertTriangle size={12} className="text-yellow-400" />
                <span className="text-yellow-300 text-[9px] font-black tracking-widest uppercase">⚠ ATIVIDADE DETECTADA</span>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Camera ID bottom-right */}
      <div className="absolute bottom-2 right-2 z-30 text-white/30 text-[8px] font-mono tracking-widest">
        BAIRROS VIVOS • SOROCABA-SP
      </div>

      {/* Active indicator border */}
      {isActive && (
        <div className="absolute inset-0 rounded-md border-2 border-green-400/60 z-40 pointer-events-none" />
      )}
    </div>
  );
};

// ─── Main GardenCamera Component ─────────────────────────────────────────────

export const GardenCamera = () => {
  const [activeFeed, setActiveFeed] = useState<string>('cam01');
  const [tick, setTick] = useState(0);

  // Refresh timestamp every second
  useEffect(() => {
    const t = setInterval(() => setTick(v => v + 1), 1000);
    return () => clearInterval(t);
  }, []);

  const activeCamera = FEEDS.find(f => f.id === activeFeed)!;
  const alertCount = FEEDS.filter(f => f.alertType).length;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="bg-[#0a0f0a] border-4 border-ink shadow-[8px_8px_0px_rgba(34,197,94,1)] overflow-hidden"
    >
      {/* Header */}
      <div className="bg-[#0d1a0d] border-b-2 border-green-900 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Video size={18} className="text-green-400" />
          <div>
            <h3 className="text-green-400 font-black uppercase text-sm tracking-widest">Olhar do Bairro</h3>
            <p className="text-green-900 text-[10px] font-bold uppercase tracking-widest">Sistema de Monitoramento — Hortas Comunitárias</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          {alertCount > 0 && (
            <motion.div
              animate={{ opacity: [1, 0.4, 1] }}
              transition={{ duration: 1.4, repeat: Infinity }}
              className="flex items-center gap-1.5 bg-yellow-900/40 border border-yellow-600/50 px-2 py-1"
            >
              <AlertTriangle size={12} className="text-yellow-400" />
              <span className="text-yellow-300 text-[10px] font-black tracking-widest">{alertCount} ALERTA{alertCount > 1 ? 'S' : ''}</span>
            </motion.div>
          )}
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-green-400" style={{ boxShadow: '0 0 6px rgba(74,222,128,0.9)' }} />
            <span className="text-green-400 text-[10px] font-black tracking-widest">ONLINE</span>
          </div>
        </div>
      </div>

      <div className="p-4 md:p-6 grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Main feed */}
        <div className="lg:col-span-2">
          <GardenScene feed={activeCamera} isActive={true} key={activeFeed + tick} />
          <div className="mt-2 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CheckCircle2 size={12} className="text-green-400" />
              <span className="text-green-400 text-[10px] font-black tracking-widest uppercase">{activeCamera.location} — Transmissão Ao Vivo</span>
            </div>
            <span className="text-white/30 text-[9px] font-mono">1920×1080 • H.264</span>
          </div>
        </div>

        {/* Multiview panel */}
        <div className="flex flex-col gap-3">
          <p className="text-green-800 text-[10px] font-black uppercase tracking-widest mb-1">Câmeras Ativas</p>
          {FEEDS.map(feed => (
            <button
              key={feed.id}
              onClick={() => setActiveFeed(feed.id)}
              className={`relative rounded overflow-hidden border-2 transition-all ${activeFeed === feed.id ? 'border-green-400 shadow-[0_0_12px_rgba(74,222,128,0.4)]' : 'border-green-900/50 hover:border-green-700'}`}
            >
              <GardenScene feed={feed} isActive={activeFeed === feed.id} key={feed.id + Math.floor(tick / 5)} />
              {/* Thumbnail label */}
              <div className="absolute bottom-0 left-0 right-0 bg-black/70 px-2 py-0.5 flex items-center justify-between z-50">
                <span className="text-[9px] font-black text-green-300 tracking-widest">{feed.label} — {feed.location}</span>
                {feed.alertType && <AlertTriangle size={8} className="text-yellow-400 flex-shrink-0" />}
              </div>
            </button>
          ))}

          {/* Status legend */}
          <div className="mt-2 border border-green-900/40 p-3 space-y-1.5">
            <p className="text-green-800 text-[9px] font-black uppercase tracking-widest mb-2">Legendas</p>
            <div className="flex items-center gap-2">
              <Droplets size={10} className="text-blue-400" />
              <span className="text-white/50 text-[9px] font-bold">Planta precisa de água</span>
            </div>
            <div className="flex items-center gap-2">
              <AlertTriangle size={10} className="text-yellow-400" />
              <span className="text-white/50 text-[9px] font-bold">Atividade detectada</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-red-500" />
              <span className="text-white/50 text-[9px] font-bold">REC — Gravando</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
