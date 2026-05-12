const fs = require('fs');
const path = require('path');

const appPath = path.join(__dirname, 'src', 'App.tsx');
let content = fs.readFileSync(appPath, 'utf8');

const startMarker = '{cicloStep === 1 && (';
const endMarker = '</AnimatePresence>';

const startIdx = content.indexOf(startMarker);
const endIdx = content.indexOf(endMarker, startIdx);

if (startIdx === -1 || endIdx === -1) {
  console.log('Anchors not found', startIdx, endIdx);
  process.exit(1);
}

// We want to replace from startMarker to (and including) endMarker
const endOfEnd = endIdx + endMarker.length;

const newContent = `{[1,2,3,4].map(s => cicloStep === s && (
                <div key={s} className="flex flex-col md:flex-row gap-8 items-center w-full">
                  <div className="w-full md:w-1/2 flex-shrink-0">
                    <PlantingCycle2D step={s} />
                  </div>
                  <div>
                    <h3 className="text-3xl font-black uppercase mb-4">
                      {['A Base de Tudo (Compostagem)', 'Sementes & Mudas', 'Cobertura e \u00c1gua', 'Colhendo Sem Matar'][s-1]}
                    </h3>
                    <p className="text-lg text-terra-700 font-medium leading-relaxed mb-4">
                      {[
                        'A agroecologia come\u00e7a no lixo que n\u00e3o vai para o lixo. Restos de frutas, cascas e borra de caf\u00e9 misturados com folhas secas viram o melhor adubo (h\u00famus) que a m\u00e3e natureza poderia criar.',
                        'PANCs como Serralha v\u00eam de sementes min\u00fasculas, enquanto Ora-pro-n\u00f3bis basta fincar um galho (estaca) na terra \u00famida. Para sementes pequenas, n\u00e3o afunde muito: regra de ouro \u00e9 enterrar com apenas 2x o tamanho da semente.',
                        'A terra nua \u00e9 como uma ferida seca ao sol. Sempre cubra a base das plantas com folhas secas ou palha. Isso segura a umidade absurda, economiza \u00e1gua na rega e protege a microbiologia da terra.',
                        'O grande segredo da Horta Perene! Ao inv\u00e9s de arrancar toda a planta, retire apenas as folhas de fora (as mais antigas). O miolo central continua vivo e soltando folhas infinitamente!'
                      ][s-1]}
                    </p>
                    {s === 1 && <p className="text-sm font-bold text-ink bg-terra-100 p-3 border-l-4 border-neon-green">\u26a0\ufe0f Dica: Nunca coloque carnes, \u00f3leos ou fezes de c\u00e3es e gatos na composteira.</p>}
                    {s === 2 && <div className="flex gap-4 flex-wrap"><span className="bg-green-100 border-2 border-ink px-3 py-1 text-xs font-black uppercase">Sementes: Serralha, Beldroega</span><span className="bg-green-100 border-2 border-ink px-3 py-1 text-xs font-black uppercase">Estacas: Ora-pro-n\u00f3bis</span></div>}
                    {s === 3 && <p className="text-sm font-bold text-ink bg-blue-100 p-3 border-l-4 border-blue-500">\ud83d\udca1 Dica: Regue de manh\u00e3 cedo ou no fim da tarde. Sol forte evapora a \u00e1gua antes de penetrar o solo.</p>}
                    {s === 4 && <div className="flex gap-3 flex-wrap"><span className="bg-red-100 border-2 border-red-400 px-3 py-1 text-xs font-black uppercase">\u274c Nunca arranque a raiz</span><span className="bg-green-100 border-2 border-green-400 px-3 py-1 text-xs font-black uppercase">\u2705 Retire s\u00f3 as folhas externas</span></div>}
                  </div>
                </div>
              ))}
              </motion.div>
            </AnimatePresence>`;

content = content.substring(0, startIdx) + newContent + content.substring(endOfEnd);
console.log('SUCCESS: Replaced old cycle with PlantingCycle2D');

fs.writeFileSync(appPath, content, 'utf8');
