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

      {/* ═══ HERO ═══ */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center py-6 md:py-10"
      >
        <div className="inline-flex items-center justify-center w-16 h-16 md:w-20 md:h-20 bg-emerald-900 border-2 md:border-4 border-ink shadow-[3px_3px_0px_rgba(0,0,0,1)] mb-5">
          <ShieldCheck size={32} className="text-neon-green" />
        </div>
        <h1 className="text-3xl md:text-5xl font-black uppercase tracking-tighter text-ink mb-3 leading-tight">
          Guia de Segurança
        </h1>
        <p className="text-sm md:text-base text-terra-600 font-bold max-w-sm mx-auto leading-relaxed">
          Tudo que você precisa saber para consumir PANCs com segurança.
        </p>
      </motion.div>

      {/* ═══ REGRA DE OURO ═══ */}
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.15 }}
        className="bg-red-600 text-white border-2 md:border-4 border-ink p-6 md:p-10 shadow-[6px_6px_0px_rgba(0,0,0,1)] md:shadow-[10px_10px_0px_rgba(0,0,0,1)] flex flex-col md:flex-row items-center gap-5 md:gap-8"
      >
        <div className="w-16 h-16 md:w-20 md:h-20 bg-white/10 border-2 border-white/30 flex items-center justify-center flex-shrink-0">
          <AlertCircle size={36} className="text-yellow-300" />
        </div>
        <div className="text-center md:text-left">
          <h2 className="text-xl md:text-3xl font-black uppercase mb-1">Na dúvida, não coma.</h2>
          <p className="text-sm font-bold opacity-80">Se não tem certeza do que é, não consuma. Simples assim.</p>
        </div>
      </motion.div>

      {/* ═══ SEMÁFORO ═══ */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-lg md:text-xl font-black uppercase text-ink mb-6 md:mb-8 flex items-center gap-2">
          <ShieldCheck size={20} className="text-emerald-600" /> Nível de segurança
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { icon: <CheckCircle2 size={28} className="text-green-700" />, bg: 'bg-green-50', border: 'border-green-600', shadow: 'rgba(22,163,74,1)', title: 'Pode comer', desc: 'Espécie conhecida e bem documentada.' },
            { icon: <AlertTriangle size={28} className="text-yellow-600" />, bg: 'bg-yellow-50', border: 'border-yellow-500', shadow: 'rgba(234,179,8,1)', title: 'Cozinhar antes', desc: 'Precisa de preparo. Não consuma cru.' },
            { icon: <AlertCircle size={28} className="text-red-700" />, bg: 'bg-red-50', border: 'border-red-600', shadow: 'rgba(220,38,38,1)', title: 'Não consuma', desc: 'Risco alto. Consulte um especialista.' },
          ].map((level, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.1 }}
              whileHover={{ y: -3 }}
              className={\`\${level.bg} border-2 md:border-4 \${level.border} p-5 md:p-6 flex items-start gap-4\`}
              style={{ boxShadow: \`4px 4px 0px \${level.shadow}\` }}
            >
              <div className="flex-shrink-0 mt-0.5">{level.icon}</div>
              <div>
                <h3 className="font-black text-base md:text-lg uppercase text-ink mb-1">{level.title}</h3>
                <p className="text-xs md:text-sm text-terra-700 font-bold">{level.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* ═══ 4 PASSOS ═══ */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-lg md:text-xl font-black uppercase text-ink mb-6 md:mb-8 flex items-center gap-2">
          <Crosshair size={20} className="text-ink" /> Antes de comer
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {[
            { icon: <Search size={24} className="text-ink" />, label: 'Identifique', sub: 'Compare com fotos confiáveis.', bg: 'bg-blue-50', border: 'border-blue-300', shadow: 'rgba(147,197,253,1)' },
            { icon: <Leaf size={24} className="text-ink" />, label: 'Qual parte?', sub: 'Nem tudo é comestível.', bg: 'bg-emerald-50', border: 'border-emerald-300', shadow: 'rgba(110,231,183,1)' },
            { icon: <Flame size={24} className="text-ink" />, label: 'Precisa cozinhar?', sub: 'Algumas exigem fervura.', bg: 'bg-orange-50', border: 'border-orange-300', shadow: 'rgba(253,186,116,1)' },
            { icon: <MapPin size={24} className="text-ink" />, label: 'Onde colheu?', sub: 'Evite beira de estrada.', bg: 'bg-purple-50', border: 'border-purple-300', shadow: 'rgba(196,181,253,1)' },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.08 }}
              whileHover={{ y: -3 }}
              className={\`\${item.bg} border-2 \${item.border} p-4 md:p-5 text-center\`}
              style={{ boxShadow: \`3px 3px 0px \${item.shadow}\` }}
            >
              <div className="inline-flex items-center justify-center w-10 h-10 md:w-12 md:h-12 border-2 border-ink bg-white mb-3">
                {item.icon}
              </div>
              <h4 className="font-black text-xs md:text-sm uppercase text-ink leading-tight">{item.label}</h4>
              <p className="text-[10px] md:text-xs text-terra-600 font-bold mt-1">{item.sub}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* ═══ IDENTIFICAÇÃO ═══ */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="bg-emerald-950 border-2 md:border-4 border-ink p-5 md:p-10 shadow-[4px_4px_0px_rgba(34,197,94,1)] md:shadow-[8px_8px_0px_rgba(34,197,94,1)]"
      >
        <h2 className="text-lg md:text-xl font-black uppercase text-neon-green mb-6 md:mb-8 flex items-center gap-2">
          <Eye size={20} /> Como identificar
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            { num: '1', icon: <Eye size={20} className="text-neon-green" />, text: 'Observe folhas, caule e flores' },
            { num: '2', icon: <Search size={20} className="text-neon-green" />, text: 'Compare em mais de uma fonte' },
            { num: '3', icon: <AlertTriangle size={20} className="text-neon-green" />, text: 'Nome popular engana — pesquise o científico' },
            { num: '4', icon: <ShieldCheck size={20} className="text-neon-green" />, text: 'Ficou em dúvida? Não coma' },
          ].map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.1 }}
              className="flex items-center gap-4 bg-white/5 border border-white/10 p-4 hover:bg-white/10 hover:border-neon-green/50 transition-all"
            >
              <div className="w-10 h-10 bg-white/5 border border-white/20 flex items-center justify-center flex-shrink-0">
                {step.icon}
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-neon-green font-black text-xl">{step.num}</span>
                <span className="text-white font-black text-sm uppercase leading-tight">{step.text}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* ═══ O QUE COMER ═══ */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-lg md:text-xl font-black uppercase text-ink mb-6 md:mb-8 flex items-center gap-2">
          <CheckCircle2 size={20} className="text-emerald-600" /> Partes comestíveis
        </h2>
        <div className="space-y-2">
          {[
            { nome: 'Ora-pro-nóbis', partes: ['Folhas', 'Flores', 'Frutos'], status: 'Cru', color: 'bg-green-500' },
            { nome: 'Peixinho', partes: ['Folhas'], status: 'Refogado', color: 'bg-orange-400' },
            { nome: 'Taioba', partes: ['Folhas'], status: 'Cozido', color: 'bg-red-500' },
            { nome: 'Beldroega', partes: ['Folhas', 'Caules'], status: 'Cru', color: 'bg-green-500' },
            { nome: 'Capuchinha', partes: ['Folhas', 'Flores', 'Sementes'], status: 'Cru', color: 'bg-green-500' },
            { nome: 'Bertalha', partes: ['Folhas'], status: 'Cozido', color: 'bg-red-500' },
            { nome: 'Serralha', partes: ['Folhas'], status: 'Refogado', color: 'bg-orange-400' },
          ].map((plant, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -8 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.2, delay: i * 0.04 }}
              className="bg-white border-2 border-ink p-3 md:p-4 flex flex-wrap items-center gap-3 hover:bg-neon-green/5 transition-colors shadow-[2px_2px_0px_rgba(0,0,0,1)]"
            >
              <Leaf size={18} className="text-emerald-600 flex-shrink-0" />
              <span className="font-black text-sm text-ink uppercase flex-1 min-w-[90px]">{plant.nome}</span>
              <div className="flex flex-wrap gap-1">
                {plant.partes.map((p, j) => (
                  <span key={j} className="text-[10px] font-black uppercase bg-terra-100 text-ink px-2 py-0.5 border border-ink/30">
                    {p}
                  </span>
                ))}
              </div>
              <span className={\`text-[10px] font-black uppercase text-white px-3 py-1 \${plant.color}\`}>
                {plant.status}
              </span>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-4 bg-orange-50 border-2 md:border-4 border-orange-400 p-4 md:p-5 flex items-start gap-3 shadow-[3px_3px_0px_rgba(251,146,60,1)]"
        >
          <Flame size={20} className="text-orange-500 flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="font-black text-sm uppercase text-orange-800 mb-1">Taioba e Bertalha: sempre cozinhe!</h4>
            <p className="text-xs text-terra-700 font-bold">Cruas causam irritação forte na garganta. Ferva pelo menos 10 minutos.</p>
          </div>
        </motion.div>
      </motion.section>

      {/* ═══ LIMPEZA ═══ */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="bg-sky-50 border-2 md:border-4 border-ink p-5 md:p-8 shadow-[4px_4px_0px_rgba(56,189,248,1)]"
      >
        <h2 className="text-lg md:text-xl font-black uppercase text-ink mb-5 flex items-center gap-2">
          <Droplets size={20} className="text-sky-500" /> Como lavar
        </h2>
        <div className="grid grid-cols-3 gap-2 md:gap-4 text-center">
          {[
            { icon: <Droplets size={24} className="text-sky-600" />, num: '1', text: 'Lave folha a folha' },
            { icon: <ShieldCheck size={24} className="text-sky-600" />, num: '2', text: 'Água sanitária 15 min' },
            { icon: <Droplets size={24} className="text-sky-600" />, num: '3', text: 'Enxágue bem' },
          ].map((step, i) => (
            <div key={i} className="bg-white border-2 border-ink p-3 md:p-5 shadow-[2px_2px_0px_rgba(0,0,0,1)]">
              <div className="inline-flex items-center justify-center w-10 h-10 border-2 border-sky-300 bg-sky-50 mb-2">
                {step.icon}
              </div>
              <div className="text-xl md:text-2xl font-black text-sky-500 mb-1">{step.num}</div>
              <p className="text-[10px] md:text-xs font-black text-ink uppercase leading-tight">{step.text}</p>
            </div>
          ))}
        </div>
      </motion.section>

      {/* ═══ PRAGAS ═══ */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-lg md:text-xl font-black uppercase text-ink mb-6 md:mb-8 flex items-center gap-2">
          <Bug size={20} className="text-red-500" /> Sua planta tá doente?
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
          {[
            { icon: <Bug size={20} className="text-red-500" />, problem: 'Pulgões brancos', fix: 'Sabão de coco + água. Borrife 3 dias seguidos.', fixIcon: <Droplets size={16} className="text-green-600" /> },
            { icon: <Bug size={20} className="text-orange-500" />, problem: 'Lesmas e caracóis', fix: 'Potinho com cerveja velha enterrado no chão.', fixIcon: <CheckCircle2 size={16} className="text-green-600" /> },
            { icon: <Leaf size={20} className="text-yellow-500" />, problem: 'Folhas amarelando', fix: 'Húmus de minhoca ou borra de café curtida.', fixIcon: <Sprout size={16} className="text-green-600" /> },
            { icon: <AlertTriangle size={20} className="text-blue-500" />, problem: 'Fungo branco', fix: 'Leite + água borrifado com sol da manhã.', fixIcon: <Sun size={16} className="text-green-600" /> },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.08 }}
              whileHover={{ y: -2 }}
              className="bg-white border-2 md:border-4 border-ink p-4 md:p-5 shadow-[3px_3px_0px_rgba(0,0,0,1)]"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-9 h-9 border-2 border-ink flex items-center justify-center bg-red-50 flex-shrink-0">
                  {item.icon}
                </div>
                <h4 className="font-black text-sm uppercase text-ink">{item.problem}</h4>
              </div>
              <div className="bg-emerald-50 border-2 border-emerald-300 p-3 flex items-start gap-3 shadow-[2px_2px_0px_rgba(16,185,129,0.4)]">
                <div className="flex-shrink-0 mt-0.5">{item.fixIcon}</div>
                <p className="text-xs md:text-sm font-black text-emerald-800">{item.fix}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* ═══ EMERGÊNCIA ═══ */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="bg-red-600 text-white border-2 md:border-4 border-ink p-5 md:p-10 shadow-[6px_6px_0px_rgba(0,0,0,1)] md:shadow-[10px_10px_0px_rgba(0,0,0,1)]"
      >
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 md:w-16 md:h-16 bg-white/10 border-2 border-white/30 mb-4">
            <AlertCircle size={32} className="text-yellow-300" />
          </div>
          <h2 className="text-xl md:text-3xl font-black uppercase mb-2">Passou mal?</h2>
          <p className="text-sm font-bold opacity-80 max-w-xs mx-auto">
            Pare de comer. Não provoque vômito. Ligue agora:
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-4">
          {[
            { icon: <Phone size={22} />, nome: 'CIATOX', num: '0800-014-8110', sub: 'Intoxicação' },
            { icon: <HeartPulse size={22} />, nome: 'SAMU', num: '192', sub: 'Urgência' },
            { icon: <AlertCircle size={22} />, nome: 'Bombeiros', num: '193', sub: 'Socorro' },
          ].map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.02 }}
              className="bg-white text-ink border-2 md:border-4 border-ink p-4 md:p-6 text-center shadow-[3px_3px_0px_rgba(0,0,0,1)]"
            >
              <div className="inline-flex items-center justify-center w-10 h-10 border-2 border-ink bg-red-50 mb-2 text-red-600">
                {item.icon}
              </div>
              <span className="block text-[10px] font-black uppercase text-terra-500 tracking-widest">{item.sub}</span>
              <h3 className="text-base md:text-lg font-black uppercase">{item.nome}</h3>
              <div className="text-xl md:text-2xl font-black text-red-600 mt-1">{item.num}</div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* ═══ LEMBRE SEMPRE ═══ */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="bg-ink text-white border-2 md:border-4 border-ink p-5 md:p-8 shadow-[4px_4px_0px_rgba(34,197,94,1)]"
      >
        <h3 className="text-center text-xs md:text-sm font-black uppercase text-neon-green mb-4 tracking-widest">
          Lembre sempre
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-center">
          {[
            { icon: <FileText size={20} className="text-neon-green" />, text: 'Site não substitui especialista' },
            { icon: <Leaf size={20} className="text-neon-green" />, text: 'Nem toda parte da planta se come' },
            { icon: <ShieldCheck size={20} className="text-neon-green" />, text: 'Na dúvida, não coma' },
          ].map((item, i) => (
            <div key={i} className="flex flex-col items-center gap-2 bg-white/5 border border-white/10 p-4">
              {item.icon}
              <p className="text-xs font-black uppercase text-white/90">{item.text}</p>
            </div>
          ))}
        </div>
      </motion.div>

    </div>
  );
};`;

content = content.substring(0, startIdx) + newComponent + content.substring(endIdx);
fs.writeFileSync(filePath, content);
console.log('SegurancaPage replaced with mature visual version.');
