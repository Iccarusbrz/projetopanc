import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AlertTriangle, Info, Beaker, Leaf, ShieldAlert, Pill, HeartPulse, Activity, Flame, ChevronDown } from 'lucide-react';
import { PANCS_CATALOGO } from '../constants';

const GlossarioTerm = ({ term, def }: { term: string, def: string }) => (
  <span className="relative group inline-block">
    <span className="underline decoration-dotted decoration-terra-400 cursor-help font-bold text-terra-700 hover:text-neon-green transition-colors">
      {term}
    </span>
    <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-56 p-3 bg-ink text-white text-xs shadow-[4px_4px_0px_rgba(34,197,94,1)] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10 text-center font-medium">
      {def}
      <span className="absolute top-full left-1/2 -translate-x-1/2 border-8 border-transparent border-t-ink"></span>
    </span>
  </span>
);

const SINTOMAS = [
  { id: 'estomago', icon: Activity, label: 'Dor de Estômago', pancs: ['Aranto', 'Capeba', 'Ora-pro-nóbis'] },
  { id: 'imunidade', icon: HeartPulse, label: 'Imunidade Baixa', pancs: ['Ora-pro-nóbis', 'Begônia'] },
  { id: 'feridas', icon: Flame, label: 'Machucados / Feridas', pancs: ['Tanchagem', 'Ora-pro-nóbis', 'Pixirica'] },
  { id: 'tosse', icon: Pill, label: 'Tosse / Respiratório', pancs: ['Guaco', 'Assa-peixe', 'Peixinho-da-horta'] }
];

export const FarmaciaPage = () => {
  const [activeSintoma, setActiveSintoma] = useState<string | null>(null);

  const getPancsForSintoma = () => {
    if (!activeSintoma) return [];
    const sintoma = SINTOMAS.find(s => s.id === activeSintoma);
    if (!sintoma) return [];
    return PANCS_CATALOGO.filter(p => sintoma.pancs.includes(p.nome));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 pb-32">
      <div className="border-4 border-ink bg-white shadow-[8px_8px_0px_rgba(0,0,0,1)] p-6 md:p-8">
        <h1 className="font-display font-black text-3xl md:text-5xl uppercase tracking-tighter text-ink mb-4">
          FARMÁCIA VIVA PANC
        </h1>
        <p className="text-lg font-bold text-terra-600 mb-6">
          O uso seguro e consciente das Plantas Alimentícias Não Convencionais como aliadas da saúde.
        </p>

        {/* Alertas e Sinais Vermelhos (Red Flags) */}
        <div className="bg-red-50 border-4 border-red-500 p-6 mb-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <ShieldAlert className="w-32 h-32 text-red-500" />
          </div>
          <h2 className="font-black text-xl uppercase text-red-700 mb-4 flex items-center gap-2">
            <AlertTriangle /> Sinais Vermelhos & Alertas
          </h2>
          <div className="grid md:grid-cols-2 gap-6 relative z-10">
            <div>
              <p className="text-sm text-red-800 font-bold mb-2">O QUE NÃO FAZER NUNCA:</p>
              <ul className="list-disc pl-5 space-y-2 text-sm text-red-700 font-medium">
                <li><strong>Gestantes e Lactantes:</strong> Fiquem longe de Aranto e Mastruz (potencial abortivo/tóxico).</li>
                <li><strong>Anticoagulantes:</strong> O Guaco é rico em <GlossarioTerm term="Cumarina" def="Substância que inibe a coagulação do sangue, podendo causar hemorragias se combinada com remédios."/>. Evite!</li>
                <li><strong>Uso Prolongado:</strong> Chás muito fortes por mais de 15 dias seguidos causam <GlossarioTerm term="Toxicidade Hepática" def="Sobrecarga e dano ao fígado devido ao acúmulo de compostos fortes da planta."/>. Dê pausas.</li>
              </ul>
            </div>
            <div className="bg-white/60 p-4 border-2 border-red-200">
              <p className="text-xs text-red-600 font-bold italic text-center">
                "A diferença entre o remédio e o veneno é a dose." - Paracelso
              </p>
              <p className="text-xs text-red-600 mt-2 text-center">
                As informações aqui têm caráter educacional. Não substituem avaliação médica. Na dúvida, não consuma.
              </p>
            </div>
          </div>
        </div>

        {/* Busca Reversa por Sintomas */}
        <div className="mb-12">
          <h2 className="font-black text-2xl uppercase text-ink mb-6">O que você está sentindo?</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {SINTOMAS.map(sintoma => {
              const Icon = sintoma.icon;
              const isActive = activeSintoma === sintoma.id;
              return (
                <button
                  key={sintoma.id}
                  onClick={() => setActiveSintoma(isActive ? null : sintoma.id)}
                  className={`p-4 border-4 transition-all flex flex-col items-center text-center gap-3 ${
                    isActive 
                      ? 'border-neon-green bg-ink text-neon-green shadow-[4px_4px_0px_rgba(34,197,94,1)] scale-105' 
                      : 'border-ink bg-white text-ink hover:bg-terra-50 hover:shadow-[4px_4px_0px_rgba(0,0,0,1)]'
                  }`}
                >
                  <Icon size={32} />
                  <span className="font-bold text-sm uppercase">{sintoma.label}</span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            {activeSintoma && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-8 bg-terra-50 border-4 border-ink p-6"
              >
                <h3 className="font-black text-xl mb-6 uppercase text-ink">
                  PANCs Recomendadas para: {SINTOMAS.find(s => s.id === activeSintoma)?.label}
                </h3>
                <div className="grid md:grid-cols-2 gap-6">
                  {getPancsForSintoma().map(panc => (
                    <div key={panc.id} className="bg-white border-2 border-ink p-4 flex gap-4">
                      <img src={panc.imagem} alt={panc.nome} className="w-24 h-24 object-cover border-2 border-ink" />
                      <div>
                        <h4 className="font-black uppercase text-lg mb-1">{panc.nome}</h4>
                        <p className="text-xs text-terra-600 mb-2"><strong>Ação:</strong> {panc.beneficio}</p>
                        <p className="text-xs font-medium text-ink bg-terra-100 p-2 border border-terra-200">
                          <strong>Uso Medicinal:</strong> {panc.medicinal}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Laboratório Caseiro */}
        <div className="mb-12">
          <h2 className="font-black text-2xl uppercase text-ink mb-6 flex items-center gap-2">
            <Beaker className="text-blue-500" /> Laboratório Caseiro PANC
          </h2>
          <div className="grid lg:grid-cols-3 gap-6">
            
            <div className="border-4 border-ink bg-white flex flex-col h-full">
              <div className="bg-yellow-400 text-ink font-black uppercase p-3 border-b-4 border-ink">
                Xarope Expectorante
              </div>
              <div className="p-4 flex-grow flex flex-col gap-3">
                <p className="text-sm font-bold text-terra-600">Ideal para tosse cheia e asma.</p>
                <div className="text-xs space-y-2">
                  <p><strong>Ingredientes:</strong> Folhas de Guaco e Assa-peixe lavadas, açúcar mascavo, limão.</p>
                  <p><strong>Passo 1:</strong> Faça uma camada de açúcar mascavo no fundo de uma panela.</p>
                  <p><strong>Passo 2:</strong> Adicione as folhas picadas e cubra com mais açúcar.</p>
                  <p><strong>Passo 3:</strong> Leve ao fogo baixo até derreter e formar uma calda rala. Desligue, tampe e deixe amornar.</p>
                  <p><strong>Passo 4:</strong> Coe apertando bem as folhas. Pingue meio limão. Guarde em vidro esterilizado na geladeira.</p>
                </div>
              </div>
            </div>

            <div className="border-4 border-ink bg-white flex flex-col h-full">
              <div className="bg-purple-400 text-ink font-black uppercase p-3 border-b-4 border-ink">
                Tintura Mãe (Álcool)
              </div>
              <div className="p-4 flex-grow flex flex-col gap-3">
                <p className="text-sm font-bold text-terra-600">Para preservar propriedades por meses.</p>
                <div className="text-xs space-y-2">
                  <p><strong>Ingredientes:</strong> Álcool de cereais a 70%, planta seca desejada (ex: Capeba para o fígado).</p>
                  <p><strong>Passo 1:</strong> Preencha 1/3 de um pote de vidro com a erva seca picada.</p>
                  <p><strong>Passo 2:</strong> Cubra totalmente com o álcool de cereais até encher o pote.</p>
                  <p><strong>Passo 3:</strong> Guarde em um armário escuro por 20 a 30 dias. Agite o vidro 1x por dia.</p>
                  <p><strong>Passo 4:</strong> Coe com filtro de papel. Usa-se em gotas diluídas em água.</p>
                </div>
              </div>
            </div>

            <div className="border-4 border-ink bg-white flex flex-col h-full">
              <div className="bg-green-400 text-ink font-black uppercase p-3 border-b-4 border-ink">
                Pomada Cicatrizante
              </div>
              <div className="p-4 flex-grow flex flex-col gap-3">
                <p className="text-sm font-bold text-terra-600">Para cortes, queimaduras e alergias.</p>
                <div className="text-xs space-y-2">
                  <p><strong>Ingredientes:</strong> Óleo de coco, Cera de abelha, Folhas de Tanchagem e Ora-pro-nóbis.</p>
                  <p><strong>Passo 1:</strong> Aqueça o óleo de coco em banho-maria e coloque as ervas picadas. Deixe <GlossarioTerm term="Macerar" def="Processo de extração a frio ou calor muito brando (neste caso) para passar os princípios ativos para o óleo."/> no óleo morno por 2h.</p>
                  <p><strong>Passo 2:</strong> Coe o óleo verde em um pano fino.</p>
                  <p><strong>Passo 3:</strong> Volte o óleo limpo ao banho-maria e derreta a cera de abelha junto.</p>
                  <p><strong>Passo 4:</strong> Despeje em potinhos e espere esfriar e endurecer.</p>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Integração Educacional */}
        <div className="mt-8 p-4 border-2 border-dashed border-ink bg-blue-50 text-sm font-bold text-ink">
          <Info className="inline w-5 h-5 mr-2 text-blue-600" />
          Gostou do conteúdo? Vá para a aba <strong>Aprender</strong> para testar seu conhecimento no Quiz de Farmácia e fixar tudo isso nos Flashcards!
        </div>

      </div>
    </div>
  );
};
