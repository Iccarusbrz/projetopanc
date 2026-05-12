const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'App.tsx');
let content = fs.readFileSync(filePath, 'utf8');

const startMarker = 'const SegurancaPage = () => {';
const endMarker = '\nconst MinhaHortaPage';

const startIdx = content.indexOf(startMarker);
const endIdx = content.indexOf(endMarker, startIdx);

if (startIdx === -1 || endIdx === -1) {
  console.log('Could not find boundaries. start:', startIdx, 'end:', endIdx);
  process.exit(1);
}

const newComponent = `const SegurancaPage = () => {
  return (
    <div className="py-6 px-3 md:py-12 md:px-4 max-w-5xl mx-auto space-y-10 md:space-y-16">

      {/* ═══ HERO VISUAL ═══ */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center py-8 md:py-12"
      >
        <div className="inline-flex items-center justify-center w-20 h-20 md:w-24 md:h-24 bg-neon-green border-4 border-ink shadow-[4px_4px_0px_rgba(0,0,0,1)] mb-6">
          <ShieldCheck size={40} className="text-ink" />
        </div>
        <h1 className="text-3xl md:text-5xl font-black uppercase tracking-tighter text-ink mb-3">
          Segurança com PANCs
        </h1>
        <p className="text-base md:text-lg text-terra-600 font-bold max-w-md mx-auto">
          Guia visual para consumir plantas com segurança.
        </p>
      </motion.div>

      {/* ═══ REGRA DE OURO — Grande e visual ═══ */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="bg-red-600 text-white border-2 md:border-4 border-ink p-6 md:p-10 shadow-[6px_6px_0px_rgba(0,0,0,1)] md:shadow-[10px_10px_0px_rgba(0,0,0,1)] text-center"
      >
        <div className="text-6xl md:text-8xl mb-4">🚫</div>
        <h2 className="text-2xl md:text-4xl font-black uppercase mb-2">Na dúvida, NÃO coma!</h2>
        <p className="text-sm md:text-base font-bold opacity-90 max-w-sm mx-auto">
          Se não tem certeza do que é, não coloque na boca.
        </p>
      </motion.div>

      {/* ═══ SEMÁFORO VISUAL — 3 blocos grandes com emojis ═══ */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-xl md:text-2xl font-black uppercase text-ink text-center mb-6 md:mb-8">
          🚦 Semáforo de Segurança
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">

          {/* VERDE */}
          <motion.div
            whileHover={{ y: -4 }}
            className="bg-green-100 border-2 md:border-4 border-green-600 p-6 md:p-8 text-center shadow-[4px_4px_0px_rgba(22,163,74,1)]"
          >
            <div className="text-5xl md:text-6xl mb-3">✅</div>
            <h3 className="text-lg md:text-xl font-black uppercase text-green-800 mb-2">Pode comer</h3>
            <p className="text-sm text-green-700 font-bold">Planta conhecida e documentada. Sem risco de confusão.</p>
          </motion.div>

          {/* AMARELO */}
          <motion.div
            whileHover={{ y: -4 }}
            className="bg-yellow-100 border-2 md:border-4 border-yellow-500 p-6 md:p-8 text-center shadow-[4px_4px_0px_rgba(234,179,8,1)]"
          >
            <div className="text-5xl md:text-6xl mb-3">⚠️</div>
            <h3 className="text-lg md:text-xl font-black uppercase text-yellow-800 mb-2">Atenção!</h3>
            <p className="text-sm text-yellow-700 font-bold">Cozinhe antes de comer. Não consuma cru.</p>
          </motion.div>

          {/* VERMELHO */}
          <motion.div
            whileHover={{ y: -4 }}
            className="bg-red-100 border-2 md:border-4 border-red-600 p-6 md:p-8 text-center shadow-[4px_4px_0px_rgba(220,38,38,1)]"
          >
            <div className="text-5xl md:text-6xl mb-3">🛑</div>
            <h3 className="text-lg md:text-xl font-black uppercase text-red-800 mb-2">Não coma!</h3>
            <p className="text-sm text-red-700 font-bold">Alto risco. Precisa de um especialista para confirmar.</p>
          </motion.div>
        </div>
      </motion.section>

      {/* ═══ 4 PASSOS VISUAIS — ícones gigantes ═══ */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-xl md:text-2xl font-black uppercase text-ink text-center mb-6 md:mb-8">
          Antes de Comer, Faça Isso 👇
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { emoji: '🔍', label: 'Identifique', sub: 'Compare com fotos.', bg: 'bg-blue-50', border: 'border-blue-400', shadow: 'rgba(96,165,250,1)' },
            { emoji: '🌿', label: 'Qual parte?', sub: 'Nem tudo é comestível.', bg: 'bg-green-50', border: 'border-green-400', shadow: 'rgba(74,222,128,1)' },
            { emoji: '🍳', label: 'Preparo', sub: 'Algumas precisam fervura.', bg: 'bg-orange-50', border: 'border-orange-400', shadow: 'rgba(251,146,60,1)' },
            { emoji: '📍', label: 'Onde colheu?', sub: 'Nada de beira de estrada.', bg: 'bg-purple-50', border: 'border-purple-400', shadow: 'rgba(192,132,252,1)' },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.1 }}
              whileHover={{ y: -4, scale: 1.02 }}
              className={\`\${item.bg} border-2 md:border-4 \${item.border} p-4 md:p-6 text-center\`}
              style={{ boxShadow: \`3px 3px 0px \${item.shadow}\` }}
            >
              <div className="text-4xl md:text-5xl mb-2">{item.emoji}</div>
              <h4 className="font-black text-sm md:text-base uppercase text-ink">{item.label}</h4>
              <p className="text-[11px] md:text-xs text-terra-600 font-bold mt-1">{item.sub}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* ═══ GUIA VISUAL 1-2-3-4 — escuro com neon ═══ */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="bg-ink border-2 md:border-4 border-ink p-5 md:p-10 shadow-[4px_4px_0px_rgba(34,197,94,1)] md:shadow-[8px_8px_0px_rgba(34,197,94,1)]"
      >
        <h2 className="text-xl md:text-2xl font-black uppercase text-neon-green text-center mb-6 md:mb-8">
          🧭 Como Identificar a Planta
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
          {[
            { num: '1', emoji: '👁️', text: 'Olhe as folhas, caule e flores' },
            { num: '2', emoji: '📚', text: 'Compare em mais de uma fonte' },
            { num: '3', emoji: '🏷️', text: 'Nome popular engana! Pesquise o nome certo' },
            { num: '4', emoji: '❓', text: 'Ficou em dúvida? NÃO coma!' },
          ].map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.1 }}
              className="flex items-center gap-3 md:gap-4 bg-white/5 border border-white/10 p-4 md:p-5 hover:bg-white/10 hover:border-neon-green transition-all"
            >
              <span className="text-3xl md:text-4xl">{step.emoji}</span>
              <div>
                <span className="text-neon-green font-black text-xl md:text-2xl mr-2">{step.num}.</span>
                <span className="text-white font-black text-sm md:text-base uppercase">{step.text}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* ═══ O QUE COMER — tabela visual com chips ═══ */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-xl md:text-2xl font-black uppercase text-ink text-center mb-6 md:mb-8">
          🍽️ O que comer de cada planta
        </h2>
        <div className="space-y-3">
          {[
            { nome: 'Ora-pro-nóbis', emoji: '🌱', partes: ['Folhas', 'Flores', 'Frutos'], como: '✅ Cru', comoColor: 'bg-green-500' },
            { nome: 'Peixinho', emoji: '🐟', partes: ['Folhas'], como: '🍳 Refogado', comoColor: 'bg-orange-400' },
            { nome: 'Taioba', emoji: '🍃', partes: ['Folhas'], como: '🔥 Cozido!', comoColor: 'bg-red-500' },
            { nome: 'Beldroega', emoji: '☘️', partes: ['Folhas', 'Caules'], como: '✅ Cru', comoColor: 'bg-green-500' },
            { nome: 'Capuchinha', emoji: '🌺', partes: ['Folhas', 'Flores', 'Sementes'], como: '✅ Cru', comoColor: 'bg-green-500' },
            { nome: 'Bertalha', emoji: '🥬', partes: ['Folhas'], como: '🔥 Cozido!', comoColor: 'bg-red-500' },
            { nome: 'Serralha', emoji: '🌿', partes: ['Folhas'], como: '🍳 Refogado', comoColor: 'bg-orange-400' },
          ].map((plant, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.25, delay: i * 0.04 }}
              className="bg-white border-2 border-ink p-3 md:p-4 flex flex-wrap items-center gap-3 hover:bg-neon-green/5 transition-colors shadow-[2px_2px_0px_rgba(0,0,0,1)]"
            >
              <span className="text-2xl md:text-3xl">{plant.emoji}</span>
              <span className="font-black text-sm md:text-base text-ink uppercase flex-1 min-w-[100px]">{plant.nome}</span>
              <div className="flex flex-wrap gap-1">
                {plant.partes.map((p, j) => (
                  <span key={j} className="text-[10px] md:text-xs font-black uppercase bg-terra-100 text-ink px-2 py-0.5 border border-ink">
                    {p}
                  </span>
                ))}
              </div>
              <span className={\`text-[10px] md:text-xs font-black uppercase text-white px-3 py-1 border border-ink \${plant.comoColor}\`}>
                {plant.como}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Alerta visual cozimento */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-4 bg-orange-100 border-2 md:border-4 border-orange-400 p-4 md:p-5 text-center shadow-[3px_3px_0px_rgba(251,146,60,1)]"
        >
          <div className="text-4xl mb-2">🔥</div>
          <p className="text-sm md:text-base text-orange-800 font-black uppercase">
            Taioba e Bertalha: SEMPRE cozinhe antes!
          </p>
          <p className="text-xs text-orange-700 font-bold mt-1">Cruas causam irritação forte na garganta.</p>
        </motion.div>
      </motion.section>

      {/* ═══ LIMPEZA — 3 passos visuais ═══ */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="bg-blue-50 border-2 md:border-4 border-ink p-5 md:p-8 shadow-[4px_4px_0px_rgba(96,165,250,1)] md:shadow-[6px_6px_0px_rgba(96,165,250,1)]"
      >
        <h2 className="text-xl md:text-2xl font-black uppercase text-ink text-center mb-6">
          🧼 Como Lavar as PANCs
        </h2>
        <div className="grid grid-cols-3 gap-3 md:gap-6 text-center">
          {[
            { num: '1', emoji: '🚿', text: 'Lave folha a folha' },
            { num: '2', emoji: '🧪', text: 'Água sanitária 15 min' },
            { num: '3', emoji: '💧', text: 'Enxágue bem' },
          ].map((step, i) => (
            <div key={i} className="bg-white border-2 border-ink p-3 md:p-5 shadow-[2px_2px_0px_rgba(0,0,0,1)]">
              <div className="text-3xl md:text-5xl mb-2">{step.emoji}</div>
              <div className="text-2xl md:text-3xl font-black text-blue-500 mb-1">{step.num}</div>
              <p className="text-[11px] md:text-sm font-black text-ink uppercase leading-tight">{step.text}</p>
            </div>
          ))}
        </div>
      </motion.section>

      {/* ═══ S.O.S. HORTA — pragas com emojis ═══ */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-xl md:text-2xl font-black uppercase text-ink text-center mb-6 md:mb-8">
          🐛 Socorro! Minha Planta Tá Doente
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { emoji: '🪲', problem: 'Pulgões brancos', fix: 'Sabão de coco + água, borrife 3 dias', fixEmoji: '🧴' },
            { emoji: '🐌', problem: 'Lesmas e caracóis', fix: 'Potinho com cerveja no chão resolve', fixEmoji: '🍺' },
            { emoji: '💛', problem: 'Folhas amarelando', fix: 'Húmus de minhoca ou borra de café', fixEmoji: '☕' },
            { emoji: '🤍', problem: 'Fungo branco (oídio)', fix: 'Leite + água — borrife com sol', fixEmoji: '🥛' },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.08 }}
              whileHover={{ y: -3 }}
              className="bg-white border-2 md:border-4 border-ink p-4 md:p-5 shadow-[3px_3px_0px_rgba(0,0,0,1)]"
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="text-3xl md:text-4xl">{item.emoji}</span>
                <h4 className="font-black text-sm md:text-base uppercase text-ink">{item.problem}</h4>
              </div>
              <div className="bg-green-50 border-2 border-green-400 p-3 flex items-center gap-3 shadow-[2px_2px_0px_rgba(74,222,128,1)]">
                <span className="text-2xl md:text-3xl">{item.fixEmoji}</span>
                <p className="text-xs md:text-sm font-black text-green-800">{item.fix}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* ═══ EMERGÊNCIA — grande e impossível de ignorar ═══ */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="bg-red-600 text-white border-2 md:border-4 border-ink p-5 md:p-10 shadow-[6px_6px_0px_rgba(0,0,0,1)] md:shadow-[10px_10px_0px_rgba(0,0,0,1)] text-center"
      >
        <div className="text-5xl md:text-7xl mb-4">🚨</div>
        <h2 className="text-2xl md:text-3xl font-black uppercase mb-3">Passou mal?</h2>
        <p className="text-sm md:text-base font-bold mb-8 opacity-90 max-w-sm mx-auto">
          Pare de comer. Não provoque vômito. Ligue agora:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          {[
            { emoji: '☎️', nome: 'CIATOX', num: '0800-014-8110', sub: 'Intoxicação' },
            { emoji: '🚑', nome: 'SAMU', num: '192', sub: 'Urgência' },
            { emoji: '🚒', nome: 'Bombeiros', num: '193', sub: 'Socorro' },
          ].map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.03 }}
              className="bg-white text-ink border-2 md:border-4 border-ink p-4 md:p-6 shadow-[3px_3px_0px_rgba(0,0,0,1)]"
            >
              <div className="text-3xl md:text-4xl mb-2">{item.emoji}</div>
              <span className="text-[10px] font-black uppercase text-terra-500 tracking-widest">{item.sub}</span>
              <h3 className="text-lg md:text-xl font-black uppercase">{item.nome}</h3>
              <div className="text-2xl md:text-3xl font-black text-red-600 mt-1">{item.num}</div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* ═══ FAIXA FINAL — 3 regrinhas simples ═══ */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="bg-ink text-white border-2 md:border-4 border-ink p-5 md:p-8 shadow-[4px_4px_0px_rgba(34,197,94,1)]"
      >
        <h3 className="text-center text-sm md:text-base font-black uppercase text-neon-green mb-4 md:mb-6 tracking-widest">
          🛡️ Lembre sempre
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-6 text-center">
          {[
            { emoji: '📋', text: 'Site não substitui especialista' },
            { emoji: '🌿', text: 'Nem toda parte da planta se come' },
            { emoji: '🚫', text: 'Na dúvida, NÃO coma' },
          ].map((item, i) => (
            <div key={i} className="flex flex-col items-center gap-2 bg-white/5 border border-white/10 p-4 md:p-5">
              <span className="text-3xl md:text-4xl">{item.emoji}</span>
              <p className="text-xs md:text-sm font-black uppercase text-white">{item.text}</p>
            </div>
          ))}
        </div>
      </motion.div>

    </div>
  );
};`;

content = content.substring(0, startIdx) + newComponent + content.substring(endIdx);
fs.writeFileSync(filePath, content);
console.log('SegurancaPage replaced with visual infographic version.');
