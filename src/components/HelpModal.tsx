import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, HelpCircle, BookOpen, ShieldAlert, Database, Leaf, ArrowRight, Lock, Info, ExternalLink, HelpCircle as HelpIcon } from 'lucide-react';

interface HelpModalProps {
  isOpen: boolean;
  onClose: () => void;
  setActiveTab: (tab: string) => void;
}

type TabType = 'guia' | 'seguranca' | 'faq';

export const HelpModal: React.FC<HelpModalProps> = ({ isOpen, onClose, setActiveTab }) => {
  const [activeTab, setActiveTabState] = useState<TabType>('guia');

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-ink/80 backdrop-blur-sm">
        <motion.div
          initial={{ scale: 0.9, y: 20, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          exit={{ scale: 0.9, y: 20, opacity: 0 }}
          className="bg-paper border-4 border-ink max-w-2xl w-full relative shadow-[12px_12px_0px_rgba(251,191,36,1)] overflow-hidden flex flex-col max-h-[90vh]"
        >
          {/* Close button */}
          <button 
            onClick={onClose} 
            className="absolute top-4 right-4 p-2 bg-ink text-white hover:bg-red-600 transition-colors z-10 shadow-[2px_2px_0px_rgba(255,255,255,0.5)] cursor-pointer"
            aria-label="Fechar Guia de Ajuda"
          >
            <X size={20} />
          </button>

          {/* Header */}
          <div className="bg-amber-400 border-b-4 border-ink p-6 shrink-0">
            <div className="flex items-center gap-3">
              <HelpIcon size={36} className="text-ink shrink-0" />
              <div>
                <h2 className="text-2xl font-black uppercase text-ink leading-none">
                  Guia do Explorador PANC
                </h2>
                <p className="text-amber-950 font-bold text-xs mt-1.5">
                  Tudo sobre como navegar, aprender e interagir com segurança.
                </p>
              </div>
            </div>
          </div>

          {/* Tabs Selector */}
          <div className="flex border-b-4 border-ink bg-ink shrink-0 overflow-x-auto scrollbar-none">
            {(['guia', 'seguranca', 'faq'] as TabType[]).map((tab) => {
              const label = tab === 'guia' ? '📖 Guia Rápido' : tab === 'seguranca' ? '🛡️ Segurança PANC' : '🔐 Dados & FAQ';
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  onClick={() => setActiveTabState(tab)}
                  className={`flex-1 py-3 px-4 text-xs font-black uppercase tracking-wider transition-colors whitespace-nowrap cursor-pointer text-center ${
                    isActive 
                      ? 'bg-paper text-ink border-r-4 last:border-r-0 border-ink' 
                      : 'text-white hover:bg-white/10 border-r-4 last:border-r-0 border-ink'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          {/* Content Area */}
          <div className="p-6 overflow-y-auto flex-grow space-y-6">
            <AnimatePresence mode="wait">
              {activeTab === 'guia' && (
                <motion.div
                  key="guia"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  className="space-y-4"
                >
                  <div>
                    <h3 className="text-lg font-black uppercase text-ink flex items-center gap-2">
                      🌱 O que é o projeto Pancs no Quintal?
                    </h3>
                    <p className="text-xs text-terra-600 font-bold leading-relaxed mt-1">
                      O projeto é uma plataforma interativa comunitária feita para a região de Sorocaba. Nosso objetivo é difundir o conhecimento sobre **Plantas Alimentícias Não Convencionais (PANCs)** espontâneas que crescem em quintais e calçadas, unindo educação, sustentabilidade e diversão.
                    </p>
                  </div>

                  <hr className="border-dashed border-2 border-terra-200" />

                  <div>
                    <h3 className="text-sm font-black uppercase text-ink mb-2.5">
                      🗺️ Como funciona as funcionalidades principais?
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div className="p-3 border-2 border-ink bg-white shadow-[2px_2px_0px_rgba(0,0,0,1)]">
                        <h4 className="font-black text-xs uppercase text-neon-blue flex items-center gap-1.5">
                          <BookOpen size={14} /> 1. Aprender (Trilhas)
                        </h4>
                        <p className="text-[10px] text-terra-500 font-bold leading-snug mt-1">
                          Navegue pelos módulos interativos para aprender botânica, farmácia de quintal e receitas deliciosas.
                        </p>
                      </div>

                      <div className="p-3 border-2 border-ink bg-white shadow-[2px_2px_0px_rgba(0,0,0,1)]">
                        <h4 className="font-black text-xs uppercase text-neon-green flex items-center gap-1.5">
                          <Leaf size={14} /> 2. Identificar (Selos)
                        </h4>
                        <p className="text-[10px] text-terra-500 font-bold leading-snug mt-1">
                          Consulte fotos e localizações no mapa de Sorocaba. Ao achar e clicar nas plantas, colete selos para seu passaporte.
                        </p>
                      </div>

                      <div className="p-3 border-2 border-ink bg-white shadow-[2px_2px_0px_rgba(0,0,0,1)]">
                        <h4 className="font-black text-xs uppercase text-orange-500 flex items-center gap-1.5">
                          <ArrowRight size={14} /> 3. Plantar (Jardim)
                        </h4>
                        <p className="text-[10px] text-terra-500 font-bold leading-snug mt-1">
                          Cultive sementes e cuide das suas plantas virtuais no seu quintal digital. Regue diariamente para fazê-las crescer!
                        </p>
                      </div>

                      <div className="p-3 border-2 border-ink bg-white shadow-[2px_2px_0px_rgba(0,0,0,1)]">
                        <h4 className="font-black text-xs uppercase text-amber-500 flex items-center gap-1.5">
                          <Lock size={14} /> 4. Passaporte (Gamificação)
                        </h4>
                        <p className="text-[10px] text-terra-500 font-bold leading-snug mt-1">
                          Ganhe XP completando tarefas, suba do nível Semente ao nível Árvore Ancestral e resgate e-books e PDFs de certificado.
                        </p>
                      </div>
                    </div>
                  </div>

                  <hr className="border-dashed border-2 border-terra-200" />

                  <div className="bg-amber-50 border-2 border-ink p-3 flex items-start gap-3">
                    <Info size={20} className="text-amber-500 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-black text-xs uppercase text-ink">Pontuação & XP:</h4>
                      <ul className="text-[10px] text-terra-600 font-bold mt-1 space-y-1 list-disc list-inside">
                        <li><strong>Quiz com 100%:</strong> +100 XP</li>
                        <li><strong>Descobrir PANC no mapa:</strong> +15 XP</li>
                        <li><strong>Baixar livro de receitas:</strong> +25 XP</li>
                        <li><strong>Visitar regiões no mapa:</strong> +40 XP</li>
                      </ul>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'seguranca' && (
                <motion.div
                  key="seguranca"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  className="space-y-4"
                >
                  <div className="bg-red-50 border-4 border-red-500 p-4 shadow-[4px_4px_0px_rgba(239,68,68,1)] flex items-start gap-3">
                    <ShieldAlert size={28} className="text-red-600 shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-black text-sm uppercase text-red-800">ATENÇÃO CRÍTICA PARA CONSUMO SEGURO</h3>
                      <p className="text-xs text-red-700 font-bold leading-relaxed mt-1">
                        Embora as PANCs sejam excelentes aliadas na nutrição e gastronomia, o consumo sem cuidados básicos pode ser altamente perigoso devido a toxinas naturais ou confusão com espécies venenosas.
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-black text-xs uppercase text-ink border-b-2 border-ink pb-1">Três Regras de Ouro do Consumidor PANC:</h4>
                    
                    <div className="flex gap-3 items-start">
                      <div className="w-6 h-6 border-2 border-ink bg-ink text-white rounded-full flex items-center justify-center text-xs font-black shrink-0">1</div>
                      <div>
                        <h5 className="font-black text-xs uppercase text-ink">Identificação 100% Correta</h5>
                        <p className="text-[10px] text-terra-500 font-bold mt-0.5 leading-relaxed">
                          Compare as folhas, caules, flores, frutos e raízes com o nosso catálogo de fotos detalhadas. Nunca consuma plantas se tiver qualquer dúvida ou se parecerem levemente diferentes.
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-3 items-start">
                      <div className="w-6 h-6 border-2 border-ink bg-ink text-white rounded-full flex items-center justify-center text-xs font-black shrink-0">2</div>
                      <div>
                        <h5 className="font-black text-xs uppercase text-ink">Origem e Higiene do Local</h5>
                        <p className="text-[10px] text-terra-500 font-bold mt-0.5 leading-relaxed">
                          Evite coletar plantas que cresçam próximas a vias com tráfego intenso de carros (absorvem metais pesados), em calçadas expostas a urina de animais, ou locais que usam agrotóxicos.
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-3 items-start">
                      <div className="w-6 h-6 border-2 border-ink bg-ink text-white rounded-full flex items-center justify-center text-xs font-black shrink-0">3</div>
                      <div>
                        <h5 className="font-black text-xs uppercase text-ink">Preparo e Moderação</h5>
                        <p className="text-[10px] text-terra-500 font-bold mt-0.5 leading-relaxed">
                          Algumas plantas (como taioba e azedinha) contêm oxalato de cálcio e precisam ser cozidas ou branqueadas antes de ingerir para evitar irritação na garganta e rins. Sempre verifique o modo de preparo recomendado.
                        </p>
                      </div>
                    </div>
                  </div>

                  <hr className="border-dashed border-2 border-terra-200" />

                  <div className="flex flex-col sm:flex-row gap-3 pt-2">
                    <button
                      onClick={() => {
                        setActiveTab('seguranca');
                        onClose();
                      }}
                      className="flex-1 py-3 bg-neon-green text-ink border-2 border-ink font-black uppercase text-xs text-center shadow-[3px_3px_0px_rgba(0,0,0,1)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all cursor-pointer"
                    >
                      Ler Diretrizes de Segurança completas →
                    </button>
                  </div>
                </motion.div>
              )}

              {activeTab === 'faq' && (
                <motion.div
                  key="faq"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  className="space-y-4"
                >
                  <div className="space-y-3">
                    <div className="p-3 border-2 border-ink bg-white">
                      <h4 className="font-black text-xs uppercase text-ink flex items-center gap-1.5">
                        <Lock size={14} className="text-neon-blue" /> Como meus dados estão protegidos?
                      </h4>
                      <p className="text-[10px] text-terra-500 font-bold mt-1 leading-relaxed">
                        Toda a infraestrutura de login e cadastro do site é controlada pelo **Supabase Auth**. Suas credenciais (email e senha) são protegidas e criptografadas em servidores seguros na nuvem. Dados opcionais de cadastro (Bairro e WhatsApp) servem apenas para permitir a troca comunitária de mudas em Sorocaba.
                      </p>
                    </div>

                    <div className="p-3 border-2 border-ink bg-white">
                      <h4 className="font-black text-xs uppercase text-ink flex items-center gap-1.5">
                        <Database size={14} className="text-neon-green" /> Meu progresso local será perdido se eu me cadastrar?
                      </h4>
                      <p className="text-[10px] text-terra-500 font-bold mt-1 leading-relaxed">
                        Não! Desenvolvemos um sistema inteligente de mesclagem (merge). Quando você se cadastra ou faz login, o sistema lê seu progresso acumulado como visitante no navegador (XP, selos, quizzes e plantas) e funde tudo com sua conta de nuvem de forma transparente.
                      </p>
                    </div>

                    <div className="p-3 border-2 border-ink bg-white">
                      <h4 className="font-black text-xs uppercase text-ink flex items-center gap-1.5">
                        <HelpCircle size={14} className="text-amber-500" /> Como posso obter ajuda comunitária para identificar uma PANC?
                      </h4>
                      <p className="text-[10px] text-terra-500 font-bold mt-1 leading-relaxed">
                        Você pode navegar até a aba **Segurança & S.O.S** onde disponibilizamos contatos e canais comunitários em Sorocaba, incluindo especialistas que auxiliam na confirmação e identificação botânica das espécies.
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Footer banner */}
          <div className="bg-ink text-white/70 p-4 text-[9px] font-black uppercase tracking-widest text-center border-t-2 border-ink shrink-0">
            🌿 Pancs no Quintal • Conhecimento Compartilhado e Seguro • 2026
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
