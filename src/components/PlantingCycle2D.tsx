import { motion } from 'framer-motion';

// ── Step 1: Compostagem ──────────────────────────────────────────────────
const CompostagemScene = () => (
  <div className="relative w-full min-h-[320px] bg-gradient-to-b from-amber-50 via-orange-50 to-amber-100 rounded-3xl border-4 border-ink overflow-hidden flex items-end justify-center pb-6">
    {/* Sky gradient overlay */}
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_transparent_60%,_rgba(180,120,60,0.08)_100%)]" />

    {/* Floating particles background */}
    {[...Array(8)].map((_, i) => (
      <motion.div
        key={`p-${i}`}
        className="absolute w-1.5 h-1.5 rounded-full"
        style={{
          left: `${10 + i * 12}%`,
          top: `${20 + (i % 3) * 15}%`,
          backgroundColor: ['#92400e', '#78350f', '#a16207', '#854d0e', '#713f12', '#92400e', '#78350f', '#a16207'][i],
        }}
        animate={{
          y: [0, 120, 140],
          opacity: [0, 0.6, 0],
          scale: [0.5, 1, 0.3],
        }}
        transition={{ duration: 3 + i * 0.3, delay: i * 0.4, repeat: Infinity, ease: 'easeIn' }}
      />
    ))}

    {/* Composteira (wooden bin) */}
    <div className="relative z-10 flex flex-col items-center">
      {/* Bin */}
      <div className="relative w-44 h-32">
        {/* Back wall */}
        <div className="absolute inset-0 bg-amber-800 rounded-t-lg border-4 border-amber-950" />
        {/* Wood slats */}
        {[0, 1, 2, 3].map(i => (
          <div key={i} className="absolute left-1 right-1 h-[2px] bg-amber-950/30" style={{ top: `${25 + i * 22}%` }} />
        ))}
        {/* Inside fill animating */}
        <motion.div
          className="absolute bottom-1 left-1 right-1 bg-gradient-to-t from-amber-950 via-amber-900 to-amber-800 rounded-b-sm"
          animate={{ height: ['15%', '55%', '65%', '55%'] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        />
        {/* Worms wiggling */}
        {[0, 1].map(i => (
          <motion.div
            key={`w-${i}`}
            className="absolute text-sm z-20"
            style={{ bottom: '12px', left: `${30 + i * 30}%` }}
            animate={{ x: [-3, 3, -3], rotate: [-10, 10, -10] }}
            transition={{ duration: 1.5, delay: i * 0.5, repeat: Infinity }}
          >
            🪱
          </motion.div>
        ))}
        {/* Steam/heat */}
        {[0, 1, 2].map(i => (
          <motion.div
            key={`s-${i}`}
            className="absolute text-base opacity-40"
            style={{ top: '-20px', left: `${25 + i * 20}%` }}
            animate={{ y: [0, -25], opacity: [0.5, 0], scale: [0.8, 1.3] }}
            transition={{ duration: 2, delay: i * 0.6, repeat: Infinity }}
          >
            ♨️
          </motion.div>
        ))}
      </div>

      {/* Items falling into compost */}
      {[
        { emoji: '🍌', x: 15, delay: 0 },
        { emoji: '🥕', x: 35, delay: 0.8 },
        { emoji: '🍎', x: 55, delay: 1.6 },
        { emoji: '☕', x: 75, delay: 2.4 },
        { emoji: '🥬', x: 45, delay: 3.2 },
        { emoji: '🥚', x: 25, delay: 4.0 },
      ].map((item, i) => (
        <motion.div
          key={i}
          className="absolute text-2xl z-30"
          style={{ left: `${item.x}%` }}
          animate={{
            y: ['-80px', '60px'],
            rotate: [0, 180 + i * 30],
            scale: [1, 0.7],
            opacity: [1, 1, 0],
          }}
          transition={{ duration: 2, delay: item.delay, repeat: Infinity, repeatDelay: 3, ease: 'easeIn' }}
        >
          {item.emoji}
        </motion.div>
      ))}
    </div>

    {/* Label */}
    <motion.div
      className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-amber-900 text-white text-[10px] font-black uppercase px-4 py-1.5 rounded-full z-30 tracking-wider"
      animate={{ scale: [1, 1.05, 1] }}
      transition={{ duration: 2, repeat: Infinity }}
    >
      Resíduos → Húmus Vivo
    </motion.div>
  </div>
);

// ── Step 2: Plantio ──────────────────────────────────────────────────────
const PlantioScene = () => (
  <div className="relative w-full min-h-[320px] bg-gradient-to-b from-emerald-50 via-green-50 to-lime-100 rounded-3xl border-4 border-ink overflow-hidden flex items-center justify-center">
    {/* Sun */}
    <motion.div
      className="absolute top-4 right-8 w-16 h-16"
      animate={{ scale: [1, 1.1, 1], rotate: [0, 10, 0] }}
      transition={{ duration: 3, repeat: Infinity }}
    >
      <div className="w-full h-full bg-yellow-300 rounded-full border-4 border-yellow-400 shadow-[0_0_30px_rgba(250,204,21,0.4)]" />
      {/* Sun rays */}
      {[0, 1, 2, 3, 4, 5].map(i => (
        <motion.div
          key={i}
          className="absolute w-1 h-4 bg-yellow-400 rounded-full"
          style={{
            top: '50%',
            left: '50%',
            transformOrigin: '0 0',
            transform: `rotate(${i * 60}deg) translateY(-30px) translateX(-2px)`,
          }}
          animate={{ scaleY: [1, 1.4, 1] }}
          transition={{ duration: 1.5, delay: i * 0.2, repeat: Infinity }}
        />
      ))}
    </motion.div>

    <div className="relative z-10 flex flex-col items-center">
      {/* Vaso de barro detalhado */}
      <div className="relative">
        {/* Pot rim */}
        <div className="w-40 h-5 bg-orange-600 border-2 border-orange-800 rounded-t-xl mx-auto" />
        {/* Pot body */}
        <div className="w-36 h-24 bg-gradient-to-b from-orange-600 to-orange-700 mx-auto rounded-b-2xl border-4 border-orange-800 relative overflow-hidden">
          {/* Terra layers */}
          <div className="absolute bottom-0 left-0 right-0 h-[70%] bg-gradient-to-t from-amber-950 via-amber-900 to-amber-800 rounded-b-xl" />
          {/* Texture dots */}
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-amber-700 rounded-full"
              style={{ bottom: `${10 + i * 8}%`, left: `${15 + i * 12}%` }}
            />
          ))}
        </div>
      </div>

      {/* Seed dropping animation */}
      <motion.div
        className="absolute top-[-30px] z-20"
        animate={{
          y: [0, 65, 65],
          scale: [1, 1, 0],
          opacity: [1, 1, 0],
        }}
        transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 1, times: [0, 0.4, 0.6] }}
      >
        <div className="w-5 h-4 bg-amber-700 rounded-full border-2 border-amber-800 shadow-md" />
      </motion.div>

      {/* Sprout growing */}
      <motion.div
        className="absolute bottom-[75px] z-20"
        animate={{
          scaleY: [0, 0, 0, 1, 1],
          scaleX: [0.5, 0.5, 0.5, 1, 1],
          opacity: [0, 0, 0, 1, 1],
        }}
        transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 1, times: [0, 0.3, 0.5, 0.7, 1] }}
        style={{ transformOrigin: 'bottom center' }}
      >
        {/* Stem */}
        <div className="w-1.5 h-10 bg-gradient-to-t from-green-700 to-green-500 mx-auto rounded-full" />
        {/* Leaves */}
        <div className="flex justify-center -mt-2">
          <motion.div
            className="w-5 h-8 bg-gradient-to-t from-green-600 to-emerald-400 rounded-full -rotate-[30deg] border border-green-700"
            animate={{ rotate: [-30, -25, -30] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <motion.div
            className="w-5 h-8 bg-gradient-to-t from-green-600 to-emerald-400 rounded-full rotate-[30deg] border border-green-700 -ml-2"
            animate={{ rotate: [30, 25, 30] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
          />
        </div>
      </motion.div>

      {/* Ground line */}
      <div className="w-52 h-2 bg-amber-800 rounded-full mt-1 opacity-30" />
    </div>

    {/* Label */}
    <motion.div
      className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-green-800 text-white text-[10px] font-black uppercase px-4 py-1.5 rounded-full z-30 tracking-wider"
      animate={{ scale: [1, 1.05, 1] }}
      transition={{ duration: 2, repeat: Infinity }}
    >
      Semente → Broto → Vida
    </motion.div>
  </div>
);

// ── Step 3: Cuidado ──────────────────────────────────────────────────────
const CuidadoScene = () => (
  <div className="relative w-full min-h-[320px] bg-gradient-to-b from-sky-100 via-blue-50 to-cyan-50 rounded-3xl border-4 border-ink overflow-hidden flex items-center justify-center">
    {/* Cloud */}
    <motion.div
      className="absolute top-6 left-1/2 -translate-x-1/2 z-[5]"
      animate={{ x: [-5, 5, -5] }}
      transition={{ duration: 4, repeat: Infinity }}
    >
      <div className="flex">
        <div className="w-12 h-8 bg-white rounded-full shadow-sm" />
        <div className="w-16 h-12 bg-white rounded-full -ml-4 -mt-2 shadow-sm" />
        <div className="w-10 h-8 bg-white rounded-full -ml-3 shadow-sm" />
      </div>
    </motion.div>

    <div className="relative z-10 flex flex-col items-center mt-8">
      {/* Watering can */}
      <motion.div
        className="absolute -top-2 -right-8 z-30"
        animate={{ rotate: [0, -25, -25, 0] }}
        transition={{ duration: 3, repeat: Infinity, times: [0, 0.3, 0.7, 1] }}
        style={{ transformOrigin: 'right center' }}
      >
        <div className="relative">
          {/* Can body */}
          <div className="w-14 h-10 bg-gradient-to-b from-sky-400 to-sky-500 rounded-lg border-2 border-sky-600" />
          {/* Spout */}
          <div className="absolute -left-6 top-0 w-8 h-2 bg-sky-400 border-2 border-sky-600 rounded-full -rotate-[20deg]" />
          {/* Handle */}
          <div className="absolute -right-1 -top-3 w-5 h-6 border-2 border-sky-600 rounded-t-full bg-transparent" />
        </div>
      </motion.div>

      {/* Water drops */}
      {[0, 1, 2, 3, 4].map(i => (
        <motion.div
          key={i}
          className="absolute z-20"
          style={{ left: `${35 + i * 7}%`, top: '30px' }}
          animate={{
            y: [0, 100, 120],
            opacity: [0, 0.9, 0],
            scaleY: [1, 1.5, 0.5],
          }}
          transition={{ duration: 1.2, delay: 0.8 + i * 0.15, repeat: Infinity, repeatDelay: 1.5 }}
        >
          <div className="w-2 h-3 bg-gradient-to-b from-sky-300 to-blue-500 rounded-full shadow-sm" />
        </motion.div>
      ))}

      {/* Plant in pot */}
      <div className="relative">
        {/* Leaves */}
        <div className="flex justify-center mb-0">
          {[-35, -15, 0, 15, 35].map((rot, i) => (
            <motion.div
              key={i}
              className="w-6 h-14 bg-gradient-to-t from-green-700 to-emerald-400 rounded-full border border-green-600"
              style={{ transform: `rotate(${rot}deg)`, marginLeft: i > 0 ? '-6px' : '0', transformOrigin: 'bottom center' }}
              animate={{ rotate: [rot, rot + 3, rot - 2, rot] }}
              transition={{ duration: 3, delay: i * 0.3, repeat: Infinity }}
            />
          ))}
        </div>
        {/* Stem */}
        <div className="w-2 h-6 bg-green-700 mx-auto rounded-full" />
        {/* Pot */}
        <div className="w-28 h-4 bg-orange-600 border-2 border-orange-800 rounded-t-lg mx-auto" />
        <div className="w-24 h-16 bg-gradient-to-b from-orange-600 to-orange-700 mx-auto rounded-b-2xl border-2 border-orange-800 relative overflow-hidden">
          <div className="absolute bottom-0 left-0 right-0 h-[80%] bg-gradient-to-t from-amber-950 to-amber-800 rounded-b-xl" />
        </div>
      </div>

      {/* Mulch (cobertura morta) */}
      <motion.div
        className="flex gap-1 mt-2 z-10"
        animate={{ opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        {['🍂', '🌾', '🍂', '🌾', '🍂'].map((item, i) => (
          <motion.span
            key={i}
            className="text-sm"
            animate={{ y: [0, -2, 0] }}
            transition={{ duration: 1.5, delay: i * 0.2, repeat: Infinity }}
          >
            {item}
          </motion.span>
        ))}
      </motion.div>
    </div>

    {/* Splash effect on ground */}
    {[0, 1, 2].map(i => (
      <motion.div
        key={`sp-${i}`}
        className="absolute z-[5]"
        style={{ bottom: '60px', left: `${38 + i * 10}%` }}
        animate={{ scale: [0, 1.5, 0], opacity: [0, 0.3, 0] }}
        transition={{ duration: 1, delay: 1 + i * 0.2, repeat: Infinity, repeatDelay: 1.5 }}
      >
        <div className="w-4 h-1 bg-sky-400 rounded-full" />
      </motion.div>
    ))}

    {/* Label */}
    <motion.div
      className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-sky-700 text-white text-[10px] font-black uppercase px-4 py-1.5 rounded-full z-30 tracking-wider"
      animate={{ scale: [1, 1.05, 1] }}
      transition={{ duration: 2, repeat: Infinity }}
    >
      Água + Cobertura = Saúde
    </motion.div>
  </div>
);

// ── Step 4: Colheita ──────────────────────────────────────────────────────
const ColheitaScene = () => (
  <div className="relative w-full min-h-[320px] bg-gradient-to-b from-lime-50 via-emerald-50 to-green-100 rounded-3xl border-4 border-ink overflow-hidden flex items-center justify-center">
    {/* Sparkles */}
    {[...Array(6)].map((_, i) => (
      <motion.div
        key={i}
        className="absolute text-lg"
        style={{ left: `${15 + i * 13}%`, top: `${15 + (i % 3) * 20}%` }}
        animate={{ scale: [0, 1, 0], rotate: [0, 180] }}
        transition={{ duration: 2, delay: i * 0.4, repeat: Infinity }}
      >
        ✨
      </motion.div>
    ))}

    <div className="relative z-10 flex flex-col items-center">
      {/* Main plant - big and lush */}
      <div className="relative">
        {/* Center core (stays) */}
        <motion.div
          className="relative z-20"
          animate={{ scale: [1, 1.02, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          {/* Inner leaves (stays) */}
          {[-10, 0, 10].map((rot, i) => (
            <motion.div
              key={`inner-${i}`}
              className="w-7 h-16 bg-gradient-to-t from-green-700 to-emerald-500 rounded-full border border-green-600 absolute"
              style={{
                transform: `rotate(${rot}deg)`,
                left: `${35 + i * 10}%`,
                bottom: '0',
                transformOrigin: 'bottom center',
              }}
              animate={{ rotate: [rot, rot + 2, rot] }}
              transition={{ duration: 3, delay: i * 0.2, repeat: Infinity }}
            />
          ))}
        </motion.div>

        {/* Outer leaves (get picked) */}
        {[
          { x: -50, y: -20, rot: -40, delay: 0 },
          { x: 50, y: -20, rot: 40, delay: 0.8 },
          { x: -35, y: -40, rot: -25, delay: 1.6 },
          { x: 40, y: -35, rot: 30, delay: 2.4 },
        ].map((leaf, i) => (
          <motion.div
            key={`leaf-${i}`}
            className="absolute z-30"
            style={{ left: '50%', top: '30%' }}
            animate={{
              x: [0, leaf.x * 1.5, leaf.x * 2.5],
              y: [0, leaf.y - 30, leaf.y + 60],
              rotate: [0, leaf.rot * 2, leaf.rot * 4],
              opacity: [1, 1, 0],
              scale: [1, 0.9, 0.6],
            }}
            transition={{
              duration: 2.5,
              delay: leaf.delay,
              repeat: Infinity,
              repeatDelay: 2,
              ease: 'easeOut',
            }}
          >
            <div className="w-6 h-10 bg-gradient-to-t from-green-700 to-emerald-400 rounded-full border border-green-600 shadow-md" />
          </motion.div>
        ))}

        {/* Stem */}
        <div className="w-3 h-14 bg-gradient-to-t from-green-800 to-green-600 mx-auto rounded-full relative z-10" />

        {/* Pot */}
        <div className="w-32 h-4 bg-orange-600 border-2 border-orange-800 rounded-t-lg mx-auto" />
        <div className="w-28 h-[72px] bg-gradient-to-b from-orange-600 to-orange-700 mx-auto rounded-b-2xl border-3 border-orange-800" />
      </div>

      {/* Hand picking */}
      <motion.div
        className="absolute -right-4 top-1/4 z-40 text-4xl"
        animate={{
          x: [20, 0, 0, 20],
          rotate: [0, -10, -10, 0],
          scale: [0.9, 1, 1, 0.9],
        }}
        transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 2 }}
      >
        🤏
      </motion.div>
    </div>

    {/* Basket with collected leaves */}
    <motion.div
      className="absolute bottom-6 right-8 z-20"
      animate={{ y: [0, -3, 0] }}
      transition={{ duration: 2, repeat: Infinity }}
    >
      <div className="text-4xl">🧺</div>
      <motion.div
        className="absolute top-0 left-1 text-lg"
        animate={{ rotate: [-10, 10, -10] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        🥬
      </motion.div>
    </motion.div>

    {/* Label */}
    <motion.div
      className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-emerald-800 text-white text-[10px] font-black uppercase px-4 py-1.5 rounded-full z-30 tracking-wider"
      animate={{ scale: [1, 1.05, 1] }}
      transition={{ duration: 2, repeat: Infinity }}
    >
      Colha de fora → Centro vivo
    </motion.div>
  </div>
);

// ── Export ────────────────────────────────────────────────────────────────
export const PlantingCycle2D = ({ step }: { step: number }) => {
  switch (step) {
    case 1: return <CompostagemScene />;
    case 2: return <PlantioScene />;
    case 3: return <CuidadoScene />;
    case 4: return <ColheitaScene />;
    default: return <CompostagemScene />;
  }
};
