const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'App.tsx');
let content = fs.readFileSync(filePath, 'utf8');

// ── 1. Expand perfil state ──
const oldState = `const [perfil, setPerfil] = useState({
    nome: '',
    bairro: '',
    whatsapp: '',
    bio: '',
    fotoUrl: '',
    isVerificado: false,
    xp: 0,
    missoes_concluidas: 0
  });`;

const newState = `const [perfil, setPerfil] = useState({
    nome: '',
    bairro: '',
    whatsapp: '',
    bio: '',
    fotoUrl: '',
    isVerificado: false,
    xp: 0,
    missoes_concluidas: 0,
    discoveredPancs: [] as string[],
    completedQuizzes: [] as string[],
    downloadedRecipes: [] as string[],
    visitedRegions: [] as string[],
    joinDate: new Date().toISOString(),
  });`;

if (!content.includes(oldState)) {
  console.log('ERROR: Could not find perfil state');
  process.exit(1);
}
content = content.replace(oldState, newState);
console.log('✓ Expanded perfil state');

// ── 2. Replace entire PassaporteModal ──
const startMarker = 'const PassaporteModal = ({ isOpen, onClose, perfil, setPerfil }: any) => {';
const endMarker = '\n// Main App Component';

const startIdx = content.indexOf(startMarker);
const endIdx = content.indexOf(endMarker, startIdx);

if (startIdx === -1 || endIdx === -1) {
  console.log('ERROR: Could not find PassaporteModal boundaries', startIdx, endIdx);
  process.exit(1);
}

const newPassaporte = `const PassaporteModal = ({ isOpen, onClose, perfil, setPerfil }: any) => {
  const [isEditing, setIsEditing] = useState(false);
  const [formPerfil, setFormPerfil] = useState(perfil);
  const [activeSection, setActiveSection] = useState<'perfil' | 'selos' | 'stats' | 'conquistas' | 'missoes'>('perfil');

  useEffect(() => {
    setFormPerfil(perfil);
  }, [perfil, isOpen]);

  if (!isOpen) return null;

  const handleSave = () => {
    setPerfil(formPerfil);
    setIsEditing(false);
  };

  // ── Derived stats ──
  const totalPancs = PANCS_CATALOGO.length;
  const discoveredCount = perfil.discoveredPancs?.length || 0;
  const quizzesCount = perfil.completedQuizzes?.length || 0;
  const recipesCount = perfil.downloadedRecipes?.length || 0;
  const regionsCount = perfil.visitedRegions?.length || 0;
  const daysSinceJoin = Math.floor((Date.now() - new Date(perfil.joinDate || Date.now()).getTime()) / 86400000) || 1;

  // ── Level system ──
  const getLevel = (xp: number) => {
    if (xp >= 600) return { name: 'Árvore Ancestral', icon: '🌲', next: null, nextXp: 0 };
    if (xp >= 300) return { name: 'Planta', icon: '🌳', next: 'Árvore Ancestral', nextXp: 600 };
    if (xp >= 100) return { name: 'Muda', icon: '🌿', next: 'Planta', nextXp: 300 };
    return { name: 'Semente', icon: '🌱', next: 'Muda', nextXp: 100 };
  };
  const level = getLevel(perfil.xp);

  // ── Achievements ──
  const achievements = [
    { id: 'primeiro_broto', name: 'Primeiro Broto', desc: 'Completou o primeiro quiz', icon: <Sprout size={20} />, unlocked: quizzesCount >= 1 },
    { id: 'chef_roca', name: 'Chef da Roça', desc: 'Baixou 3 receitas', icon: <BookOpen size={20} />, unlocked: recipesCount >= 3 },
    { id: 'botanico_raiz', name: 'Botânico Raiz', desc: 'Descobriu 10 PANCs', icon: <Leaf size={20} />, unlocked: discoveredCount >= 10 },
    { id: 'explorador', name: 'Explorador', desc: 'Visitou 3 regiões do mapa', icon: <MapPin size={20} />, unlocked: regionsCount >= 3 },
    { id: 'farmaceutico', name: 'Farmacêutico de Quintal', desc: 'Completou módulo Segurança', icon: <ShieldCheck size={20} />, unlocked: (perfil.completedQuizzes || []).includes('seguranca') },
    { id: 'colecionador', name: 'Colecionador', desc: 'Descobriu 20 PANCs', icon: <Target size={20} />, unlocked: discoveredCount >= 20 },
    { id: 'mestre_quiz', name: 'Mestre dos Quizzes', desc: 'Completou 5 quizzes', icon: <Zap size={20} />, unlocked: quizzesCount >= 5 },
    { id: 'veterano', name: 'Veterano', desc: '30 dias no projeto', icon: <Calendar size={20} />, unlocked: daysSinceJoin >= 30 },
    { id: 'verificado', name: 'Identidade Verificada', desc: 'Perfil verificado', icon: <CheckCircle2 size={20} />, unlocked: perfil.isVerificado },
    { id: 'todas_pancs', name: 'Enciclopédia Viva', desc: 'Descobriu todas as PANCs', icon: <Award size={20} />, unlocked: discoveredCount >= totalPancs },
  ];
  const unlockedCount = achievements.filter(a => a.unlocked).length;

  // ── Dynamic missions ──
  const missions = [
    { id: 'm1', name: 'Explore o catálogo', desc: 'Descubra uma PANC nova', xp: 30, action: () => setPerfil({...perfil, xp: perfil.xp + 30, discoveredPancs: [...(perfil.discoveredPancs || []), 'panc_' + Date.now()]}) },
    { id: 'm2', name: 'Quiz relâmpago', desc: 'Complete qualquer quiz', xp: 50, action: () => setPerfil({...perfil, xp: perfil.xp + 50, completedQuizzes: [...(perfil.completedQuizzes || []), 'quiz_' + Date.now()]}) },
    { id: 'm3', name: 'Baixe uma receita', desc: 'Salve um PDF de receita', xp: 20, action: () => setPerfil({...perfil, xp: perfil.xp + 20, downloadedRecipes: [...(perfil.downloadedRecipes || []), 'rec_' + Date.now()]}) },
    { id: 'm4', name: 'Viaje pelo mapa', desc: 'Explore uma nova região', xp: 40, action: () => setPerfil({...perfil, xp: perfil.xp + 40, visitedRegions: [...(perfil.visitedRegions || []), 'reg_' + Date.now()]}) },
  ];

  // ── Certificate text ──
  const generateCertificate = () => {
    const certText = \`
═══════════════════════════════════════
       CERTIFICADO PANC
       Projeto Bairros Vivos Sorocaba
═══════════════════════════════════════

Certificamos que

     \${perfil.nome || 'Participante'}

completou o programa de formação em
Plantas Alimentícias Não Convencionais
com o nível de "\${level.name}" (\${perfil.xp} XP).

PANCs descobertas: \${discoveredCount}
Quizzes completados: \${quizzesCount}
Conquistas: \${unlockedCount}/\${achievements.length}

Data: \${new Date().toLocaleDateString('pt-BR')}
Bairro: \${perfil.bairro || 'Sorocaba'}

═══════════════════════════════════════
    \`;
    const blob = new Blob([certText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'certificado_panc.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  // ── Share ──
  const sharePassaporte = () => {
    const text = \`🌿 *Meu Passaporte PANC*\\n\\n\${perfil.nome || 'Explorador'}\\nNível: \${level.name} \${level.icon} (\${perfil.xp} XP)\\nPANCs: \${discoveredCount}/\${totalPancs}\\nConquistas: \${unlockedCount}/\${achievements.length}\\n\\n🌱 Projeto Bairros Vivos Sorocaba\`;
    if (navigator.share) {
      navigator.share({ title: 'Meu Passaporte PANC', text });
    } else {
      const url = \`https://wa.me/?text=\${encodeURIComponent(text)}\`;
      window.open(url, '_blank');
    }
  };

  // ── Navigation tabs ──
  const tabs = [
    { key: 'perfil' as const, label: 'Perfil', icon: <User size={14} /> },
    { key: 'selos' as const, label: 'Selos', icon: <Leaf size={14} /> },
    { key: 'stats' as const, label: 'Stats', icon: <BarChart3 size={14} /> },
    { key: 'conquistas' as const, label: 'Conquistas', icon: <Award size={14} /> },
    { key: 'missoes' as const, label: 'Missões', icon: <Target size={14} /> },
  ];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 md:p-4 bg-ink/80 backdrop-blur-sm">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-paper border-2 md:border-4 border-ink max-w-lg w-full relative max-h-[92vh] overflow-y-auto shadow-[6px_6px_0px_rgba(0,0,0,1)] md:shadow-[10px_10px_0px_rgba(0,0,0,1)]"
      >
        <button aria-label="Fechar" onClick={onClose} className="absolute top-3 right-3 z-20 p-1.5 bg-ink text-white hover:bg-red-600 transition-colors">
          <X size={18} />
        </button>

        {/* ── Tabs ── */}
        <div className="flex border-b-2 border-ink bg-ink overflow-x-auto">
          {tabs.map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveSection(tab.key)}
              className={\`flex items-center gap-1.5 px-3 py-2.5 text-[10px] md:text-xs font-black uppercase tracking-wide transition-colors whitespace-nowrap \${
                activeSection === tab.key
                  ? 'bg-neon-green text-ink'
                  : 'text-white/70 hover:text-white hover:bg-white/10'
              }\`}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>

        <div className="p-5 md:p-6">

          {/* ═══ PERFIL TAB ═══ */}
          {activeSection === 'perfil' && !isEditing && (
            <div className="space-y-5">
              {/* Header */}
              <div className="text-center">
                <div className="w-20 h-20 bg-terra-200 border-4 border-ink mx-auto mb-3 overflow-hidden relative">
                  <img src={perfil.fotoUrl || "https://picsum.photos/seed/panc-user/200/200"} alt="Perfil" className="w-full h-full object-cover" />
                  {perfil.isVerificado && (
                    <div className="absolute -bottom-1 -right-1 bg-white rounded-full p-0.5">
                      <CheckCircle2 size={22} className="text-blue-500" />
                    </div>
                  )}
                </div>
                <h2 className="text-2xl font-black uppercase">{perfil.nome || 'Meu Passaporte'}</h2>
                <p className="text-terra-500 font-bold text-sm uppercase">{perfil.bairro || 'Sorocaba'}</p>
                {perfil.bio && <p className="text-xs mt-2 text-terra-600 italic bg-terra-50 p-2 border-l-4 border-terra-300 text-left">"{perfil.bio}"</p>}
              </div>

              {/* Level card */}
              <div className="border-2 md:border-4 border-ink p-4 bg-white shadow-[3px_3px_0px_rgba(0,0,0,1)]">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-neon-green to-green-600 border-2 border-ink flex items-center justify-center shadow-[2px_2px_0px_rgba(0,0,0,1)] text-2xl">
                    {level.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-baseline">
                      <h3 className="text-lg font-black uppercase">{level.name}</h3>
                      <span className="font-black text-neon-green text-sm">{perfil.xp} XP</span>
                    </div>
                    <div className="w-full bg-terra-100 h-2 border border-ink mt-1.5 overflow-hidden">
                      <div className="h-full bg-neon-green transition-all" style={{ width: \`\${level.next ? Math.min(100, ((perfil.xp - (level.nextXp === 100 ? 0 : level.nextXp === 300 ? 100 : 300)) / (level.nextXp - (level.nextXp === 100 ? 0 : level.nextXp === 300 ? 100 : 300))) * 100) : 100}%\` }}></div>
                    </div>
                    <p className="text-[10px] font-bold text-terra-400 mt-0.5">
                      {level.next ? \`Faltam \${level.nextXp - perfil.xp} XP para \${level.next}\` : 'Nível Máximo!'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Quick stats row */}
              <div className="grid grid-cols-4 gap-2 text-center">
                {[
                  { val: discoveredCount, label: 'PANCs' },
                  { val: quizzesCount, label: 'Quizzes' },
                  { val: recipesCount, label: 'Receitas' },
                  { val: unlockedCount, label: 'Selos' },
                ].map((s, i) => (
                  <div key={i} className="bg-white border-2 border-ink p-2 shadow-[2px_2px_0px_rgba(0,0,0,1)]">
                    <div className="text-xl font-black text-ink">{s.val}</div>
                    <div className="text-[9px] font-black uppercase text-terra-500">{s.label}</div>
                  </div>
                ))}
              </div>

              {/* Actions */}
              <div className="grid grid-cols-2 gap-2">
                <button onClick={() => setIsEditing(true)} className="py-2.5 border-2 border-ink font-black uppercase text-xs hover:bg-neon-green/10 transition-colors flex items-center justify-center gap-1.5">
                  <User size={14} /> Editar
                </button>
                <button onClick={sharePassaporte} className="py-2.5 border-2 border-ink font-black uppercase text-xs hover:bg-neon-green/10 transition-colors flex items-center justify-center gap-1.5 bg-emerald-50">
                  <ExternalLink size={14} /> Compartilhar
                </button>
              </div>
              {perfil.xp >= 100 && (
                <button onClick={generateCertificate} className="w-full py-2.5 bg-neon-green border-2 border-ink font-black uppercase text-xs shadow-[3px_3px_0px_rgba(0,0,0,1)] hover:shadow-[4px_4px_0px_rgba(0,0,0,1)] hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2">
                  <Award size={14} /> Baixar Certificado
                </button>
              )}
            </div>
          )}

          {/* ═══ PERFIL EDIT ═══ */}
          {activeSection === 'perfil' && isEditing && (
            <div className="space-y-4">
              <div className="w-20 h-20 border-4 border-ink bg-terra-200 mx-auto overflow-hidden relative">
                <img src={formPerfil.fotoUrl || "https://picsum.photos/seed/panc-user/200/200"} alt="Perfil" className="w-full h-full object-cover" />
              </div>
              <div>
                <label className="block text-[10px] font-black uppercase text-terra-500 mb-1">Foto</label>
                <div className="relative">
                  <input type="file" accept="image/*" onChange={e => { const f = e.target.files?.[0]; if(f){ const r = new FileReader(); r.onloadend = () => setFormPerfil({...formPerfil, fotoUrl: r.result as string}); r.readAsDataURL(f); }}} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
                  <div className="w-full border-2 border-ink p-2 bg-white flex items-center justify-between text-terra-500 text-xs">
                    <span>{formPerfil.fotoUrl?.startsWith('data:') ? '✓ Foto selecionada' : 'Selecionar foto'}</span>
                    <Camera size={16} />
                  </div>
                </div>
              </div>
              <div>
                <label className="block text-[10px] font-black uppercase text-terra-500 mb-1">Nome</label>
                <input type="text" value={formPerfil.nome} onChange={e => setFormPerfil({...formPerfil, nome: e.target.value})} className="w-full border-2 border-ink p-2 text-sm bg-white" placeholder="Seu nome" />
              </div>
              <div>
                <label className="block text-[10px] font-black uppercase text-terra-500 mb-1">Bairro</label>
                <input type="text" value={formPerfil.bairro} onChange={e => setFormPerfil({...formPerfil, bairro: e.target.value})} className="w-full border-2 border-ink p-2 text-sm bg-white" placeholder="Seu bairro" />
              </div>
              <div>
                <label className="block text-[10px] font-black uppercase text-terra-500 mb-1">WhatsApp</label>
                <input type="text" value={formPerfil.whatsapp} onChange={e => setFormPerfil({...formPerfil, whatsapp: e.target.value})} className="w-full border-2 border-ink p-2 text-sm bg-white" placeholder="DDD + Número" />
              </div>
              <div>
                <label className="block text-[10px] font-black uppercase text-terra-500 mb-1">Bio</label>
                <textarea value={formPerfil.bio} onChange={e => setFormPerfil({...formPerfil, bio: e.target.value})} className="w-full border-2 border-ink p-2 text-sm bg-white min-h-[60px]" placeholder="Conte sobre você..." />
              </div>
              <div className="flex gap-2">
                <button onClick={() => { setFormPerfil(perfil); setIsEditing(false); }} className="flex-1 py-2.5 border-2 border-ink font-black uppercase text-xs">Cancelar</button>
                <button onClick={handleSave} className="flex-1 py-2.5 bg-neon-green border-2 border-ink font-black uppercase text-xs shadow-[3px_3px_0px_rgba(0,0,0,1)]">Salvar</button>
              </div>
            </div>
          )}

          {/* ═══ SELOS TAB ═══ */}
          {activeSection === 'selos' && (
            <div className="space-y-4">
              <div className="flex justify-between items-baseline">
                <h3 className="font-black text-sm uppercase text-ink flex items-center gap-2"><Leaf size={16} /> Álbum de Selos</h3>
                <span className="text-xs font-black text-terra-500">{discoveredCount}/{totalPancs}</span>
              </div>
              <div className="grid grid-cols-4 sm:grid-cols-5 gap-2">
                {PANCS_CATALOGO.map((panc: any, i: number) => {
                  const discovered = (perfil.discoveredPancs || []).includes(panc.id);
                  return (
                    <motion.div
                      key={panc.id}
                      whileHover={{ scale: 1.05 }}
                      onClick={() => {
                        if (!discovered) {
                          setPerfil({
                            ...perfil,
                            discoveredPancs: [...(perfil.discoveredPancs || []), panc.id],
                            xp: perfil.xp + 10
                          });
                        }
                      }}
                      className={\`border-2 \${discovered ? 'border-ink bg-white' : 'border-dashed border-terra-300 bg-terra-50 cursor-pointer hover:border-ink'} p-2 text-center transition-all aspect-square flex flex-col items-center justify-center \${discovered ? 'shadow-[2px_2px_0px_rgba(0,0,0,1)]' : ''}\`}
                    >
                      {discovered ? (
                        <>
                          <Leaf size={18} className="text-emerald-600 mb-0.5" />
                          <span className="text-[8px] font-black uppercase text-ink leading-tight">{panc.nome.length > 10 ? panc.nome.substring(0,9) + '…' : panc.nome}</span>
                        </>
                      ) : (
                        <>
                          <HelpCircle size={18} className="text-terra-300 mb-0.5" />
                          <span className="text-[8px] font-bold text-terra-300">???</span>
                        </>
                      )}
                    </motion.div>
                  );
                })}
              </div>
              <p className="text-[10px] text-terra-500 font-bold text-center">
                Toque nas interrogações para descobrir PANCs (+10 XP cada)
              </p>
            </div>
          )}

          {/* ═══ STATS TAB ═══ */}
          {activeSection === 'stats' && (
            <div className="space-y-4">
              <h3 className="font-black text-sm uppercase text-ink flex items-center gap-2"><BarChart3 size={16} /> Suas Estatísticas</h3>

              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: 'PANCs descobertas', val: \`\${discoveredCount}/\${totalPancs}\`, pct: (discoveredCount/totalPancs)*100, color: 'bg-emerald-500' },
                  { label: 'Quizzes completos', val: quizzesCount, pct: Math.min(100, quizzesCount * 20), color: 'bg-blue-500' },
                  { label: 'Receitas baixadas', val: recipesCount, pct: Math.min(100, recipesCount * 16), color: 'bg-orange-400' },
                  { label: 'Regiões visitadas', val: \`\${regionsCount}/5\`, pct: (regionsCount/5)*100, color: 'bg-purple-500' },
                  { label: 'Dias no projeto', val: daysSinceJoin, pct: Math.min(100, daysSinceJoin * 3.3), color: 'bg-pink-500' },
                  { label: 'XP total', val: perfil.xp, pct: Math.min(100, (perfil.xp/600)*100), color: 'bg-neon-green' },
                ].map((stat, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.06 }}
                    className="bg-white border-2 border-ink p-3 shadow-[2px_2px_0px_rgba(0,0,0,1)]"
                  >
                    <div className="text-xl font-black text-ink">{stat.val}</div>
                    <div className="text-[9px] font-black uppercase text-terra-500 mb-2">{stat.label}</div>
                    <div className="w-full h-1.5 bg-terra-100 border border-ink/20 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: \`\${Math.min(100, stat.pct)}%\` }}
                        transition={{ duration: 0.8, delay: i * 0.1 }}
                        className={\`h-full \${stat.color}\`}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Mini region map */}
              <div className="border-2 border-ink p-4 bg-emerald-50">
                <h4 className="font-black text-xs uppercase text-ink mb-3 flex items-center gap-2"><MapPin size={14} /> Mapa de Progresso</h4>
                <div className="grid grid-cols-5 gap-1">
                  {['Norte','Nordeste','Centro-Oeste','Sudeste','Sul'].map((reg, i) => {
                    const visited = (perfil.visitedRegions || []).includes(reg.toLowerCase().replace('-',''));
                    return (
                      <button
                        key={i}
                        onClick={() => {
                          const key = reg.toLowerCase().replace('-','');
                          if (!(perfil.visitedRegions || []).includes(key)) {
                            setPerfil({...perfil, visitedRegions: [...(perfil.visitedRegions || []), key], xp: perfil.xp + 20});
                          }
                        }}
                        className={\`p-2 text-center border-2 \${visited ? 'border-ink bg-neon-green shadow-[2px_2px_0px_rgba(0,0,0,1)]' : 'border-dashed border-terra-300 bg-white cursor-pointer hover:border-ink'} transition-all\`}
                      >
                        <span className="text-[9px] font-black uppercase text-ink block">{reg.length > 6 ? reg.substring(0,5)+'.' : reg}</span>
                      </button>
                    );
                  })}
                </div>
                <p className="text-[10px] text-terra-500 font-bold text-center mt-2">Toque para registrar uma região visitada (+20 XP)</p>
              </div>
            </div>
          )}

          {/* ═══ CONQUISTAS TAB ═══ */}
          {activeSection === 'conquistas' && (
            <div className="space-y-4">
              <div className="flex justify-between items-baseline">
                <h3 className="font-black text-sm uppercase text-ink flex items-center gap-2"><Award size={16} /> Conquistas</h3>
                <span className="text-xs font-black text-terra-500">{unlockedCount}/{achievements.length}</span>
              </div>
              <div className="space-y-2">
                {achievements.map((ach, i) => (
                  <motion.div
                    key={ach.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className={\`flex items-center gap-3 p-3 border-2 \${ach.unlocked ? 'border-ink bg-white shadow-[2px_2px_0px_rgba(0,0,0,1)]' : 'border-dashed border-terra-300 bg-terra-50 opacity-60'} transition-all\`}
                  >
                    <div className={\`w-10 h-10 border-2 \${ach.unlocked ? 'border-ink bg-neon-green' : 'border-terra-300 bg-terra-100'} flex items-center justify-center flex-shrink-0\`}>
                      {ach.unlocked ? ach.icon : <Lock size={16} className="text-terra-400" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-black text-xs uppercase text-ink">{ach.name}</h4>
                      <p className="text-[10px] font-bold text-terra-500">{ach.desc}</p>
                    </div>
                    {ach.unlocked && <CheckCircle2 size={18} className="text-emerald-500 flex-shrink-0" />}
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* ═══ MISSÕES TAB ═══ */}
          {activeSection === 'missoes' && (
            <div className="space-y-4">
              <h3 className="font-black text-sm uppercase text-ink flex items-center gap-2"><Target size={16} /> Missões da Semana</h3>
              <div className="space-y-3">
                {missions.map((mission, i) => (
                  <motion.div
                    key={mission.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.08 }}
                    className="bg-white border-2 border-ink p-4 shadow-[2px_2px_0px_rgba(0,0,0,1)] group hover:shadow-[4px_4px_0px_rgba(0,0,0,1)] hover:-translate-y-0.5 transition-all"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-yellow-100 border-2 border-ink flex items-center justify-center">
                          <Zap size={18} className="text-yellow-600" />
                        </div>
                        <div>
                          <h4 className="font-black text-sm uppercase text-ink">{mission.name}</h4>
                          <p className="text-[10px] font-bold text-terra-500">{mission.desc}</p>
                        </div>
                      </div>
                      <div className="text-right flex-shrink-0 ml-2">
                        <span className="text-xs font-black text-neon-green block">+{mission.xp} XP</span>
                        <button
                          onClick={mission.action}
                          className="mt-1 px-3 py-1 bg-ink text-neon-green font-black uppercase text-[10px] hover:bg-emerald-800 transition-colors"
                        >
                          Resgatar
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Certificate CTA */}
              {perfil.xp >= 100 && (
                <div className="bg-emerald-50 border-2 border-ink p-4 text-center shadow-[3px_3px_0px_rgba(34,197,94,1)]">
                  <Award size={24} className="text-emerald-600 mx-auto mb-2" />
                  <h4 className="font-black text-sm uppercase text-ink mb-1">Certificado disponível!</h4>
                  <p className="text-[10px] font-bold text-terra-500 mb-3">Você alcançou {perfil.xp} XP. Baixe seu certificado.</p>
                  <button onClick={generateCertificate} className="px-4 py-2 bg-neon-green border-2 border-ink font-black uppercase text-xs shadow-[2px_2px_0px_rgba(0,0,0,1)] hover:-translate-y-0.5 transition-all">
                    Baixar Certificado
                  </button>
                </div>
              )}
            </div>
          )}

        </div>
      </motion.div>
    </div>
  );
};
`;

content = content.substring(0, startIdx) + newPassaporte + content.substring(endIdx);
console.log('✓ Replaced PassaporteModal with expanded version');

// ── 3. Add missing icon imports ──
const iconImport = content.match(/import \{[^}]+\} from 'lucide-react';/);
if (iconImport) {
  const currentImport = iconImport[0];
  const neededIcons = ['BarChart3', 'Lock', 'HelpCircle', 'MapPin', 'ExternalLink'];
  let updatedImport = currentImport;
  for (const icon of neededIcons) {
    if (!updatedImport.includes(icon)) {
      updatedImport = updatedImport.replace('} from', `,\n  ${icon},\n} from`);
      console.log(`  + Added ${icon} import`);
    }
  }
  content = content.replace(currentImport, updatedImport);
}

fs.writeFileSync(filePath, content);
console.log('\n✅ Passaporte PANC overhaul complete!');
