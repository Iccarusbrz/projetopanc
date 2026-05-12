const fs = require('fs');
const path = require('path');

const appPath = path.join(__dirname, 'src', 'App.tsx');
let content = fs.readFileSync(appPath, 'utf8');

const newSeguranca = `const SegurancaPage = () => {
  return (
    <div className="py-12 px-4 max-w-7xl mx-auto space-y-16">
      {/* Header Seguranca */}
      <header className="mb-12">
        <h1 className="text-6xl mb-4 font-black uppercase tracking-tighter text-emerald-800">Guia de Segurança & S.O.S</h1>
        <p className="text-xl text-terra-700 max-w-2xl font-bold leading-relaxed">
          Consuma com sabedoria e proteja sua horta. Aprenda a identificar o que é de comer, o que é de ferver, e como salvar suas plantas das pragas.
        </p>
      </header>

      {/* ALERTA CRÍTICO DE CIATOX */}
      <section className="bg-red-600 text-white border-4 border-ink p-8 md:p-12 shadow-[12px_12px_0px_rgba(0,0,0,1)] relative overflow-hidden">
        <div className="absolute -top-12 -right-12 w-48 h-48 bg-red-400/20 rounded-full blur-3xl"></div>
        <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
          <AlertCircle size={80} className="text-yellow-300 flex-shrink-0" />
          <div>
            <h2 className="text-4xl font-black uppercase mb-4">Regra #1: Na dúvida, NÃO coma!</h2>
            <p className="text-lg font-bold mb-6">Muitas plantas ornamentais venenosas (como Espirradeira ou Comigo-ninguém-pode) se parecem muito com PANCs comestíveis. Um erro pode ser fatal.</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
              <div className="bg-white/10 p-6 border border-white/20">
                <h4 className="font-black uppercase text-yellow-300 mb-2">📞 Intoxicação? Procure Ajuda</h4>
                <p className="text-sm">Em caso de suspeita de intoxicação, ligue imediatamente para o <strong>CIATOX</strong> (Centro Toxicológico).</p>
                <div className="text-3xl font-black mt-3">0800-014-8110</div>
              </div>
              <div className="bg-white/10 p-6 border border-white/20">
                <h4 className="font-black uppercase text-yellow-300 mb-2">🏥 Outros Números</h4>
                <ul className="space-y-2 text-sm">
                  <li><strong>SAMU:</strong> Ligue 192</li>
                  <li><strong>Bombeiros:</strong> Ligue 193</li>
                  <li className="italic text-xs mt-2 opacity-80">*Nunca provoque vômito sem falar com um especialista.*</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature: Segurança e Consumo */}
      <section className="bg-emerald-50 border-4 border-ink p-8 md:p-12 shadow-[12px_12px_0px_rgba(5,150,105,1)] relative overflow-hidden">
        <div className="absolute -top-12 -right-12 w-48 h-48 bg-emerald-200/20 rounded-full blur-3xl"></div>
        <div className="flex items-center gap-3 mb-8">
          <ShieldCheck size={36} className="text-emerald-600" />
          <h2 className="text-3xl font-black uppercase">Segurança e Consumo</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-6">
            <div className="bg-white border-4 border-ink p-6 shadow-[4px_4px_0px_rgba(0,0,0,1)]">
              <h4 className="flex items-center gap-2 font-black uppercase text-lg mb-4">
                <AlertCircle className="text-red-500" /> Cuidado com o Oxalato (Necessita Fervura!)
              </h4>
              <p className="text-sm font-bold text-terra-700 leading-relaxed mb-4">
                Algumas PANCs, como a **Taioba** e o **Inhame**, possuem estruturas de oxalato de cálcio que rasgam e causam irritação severa na garganta se consumidos crus.
              </p>
              <div className="bg-orange-50 border-l-4 border-orange-500 p-4 italic text-sm">
                <strong className="block mb-2 text-orange-800">COZIMENTO OBRIGATÓRIO:</strong>
                Ferva ou refogue a <strong>Taioba</strong> e folhas grossas por pelo menos 10 minutos. O calor neutraliza os compostos picantes.
              </div>
            </div>

            <div className="bg-white border-4 border-ink p-6 shadow-[4px_4px_0px_rgba(0,0,0,1)]">
              <h4 className="flex items-center gap-2 font-black uppercase text-lg mb-4">
                <CheckCircle2 className="text-emerald-500" /> O que comer de cada uma?
              </h4>
              <ul className="space-y-4 text-sm font-bold">
                <li className="flex items-start gap-2"><div className="w-2 h-2 bg-emerald-500 mt-2 flex-shrink-0"></div> <div><strong>Peixinho:</strong> Apenas as folhas, de preferência empanadas ou refogadas.</div></li>
                <li className="flex items-start gap-2"><div className="w-2 h-2 bg-emerald-500 mt-2 flex-shrink-0"></div> <div><strong>Ora-pro-nóbis:</strong> Folhas, flores e frutos. Cuidado na colheita, os caules têm espinhos agressivos.</div></li>
                <li className="flex items-start gap-2"><div className="w-2 h-2 bg-emerald-500 mt-2 flex-shrink-0"></div> <div><strong>Beldroega:</strong> Todos os ramos aéreos tenros.</div></li>
              </ul>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-ink text-white p-8 border-4 border-white/20 relative">
              <h4 className="text-2xl font-black uppercase mb-6 text-neon-green">Guia de Identificação Segura</h4>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="text-neon-green font-black text-2xl">01</div>
                  <p className="text-sm">**Confirmação Visual:** Use o nosso catálogo e compare fotos reais, analisando flores e folhas.</p>
                </div>
                <div className="flex gap-4">
                  <div className="text-neon-green font-black text-2xl">02</div>
                  <p className="text-sm">**Local de Coleta:** Nunca colha nas beiras de rios poluídos, acostamentos ou calçadas com tráfego intenso e de cães.</p>
                </div>
                <div className="flex gap-4">
                  <div className="text-neon-green font-black text-2xl">03</div>
                  <p className="text-sm">**Teste de Contato:** Algumas pessoas desenvolvem alergia mesmo a plantas comestíveis. Comece pequeno.</p>
                </div>
              </div>
            </div>

            <div className="bg-yellow-100 border-4 border-yellow-500 p-6 shadow-[4px_4px_0px_rgba(234,179,8,1)]">
              <h4 className="flex items-center gap-2 font-black uppercase text-lg mb-4 text-yellow-800">
                <ShieldCheck className="text-yellow-600" /> Higienização das PANCs
              </h4>
              <p className="text-sm font-bold text-terra-800 leading-relaxed">
                <br/>1. Lavar folha a folha em água corrente.<br/>
                2. Molhe em solução de água + hipoclorito de sódio (água sanitária própria) por 15 min.<br/>
                3. Enxágue bem sob a torneira novamente.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Feature: Pronto-Socorro SOS Horta */}
      <section className="pb-12 mt-16">
        <div className="flex items-center gap-3 mb-8">
          <div className="bg-red-500 w-10 h-10 border-2 border-ink flex items-center justify-center rounded-full"><Bug size={24} className="text-white" /></div>
          <h2 className="text-3xl font-black uppercase text-red-600">S.O.S Pronto-Socorro Natural da Horta</h2>
        </div>
        <p className="text-xl font-bold text-terra-700 mb-8 max-w-3xl">Suas plantas estão adoecendo? Use essas receitas livres de agrotóxicos químicos (veneno falso) para afastar as visitas invasivas das PANCs mantendo todo mundo seguro.</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-red-50 border-4 border-red-500 border-dashed p-6 flex items-start gap-4 hover:bg-white transition-colors">
            <div className="text-red-500 mt-1"><Bug size={32} /></div>
            <div>
              <h4 className="text-xl font-black uppercase mb-1">Pulgões Brancos (Cochonilha)</h4>
              <p className="text-sm font-bold text-red-800 mb-2">Pequenos pontos de algodão parecendo pozinho branco grudados nos caules e brotos novos.</p>
              <div className="bg-white border-2 border-ink p-3 text-sm font-medium">
                <strong className="uppercase">Solução: Receita de Sabão de Coco</strong> <br/>
                Raspe 1 colher de sopa de sabão de coco puríssimo em 1 litro de água. Misture até diluir. Borrife no final da tarde (quando o sol abaixar) por 3 dias seguidos.
              </div>
            </div>
          </div>
          
          <div className="bg-red-50 border-4 border-red-500 border-dashed p-6 flex items-start gap-4 hover:bg-white transition-colors">
            <div className="text-orange-500 mt-1 text-3xl">🐛</div>
            <div>
              <h4 className="text-xl font-black uppercase mb-1">Lesmas e Caracóis Gulosos</h4>
              <p className="text-sm font-bold text-red-800 mb-2">Rastros prateados/gosmentos no chão e grandes buracos nas bordas das folhas amanhecendo.</p>
              <div className="bg-white border-2 border-ink p-3 text-sm font-medium">
                <strong className="uppercase">Solução: Armadilha da Cerveja</strong> <br/>
                Para não usar veneno perigoso, enterre um potinho no chão e coloque um pouco de cerveja velha. Lesmas são atraídas e ficam presas.
              </div>
            </div>
          </div>

          <div className="bg-red-50 border-4 border-red-500 border-dashed p-6 flex items-start gap-4 hover:bg-white transition-colors">
            <div className="text-green-600 mt-1 text-3xl">🍂</div>
            <div>
              <h4 className="text-xl font-black uppercase mb-1">Desnutrição: Folhas Amareladas</h4>
              <p className="text-sm font-bold text-red-800 mb-2">As folhas maiores mais antigas da base perdem o verde, ficam translúcidas e caem murchas.</p>
              <div className="bg-white border-2 border-ink p-3 text-sm font-medium">
                <strong className="uppercase">Solução: Adubação Nitrogenada Rápida</strong> <br/>
                Adicione no vaso 2 colheres de Húmus de Minhoca, ou Borra de Café já curtida. Após chover, logo ela re-esverdeia.
              </div>
            </div>
          </div>

          <div className="bg-red-50 border-4 border-red-500 border-dashed p-6 flex items-start gap-4 hover:bg-white transition-colors">
            <div className="text-blue-500 mt-1 text-3xl">❄️</div>
            <div>
              <h4 className="text-xl font-black uppercase mb-1">Oídio (Doença do Fungo Branco)</h4>
              <p className="text-sm font-bold text-red-800 mb-2">Manchas brancas meio aveludadas que se alastram pelas folhas, parecendo farinha ou cinza cobrindo a PANC.</p>
              <div className="bg-white border-2 border-ink p-3 text-sm font-medium">
                <strong className="uppercase">Solução: Borrifada com Leite</strong> <br/>
                Dilua 1 parte de leite cru/integral em 9 partes de água. Borrife nas folhas 1 ou 2x por semana bem cedinho enquanto houver sol. O fungo secará!
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};`;

const startSeg = content.indexOf('const SegurancaPage = () => {');
const endSegStr = '        </div>\n      </section>\n    </div>\n  );\n};';
const endSegStr2 = '        </div>\r\n      </section>\r\n    </div>\r\n  );\r\n};';

let endSeg = content.indexOf(endSegStr, startSeg);
let lenSeg = endSegStr.length;
if (endSeg === -1) {
  endSeg = content.indexOf(endSegStr2, startSeg);
  lenSeg = endSegStr2.length;
}

if (startSeg !== -1 && endSeg !== -1) {
  content = content.substring(0, startSeg) + newSeguranca + content.substring(endSeg + lenSeg);
  console.log("Replaced Seguranca Page");
} else {
  console.log("Could not find start or end of Seguranca Page.");
}

fs.writeFileSync(appPath, content, 'utf8');
