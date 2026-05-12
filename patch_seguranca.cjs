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
  const safetySteps = [
    { num: '01', title: 'Observe folhas, caule e flores', desc: 'Cada espécie possui detalhes únicos. Compare formato, textura, cor e cheiro antes de coletar.' },
    { num: '02', title: 'Compare com mais de uma fonte', desc: 'Use nosso catálogo, livros especializados e fontes botânicas oficiais. Nunca confie em uma única foto.' },
    { num: '03', title: 'Nunca confie só em nome popular', desc: 'Nomes populares mudam entre regiões. A mesma planta pode ter dezenas de nomes — e nomes iguais para plantas diferentes.' },
    { num: '04', title: 'Em caso de dúvida, não consuma', desc: 'Se houver qualquer incerteza sobre a identificação, pare. Consulte um especialista ou descarte a planta.' },
  ];

  const plantParts = [
    { nome: 'Ora-pro-nóbis', partes: ['Folhas', 'Flores', 'Frutos'], statusLabel: 'Consumo cru seguro', statusColor: 'bg-green-500' },
    { nome: 'Peixinho-da-horta', partes: ['Folhas'], statusLabel: 'Refogado ou empanado', statusColor: 'bg-orange-400' },
    { nome: 'Taioba', partes: ['Folhas'], statusLabel: 'Cozimento obrigatório', statusColor: 'bg-red-500' },
    { nome: 'Beldroega', partes: ['Folhas', 'Caules'], statusLabel: 'Consumo cru seguro', statusColor: 'bg-green-500' },
    { nome: 'Capuchinha', partes: ['Folhas', 'Flores', 'Sementes'], statusLabel: 'Consumo cru seguro', statusColor: 'bg-green-500' },
    { nome: 'Begônia', partes: ['Flores', 'Caules'], statusLabel: 'Consumo cru seguro', statusColor: 'bg-green-500' },
    { nome: 'Bertalha', partes: ['Folhas'], statusLabel: 'Cozimento obrigatório', statusColor: 'bg-red-500' },
    { nome: 'Serralha', partes: ['Folhas'], statusLabel: 'Cru ou refogado', statusColor: 'bg-orange-400' },
  ];

  return (
    <div className="py-12 px-4 max-w-7xl mx-auto space-y-20">

      {/* ── Faixa educativa ── */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-ink text-white border-4 border-ink shadow-[8px_8px_0px_rgba(34,197,94,1)] p-5 flex flex-col md:flex-row items-center justify-between gap-4"
      >
        <h3 className="text-sm font-black uppercase tracking-widest text-neon-green">Como usar este site com segurança</h3>
        <div className="flex flex-wrap items-center gap-6 text-xs font-bold text-white/80">
          <span className="flex items-center gap-2"><ShieldCheck size={14} className="text-neon-green" /> Informação não substitui validação</span>
          <span className="flex items-center gap-2"><Leaf size={14} className="text-neon-green" /> Nem toda parte da planta é comestível</span>
          <span className="flex items-center gap-2"><AlertTriangle size={14} className="text-neon-green" /> Em dúvida, não consuma</span>
        </div>
      </motion.div>

      {/* ═══ 1. HERO ═══ */}
      <motion.header
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="flex flex-col lg:flex-row gap-12 items-start"
      >
        <div className="flex-1 max-w-xl">
          <h1 className="text-6xl font-black uppercase tracking-tighter text-ink leading-[0.95] mb-6">
            Segurança no consumo de PANCs
          </h1>
          <p className="text-lg text-terra-700 font-bold leading-relaxed">
            Aprenda a identificar riscos, evitar confusões e consumir com mais responsabilidade.
            Este guia reúne as práticas essenciais para que sua experiência com plantas alimentícias
            não convencionais seja segura, consciente e saborosa.
          </p>
        </div>

        {/* Painel visual 3 indicadores */}
        <div className="flex-1 w-full lg:max-w-md">
          <div className="bg-white border-4 border-ink shadow-[8px_8px_0px_rgba(0,0,0,1)]">
            {[
              { icon: <Crosshair size={20} className="text-ink" />, title: 'Identificação correta', desc: 'Confirme a espécie antes de coletar ou consumir.' },
              { icon: <Leaf size={20} className="text-ink" />, title: 'Parte comestível', desc: 'Saiba exatamente qual parte da planta é segura.' },
              { icon: <Flame size={20} className="text-ink" />, title: 'Preparo seguro', desc: 'Algumas PANCs exigem fervura ou cocção antes do consumo.' },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.3 + i * 0.12 }}
                className={\`flex items-start gap-4 p-5 \${i < 2 ? 'border-b-4 border-ink' : ''} group hover:bg-neon-green/10 transition-colors\`}
              >
                <div className="w-10 h-10 border-2 border-ink flex items-center justify-center flex-shrink-0 group-hover:bg-neon-green transition-colors">
                  {item.icon}
                </div>
                <div>
                  <h4 className="font-black text-sm uppercase text-ink tracking-wide">{item.title}</h4>
                  <p className="text-xs text-terra-600 font-bold leading-relaxed mt-0.5">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.header>

      {/* ═══ 2. SEMÁFORO ═══ */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center gap-3 mb-2">
          <ShieldCheck size={32} className="text-emerald-600" />
          <h2 className="text-3xl font-black uppercase tracking-tight text-ink">Semáforo de Segurança</h2>
        </div>
        <p className="text-sm text-terra-600 font-bold mb-8 max-w-xl">Classifique o nível de atenção necessário antes de consumir qualquer PANC.</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { borderColor: 'border-green-600', bg: 'bg-green-50', dotColor: 'bg-green-600', shadowColor: 'rgba(22,163,74,1)', title: 'Pode consumir com mais tranquilidade', desc: 'Espécie bem documentada, uso conhecido, baixo risco de confusão com espécies tóxicas.' },
            { borderColor: 'border-yellow-500', bg: 'bg-yellow-50', dotColor: 'bg-yellow-500', shadowColor: 'rgba(234,179,8,1)', title: 'Exige atenção', desc: 'Parte comestível específica, preparo importante, possível confusão com espécies semelhantes.' },
            { borderColor: 'border-red-600', bg: 'bg-red-50', dotColor: 'bg-red-600', shadowColor: 'rgba(220,38,38,1)', title: 'Não consuma sem validação', desc: 'Risco alto de erro de identificação ou toxicidade. Consulte um especialista antes do consumo.' },
          ].map((level, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className={\`\${level.bg} border-4 \${level.borderColor} p-6 shadow-[6px_6px_0px_\${level.shadowColor}] hover:-translate-y-1 hover:-translate-x-1 transition-all\`}
              style={{ boxShadow: \`6px 6px 0px \${level.shadowColor}\` }}
            >
              <div className="flex items-center gap-3 mb-3">
                <div className={\`w-4 h-4 rounded-full \${level.dotColor} border-2 border-ink\`}></div>
                <h4 className="font-black text-sm uppercase text-ink tracking-wide">{level.title}</h4>
              </div>
              <p className="text-xs text-terra-700 font-bold leading-relaxed">{level.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* ═══ 3. ANTES DE CONSUMIR ═══ */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center gap-3 mb-2">
          <AlertCircle size={32} className="text-orange-500" />
          <h2 className="text-3xl font-black uppercase tracking-tight text-ink">Antes de consumir</h2>
        </div>
        <p className="text-sm text-terra-600 font-bold mb-8 max-w-xl">Os quatro passos fundamentais que antecedem qualquer consumo de uma PANC.</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {[
            { icon: <Crosshair size={18} className="text-ink" />, badge: 'Identificação', badgeBg: 'bg-blue-200', title: 'Confirme a espécie', desc: 'Use múltiplas fontes confiáveis e compare flores, folhas e caule. Nomes populares podem enganar — sempre prefira o nome científico.' },
            { icon: <Leaf size={18} className="text-ink" />, badge: 'Consumo', badgeBg: 'bg-green-200', title: 'Saiba qual parte é comestível', desc: 'Nem toda parte de uma PANC é segura. Algumas espécies têm folhas comestíveis, mas frutos tóxicos — e vice-versa.' },
            { icon: <Flame size={18} className="text-ink" />, badge: 'Preparo', badgeBg: 'bg-orange-200', title: 'Entenda o preparo', desc: 'Determinadas PANCs contêm oxalato de cálcio ou outros antinutrientes que só são neutralizados pelo calor. Taioba, por exemplo, nunca deve ser consumida crua.' },
            { icon: <Search size={18} className="text-ink" />, badge: 'Origem', badgeBg: 'bg-purple-200', title: 'Verifique a origem da coleta', desc: 'Nunca colete em beira de estradas movimentadas, próximo a esgotos ou áreas contaminadas. Dê preferência a hortas orgânicas e áreas preservadas.' },
          ].map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="bg-white border-4 border-ink p-6 shadow-[4px_4px_0px_rgba(0,0,0,1)] relative group hover:shadow-[8px_8px_0px_rgba(0,0,0,1)] hover:-translate-y-1 hover:-translate-x-1 transition-all"
            >
              <span className={\`absolute top-0 right-0 text-[10px] font-black uppercase tracking-widest text-ink \${card.badgeBg} px-3 py-1 border-l-4 border-b-4 border-ink\`}>{card.badge}</span>
              <div className="w-10 h-10 border-2 border-ink flex items-center justify-center mb-4 group-hover:bg-neon-green transition-colors">
                {card.icon}
              </div>
              <h4 className="font-black text-base uppercase text-ink mb-2 tracking-wide">{card.title}</h4>
              <p className="text-sm text-terra-700 font-bold leading-relaxed">{card.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* ═══ 4. GUIA DE IDENTIFICAÇÃO ═══ */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className="bg-ink border-4 border-ink p-8 md:p-12 shadow-[12px_12px_0px_rgba(34,197,94,1)]"
      >
        <h2 className="text-3xl font-black uppercase tracking-tight text-neon-green mb-2">Guia de identificação segura</h2>
        <p className="text-sm text-white/70 font-bold mb-8 max-w-xl">Siga esses passos na ordem. Uma identificação errada pode ser grave.</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {safetySteps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="bg-white/5 border-2 border-white/20 p-6 flex flex-col justify-between group hover:bg-white/10 hover:border-neon-green transition-all"
            >
              <div>
                <span className="text-4xl font-black text-neon-green block mb-3">{step.num}</span>
                <h4 className="font-black text-sm uppercase tracking-wide text-white mb-2">{step.title}</h4>
                <p className="text-xs text-white/60 font-bold leading-relaxed">{step.desc}</p>
              </div>
              <div className="w-full h-1 bg-neon-green/20 mt-6 group-hover:bg-neon-green/40 transition-colors"></div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* ═══ 5. O QUE COMER DE CADA PLANTA ═══ */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center gap-3 mb-2">
          <CheckCircle2 size={32} className="text-emerald-500" />
          <h2 className="text-3xl font-black uppercase tracking-tight text-ink">O que comer de cada planta</h2>
        </div>
        <p className="text-sm text-terra-600 font-bold mb-8 max-w-xl">Consulte partes comestíveis e o modo de preparo recomendado para cada PANC.</p>

        <div className="bg-white border-4 border-ink shadow-[8px_8px_0px_rgba(0,0,0,1)] overflow-hidden">
          {/* Cabeçalho */}
          <div className="hidden md:grid grid-cols-[2fr_3fr_2fr] gap-4 px-6 py-3 bg-ink">
            <span className="text-[10px] font-black uppercase tracking-widest text-neon-green">Planta</span>
            <span className="text-[10px] font-black uppercase tracking-widest text-neon-green">Partes comestíveis</span>
            <span className="text-[10px] font-black uppercase tracking-widest text-neon-green">Preparo</span>
          </div>

          {plantParts.map((plant, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
              className={\`grid grid-cols-1 md:grid-cols-[2fr_3fr_2fr] gap-3 md:gap-4 px-6 py-4 items-center hover:bg-neon-green/10 transition-colors \${i < plantParts.length - 1 ? 'border-b-2 border-ink/10' : ''}\`}
            >
              <span className="font-black text-sm text-ink uppercase tracking-wide">{plant.nome}</span>
              <div className="flex flex-wrap gap-1.5">
                {plant.partes.map((parte, j) => (
                  <span key={j} className="text-[10px] font-black uppercase tracking-wider bg-terra-100 text-ink px-3 py-1 border-2 border-ink">
                    {parte}
                  </span>
                ))}
              </div>
              <span className={\`text-[10px] font-black uppercase tracking-wider text-white px-3 py-1.5 w-fit border-2 border-ink \${plant.statusColor}\`}>
                {plant.statusLabel}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Alerta Oxalato */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-6 bg-orange-50 border-4 border-orange-400 p-6 shadow-[4px_4px_0px_rgba(251,146,60,1)]"
        >
          <h4 className="font-black text-xs uppercase tracking-widest text-orange-800 mb-2 flex items-center gap-2">
            <AlertTriangle size={16} className="text-orange-500" /> Atenção: Cozimento obrigatório
          </h4>
          <p className="text-sm text-terra-800 font-bold leading-relaxed">
            PANCs como <strong>Taioba</strong> e <strong>Bertalha</strong> possuem oxalato de cálcio que causa irritação severa se consumidas cruas.
            Ferva ou refogue por pelo menos <strong>10 minutos</strong>. O calor neutraliza totalmente os compostos.
          </p>
        </motion.div>
      </motion.section>

      {/* ═══ 6. EMERGÊNCIA / S.O.S. ═══ */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5 }}
        className="bg-red-50 border-4 border-red-600 p-8 md:p-12 shadow-[12px_12px_0px_rgba(220,38,38,1)] relative overflow-hidden"
      >
        {/* Destaque principal */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="bg-red-600 text-white p-6 mb-10 border-4 border-ink shadow-[4px_4px_0px_rgba(0,0,0,1)]"
        >
          <div className="flex items-start gap-4">
            <AlertCircle size={28} className="text-yellow-300 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-black text-lg uppercase tracking-wide mb-1">Suspeitou de reação adversa?</h3>
              <p className="text-sm font-bold opacity-90">Suspenda imediatamente o consumo e procure orientação profissional. Nunca provoque vômito sem orientação médica.</p>
            </div>
          </div>
        </motion.div>

        <div className="flex items-center gap-3 mb-2">
          <div className="bg-red-500 w-10 h-10 border-2 border-ink flex items-center justify-center"><Phone size={20} className="text-white" /></div>
          <h2 className="text-3xl font-black uppercase tracking-tight text-red-700">Emergência / S.O.S.</h2>
        </div>
        <p className="text-sm text-terra-700 font-bold mb-10 max-w-xl">Números essenciais e orientações para situações de emergência envolvendo plantas.</p>

        {/* Cards de emergência */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {[
            { icon: <Phone size={20} />, title: 'CIATOX', subtitle: 'Centro Toxicológico', number: '0800-014-8110', desc: 'Ligue em caso de suspeita de intoxicação por plantas ou substâncias.' },
            { icon: <HeartPulse size={20} />, title: 'SAMU', subtitle: 'Urgência Médica', number: '192', desc: 'Para emergências clínicas, reações graves ou perda de consciência.' },
            { icon: <AlertCircle size={20} />, title: 'Bombeiros', subtitle: 'Socorro Imediato', number: '193', desc: 'Para situações de risco de vida e atendimento pré-hospitalar.' },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="bg-white border-4 border-ink p-6 shadow-[4px_4px_0px_rgba(0,0,0,1)] group hover:shadow-[8px_8px_0px_rgba(0,0,0,1)] hover:-translate-y-1 hover:-translate-x-1 transition-all"
            >
              <div className="w-10 h-10 border-2 border-ink flex items-center justify-center mb-4 text-red-600 group-hover:bg-red-600 group-hover:text-white transition-all">
                {item.icon}
              </div>
              <span className="text-[10px] font-black uppercase tracking-widest text-terra-500">{item.subtitle}</span>
              <h4 className="font-black uppercase text-ink text-xl tracking-wide">{item.title}</h4>
              <div className="text-3xl font-black text-red-600 my-2 tracking-wider">{item.number}</div>
              <p className="text-sm text-terra-700 font-bold leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* S.O.S Horta Natural — pragas */}
        <div className="flex items-center gap-3 mb-2">
          <div className="bg-red-500 w-10 h-10 border-2 border-ink flex items-center justify-center rounded-full"><Bug size={20} className="text-white" /></div>
          <h3 className="text-2xl font-black uppercase tracking-tight text-red-700">S.O.S Natural da Horta</h3>
        </div>
        <p className="text-sm text-terra-600 font-bold mb-8 max-w-lg">Soluções naturais e livres de agrotóxicos para os problemas mais comuns das PANCs.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            { badge: 'Praga', icon: <Bug size={18} />, title: 'Pulgões / Cochonilha', symptom: 'Pontos brancos como algodão grudados nos caules e brotos novos.', solution: 'Raspe 1 colher de sopa de sabão de coco em 1 litro de água. Borrife no final da tarde por 3 dias seguidos.' },
            { badge: 'Praga', icon: <Bug size={18} />, title: 'Lesmas e Caracóis', symptom: 'Rastros prateados no chão e grandes buracos nas bordas das folhas.', solution: 'Enterre um potinho no chão e coloque cerveja velha. Lesmas são atraídas e ficam presas. Sem veneno.' },
            { badge: 'Deficiência', icon: <Leaf size={18} />, title: 'Folhas Amareladas', symptom: 'Folhas da base perdem o verde, ficam translúcidas e caem murchas.', solution: 'Adicione 2 colheres de húmus de minhoca ou borra de café curtida. Após chuva, ela reverdece rápido.' },
            { badge: 'Doença', icon: <AlertTriangle size={18} />, title: 'Oídio (Fungo Branco)', symptom: 'Manchas brancas aveludadas que se alastram pelas folhas.', solution: 'Dilua 1 parte de leite integral em 9 de água. Borrife 1-2x por semana cedinho, com sol. O fungo secará.' },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="bg-white border-4 border-red-400 border-dashed p-6 group hover:bg-red-50/50 hover:border-red-600 transition-all relative"
            >
              <span className="absolute top-0 right-0 text-[10px] font-black uppercase tracking-widest text-white bg-red-500 px-3 py-1 border-l-2 border-b-2 border-ink">{item.badge}</span>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 border-2 border-ink flex items-center justify-center flex-shrink-0 text-red-600 group-hover:bg-red-600 group-hover:text-white transition-colors">
                  {item.icon}
                </div>
                <div className="flex-1">
                  <h4 className="font-black text-sm uppercase text-ink tracking-wide mb-1">{item.title}</h4>
                  <p className="text-sm text-terra-600 font-bold leading-relaxed mb-3">{item.symptom}</p>
                  <div className="bg-green-50 border-2 border-ink p-3 shadow-[2px_2px_0px_rgba(0,0,0,1)]">
                    <span className="text-[10px] font-black uppercase tracking-widest text-green-700 block mb-1">Solução natural</span>
                    <p className="text-sm text-ink font-bold leading-relaxed">{item.solution}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* ── Higienização ── */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5 }}
        className="bg-yellow-50 border-4 border-ink p-8 shadow-[8px_8px_0px_rgba(234,179,8,1)]"
      >
        <div className="flex items-center gap-3 mb-6">
          <Droplets size={28} className="text-blue-500" />
          <h3 className="font-black text-2xl uppercase tracking-wide text-ink">Higienização das PANCs</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { step: '01', text: 'Lave folha a folha em água corrente.' },
            { step: '02', text: 'Molhe em solução de água + hipoclorito de sódio (água sanitária alimentar) por 15 min.' },
            { step: '03', text: 'Enxágue bem sob a torneira novamente antes de consumir.' },
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-4 bg-white border-2 border-ink p-4 shadow-[2px_2px_0px_rgba(0,0,0,1)]">
              <span className="text-3xl font-black text-yellow-500">{item.step}</span>
              <p className="text-sm text-ink font-bold leading-relaxed pt-1">{item.text}</p>
            </div>
          ))}
        </div>
      </motion.section>

    </div>
  );
};`;

content = content.substring(0, startIdx) + newComponent + content.substring(endIdx);
fs.writeFileSync(filePath, content);
console.log('SegurancaPage replaced successfully with site-matching aesthetic.');
