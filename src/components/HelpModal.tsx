import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, HelpCircle, BookOpen, ShieldAlert, Database, Leaf, ArrowRight, Lock, Info, ExternalLink, HelpCircle as HelpIcon, Flame, Wifi, AlertTriangle, Award } from 'lucide-react';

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
                  className="space-y-5"
                >
                  <div>
                    <h3 className="text-lg font-black uppercase text-ink flex items-center gap-2">
                      🌱 O que é o projeto Pancs no Quintal?
                    </h3>
                    <p className="text-xs text-terra-600 font-bold leading-relaxed mt-1">
                      O projeto é uma plataforma interativa comunitária voltada à região de Sorocaba. Nosso objetivo é difundir o conhecimento prático e botânico sobre **Plantas Alimentícias Não Convencionais (PANCs)** espontâneas que crescem em quintais e calçadas urbanas, estimulando a alimentação saudável, a biodiversidade local e a conexão social.
                    </p>
                  </div>

                  <hr className="border-dashed border-2 border-terra-200" />

                  <div className="space-y-3">
                    <h3 className="text-sm font-black uppercase text-ink">
                      🗺️ Como funciona as funcionalidades principais?
                    </h3>
                    
                    <div className="flex flex-col gap-3">
                      {/* Accordion 1: Aprender */}
                      <details className="border-2 border-ink bg-white p-3 shadow-[3px_3px_0px_rgba(0,0,0,1)] transition-all group open:bg-amber-50">
                        <summary className="font-black uppercase text-xs flex justify-between items-center cursor-pointer list-none select-none">
                          <span className="flex items-center gap-2 text-neon-blue"><BookOpen size={16} /> 1. Trilhas de Aprendizado (Aprender)</span>
                          <span className="transition-transform duration-200 group-open:rotate-180 text-[10px]">▼</span>
                        </summary>
                        <div className="text-[11px] text-terra-600 font-bold mt-2 leading-relaxed border-t border-ink/10 pt-2 space-y-1.5">
                          <p>
                            Navegue até a aba <strong>Aprender</strong> para encontrar módulos interativos (Introdução, Identificação Botânica, Farmácia de Quintal, Cultivo, Culinária e Empreendedorismo).
                          </p>
                          <p>
                            Cada módulo conta com textos didáticos, vídeos educativos e flashcards. Ao fim de cada módulo, você pode <strong>Responder o Quiz</strong>. Acertar todas as questões (100% de aproveitamento) desbloqueia a medalha de ouro correspondente, concede <strong>+100 XP</strong> e conta pontos para a emissão do seu <strong>Certificado PDF</strong> no Passaporte.
                          </p>
                        </div>
                      </details>

                      {/* Accordion 2: Plantar */}
                      <details className="border-2 border-ink bg-white p-3 shadow-[3px_3px_0px_rgba(0,0,0,1)] transition-all group open:bg-amber-50">
                        <summary className="font-black uppercase text-xs flex justify-between items-center cursor-pointer list-none select-none">
                          <span className="flex items-center gap-2 text-orange-600"><Leaf size={16} /> 2. Cultivo Digital (Plantar)</span>
                          <span className="transition-transform duration-200 group-open:rotate-180 text-[10px]">▼</span>
                        </summary>
                        <div className="text-[11px] text-terra-600 font-bold mt-2 leading-relaxed border-t border-ink/10 pt-2 space-y-1.5">
                          <p>
                            Na aba <strong>Plantar</strong>, você cuida de um quintal virtual. Comece selecionando vasos vazios e plantando sementes de espécies comuns da região (como Beldroega, Ora-pro-nóbis ou Serralha).
                          </p>
                          <p>
                            <strong>Regue suas plantas diariamente</strong>. Se a terra secar por mais de 24 horas, o crescimento da planta estagna. Quando a barra de maturação estiver cheia, você poderá realizar a colheita para ganhar XP bônus, sementes raras e selos especiais de conquistas hortícolas.
                          </p>
                        </div>
                      </details>

                      {/* Accordion 3: Identificar */}
                      <details className="border-2 border-ink bg-white p-3 shadow-[3px_3px_0px_rgba(0,0,0,1)] transition-all group open:bg-amber-50">
                        <summary className="font-black uppercase text-xs flex justify-between items-center cursor-pointer list-none select-none">
                          <span className="flex items-center gap-2 text-emerald-600"><HelpCircle size={16} /> 3. Identificador de Câmera & Mapa</span>
                          <span className="transition-transform duration-200 group-open:rotate-180 text-[10px]">▼</span>
                        </summary>
                        <div className="text-[11px] text-terra-600 font-bold mt-2 leading-relaxed border-t border-ink/10 pt-2 space-y-1.5">
                          <p>
                            Encontrou uma folha suspeita na calçada ou no jardim? Vá até a aba <strong>Identificar</strong> e use a câmera do seu celular para capturar uma foto. O identificador analisará as características visuais da planta e trará a provável espécie correspondente em nosso banco de dados.
                          </p>
                          <p>
                            No mapa, explore as 5 regiões de Sorocaba para coletar selos locais. Cada região explorada concede <strong>+40 XP</strong> para o seu passaporte, ajudando você a preencher seu álbum de figurinhas comunitário.
                          </p>
                        </div>
                      </details>

                      {/* Accordion 4: Figurinhas */}
                      <details className="border-2 border-ink bg-white p-3 shadow-[3px_3px_0px_rgba(0,0,0,1)] transition-all group open:bg-amber-50">
                        <summary className="font-black uppercase text-xs flex justify-between items-center cursor-pointer list-none select-none">
                          <span className="flex items-center gap-2 text-purple-600"><Award size={16} /> 4. Álbum de Figurinhas & Raridades</span>
                          <span className="transition-transform duration-200 group-open:rotate-180 text-[10px]">▼</span>
                        </summary>
                        <div className="text-[11px] text-terra-600 font-bold mt-2 leading-relaxed border-t border-ink/10 pt-2 space-y-1.5">
                          <p>
                            Os selos que você coleta no mapa e no catálogo de PANCs possuem 4 categorias de raridade baseadas na abundância real na flora de Sorocaba:
                          </p>
                          <ul className="list-disc list-inside space-y-1 pl-1">
                            <li>🟢 <strong>Comum:</strong> Plantas facilmente encontradas em calçadas e terrenos (ex: Beldroega, Caruru, Serralha).</li>
                            <li>🔵 <strong>Raro:</strong> Exigem solos específicos ou cultivo intencional (ex: Azedinha, Ora-pro-nóbis, Peixinho-da-horta).</li>
                            <li>🟡 <strong>Épico:</strong> Plantas de ocorrência incomum, localizadas em matas ciliares ou parques preservados.</li>
                            <li>🔴 <strong>Lendário:</strong> PANCs extremamente raras com pouquíssimos registros mapeados na cidade.</li>
                          </ul>
                        </div>
                      </details>
                    </div>
                  </div>

                  <hr className="border-dashed border-2 border-terra-200" />

                  <div className="bg-amber-50 border-2 border-ink p-3 flex items-start gap-3">
                    <Info size={20} className="text-amber-500 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-black text-xs uppercase text-ink">Resumo de Ganhos de XP:</h4>
                      <ul className="text-[10px] text-terra-600 font-bold mt-1 space-y-1 list-disc list-inside">
                        <li><strong>Completar Quiz com 100% (Gabaritar):</strong> +100 XP</li>
                        <li><strong>Descobrir PANC no catálogo/mapa:</strong> +15 XP</li>
                        <li><strong>Baixar PDF de e-book de receitas:</strong> +25 XP</li>
                        <li><strong>Explorar uma nova região no mapa de Sorocaba:</strong> +40 XP</li>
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
                        Embora as PANCs sejam excelentes e ricas fontes de nutrientes, o consumo sem a identificação botânica exata ou preparo incorreto pode acarretar em intoxicação alimentar grave devido a toxinas naturais ou confusão com plantas venenosas.
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-black text-xs uppercase text-ink border-b-2 border-ink pb-1">Segurança Avançada e Boas Práticas:</h4>
                    
                    <div className="space-y-3">
                      {/* Lookalikes detail */}
                      <details className="border-2 border-ink bg-white p-3 shadow-[2px_2px_0px_rgba(0,0,0,1)] transition-all group open:bg-red-50/50">
                        <summary className="font-black uppercase text-xs flex justify-between items-center cursor-pointer list-none select-none">
                          <span className="flex items-center gap-2 text-red-600"><AlertTriangle size={15} /> ⚠️ Cuidado com Plantas Gêmeas (Lookalikes)</span>
                          <span className="transition-transform duration-200 group-open:rotate-180 text-[10px]">▼</span>
                        </summary>
                        <div className="text-[11px] text-terra-600 font-bold mt-2 leading-relaxed border-t border-ink/10 pt-2 space-y-2">
                          <p>
                            <strong>Taioba Mansa (Comestível) vs. Taioba Brava / Alocasia / Inhame-bravo (Tóxicos):</strong>
                          </p>
                          <ul className="list-disc list-inside space-y-1 pl-1">
                            <li><strong>Taioba Mansa:</strong> A junção do pecíolo (o "cabo") com a folha fica exatamente no início do recorte do formato de coração (a fenda vai até o cabo). A folha é verde fosca e as bordas possuem uma linha contornando todo o limite da folha.</li>
                            <li><strong>Taioba Brava:</strong> A fenda traseira da folha não chega até o cabo (o pecíolo se insere ligeiramente abaixo da fenda). Suas folhas costumam ser mais escuras ou brilhantes, e as nervuras podem apresentar tons arroxeados. A ingestão causa asfixia imediata e queimação severa devido aos cristais pontiagudos de oxalato de cálcio.</li>
                          </ul>
                          <p>
                            <strong>Beldroega Comum (Comestível) vs. Beldroeguinha-venenosa (Euphorbia prostrata):</strong>
                          </p>
                          <ul className="list-disc list-inside space-y-1 pl-1">
                            <li><strong>Beldroega:</strong> Possui folhas bem gordinhas, suculentas e caule liso avermelhado. Não solta nenhum líquido leitoso ao quebrar.</li>
                            <li><strong>Beldroeguinha-venenosa:</strong> Cresce rasteira, mas ao quebrar o caule, <strong>solta um látex (leite) branco</strong> pegajoso altamente tóxico e cáustico. <em>Regra de ouro: soltou leite ao partir o caule e não é dente-de-leão conhecido? NÃO consuma de forma alguma!</em></li>
                          </ul>
                        </div>
                      </details>

                      {/* Preparation detail */}
                      <details className="border-2 border-ink bg-white p-3 shadow-[2px_2px_0px_rgba(0,0,0,1)] transition-all group open:bg-amber-50">
                        <summary className="font-black uppercase text-xs flex justify-between items-center cursor-pointer list-none select-none">
                          <span className="flex items-center gap-2 text-amber-600"><Flame size={15} /> 🔥 Técnicas Necessárias de Preparo</span>
                          <span className="transition-transform duration-200 group-open:rotate-180 text-[10px]">▼</span>
                        </summary>
                        <div className="text-[11px] text-terra-600 font-bold mt-2 leading-relaxed border-t border-ink/10 pt-2 space-y-2">
                          <p>
                            O preparo culinário é o responsável direto por inativar fatores antinutricionais de muitas espécies:
                          </p>
                          <ul className="list-disc list-inside space-y-1.5 pl-1">
                            <li><strong>Cozimento Prolongado (Fervura):</strong> Folhas com alta concentração de oxalatos de cálcio solúveis (como Taioba, Caruru e Ora-pro-nóbis de folhas velhas/grandes) <strong>devem ser fervidas em água por 5 a 10 minutos</strong>, descartando-se a água do cozimento antes de refogar ou preparar tortas. Nunca as consuma cruas!</li>
                            <li><strong>Branqueamento (Choque Térmico):</strong> Ideal para folhas macias como Azedinha ou Beldroega para manter a cor viva e reduzir levemente a acidez. Mergulhe em água fervente por 1 minuto e, em seguida, transfira imediatamente para um banho de água com gelo.</li>
                            <li><strong>Consumo In Natura (Cruas):</strong> Apenas espécies garantidas como seguras para consumo cru e colhidas em locais limpos devem ser ingeridas sem cozimento (ex: flores de Capuchinha, folhas de Azedinha jovem, folhas de Beldroega). Deixe de molho em água clorada por 15 minutos e enxágue bem.</li>
                          </ul>
                        </div>
                      </details>

                      {/* Location safety detail */}
                      <details className="border-2 border-ink bg-white p-3 shadow-[2px_2px_0px_rgba(0,0,0,1)] transition-all group open:bg-amber-50">
                        <summary className="font-black uppercase text-xs flex justify-between items-center cursor-pointer list-none select-none">
                          <span className="flex items-center gap-2 text-ink"><Info size={15} /> 📍 Cuidados com a Higiene e Poluição do Local</span>
                          <span className="transition-transform duration-200 group-open:rotate-180 text-[10px]">▼</span>
                        </summary>
                        <div className="text-[11px] text-terra-600 font-bold mt-2 leading-relaxed border-t border-ink/10 pt-2 space-y-1.5">
                          <p>
                            Plantas de calçada absorvem contaminantes do solo e do ar. Evite coletar em:
                          </p>
                          <ul className="list-disc list-inside space-y-1 pl-1">
                            <li>Margens de avenidas movimentadas (absorção de metais pesados emitidos pelo escapamento de automóveis).</li>
                            <li>Calçadas baixas de ruas residenciais (exposição constante a fezes e urina de cães e gatos).</li>
                            <li>Bordas de lavouras ou áreas verdes urbanas tratadas com herbicidas ou pesticidas químicos.</li>
                          </ul>
                          <p>
                            Dê preferência a plantas que crescem espontaneamente em vasos controlados, quintais internos ou canteiros elevados e protegidos.
                          </p>
                        </div>
                      </details>
                    </div>
                  </div>

                  <hr className="border-dashed border-2 border-terra-200" />

                  <div className="bg-red-50 border-2 border-ink p-3 text-[10px] font-black text-red-950 uppercase flex flex-col gap-2">
                    <span className="flex items-center gap-1.5"><ShieldAlert size={16} className="text-red-600" /> SOS e Canais de Emergência Toxicológica (Sorocaba):</span>
                    <ul className="list-none space-y-1 pl-1 text-[9px] font-bold text-red-800 normal-case">
                      <li>• <strong>SAMU Estadual:</strong> Ligue 192 (Para casos de asfixia, inchaço na boca ou reações alérgicas severas imediatas).</li>
                      <li>• <strong>CEATOX (Centro de Assistência Toxicológica):</strong> Ligue 0800-722-6001 (Canal nacional gratuito para orientação de primeiros socorros em envenenamentos por plantas).</li>
                      <li>• <strong>Dica de Ouro:</strong> Colete uma folha ou fotografe detalhadamente a planta que foi ingerida para mostrar à equipe médica. Isso agiliza o diagnóstico do tratamento adequado!</li>
                    </ul>
                  </div>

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
                    {/* FAQ 1 */}
                    <details className="border-2 border-ink bg-white p-3 shadow-[3px_3px_0px_rgba(0,0,0,1)] transition-all group open:bg-amber-50">
                      <summary className="font-black uppercase text-xs flex justify-between items-center cursor-pointer list-none select-none">
                        <span className="flex items-center gap-2 text-neon-blue"><Lock size={15} /> Como meus dados estão protegidos no site?</span>
                        <span className="transition-transform duration-200 group-open:rotate-180 text-[10px]">▼</span>
                      </summary>
                      <div className="text-[11px] text-terra-600 font-bold mt-2 leading-relaxed border-t border-ink/10 pt-2 space-y-1.5">
                        <p>
                          Toda a infraestrutura de login, cadastro e alteração de senha do Passaporte é gerida de forma isolada pelo **Supabase Auth**. Suas credenciais de acesso são criptografadas nos servidores seguros do Supabase.
                        </p>
                        <p>
                          Os dados opcionais preenchidos em seu passaporte (como WhatsApp e Bairro) servem apenas para viabilizar trocas comunitárias de sementes e mapear quais regiões de Sorocaba contam com mais engajamento. Suas informações nunca são comercializadas ou compartilhadas com terceiros.
                        </p>
                      </div>
                    </details>

                    {/* FAQ 2 */}
                    <details className="border-2 border-ink bg-white p-3 shadow-[3px_3px_0px_rgba(0,0,0,1)] transition-all group open:bg-amber-50">
                      <summary className="font-black uppercase text-xs flex justify-between items-center cursor-pointer list-none select-none">
                        <span className="flex items-center gap-2 text-neon-green"><Database size={15} /> Meu progresso de visitante é perdido ao criar conta?</span>
                        <span className="transition-transform duration-200 group-open:rotate-180 text-[10px]">▼</span>
                      </summary>
                      <div className="text-[11px] text-terra-600 font-bold mt-2 leading-relaxed border-t border-ink/10 pt-2 space-y-1.5">
                        <p>
                          Não! Desenvolvemos um algoritmo de mesclagem (merge) inteligente.
                        </p>
                        <p>
                          Ao se cadastrar ou efetuar login em um aparelho, o sistema varre seu cache local (LocalStorage) e transfere os XP acumulados, as plantas do jardim virtual, as receitas salvas e os selos obtidos para sua nova conta na nuvem automaticamente. Você mantém seu progresso intacto.
                        </p>
                      </div>
                    </details>

                    {/* FAQ 3 */}
                    <details className="border-2 border-ink bg-white p-3 shadow-[3px_3px_0px_rgba(0,0,0,1)] transition-all group open:bg-amber-50">
                      <summary className="font-black uppercase text-xs flex justify-between items-center cursor-pointer list-none select-none">
                        <span className="flex items-center gap-2 text-orange-600"><Wifi size={15} /> O site funciona sem internet (Modo Offline PWA)?</span>
                        <span className="transition-transform duration-200 group-open:rotate-180 text-[10px]">▼</span>
                      </summary>
                      <div className="text-[11px] text-terra-600 font-bold mt-2 leading-relaxed border-t border-ink/10 pt-2 space-y-1.5">
                        <p>
                          Sim! O site foi construído com tecnologia **PWA (Progressive Web App)**. 
                        </p>
                        <p>
                          Após acessá-lo conectado à internet pela primeira vez, os principais módulos da trilha de aprendizado, catálogo botânico de PANCs e códigos básicos de segurança são baixados no armazenamento interno do seu aparelho. Você pode abrir o site e ler o conteúdo informativo tranquilamente mesmo se estiver no meio de um quintal sem sinal de rede ou Wi-Fi.
                        </p>
                      </div>
                    </details>

                    {/* FAQ 4 */}
                    <details className="border-2 border-ink bg-white p-3 shadow-[3px_3px_0px_rgba(0,0,0,1)] transition-all group open:bg-amber-50">
                      <summary className="font-black uppercase text-xs flex justify-between items-center cursor-pointer list-none select-none">
                        <span className="flex items-center gap-2 text-ink"><ExternalLink size={15} /> Esqueci minha senha ou preciso usá-la em dois aparelhos?</span>
                        <span className="transition-transform duration-200 group-open:rotate-180 text-[10px]">▼</span>
                      </summary>
                      <div className="text-[11px] text-terra-600 font-bold mt-2 leading-relaxed border-t border-ink/10 pt-2 space-y-1.5">
                        <p>
                          <strong>Múltiplos Aparelhos:</strong> Sim! Ao se cadastrar, você pode efetuar login com o mesmo e-mail e senha no celular e no computador. Suas plantas e XP serão sincronizados e atualizados em tempo real nos dois dispositivos.
                        </p>
                        <p>
                          <strong>Esqueci minha senha:</strong> Na tela de login do Passaporte, você pode solicitar a redefinição de credenciais. O Supabase enviará um link seguro para o seu e-mail para cadastrar uma nova senha.
                        </p>
                      </div>
                    </details>

                    {/* FAQ 5 */}
                    <details className="border-2 border-ink bg-white p-3 shadow-[3px_3px_0px_rgba(0,0,0,1)] transition-all group open:bg-amber-50">
                      <summary className="font-black uppercase text-xs flex justify-between items-center cursor-pointer list-none select-none">
                        <span className="flex items-center gap-2 text-purple-600"><Info size={15} /> O site é gratuito? Quem desenvolveu?</span>
                        <span className="transition-transform duration-200 group-open:rotate-180 text-[10px]">▼</span>
                      </summary>
                      <div className="text-[11px] text-terra-600 font-bold mt-2 leading-relaxed border-t border-ink/10 pt-2 space-y-1.5">
                        <p>
                          Sim! Esta plataforma é 100% gratuita, livre de qualquer tipo de publicidade e possui código fonte aberto. Ela foi criada como um projeto comunitário voltado à educação socioambiental e segurança alimentar na região de Sorocaba, fornecendo conhecimento livre e acessível para todos os moradores.
                        </p>
                      </div>
                    </details>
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
