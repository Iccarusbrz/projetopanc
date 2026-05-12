const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'App.tsx');
let content = fs.readFileSync(filePath, 'utf8');

// ── 1. Add discoverPanc helper to App component ──
const appStartMarker = 'export default function App() {';
const discoveryHelper = `
  const discoverPancById = (pancId: string) => {
    if (!perfil.discoveredPancs?.includes(pancId)) {
      setPerfil(prev => ({
        ...prev,
        discoveredPancs: [...(prev.discoveredPancs || []), pancId],
        xp: prev.xp + 10
      }));
    }
  };
`;

content = content.replace(appStartMarker, appStartMarker + discoveryHelper);

// ── 2. Pass discoverPancById to Pages ──
content = content.replace('<PlantarPage />', '<PlantarPage discoverPanc={discoverPancById} />');
content = content.replace('<BibliotecaPage', '<BibliotecaPage discoverPanc={discoverPancById}');

// ── 3. Update PlantarPage to use discoverPanc ──
content = content.replace('const PlantarPage = () => {', 'const PlantarPage = ({ discoverPanc }: any) => {');
// Hook discovery into "Guia de Plantio" click or just clicking the card
const pancCardClick = 'onClick={() => setExpandedPanc(expandedPanc === panc.id ? null : panc.id)}';
content = content.replace(pancCardClick, `onClick={() => { setExpandedPanc(expandedPanc === panc.id ? null : panc.id); discoverPanc(panc.id); }}`);

// ── 4. Update BibliotecaPage to use discoverPanc ──
content = content.replace('const BibliotecaPage = ({ targetPancFilter, setTargetPancFilter }: any) => {', 'const BibliotecaPage = ({ targetPancFilter, setTargetPancFilter, discoverPanc }: any) => {');
// Hook discovery into "Baixar Receita"
const downloadBtn = 'href={selectedReceita.arquivoUrl}';
content = content.replace(downloadBtn, `onClick={() => { const panc = PANCS_CATALOGO.find(p => p.nome === selectedReceita.pancPrincipal); if(panc) discoverPanc(panc.id); }} ${downloadBtn}`);

// ── 5. Rewrite Selos Tab in PassaporteModal ──
// We need to find the Selos tab content and replace it with categorized view + golden logic
const selosTabStart = '{activeSection === \'selos\' && (';
const selosTabEnd = '          {/* ═══ STATS TAB ═══ */}';

const selosIdx = content.indexOf(selosTabStart);
const statsIdx = content.indexOf(selosTabEnd);

if (selosIdx === -1 || statsIdx === -1) {
  console.log('ERROR: Could not find Selos tab boundaries');
  process.exit(1);
}

const newSelosTab = `{activeSection === 'selos' && (
            <div className="space-y-6">
              <div className="flex justify-between items-baseline">
                <h3 className="font-black text-sm uppercase text-ink flex items-center gap-2"><Leaf size={16} /> Álbum de Figurinhas</h3>
                <span className="text-xs font-black text-terra-500">{discoveredCount}/{totalPancs} Selos</span>
              </div>

              {['folhosa', 'fruto', 'flor', 'raiz', 'palmito'].map(cat => {
                const pancsInCat = PANCS_CATALOGO.filter((p: any) => p.categoria === cat);
                if (pancsInCat.length === 0) return null;
                
                const discoveredInCat = pancsInCat.filter((p: any) => (perfil.discoveredPancs || []).includes(p.id));
                const isFamilyComplete = discoveredInCat.length === pancsInCat.length;

                return (
                  <div key={cat} className={\`border-2 md:border-4 p-4 \${isFamilyComplete ? 'border-yellow-400 bg-yellow-50 shadow-[4px_4px_0px_rgba(250,204,21,1)]' : 'border-ink bg-white'}\`}>
                    <div className="flex justify-between items-center mb-3">
                      <h4 className="font-black uppercase text-xs flex items-center gap-2">
                        {isFamilyComplete && <Award size={14} className="text-yellow-600 animate-bounce" />}
                        Família: {cat}s
                      </h4>
                      <span className={\`text-[10px] font-black px-2 py-0.5 \${isFamilyComplete ? 'bg-yellow-400 text-ink' : 'bg-terra-100 text-terra-500'}\`}>
                        {discoveredInCat.length}/{pancsInCat.length}
                      </span>
                    </div>
                    
                    <div className="grid grid-cols-4 sm:grid-cols-5 gap-2">
                      {pancsInCat.map((panc: any) => {
                        const discovered = (perfil.discoveredPancs || []).includes(panc.id);
                        return (
                          <motion.div
                            key={panc.id}
                            whileHover={discovered ? { scale: 1.1, rotate: 2 } : {}}
                            className={\`aspect-square border-2 flex flex-col items-center justify-center relative transition-all \${
                              discovered 
                                ? \`border-ink bg-white shadow-[2px_2px_0px_rgba(0,0,0,1)] \${isFamilyComplete ? 'ring-2 ring-yellow-400 ring-offset-2' : ''}\` 
                                : 'border-dashed border-terra-300 bg-terra-50'
                            }\`}
                          >
                            {discovered ? (
                              <>
                                <img src={panc.image || panc.imagem} className="w-full h-full object-cover p-1" alt={panc.nome} />
                                <div className="absolute inset-0 bg-ink/5 group-hover:bg-transparent"></div>
                                <div className="absolute -top-1 -right-1 bg-white border border-ink rounded-full p-0.5">
                                  <CheckCircle2 size={10} className="text-green-600" />
                                </div>
                              </>
                            ) : (
                              <HelpCircle size={16} className="text-terra-300" />
                            )}
                          </motion.div>
                        );
                      })}
                    </div>
                    {isFamilyComplete && (
                      <p className="text-[9px] font-black uppercase text-yellow-700 mt-2 text-center animate-pulse">
                        ⭐ MESTRE DA FAMÍLIA DOS {cat.toUpperCase()}S unlocked! ⭐
                      </p>
                    )}
                  </div>
                );
              })}

              <p className="text-[10px] text-terra-500 font-bold text-center italic">
                Abra o Guia de Plantio ou baixe receitas para ganhar selos automaticamente!
              </p>
            </div>
          )}
`;

content = content.substring(0, selosIdx) + newSelosTab + content.substring(statsIdx);

fs.writeFileSync(filePath, content);
console.log('✅ Passaporte Advanced logic applied!');
