const fs = require('fs');
const path = require('path');

const appPath = path.join(__dirname, 'src', 'App.tsx');
let content = fs.readFileSync(appPath, 'utf8');

// The replacement for the interactive cycle
const newCycle = `      {/* Feature 4: O Ciclo da Horta Interativo - ANIMADO EM 2D */}
      <section>
        <div className="flex items-center gap-3 mb-8">
          <Sprout size={32} className="text-green-600" />
          <h2 className="text-3xl font-black uppercase">O Ciclo Natural</h2>
        </div>
        
        <div className="bg-white border-4 border-ink shadow-[8px_8px_0px_rgba(0,0,0,1)] p-0">
          <div className="flex overflow-x-auto border-b-4 border-ink">
            {[1, 2, 3, 4].map((step, i) => (
              <button 
                key={step}
                onClick={() => setCicloStep(step)}
                className={\`flex-1 py-4 font-black uppercase text-sm transition-colors whitespace-nowrap px-4 border-r-2 border-ink last:border-r-0 \${cicloStep === step ? 'bg-ink text-neon-green' : 'hover:bg-terra-50'}\`}
              >
                Passo {step}: {['A Terra', 'O Plantio', 'O Cuidado', 'A Colheita'][i]}
              </button>
            ))}
          </div>
          <div className="p-8 md:p-12 min-h-[300px]">
             <AnimatePresence mode="wait">
               <motion.div
                 key={cicloStep}
                 initial={{ opacity: 0, scale: 0.95 }}
                 animate={{ opacity: 1, scale: 1 }}
                 exit={{ opacity: 0, scale: 1.05 }}
                 transition={{ duration: 0.3 }}
               >
             {cicloStep === 1 && (
               <div className="flex flex-col md:flex-row gap-8 items-center w-full">
                 <div className="w-full md:w-1/2 flex-shrink-0">
                   <div className="bg-gradient-to-b from-amber-50 to-amber-100 border-4 border-ink rounded-3xl p-8 flex flex-col items-center justify-center min-h-[300px] relative overflow-hidden">
                     <div className="w-32 h-28 bg-orange-700 border-4 border-orange-900 rounded-b-3xl relative">
                       <div className="absolute top-0 w-36 -left-2 h-4 bg-orange-800 border-4 border-orange-900 rounded-t-lg"></div>
                       <motion.div className="absolute bottom-2 left-2 right-2 bg-amber-900 rounded-b-xl"
                         animate={{ height: ['10%', '70%', '80%', '70%'] }}
                         transition={{ duration: 3, repeat: Infinity }}
                       ></motion.div>
                     </div>
                     {[0,1,2,3].map(i => (
                       <motion.div key={i} className="absolute text-3xl"
                         style={{ left: \`\${30 + i * 15}%\` }}
                         animate={{ y: ['-100%', '150%'], rotate: [0, 360], opacity: [1, 1, 0] }}
                         transition={{ duration: 2.5, delay: i * 0.4, repeat: Infinity, ease: 'easeIn' }}
                       >
                         {['\\uD83C\\uDF4E', '\\uD83C\\uDF4C', '\\uD83C\\uDF42', '\\u2615'][i]}
                       </motion.div>
                     ))}
                   </div>
                 </div>
                 <div>
                   <h3 className="text-3xl font-black uppercase mb-4">A Base de Tudo (Compostagem)</h3>
                   <p className="text-lg text-terra-700 font-medium leading-relaxed mb-4">A agroecologia começa no lixo que não vai para o lixo. Restos de frutas, cascas e borra de café misturados com folhas secas viram o melhor adubo (húmus) que a mãe natureza poderia criar.</p>
                   <p className="text-sm font-bold text-ink bg-terra-100 border-l-4 border-terra-500 p-3 italic">⚠️ Dica: Nunca coloque carnes, óleos ou fezes de cães e gatos na composteira.</p>
                 </div>
               </div>
             )}
             {cicloStep === 2 && (
               <div className="flex flex-col md:flex-row gap-8 items-center w-full">
                 <div className="w-full md:w-1/2 flex-shrink-0">
                   <div className="bg-gradient-to-b from-green-50 to-emerald-100 border-4 border-ink rounded-3xl p-8 flex flex-col items-center justify-center min-h-[300px] relative overflow-hidden">
                     <div className="w-48 h-20 bg-amber-900 border-4 border-ink rounded-lg relative overflow-hidden">
                        <motion.div className="absolute text-5xl left-1/2 -translate-x-1/2"
                          animate={{ y: [-60, 20, 20, 20], scale: [1, 1, 0.5, 0], opacity: [1, 1, 0, 0] }}
                          transition={{ duration: 3, repeat: Infinity, times: [0, 0.2, 0.4, 1] }}
                        >\\uD83C\\uDF30</motion.div>
                        <motion.div className="w-full bg-amber-800"
                          animate={{ height: [0, 0, 20, 20] }}
                          transition={{ duration: 3, repeat: Infinity, times: [0, 0.2, 0.4, 1] }}
                        ></motion.div>
                     </div>
                     <motion.div className="absolute text-5xl z-10"
                       style={{ bottom: '80px' }}
                       animate={{ scale: [0, 0, 0, 0, 1.2, 1], y: [10, 10, 10, 10, -5, 0] }}
                       transition={{ duration: 3, repeat: Infinity, times: [0, 0.2, 0.4, 0.5, 0.8, 1] }}
                     >\\uD83C\\uDF31</motion.div>
                   </div>
                 </div>
                 <div>
                   <h3 className="text-3xl font-black uppercase mb-4">Sementes & Mudas</h3>
                   <p className="text-lg text-terra-700 font-medium leading-relaxed mb-4">PANCs como Serralha vêm de sementes minúsculas, enquanto Ora-pro-nóbis basta fincar um galho (estaca) na terra úmida. Para sementes pequenas, não afunde muito: regra de ouro é enterrar com apenas 2x o tamanho da semente.</p>
                 </div>
               </div>
             )}
             {cicloStep === 3 && (
               <div className="flex flex-col md:flex-row gap-8 items-center w-full">
                 <div className="w-full md:w-1/2 flex-shrink-0">
                   <div className="bg-gradient-to-b from-blue-50 to-sky-100 border-4 border-ink rounded-3xl p-8 flex flex-col items-center justify-center min-h-[300px] relative overflow-hidden">
                     <div className="text-8xl relative z-10">\\uD83E\\uDEB4</div>
                     <motion.div className="absolute text-4xl right-20 top-8 z-20"
                       animate={{ rotate: [0, -20, -20, 0] }}
                       transition={{ duration: 2, repeat: Infinity }}
                     >\\uD83D\\uDEBF</motion.div>
                     {[0,1,2].map(i => (
                       <motion.div key={i} className="absolute text-2xl text-blue-500 z-10"
                         style={{ right: \`\${30 + i * 5}%\`, top: '80px' }}
                         animate={{ y: [0, 100], opacity: [1, 0.5, 0], scale: [1, 0.5] }}
                         transition={{ duration: 0.8, delay: i * 0.2, repeat: Infinity }}
                       >\\uD83D\\uDCA7</motion.div>
                     ))}
                     <motion.div className="absolute mt-10 bg-yellow-300 border-2 border-yellow-500 px-4 py-1 rounded-full text-xs font-black uppercase z-20"
                       animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 1.5, repeat: Infinity }}
                     >\\uD83C\\uDF3E Cobertura Morta</motion.div>
                   </div>
                 </div>
                 <div>
                   <h3 className="text-3xl font-black uppercase mb-4">Cobertura e Água</h3>
                   <p className="text-lg text-terra-700 font-medium leading-relaxed mb-4">A terra nua é como uma ferida seca ao sol. Sempre cubra a base das plantas com folhas secas ou palha. Isso segura a umidade absurda, economiza água na rega e protege a microbiologia da terra.</p>
                 </div>
               </div>
             )}
             {cicloStep === 4 && (
               <div className="flex flex-col md:flex-row gap-8 items-center w-full">
                 <div className="w-full md:w-1/2 flex-shrink-0">
                   <div className="bg-gradient-to-b from-lime-50 to-lime-100 border-4 border-ink rounded-3xl p-8 flex flex-col items-center justify-center min-h-[300px] relative overflow-hidden">
                     <div className="text-8xl relative z-10 hover:animate-pulse cursor-pointer">\\uD83E\\uDD6C</div>
                     {[0,1,2,3].map(i => (
                       <motion.div key={i} className="absolute text-4xl"
                         style={{ top: '100px', left: '40%' }}
                         animate={{ 
                           x: [0, (i % 2 === 0 ? 100 : -100) + Math.random() * 20], 
                           y: [0, -50 + Math.random() * 20, 80], 
                           rotate: [0, (i % 2 === 0 ? 200 : -200)], 
                           opacity: [0, 1, 1, 0] 
                         }}
                         transition={{ duration: 2, delay: i * 0.6, repeat: Infinity, ease: "easeOut" }}
                       >\\uD83C\\uDF43</motion.div>
                     ))}
                     <motion.div className="absolute text-4xl z-20"
                       animate={{ scale: [1, 1.2, 1], y: [0, -10, 0] }}
                       transition={{ duration: 1.5, repeat: Infinity }}
                     >\\u270B</motion.div>
                   </div>
                 </div>
                 <div>
                   <h3 className="text-3xl font-black uppercase mb-4">Colhendo Sem Matar</h3>
                   <p className="text-lg text-terra-700 font-medium leading-relaxed mb-4">O grande segredo da Horta Perene! Ao invés de arrancar toda a planta, retire apenas as folhas de fora (as mais antigas). O miolo central continua vivo e soltando folhas infinitamente!</p>
                   <p className="text-sm font-bold text-ink bg-emerald-100 border-l-4 border-emerald-500 p-3">✅ Retire apenas as beiradas, nunca o miolo.</p>
                 </div>
               </div>
             )}
               </motion.div>
             </AnimatePresence>
          </div>
        </div>
      </section>`;

// Extracting parts
const startOfCycle = content.indexOf('{/* Feature 4: O Ciclo da Horta Interativo */}');
const endOfCycleStr = '        </div>\n      </section>';
const endOfCycleStr2 = '        </div>\r\n      </section>';

let endOfCycle = content.indexOf(endOfCycleStr, startOfCycle);
let lenCycle = endOfCycleStr.length;
if (endOfCycle === -1) {
  endOfCycle = content.indexOf(endOfCycleStr2, startOfCycle);
  lenCycle = endOfCycleStr2.length;
}

if (startOfCycle !== -1 && endOfCycle !== -1) {
    content = content.substring(0, startOfCycle) + newCycle + content.substring(endOfCycle + lenCycle);
    console.log("Replaced Ciclo 3D with 2D");
} else {
    console.log("Could not find start or end of Ciclo 3D.");
}

fs.writeFileSync(appPath, content, 'utf8');
