const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'App.tsx');
let content = fs.readFileSync(filePath, 'utf8');

const replacements = [
  // 1. Outer container spacing — reduce on mobile
  [
    `"py-12 px-4 max-w-7xl mx-auto space-y-20"`,
    `"py-6 px-3 md:py-12 md:px-4 max-w-7xl mx-auto space-y-12 md:space-y-20"`
  ],
  // 2. Faixa educativa — smaller shadow on mobile, tighter gap
  [
    `"bg-ink text-white border-4 border-ink shadow-[8px_8px_0px_rgba(34,197,94,1)] p-5 flex flex-col md:flex-row items-center justify-between gap-4"`,
    `"bg-ink text-white border-2 md:border-4 border-ink shadow-[4px_4px_0px_rgba(34,197,94,1)] md:shadow-[8px_8px_0px_rgba(34,197,94,1)] p-4 md:p-5 flex flex-col md:flex-row items-center justify-between gap-3 md:gap-4"`
  ],
  // 3. Faixa educativa pillars — smaller gap on mobile
  [
    `"flex flex-wrap items-center gap-6 text-xs font-bold text-white/80"`,
    `"flex flex-wrap items-center gap-3 md:gap-6 text-[10px] md:text-xs font-bold text-white/80"`
  ],
  // 4. Hero title — smaller on mobile
  [
    `"text-6xl font-black uppercase tracking-tighter text-ink leading-[0.95] mb-6"`,
    `"text-4xl md:text-6xl font-black uppercase tracking-tighter text-ink leading-[0.95] mb-4 md:mb-6"`
  ],
  // 5. Hero text — smaller on mobile
  [
    `"text-lg text-terra-700 font-bold leading-relaxed"`,
    `"text-base md:text-lg text-terra-700 font-bold leading-relaxed"`
  ],
  // 6. Hero indicator panel — smaller shadow on mobile
  [
    `"bg-white border-4 border-ink shadow-[8px_8px_0px_rgba(0,0,0,1)]"`,
    `"bg-white border-2 md:border-4 border-ink shadow-[4px_4px_0px_rgba(0,0,0,1)] md:shadow-[8px_8px_0px_rgba(0,0,0,1)]"`,
  ],
  // 7. Section headings "text-3xl" — make responsive
  [
    `"text-3xl font-black uppercase tracking-tight text-ink">Semáforo de Segurança`,
    `"text-xl md:text-3xl font-black uppercase tracking-tight text-ink">Semáforo de Segurança`
  ],
  [
    `"text-3xl font-black uppercase tracking-tight text-ink">Antes de consumir`,
    `"text-xl md:text-3xl font-black uppercase tracking-tight text-ink">Antes de consumir`
  ],
  [
    `"text-3xl font-black uppercase tracking-tight text-neon-green mb-2">Guia de identificação segura`,
    `"text-xl md:text-3xl font-black uppercase tracking-tight text-neon-green mb-2">Guia de identificação segura`
  ],
  [
    `"text-3xl font-black uppercase tracking-tight text-ink">O que comer de cada planta`,
    `"text-xl md:text-3xl font-black uppercase tracking-tight text-ink">O que comer de cada planta`
  ],
  [
    `"text-3xl font-black uppercase tracking-tight text-red-700">Emergência / S.O.S.`,
    `"text-xl md:text-3xl font-black uppercase tracking-tight text-red-700">Emergência / S.O.S.`
  ],
  // 8. Guia de identificação section — smaller padding on mobile
  [
    `"bg-ink border-4 border-ink p-8 md:p-12 shadow-[12px_12px_0px_rgba(34,197,94,1)]"`,
    `"bg-ink border-2 md:border-4 border-ink p-4 md:p-12 shadow-[6px_6px_0px_rgba(34,197,94,1)] md:shadow-[12px_12px_0px_rgba(34,197,94,1)]"`
  ],
  // 9. Guia de identificação step numbers — smaller on mobile
  [
    `"text-4xl font-black text-neon-green block mb-3"`,
    `"text-3xl md:text-4xl font-black text-neon-green block mb-2 md:mb-3"`
  ],
  // 10. Plant table — smaller shadow on mobile
  [
    `"bg-white border-4 border-ink shadow-[8px_8px_0px_rgba(0,0,0,1)] overflow-hidden"`,
    `"bg-white border-2 md:border-4 border-ink shadow-[4px_4px_0px_rgba(0,0,0,1)] md:shadow-[8px_8px_0px_rgba(0,0,0,1)] overflow-hidden"`
  ],
  // 11. Oxalato alert — thinner border on mobile
  [
    `"mt-6 bg-orange-50 border-4 border-orange-400 p-6 shadow-[4px_4px_0px_rgba(251,146,60,1)]"`,
    `"mt-4 md:mt-6 bg-orange-50 border-2 md:border-4 border-orange-400 p-4 md:p-6 shadow-[3px_3px_0px_rgba(251,146,60,1)] md:shadow-[4px_4px_0px_rgba(251,146,60,1)]"`
  ],
  // 12. Emergency section — smaller border/shadow on mobile
  [
    `"bg-red-50 border-4 border-red-600 p-8 md:p-12 shadow-[12px_12px_0px_rgba(220,38,38,1)] relative overflow-hidden"`,
    `"bg-red-50 border-2 md:border-4 border-red-600 p-4 md:p-12 shadow-[6px_6px_0px_rgba(220,38,38,1)] md:shadow-[12px_12px_0px_rgba(220,38,38,1)] relative overflow-hidden"`
  ],
  // 13. Emergency phone numbers — smaller on mobile
  [
    `"text-3xl font-black text-red-600 my-2 tracking-wider"`,
    `"text-2xl md:text-3xl font-black text-red-600 my-2 tracking-wider"`
  ],
  // 14. Emergency body text title — smaller on mobile
  [
    `"font-black uppercase text-ink text-xl tracking-wide"`,
    `"font-black uppercase text-ink text-lg md:text-xl tracking-wide"`
  ],
  // 15. Emergency SOS alert banner — smaller padding on mobile
  [
    `"bg-red-600 text-white p-6 mb-10 border-4 border-ink shadow-[4px_4px_0px_rgba(0,0,0,1)]"`,
    `"bg-red-600 text-white p-4 md:p-6 mb-6 md:mb-10 border-2 md:border-4 border-ink shadow-[3px_3px_0px_rgba(0,0,0,1)] md:shadow-[4px_4px_0px_rgba(0,0,0,1)]"`
  ],
  // 16. Emergency card borders — thinner on mobile
  [
    `"bg-white border-4 border-ink p-6 shadow-[4px_4px_0px_rgba(0,0,0,1)] group hover:shadow-[8px_8px_0px_rgba(0,0,0,1)] hover:-translate-y-1 hover:-translate-x-1 transition-all"`,
    `"bg-white border-2 md:border-4 border-ink p-4 md:p-6 shadow-[3px_3px_0px_rgba(0,0,0,1)] md:shadow-[4px_4px_0px_rgba(0,0,0,1)] group hover:shadow-[6px_6px_0px_rgba(0,0,0,1)] hover:-translate-y-1 hover:-translate-x-1 transition-all"`
  ],
  // 17. Pest card borders — thinner on mobile
  [
    `"bg-white border-4 border-red-400 border-dashed p-6 group hover:bg-red-50/50 hover:border-red-600 transition-all relative"`,
    `"bg-white border-2 md:border-4 border-red-400 border-dashed p-4 md:p-6 group hover:bg-red-50/50 hover:border-red-600 transition-all relative"`
  ],
  // 18. "Antes de consumir" card borders — thinner on mobile
  [
    `"bg-white border-4 border-ink p-6 shadow-[4px_4px_0px_rgba(0,0,0,1)] relative group hover:shadow-[8px_8px_0px_rgba(0,0,0,1)] hover:-translate-y-1 hover:-translate-x-1 transition-all"`,
    `"bg-white border-2 md:border-4 border-ink p-4 md:p-6 shadow-[3px_3px_0px_rgba(0,0,0,1)] md:shadow-[4px_4px_0px_rgba(0,0,0,1)] relative group hover:shadow-[6px_6px_0px_rgba(0,0,0,1)] hover:-translate-y-1 hover:-translate-x-1 transition-all"`
  ],
  // 19. Higienização — thinner borders on mobile
  [
    `"bg-yellow-50 border-4 border-ink p-8 shadow-[8px_8px_0px_rgba(234,179,8,1)]"`,
    `"bg-yellow-50 border-2 md:border-4 border-ink p-4 md:p-8 shadow-[4px_4px_0px_rgba(234,179,8,1)] md:shadow-[8px_8px_0px_rgba(234,179,8,1)]"`
  ],
  // 20. Higienização title — smaller on mobile
  [
    `"font-black text-2xl uppercase tracking-wide text-ink">Higienização das PANCs`,
    `"font-black text-xl md:text-2xl uppercase tracking-wide text-ink">Higienização das PANCs`
  ],
  // 21. SOS horta subtitle — smaller on mobile
  [
    `"text-2xl font-black uppercase tracking-tight text-red-700">S.O.S Natural da Horta`,
    `"text-lg md:text-2xl font-black uppercase tracking-tight text-red-700">S.O.S Natural da Horta`
  ],
  // 22. Semáforo cards border — thinner on mobile
  [
    'className={`${level.bg} border-4 ${level.borderColor}',
    'className={`${level.bg} border-2 md:border-4 ${level.borderColor}'
  ],
];

let count = 0;
for (const [search, replace] of replacements) {
  if (content.includes(search)) {
    content = content.replace(search, replace);
    count++;
  } else {
    console.log('NOT FOUND:', search.substring(0, 60) + '...');
  }
}

fs.writeFileSync(filePath, content);
console.log(`Applied ${count}/${replacements.length} mobile responsiveness fixes.`);
