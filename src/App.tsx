import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Markdown from 'react-markdown';
import { PlantingCycle2D } from './components/PlantingCycle2D';
import { HortaVirtualPlanta } from './components/HortaVirtualPlanta';
import { Horta2D } from './components/Horta2D';
import { GeradorEtiquetas } from './components/GeradorEtiquetas';
import { InventarioSementes } from './components/InventarioSementes';
import { HolographicStamp } from './components/HolographicStamp';
import { PlantIdentifier } from './components/PlantIdentifier';
import { FarmaciaPage } from './components/FarmaciaPage';
import { AuthModal } from './components/AuthModal';
import { HelpModal } from './components/HelpModal';
import { LgpdModal, TermosModal } from './components/LegalModal';
import { TermsGate } from './components/TermsGate';
import { supabase } from './lib/supabase';
import { 
  Map as MapIcon, 
  BookOpen, 
  Calendar, 
  Target, 
  Info, 
  MessageSquare, 
  Menu, 
  X, 
  WifiOff, 
  User, 
  Award,
  ChevronRight,
  ChevronDown,
  ArrowLeft,
  Search,
  Filter,
  ArrowRight,
  Volume2,
  Play,
  Download,
  Globe,
  CheckCircle2,
  AlertCircle,
  AlertTriangle,
  Flame,
  HelpCircle,
  Type,
  Eye,
  ZoomIn,
  Camera,
  ShieldCheck,
  FileText,
  ScanFace,
  Loader2,
  MapPin,
  Trash2,
  PackageX,
  Droplets,
  CalendarDays,
  Sun,
  Sprout,
  TreePine,
  Star,
  Trophy,
  Zap,
  Bug,
  Lock,
  Unlock,
  RotateCcw,
  Cross,
  Copy,
  Crosshair,
  HeartPulse,
  Phone,
  BarChart3,
  ExternalLink,
  Box,
  Printer,
  Scan,
  Leaf,
  Instagram,
  Mail,
} from 'lucide-react';
import { MODULOS_PANC, HISTORIAS, EVENTOS, PANCS_CATALOGO, PANC_DO_MES, QUIZ_IDENTIFICACAO, QUIZ_CULTIVO, QUIZ_GASTRONOMIA, RECEITAS_PANC, EBOOKS, FLASHCARDS_IDENTIFICACAO, FLASHCARDS_CULTIVO, FLASHCARDS_GASTRONOMIA, FLASHCARDS_SEGURANCA, QUIZ_SEGURANCA, REGIOES_PANC, QUIZ_EMPREENDEDORISMO, QUIZ_FARMACIA, FLASHCARDS_EMPREENDEDORISMO, FLASHCARDS_FARMACIA } from './constants';
import { Trilha, Historia, Evento, KPI } from './types';

import { CONTEUDO_MODULOS } from './constants';
import { BrazilMap } from './BrazilMap';

// Components
const PancExplainer = ({ onPancSelect }: { onPancSelect: (id: string) => void }) => {
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);
  const regioes = REGIOES_PANC;

  const getPancData = (nome: string) => {
    return PANCS_CATALOGO.find(p => p.nome.toLowerCase() === nome.toLowerCase());
  };

  return (
    <div className="mb-24 bg-paper border-4 border-ink shadow-[8px_8px_0px_rgba(34,197,94,1)] overflow-hidden">
      <div className="p-8 bg-emerald-950">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="flex flex-col">
            <h3 className="text-3xl font-black uppercase mb-2 text-neon-green flex items-center gap-3">
              Descubra as PANCs <br/> da sua região
            </h3>
            <div className="w-20 h-2 bg-neon-green mb-6"></div>
            
            <div className="text-white/90 font-medium text-[15px] leading-relaxed mb-8 border-l-4 border-neon-green pl-6 space-y-4">
              <div>
                <strong className="text-neon-green uppercase tracking-widest text-xs block mb-1">O que é uma PANC?</strong> 
                A sigla significa <span className="text-white font-bold underline decoration-neon-green underline-offset-2">Plantas Alimentícias Não Convencionais</span>. Sabe aquele matinho que nasce na fresta da calçada ou no fundo do seu quintal sem ninguém plantar? Muitas vezes, ele é comida de verdade, mas que a nossa cultura acabou esquecendo no caminho.
              </div>
              
              <div className="bg-white/5 p-4 border border-white/10 rounded-lg">
                <p className="text-sm">
                  <span className="text-neon-green font-bold">Por que comer "mato"?</span> Diferente das verduras do mercado, as PANCs são rústicas e extremamente nutritivas. Elas concentram <span className="font-bold text-white">até 10x mais ferro, cálcio e proteínas</span> do que a alface ou o couve comum, pois crescem livremente, sem veneno e ricas em minerais do solo nativo.
                </p>
              </div>

              <p className="text-sm opacity-80 italic">
                Crescer perto de você significa que elas são <span className="text-neon-green">gratuitas, sustentáveis e frescas</span>. Explore o mapa abaixo para descobrir quais riquezas brotam naturalmente no chão da sua região!
              </p>
            </div>

            <div className="relative flex items-center justify-center bg-white/5 border-2 border-white/10 p-8 rounded-3xl backdrop-blur-sm">
              <BrazilMap selectedRegion={selectedRegion} onRegionClick={setSelectedRegion} />
              
              <div className="absolute top-4 right-4 flex flex-col gap-2">
                {Object.keys(regioes).map((r) => (
                  <button 
                    key={r}
                    onClick={() => setSelectedRegion(r)}
                    className={`w-3 h-3 rounded-full border border-white/30 transition-all ${selectedRegion === r ? 'bg-neon-green scale-150 shadow-[0_0_10px_rgba(34,197,94,1)]' : 'bg-white/20'}`}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col h-full min-h-[400px]">
            {selectedRegion ? (
              <motion.div 
                key={selectedRegion}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white/5 border-2 border-white/10 p-8 flex flex-col h-full rounded-3xl"
              >
                <div className="flex justify-between items-start mb-6 border-b border-white/10 pb-4">
                  <div>
                    <h4 className="text-4xl font-black uppercase text-white leading-none">{(regioes as any)[selectedRegion].nome}</h4>
                    <p className="text-neon-green font-bold text-xs uppercase tracking-widest mt-2 flex items-center gap-2">
                      <Star size={12} fill="currentColor" /> Destaque: {(regioes as any)[selectedRegion].pancDestaque}
                    </p>
                  </div>
                  <div className="bg-neon-green text-ink px-3 py-1 text-[10px] font-black uppercase">
                    Região Brasil
                  </div>
                </div>
                
                <p className="text-white/70 text-sm italic mb-8 border-l-4 border-neon-green pl-4">
                  {(regioes as any)[selectedRegion].desc}
                </p>

                <div className="flex-grow overflow-y-auto max-h-[300px] pr-2 custom-scrollbar">
                  <h5 className="text-white font-black uppercase text-xs mb-4 tracking-widest opacity-50">Clique para ver detalhes:</h5>
                  <div className="flex flex-col gap-2">
                    {(regioes as any)[selectedRegion].especies.map((especieName: string, idx: number) => {
                      const panc = getPancData(especieName);
                      return (
                        <button 
                          key={idx} 
                          onClick={() => panc && onPancSelect(panc.id)}
                          className="flex items-center justify-between p-3 bg-white/5 border border-white/10 hover:bg-neon-green hover:text-ink transition-all group group relative text-left"
                        >
                          <div className="flex flex-col">
                            <span className="text-white group-hover:text-ink font-black uppercase text-sm">{especieName}</span>
                            {panc && <span className="text-[10px] group-hover:text-ink/70 font-bold uppercase opacity-60 tracking-tighter">— {panc.cientifico}</span>}
                          </div>
                          <ArrowRight size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                        </button>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            ) : (
              <div className="flex flex-col items-center justify-center h-full border-4 border-dashed border-white/10 rounded-3xl p-12 text-center opacity-30">
                <Globe size={64} className="mb-4 text-white" />
                <p className="text-white font-black uppercase text-xl">Selecione uma região <br/> no mapa para explorar</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const PancDetail = ({ panc, onBack }: { panc: any, onBack: () => void }) => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 md:p-8"
      onClick={onBack}
    >
      <motion.div 
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        className="relative bg-paper border-4 border-ink shadow-[12px_12px_0px_rgba(34,197,94,1)] w-full max-w-5xl max-h-[90vh] rounded-3xl overflow-y-auto custom-scrollbar"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 right-0 z-10 flex justify-end p-4 pointer-events-none">
          <button 
            onClick={onBack}
            className="w-12 h-12 bg-white/90 backdrop-blur-md rounded-full border-4 border-ink flex items-center justify-center hover:bg-neon-green hover:scale-110 transition-all pointer-events-auto shadow-[4px_4px_0px_rgba(0,0,0,1)] text-ink"
          >
            <X size={24} className="font-black" />
          </button>
        </div>
        
        <div className="px-8 pb-12 pt-4">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <div className="relative border-4 border-ink shadow-[12px_12px_0px_rgba(0,0,0,1)] aspect-square overflow-hidden mb-6">
              <img src={panc.imagem} alt={panc.nome} className="w-full h-full object-cover" />
              <div className="absolute top-4 left-4 bg-neon-green text-ink px-4 py-2 font-black uppercase text-lg rotate-[-2deg] border-2 border-ink">
                {panc.nome}
              </div>
            </div>

            {/* SELO DE SEGURANÇA */}
            <div className="mb-8">
              {panc.toxicidade === 'cru_seguro' && (
                <div className="bg-emerald-100 text-emerald-900 border-4 border-emerald-500 p-4 shadow-[4px_4px_0px_rgba(16,185,129,1)] flex items-center gap-4">
                  <ShieldCheck size={32} className="text-emerald-600 flex-shrink-0" />
                  <div>
                    <h5 className="font-black uppercase text-sm mb-1 text-emerald-700">Cru Seguro</h5>
                    <p className="text-xs font-bold opacity-80">Esta folha pode ser consumida imediatamente crua em saladas ou sucos.</p>
                  </div>
                </div>
              )}
              {panc.toxicidade === 'exige_fervura' && (
                <div className="bg-red-100 text-red-900 border-4 border-red-500 p-4 shadow-[4px_4px_0px_rgba(239,68,68,1)] flex items-center gap-4">
                  <Flame size={32} className="text-red-600 flex-shrink-0 animate-pulse" />
                  <div>
                    <h5 className="font-black uppercase text-sm mb-1 text-red-700">Fervura Obrigatória</h5>
                    <p className="text-xs font-bold opacity-80">NÃO COMA CRUA! Exige branqueamento e refogado para derreter toxinas naturais.</p>
                  </div>
                </div>
              )}
              {panc.toxicidade === 'atencao_identificacao' && (
                <div className="bg-yellow-100 text-yellow-900 border-4 border-yellow-500 p-4 shadow-[4px_4px_0px_rgba(234,179,8,1)] flex items-center gap-4">
                  <AlertTriangle size={32} className="text-yellow-600 flex-shrink-0" />
                  <div>
                    <h5 className="font-black uppercase text-sm mb-1 text-yellow-700">Atenção Extrema na Identificação</h5>
                    <p className="text-xs font-bold opacity-80">Existem plantas altamente tóxicas parecidas com esta. Consulte um especialista antes de colher.</p>
                  </div>
                </div>
              )}
            </div>

            <div className="bg-ink text-white p-8 border-4 border-white/10">
              <h4 className="text-neon-green font-black uppercase text-xs mb-4 tracking-widest">Identidade Botânica</h4>
              <p className="text-4xl font-black uppercase mb-2 italic">"{panc.cientifico}"</p>
              <div className="flex gap-4 mt-6">
                <div className="bg-white/10 px-3 py-1 text-[10px] font-black uppercase">Espaço: {panc.espaco}</div>
                <div className="bg-white/10 px-3 py-1 text-[10px] font-black uppercase">Sol: {panc.luz}</div>
              </div>
            </div>
          </div>

          <div className="space-y-12">
             <section>
                <div className="flex items-center gap-3 mb-6">
                   <div className="w-10 h-10 bg-orange-100 border-2 border-ink flex items-center justify-center text-xl">⚡</div>
                   <h3 className="text-3xl font-black uppercase">Nutrição e Vitalidade</h3>
                </div>
                <p className="text-lg font-bold leading-relaxed text-terra-800 mb-4">{panc.nutricional || panc.beneficio}</p>
             </section>

             <section>
                <div className="flex items-center gap-3 mb-6">
                   <div className="w-10 h-10 bg-purple-100 border-2 border-ink flex items-center justify-center text-xl">🌿</div>
                   <h3 className="text-3xl font-black uppercase">Medicina Popular</h3>
                </div>
                <p className="text-lg font-bold leading-relaxed text-terra-800 border-l-4 border-purple-400 pl-6 italic">{panc.medicinal || 'O conhecimento tradicional medicinal não foi mapeado para esta espécie específica no catálogo.'}</p>
             </section>

             <section className="bg-yellow-50 border-4 border-ink p-8 shadow-[8px_8px_0px_rgba(0,0,0,1)]">
                <div className="flex items-center gap-3 mb-6">
                   <Sprout className="text-emerald-600" size={32} />
                   <h3 className="text-2xl font-black uppercase">Como Cultivar</h3>
                </div>
                <p className="font-bold text-terra-700 leading-relaxed mb-6">{panc.cultivo}</p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white border-2 border-ink p-4">
                    <span className="text-[10px] font-black uppercase opacity-50">Dificuldade</span>
                    <div className="font-black text-lg">{panc.dificuldade}</div>
                  </div>
                  <div className="bg-white border-2 border-ink p-4">
                    <span className="text-[10px] font-black uppercase opacity-50">Rega</span>
                    <div className="flex gap-1 mt-1">
                      {[1,2,3].map(i => <Droplets key={i} size={16} className={i <= panc.rega ? "text-blue-500 fill-blue-500" : "text-gray-300"} />)}
                    </div>
                  </div>
                </div>
             </section>

             <section>
                <div className="flex items-center gap-3 mb-6">
                   <div className="w-10 h-10 bg-blue-100 border-2 border-ink flex items-center justify-center text-xl">🍽️</div>
                   <h3 className="text-3xl font-black uppercase">Uso na Cozinha</h3>
                </div>
                <p className="text-lg font-bold border-l-4 border-neon-green pl-6 italic">{panc.uso}</p>
             </section>
          </div>
        </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const QuizComponent = ({ quizData, onComplete }: any) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const handleAnswer = (index: number) => {
    if (isAnswered) return;
    setSelectedOption(index);
    setIsAnswered(true);
    if (index === quizData[currentStep].resposta) {
      setScore(score + 1);
    }
  };

  const nextStep = () => {
    if (currentStep < quizData.length - 1) {
      setCurrentStep(currentStep + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setShowResult(true);
    }
  };

  if (showResult) {
    const percent = (score / quizData.length) * 100;
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white border-4 border-ink p-8 shadow-[8px_8px_0px_rgba(0,0,0,1)] text-center"
      >
        <div className="w-20 h-20 bg-neon-green border-4 border-ink rounded-full flex items-center justify-center mx-auto mb-6">
          <Award size={40} />
        </div>
        <h3 className="text-3xl font-black uppercase mb-2">Quiz Finalizado!</h3>
        <p className="text-xl mb-6 font-bold">Você acertou {score} de {quizData.length} questões.</p>
        
        <div className="w-full bg-terra-100 h-4 border-2 border-ink mb-8">
          <div 
            className="bg-neon-green h-full border-r-2 border-ink transition-all duration-1000" 
            style={{ width: `${percent}%` }}
          ></div>
        </div>

        <p className="text-terra-600 mb-8 italic">
          {percent === 100 ? "Incrível! Você é um mestre das PANCs!" :
           percent >= 75 ? "Muito bem! Você atingiu a nota mínima e concluiu este módulo com sucesso." :
           "Continue estudando! Você precisa de 75% de acertos (8 de 10 questões) para concluir o módulo."}
        </p>

        <button
          onClick={() => onComplete(percent >= 75)}
          className="btn-cyber w-full py-4 text-lg"
        >
          Concluir Módulo
        </button>
      </motion.div>
    );
  }

  const currentQuiz = quizData[currentStep];

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <span className="text-xs font-black uppercase tracking-widest text-terra-400">Questão {currentStep + 1} de {quizData.length}</span>
        <div className="flex gap-1">
          {quizData.map((_: any, i: number) => (
            <div key={i} className={`w-8 h-2 border border-ink ${i <= currentStep ? 'bg-neon-green' : 'bg-terra-100'}`}></div>
          ))}
        </div>
      </div>

      <h3 className="text-2xl font-black mb-8 leading-tight">{currentQuiz.pergunta}</h3>

      <div className="space-y-4 mb-8">
        {currentQuiz.opcoes.map((opcao: string, index: number) => {
          let variant = "border-ink bg-white hover:bg-terra-50";
          if (isAnswered) {
            if (index === currentQuiz.resposta) variant = "border-neon-green bg-emerald-50 text-emerald-700";
            else if (index === selectedOption) variant = "border-red-500 bg-red-50 text-red-700";
            else variant = "border-terra-200 opacity-50";
          }

          return (
            <button
              key={index}
              disabled={isAnswered}
              onClick={() => handleAnswer(index)}
              className={`w-full p-4 border-2 text-left font-bold transition-all flex items-center justify-between ${variant}`}
            >
              <span>{opcao}</span>
              {isAnswered && index === currentQuiz.resposta && <CheckCircle2 size={20} />}
              {isAnswered && index === selectedOption && index !== currentQuiz.resposta && <AlertCircle size={20} />}
            </button>
          );
        })}
      </div>

      <AnimatePresence>
        {isAnswered && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-terra-50 border-2 border-dashed border-terra-300 p-6 mb-8"
          >
            <div className="flex items-start gap-3">
              <HelpCircle className="text-terra-400 shrink-0" size={20} />
              <p className="text-sm text-terra-700 italic">{currentQuiz.explicacao}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {isAnswered && (
        <button 
          onClick={nextStep}
          className="btn-cyber w-full py-4 flex items-center justify-center gap-2"
        >
          {currentStep === quizData.length - 1 ? "Ver Resultado" : "Próxima Questão"} <ArrowRight size={20} />
        </button>
      )}
    </div>
  );
};

const Navbar = ({ lowData, setLowData, activeTab, setActiveTab, onPassaporteClick, sessionUser, perfil }: any) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-paper border-b-2 border-ink">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setActiveTab('home')}>
            <div className="flex items-center space-x-2">
            <Leaf className="w-8 h-8 text-terra-500" />
            <span className="font-display font-bold text-lg hidden sm:block">PANCS NO <span className="text-terra-500">QUINTAL</span></span>
          </div>
          </div>

          <div className="hidden md:flex items-center space-x-1 lg:space-x-4">
            <button onClick={() => setActiveTab('aprender')} className={`px-3 py-2 font-medium text-sm lg:text-base ${activeTab === 'aprender' ? 'text-neon-green bg-ink' : 'hover:text-terra-600'}`}>Aprender</button>
            <button onClick={() => setActiveTab('farmacia')} className={`px-3 py-2 font-medium text-sm lg:text-base flex items-center gap-1 ${activeTab === 'farmacia' ? 'text-neon-green bg-ink' : 'hover:text-terra-600'}`}><Cross size={14} className="hidden lg:block" /> Farmácia</button>
            <button onClick={() => setActiveTab('plantar')} className={`px-3 py-2 font-medium text-sm lg:text-base ${activeTab === 'plantar' ? 'text-neon-green bg-ink' : 'hover:text-terra-600'}`}>Plantar</button>
            <button onClick={() => setActiveTab('seguranca')} className={`px-3 py-2 font-medium text-sm lg:text-base ${activeTab === 'seguranca' ? 'text-neon-green bg-ink' : 'hover:text-terra-600'}`}>Segurança</button>
            <button onClick={() => setActiveTab('biblioteca')} className={`px-3 py-2 font-medium text-sm lg:text-base ${activeTab === 'biblioteca' ? 'text-neon-green bg-ink' : 'hover:text-terra-600'}`}>Receitas</button>
            <button onClick={() => setActiveTab('identificar')} className={`px-3 py-2 font-medium text-sm lg:text-base flex items-center gap-1 ${activeTab === 'identificar' ? 'text-neon-green bg-ink' : 'hover:text-terra-600'}`}><Scan size={14} />Identificar</button>

            
            <div className="h-6 w-px bg-terra-300 mx-1 lg:mx-2"></div>
            
            <button 
              onClick={() => setLowData(!lowData)} 
              className={`p-2 border-2 border-ink transition-colors ${lowData ? 'bg-neon-green' : 'bg-white'}`}
              title="Modo Baixa Internet"
            >
              <WifiOff size={20} />
            </button>
            
            <button onClick={onPassaporteClick} className="btn-cyber py-1 px-3 text-sm flex items-center gap-2 max-w-[170px]">
              {sessionUser && perfil?.fotoUrl ? (
                <img src={perfil.fotoUrl} alt="Foto de perfil" className="w-5 h-5 rounded-full border border-ink object-cover shrink-0" />
              ) : (
                <User size={16} className="shrink-0" />
              )}
              <span className="truncate">{sessionUser ? (perfil?.nome || 'Passaporte') : 'Passaporte'}</span>
            </button>
          </div>

          <div className="md:hidden flex items-center gap-2">
            <button aria-label="Alternar modo baixa internet" onClick={() => setLowData(!lowData)} className={`p-2 border-2 border-ink ${lowData ? 'bg-neon-green' : 'bg-white'}`}>
              <WifiOff size={20} />
            </button>
            <button aria-label={isOpen ? "Fechar menu" : "Abrir menu"} aria-expanded={isOpen} onClick={() => setIsOpen(!isOpen)} className="p-2 border-2 border-ink bg-white">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-paper border-t-2 border-ink overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-2">
              <button onClick={() => { setActiveTab('home'); setIsOpen(false); }} className="block w-full text-left px-4 py-3 font-bold border-b border-terra-200">Home</button>
              <button onClick={() => { setActiveTab('aprender'); setIsOpen(false); }} className="block w-full text-left px-4 py-3 font-bold border-b border-terra-200">Aprender (Trilhas)</button>
              <button onClick={() => { setActiveTab('farmacia'); setIsOpen(false); }} className="block w-full text-left px-4 py-3 font-bold border-b border-terra-200 flex items-center gap-2"><Cross size={14} /> Farmácia</button>
              <button onClick={() => { setActiveTab('plantar'); setIsOpen(false); }} className="block w-full text-left px-4 py-3 font-bold border-b border-terra-200">Plantar</button>
              <button onClick={() => { setActiveTab('seguranca'); setIsOpen(false); }} className="block w-full text-left px-4 py-3 font-bold border-b border-terra-200">Segurança & S.O.S</button>
              <button onClick={() => { setActiveTab('biblioteca'); setIsOpen(false); }} className="block w-full text-left px-4 py-3 font-bold border-b border-terra-200">Receitas</button>
              <button onClick={() => { setActiveTab('identificar'); setIsOpen(false); }} className="block w-full text-left px-4 py-3 font-bold border-b border-terra-200 flex items-center gap-2"><Scan size={14} /> Identificador PANC</button>
              <button 
                onClick={() => { onPassaporteClick(); setIsOpen(false); }}
                className="btn-cyber w-full mt-4 flex justify-center items-center gap-2"
              >
                {sessionUser && perfil?.fotoUrl ? (
                  <img src={perfil.fotoUrl} alt="Foto de perfil" className="w-5 h-5 rounded-full border border-ink object-cover shrink-0" />
                ) : (
                  <User size={18} className="shrink-0" />
                )}
                <span>{sessionUser ? (perfil?.nome || 'Meu Passaporte') : 'Meu Passaporte'}</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const TabuleiroHome = ({ setActiveTab, onReceitaClick, onPancSelect }: any) => {
  const [selectedPanc, setSelectedPanc] = useState<any>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredPancs = PANCS_CATALOGO.filter(panc => 
    panc.nome.toLowerCase().includes(searchTerm.toLowerCase()) || 
    panc.cientifico.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="py-12 px-4 max-w-7xl mx-auto">
      {/* Hero Section */}
      <div className="mb-20">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative bg-white border-4 border-ink p-8 md:p-12 shadow-[16px_16px_0px_rgba(0,0,0,1)] overflow-hidden"
        >
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-neon-green/10 rounded-full blur-3xl"></div>
          
          <div className="max-w-3xl relative z-10">
            <h1 className="text-6xl md:text-9xl mb-8 leading-[0.8] uppercase font-display font-black tracking-tighter">
              PANCS NO <br />
              <span className="text-terra-500">QUINTAL</span>
            </h1>
            
            <div className="bg-ink text-white p-6 shadow-[8px_8px_0px_rgba(34,197,94,1)] mb-8 inline-block">
              <p className="text-2xl mb-2 font-bold leading-tight text-paper">
                Transforme o "mato" em comida nutritiva e renda!
              </p>
              <p className="text-terra-300 text-sm">
                Sorocaba está redescobrindo o poder das Plantas Alimentícias Não Convencionais. 
                Elas nascem sozinhas, são gratuitas e alimentam melhor que muita coisa do mercado.
              </p>
            </div>
            
            <div className="flex flex-wrap gap-6">
              <button 
                onClick={() => setActiveTab('aprender')} 
                className="btn-cyber bg-neon-green text-ink px-10 py-5 text-2xl group flex items-center gap-3"
              >
                Começar Agora
                <ArrowRight className="group-hover:translate-x-2 transition-transform" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      <PancExplainer onPancSelect={onPancSelect} />

      {/* Quick Access Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-24">
        <button onClick={() => setActiveTab('identificar')} className="md:col-span-2 bg-white border-4 border-ink p-8 hover:bg-neon-green/5 transition-colors group relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-neon-green/10 -rotate-45 translate-x-16 -translate-y-16"></div>
          <Search size={40} className="mb-4 text-neon-green" />
          <h3 className="text-3xl font-black uppercase mb-2">Identificar (IA)</h3>
          <p className="text-terra-600 text-sm">Aprenda a reconhecer o que é comida e o que é mato no seu bairro.</p>
          <ArrowRight className="absolute bottom-8 right-8 group-hover:translate-x-2 transition-transform" />
        </button>
        
        <button onClick={() => setActiveTab('plantar')} className="bg-white border-4 border-ink p-8 hover:bg-neon-blue/5 transition-colors group relative overflow-hidden">
          <MapIcon size={40} className="mb-4 text-neon-blue" />
          <h3 className="text-2xl font-black uppercase mb-2">Plantar</h3>
          <p className="text-terra-600 text-xs">Aprenda a plantar e comece sua horta hoje.</p>
        </button>

        <button onClick={() => setActiveTab('biblioteca')} className="bg-white border-4 border-ink p-8 hover:bg-orange-400/5 transition-colors group relative overflow-hidden">
          <Volume2 size={40} className="mb-4 text-orange-400" />
          <h3 className="text-2xl font-black uppercase mb-2">Cozinhar</h3>
          <p className="text-terra-600 text-xs">Receitas fáceis e nutritivas para o dia a dia.</p>
        </button>
      </div>

      {/* Featured PANCs Section */}
      <div className="mb-24">
        <div className="flex flex-col md:flex-row items-center gap-6 mb-12">
          <div className="h-px flex-grow bg-ink hidden md:block"></div>
          <h2 className="text-4xl font-display font-black uppercase tracking-tighter whitespace-nowrap">Catálogo do Quintal</h2>
          <div className="relative w-full md:w-80">
            <input 
              type="text" 
              placeholder="PESQUISAR PANC..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white border-4 border-ink p-3 font-bold text-sm uppercase focus:outline-none focus:bg-neon-green/5 placeholder:text-terra-300"
            />
            <Search size={20} className="absolute right-4 top-1/2 -translate-y-1/2 text-ink" />
          </div>
          <div className="h-px flex-grow bg-ink hidden md:block"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPancs.length > 0 ? (
            filteredPancs.map((panc) => (
              <motion.div 
                key={panc.id}
                layout
                whileHover={{ y: -10 }}
                onClick={() => setSelectedPanc(panc)}
                className={`border-4 border-ink p-6 ${panc.cor} shadow-[8px_8px_0px_rgba(0,0,0,1)] flex flex-col cursor-pointer group`}
              >
                <div className="h-48 border-2 border-ink mb-6 overflow-hidden relative">
                  <img 
                    src={panc.imagem} 
                    alt={panc.nome}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 scale-110 group-hover:scale-100"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-ink/20 group-hover:bg-transparent transition-colors"></div>
                </div>
                <h3 className="text-2xl font-black uppercase mb-1">{panc.nome}</h3>
                <p className="text-[10px] font-mono italic text-terra-600 mb-4">{panc.cientifico}</p>
                
                <div className="space-y-4 flex-grow">
                  <div>
                    <p className="text-[10px] font-bold uppercase text-terra-500 mb-1">Por que comer?</p>
                    <p className="text-sm font-bold leading-tight">{panc.beneficio}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase text-terra-500 mb-1">Como usar?</p>
                    <p className="text-sm leading-tight">{panc.uso}</p>
                  </div>
                </div>
                
                <button className="mt-8 w-full py-2 border-2 border-ink font-bold text-xs uppercase group-hover:bg-ink group-hover:text-white transition-colors">
                  Ver Detalhes & Cultivo
                </button>
              </motion.div>
            ))
          ) : (
            <div className="col-span-full py-20 text-center border-4 border-dashed border-terra-300">
              <p className="text-2xl font-black uppercase text-terra-400">Nenhuma planta encontrada para "{searchTerm}"</p>
              <button 
                onClick={() => setSearchTerm('')}
                className="mt-4 text-neon-blue font-bold uppercase underline"
              >
                Limpar busca
              </button>
            </div>
          )}
        </div>
      </div>

      {/* PANC Detail Modal */}
      <AnimatePresence>
        {selectedPanc && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-ink/80 backdrop-blur-sm">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="bg-paper border-4 border-ink max-w-2xl w-full max-h-[90vh] overflow-y-auto relative shadow-[16px_16px_0px_rgba(0,0,0,1)]"
            >
              <button 
                onClick={() => setSelectedPanc(null)} 
                className="absolute top-4 right-4 p-2 bg-ink text-white hover:bg-neon-green hover:text-ink transition-colors z-10"
              >
                <X size={24} />
              </button>

              <div className="h-64 relative">
                <img 
                  src={selectedPanc.imagem} 
                  alt={selectedPanc.nome}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-ink to-transparent text-white">
                  <h2 className="text-4xl font-black uppercase">{selectedPanc.nome}</h2>
                  <p className="font-mono italic text-terra-300">{selectedPanc.cientifico}</p>
                </div>
              </div>

              <div className="p-8 space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-terra-500">
                      <Award size={20} className="text-neon-green" />
                      <h4 className="font-black uppercase text-sm tracking-widest">Benefícios Nutricionais</h4>
                    </div>
                    <p className="text-lg font-bold leading-tight text-ink">
                      {selectedPanc.beneficio}
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-terra-500">
                      <Volume2 size={20} className="text-orange-400" />
                      <h4 className="font-black uppercase text-sm tracking-widest">Uso Culinário</h4>
                    </div>
                    <p className="text-lg font-bold leading-tight text-ink">
                      {selectedPanc.uso}
                    </p>
                  </div>
                </div>

                <div className="border-t-2 border-ink pt-8">
                  <div className="flex items-center gap-2 text-terra-500 mb-4">
                    <MapIcon size={20} className="text-neon-blue" />
                    <h4 className="font-black uppercase text-sm tracking-widest">Instruções de Cultivo</h4>
                  </div>
                  <div className="bg-terra-50 border-2 border-ink p-6">
                    <p className="leading-relaxed text-ink">
                      {selectedPanc.cultivo}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-4 pt-4">
                  <button onClick={() => { setSelectedPanc(null); onReceitaClick(selectedPanc.nome); }} className="btn-cyber bg-orange-400 flex-grow">
                    Ver Receitas
                  </button>
                  <button onClick={() => { setSelectedPanc(null); setActiveTab('plantar'); }} className="btn-cyber bg-neon-blue flex-grow">
                    Aprenda a Plantar
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* PANC of the Month - High Impact Section */}
      <div className="mb-24 grid grid-cols-1 lg:grid-cols-2 border-4 border-ink bg-white overflow-hidden shadow-[16px_16px_0px_rgba(34,197,94,1)]">
        <div className="h-64 lg:h-auto relative">
          <img 
            src={PANC_DO_MES.imagem} 
            alt={PANC_DO_MES.nome}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute top-6 left-6 bg-neon-green border-2 border-ink px-4 py-2 font-black uppercase text-xl rotate-[-2deg]">
            PANC DO MÊS
          </div>
        </div>
        <div className="p-8 lg:p-12 flex flex-col justify-center">
          <h2 className="text-5xl font-black uppercase mb-2 leading-none">{PANC_DO_MES.nome}</h2>
          <h3 className="text-2xl font-bold text-terra-500 mb-6 italic">"{PANC_DO_MES.titulo}"</h3>
          <p className="text-lg mb-8 leading-relaxed">
            {PANC_DO_MES.descricao}
          </p>
          <div className="bg-terra-50 border-l-4 border-neon-green p-6 mb-8">
            <p className="text-xs font-black uppercase text-neon-green mb-2">Dica de Ouro</p>
            <p className="font-bold text-ink italic">"{PANC_DO_MES.dica}"</p>
          </div>
          <button onClick={() => onReceitaClick(PANC_DO_MES.nome)} className="btn-cyber bg-ink text-white self-start px-8">
            Ver Receitas com {PANC_DO_MES.nome}
          </button>
        </div>
      </div>

      {/* Seasonality Calendar - New Section */}
      <div className="mb-24 bg-white border-4 border-ink p-8 shadow-[8px_8px_0px_rgba(0,0,0,1)]">
        <h2 className="text-3xl font-black uppercase mb-8 flex items-center gap-4">
          <Calendar className="text-neon-blue" /> Calendário de Colheita em Sorocaba
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {[
            { mes: 'Janeiro', status: 'Alta', p: 'Beldroega' },
            { mes: 'Fevereiro', status: 'Alta', p: 'Caruru' },
            { mes: 'Março', status: 'Pico', p: 'Ora-pro-nóbis' },
            { mes: 'Abril', status: 'Alta', p: 'Peixinho' },
            { mes: 'Maio', status: 'Média', p: 'Serralha' },
            { mes: 'Junho', status: 'Média', p: 'Taioba' },
          ].map((item, i) => (
            <div key={i} className="border-2 border-ink p-4 flex flex-col items-center text-center hover:bg-terra-50 transition-colors">
              <span className="text-[10px] font-black uppercase text-terra-400 mb-1">{item.mes}</span>
              <span className="text-lg font-black mb-2">{item.p}</span>
              <span className={`text-[9px] font-bold px-2 py-0.5 border border-ink ${item.status === 'Pico' ? 'bg-neon-green' : 'bg-terra-100'}`}>
                {item.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* How it works with better visuals */}
      <div className="bg-ink text-white p-12 mb-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-neon-green/10 rounded-full blur-3xl"></div>
        <div className="relative z-10">
          <h2 className="text-4xl font-display font-black uppercase mb-12 text-center">Como o Projeto se Transforma</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="flex flex-col items-center text-center">
              <div className="w-20 h-20 bg-neon-green text-ink border-4 border-white flex items-center justify-center mb-6 rotate-3 shadow-[8px_8px_0px_rgba(255,255,255,0.2)]">
                <span className="text-4xl font-black">01</span>
              </div>
              <h3 className="text-xl font-bold mb-4 uppercase">Identifique sua PANC</h3>
              <p className="text-terra-300 text-sm leading-relaxed">
                Use nosso catálogo interativo ou procure um de nossos pólos físicos para orientação técnica e identificação botânica segura.
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-20 h-20 bg-neon-blue text-ink border-4 border-white flex items-center justify-center mb-6 -rotate-3 shadow-[8px_8px_0px_rgba(255,255,255,0.2)]">
                <span className="text-4xl font-black">02</span>
              </div>
              <h3 className="text-xl font-bold mb-4 uppercase">Plante e Aprenda</h3>
              <p className="text-terra-300 text-sm leading-relaxed">
                Participe das oficinas e mutirões. Aprenda a cuidar da terra e a preparar pratos deliciosos com o que colheu.
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-20 h-20 bg-orange-400 text-ink border-4 border-white flex items-center justify-center mb-6 rotate-6 shadow-[8px_8px_0px_rgba(255,255,255,0.2)]">
                <span className="text-4xl font-black">03</span>
              </div>
              <h3 className="text-xl font-bold mb-4 uppercase">Multiplique Saberes</h3>
              <p className="text-terra-300 text-sm leading-relaxed">
                Compartilhe o que aprendeu e suas sementes com os vizinhos. Fortaleça a rede de educação ambiental do seu bairro.
              </p>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

const AprenderPage = ({ perfil, setPerfil, sessionUser, setIsAuthModalOpen }: any) => {
  const [activeModulo, setActiveModulo] = useState<any>(null);
  const [viewMode, setViewMode] = useState<'flashcards' | 'video' | 'texto'>('video');
  const [showQuiz, setShowQuiz] = useState(false);
  
  // Flashcards state
  const [flashcardIndex, setFlashcardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  // Default view is flashcards on initial open for all modules
  useEffect(() => {
    if (activeModulo) {
      setViewMode('flashcards');
      setFlashcardIndex(0); // reset index when changing modules
      setIsFlipped(false);
    }
  }, [activeModulo]);

  // Helper function to advance to next module
  const handleQuizComplete = (isPerfect: boolean) => {
    setShowQuiz(false);
    
    setPerfil((prev: any) => ({
      ...prev,
      completedQuizzes: [...(prev.completedQuizzes || []), activeModulo.id],
      hasPerfectQuiz: prev.hasPerfectQuiz || isPerfect,
      xp: (prev.xp || 0) + (isPerfect ? 100 : 50) // More XP for perfect score!
    }));

    if (!sessionUser) {
      alert(`Parabéns! Módulo "${activeModulo.titulo}" concluído. Seus pontos foram salvos localmente! Para sincronizar com a nuvem e garantir que não perca seu progresso, crie um Passaporte PANC.`);
      setIsAuthModalOpen(true);
    } else {
      alert(`Parabéns! Módulo "${activeModulo.titulo}" concluído. Progresso salvo na nuvem com sucesso!`);
    }
    setActiveModulo(null);
  };

  const renderFlashcards = () => {
    const decks: Record<string, any[]> = {
      identificacao: FLASHCARDS_IDENTIFICACAO,
      cultivo: FLASHCARDS_CULTIVO,
      gastronomia: FLASHCARDS_GASTRONOMIA,
      seguranca: FLASHCARDS_SEGURANCA,
      empreendedorismo: FLASHCARDS_EMPREENDEDORISMO,
      farmacia: FLASHCARDS_FARMACIA
    };
    const currentDeck = decks[activeModulo.id] || [];
    
    if (currentDeck.length === 0) return null;

    const card = currentDeck[flashcardIndex];
    
    return (
      <div className="flex flex-col items-center justify-center py-8">
        <h3 className="text-2xl font-black uppercase mb-2">Treino Visual</h3>
        <p className="text-terra-500 font-bold mb-8">Memorize as plantas por suas folhas e características.</p>
        
        <div 
          className="w-full max-w-sm h-96 relative perspective-1000 cursor-pointer group"
          onClick={() => setIsFlipped(!isFlipped)}
        >
          <div className={`w-full h-full transition-transform duration-700 [transform-style:preserve-3d] border-4 border-ink shadow-[8px_8px_0px_rgba(0,0,0,1)] ${isFlipped ? '[transform:rotateY(180deg)]' : ''}`}>
            
            {/* FRENTE */}
            <div className="absolute w-full h-full [backface-visibility:hidden] bg-white">
              <img src={card.frenteUrl} alt="Planta misteriosa" className="w-full h-full object-cover" />
              <div className="absolute bottom-0 w-full bg-ink text-white p-3 text-center flex items-center justify-center gap-2 font-black uppercase tracking-widest text-sm">
                <RotateCcw size={16} /> Toque para virar
              </div>
            </div>
            
            {/* VERSO */}
            <div className="absolute w-full h-full [backface-visibility:hidden] bg-neon-green [transform:rotateY(180deg)] flex flex-col overflow-hidden">
              <div className="flex-grow overflow-y-auto p-6 pb-16 flex flex-col items-center justify-start text-center scrollbar-hide">
                <h4 className="text-xl md:text-2xl font-black uppercase mb-3 text-ink leading-tight">{card.versoTitulo}</h4>
                <p className="text-sm md:text-base font-bold text-terra-800 border-t-2 border-ink pt-3">{card.versoDescricao}</p>
              </div>
              <div className="absolute bottom-0 w-full bg-ink text-neon-green left-0 p-3 text-center flex items-center justify-center gap-2 font-black uppercase tracking-widest text-sm border-t-4 border-ink">
                <RotateCcw size={16} /> Toque para ver a foto
              </div>
            </div>
            
          </div>
        </div>
        
        <div className="flex items-center gap-4 mt-8">
          <button 
            disabled={flashcardIndex === 0}
            onClick={() => { setFlashcardIndex(prev => prev - 1); setIsFlipped(false); }}
            className={`font-black uppercase text-sm px-6 py-3 border-2 border-ink ${flashcardIndex === 0 ? 'bg-gray-200 text-gray-400' : 'bg-white hover:bg-terra-50'} shadow-[4px_4px_0px_rgba(0,0,0,1)]`}
          >
            Anterior
          </button>
          <span className="font-bold text-terra-500">{flashcardIndex + 1} / {currentDeck.length}</span>
          <button 
            disabled={flashcardIndex === currentDeck.length - 1}
            onClick={() => { setFlashcardIndex(prev => prev + 1); setIsFlipped(false); }}
            className={`font-black uppercase text-sm px-6 py-3 border-2 border-ink ${flashcardIndex === currentDeck.length - 1 ? 'bg-gray-200 text-gray-400' : 'bg-neon-blue hover:brightness-110'} shadow-[4px_4px_0px_rgba(0,0,0,1)]`}
          >
            Próxima
          </button>
        </div>
      </div>
    );
  };

  if (activeModulo) {
    const conteudo = CONTEUDO_MODULOS[activeModulo.id];

    if (showQuiz) {
      return (
        <div className="py-12 px-4 max-w-4xl mx-auto">
          <button 
            onClick={() => setShowQuiz(false)}
            className="flex items-center gap-2 text-terra-500 hover:text-ink mb-8 font-bold uppercase text-sm"
          >
            <X size={18} /> Sair do Quiz
          </button>
          
          <QuizComponent 
            quizData={
              activeModulo.id === 'identificacao' ? QUIZ_IDENTIFICACAO :
              activeModulo.id === 'cultivo' ? QUIZ_CULTIVO :
              activeModulo.id === 'gastronomia' ? QUIZ_GASTRONOMIA :
              activeModulo.id === 'seguranca' ? QUIZ_SEGURANCA :
              activeModulo.id === 'empreendedorismo' ? QUIZ_EMPREENDEDORISMO :
              activeModulo.id === 'farmacia' ? QUIZ_FARMACIA : []
            } 
            onComplete={handleQuizComplete} 
          />
        </div>
      );
    }

    return (
      <div className="py-12 px-4 max-w-4xl mx-auto overflow-x-hidden">
        <button 
          onClick={() => setActiveModulo(null)}
          className="flex items-center gap-2 text-terra-500 hover:text-ink mb-8 font-bold uppercase text-sm"
        >
          <X size={18} /> Voltar ao Mapa
        </button>

        <header className="mb-12 text-center">
          <div className={`w-16 h-16 ${activeModulo.cor} border-4 border-ink flex items-center justify-center mb-6 shadow-[4px_4px_0px_rgba(0,0,0,1)] mx-auto relative`}>
            {activeModulo.id === 'identificacao' && <Search size={32} />}
            {activeModulo.id === 'cultivo' && <Leaf size={32} />}
            {activeModulo.id === 'gastronomia' && <Volume2 size={32} />}
            {activeModulo.id === 'seguranca' && <ShieldCheck size={32} />}
          </div>
          <h1 className="text-5xl mb-4 uppercase font-black">{activeModulo.titulo}</h1>
          <p className="text-xl text-terra-700">{activeModulo.descricao}</p>
        </header>

        <div className="bg-white border-2 md:border-4 border-ink shadow-[4px_4px_0px_rgba(0,0,0,1)] md:shadow-[8px_8px_0px_rgba(0,0,0,1)] overflow-hidden">
          <div className="flex border-b-4 border-ink flex-wrap">
             <button 
               onClick={() => setViewMode('flashcards')}
               className={`flex-grow py-4 font-black uppercase tracking-widest flex items-center justify-center gap-2 transition-colors border-r-4 border-ink ${viewMode === 'flashcards' ? 'bg-ink text-neon-green' : 'hover:bg-terra-50'}`}
             >
               <Copy size={20} /> Flashcards
             </button>
            <button 
              onClick={() => setViewMode('video')}
              className={`flex-grow py-4 font-black uppercase tracking-widest flex items-center justify-center gap-2 transition-colors border-r-4 border-ink ${viewMode === 'video' ? 'bg-ink text-white' : 'hover:bg-terra-50'}`}
            >
              <Play size={20} /> Ver Vídeo
            </button>
            <button 
              onClick={() => setViewMode('texto')}
              className={`flex-grow py-4 font-black uppercase tracking-widest flex items-center justify-center gap-2 transition-colors ${viewMode === 'texto' ? 'bg-ink text-white' : 'hover:bg-terra-50'}`}
            >
              <BookOpen size={20} /> Ler Texto
            </button>
          </div>

          <div className="p-8">
            {viewMode === 'flashcards' ? (
              renderFlashcards()
            ) : viewMode === 'video' ? (
              <div className="aspect-video bg-ink border-2 border-ink">
                {conteudo?.videoUrl ? (
                  <iframe 
                    width="100%" 
                    height="100%" 
                    src={conteudo.videoUrl} 
                    title="YouTube video player" 
                    style={{ border: 0 }}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                    loading="lazy"
                  ></iframe>
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-terra-400 font-bold uppercase">
                    Vídeo em breve para este módulo
                  </div>
                )}
              </div>
            ) : (
              <div className="prose prose-ink max-w-3xl mx-auto break-words text-center">
                <div className="markdown-body">
                  <Markdown>{conteudo?.texto || 'Conteúdo textual em breve.'}</Markdown>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="mt-12 flex justify-between items-center bg-terra-100 border-4 border-ink p-6 shadow-[8px_8px_0px_rgba(0,0,0,1)]">
          <div>
            <p className="text-xs font-bold uppercase text-terra-500">Próximo Passo</p>
            <p className="font-black flex-1 uppercase text-xl">Quiz de Conhecimento</p>
          </div>
          <button 
            onClick={() => setShowQuiz(true)}
            className="btn-cyber bg-neon-green"
          >
            Iniciar Quiz
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="py-12 px-4 max-w-7xl mx-auto">
      <header className="mb-16 text-center">
        <h1 className="text-6xl mb-6 font-black uppercase tracking-tighter">Trilha do Saber</h1>
        <p className="text-xl text-terra-700 max-w-2xl mx-auto font-bold">
          Sua jornada para se tornar um mestre em PANCs. Conclua os módulos em ordem para desbloquear os conhecimentos mais avançados.
        </p>
      </header>

      {/* Feature 1: The Learning Trail (Duolingo Style Map) */}
      <div className="relative max-w-3xl mx-auto py-12 mb-20">
        {/* The Path Line */}
        <div className="absolute left-[50%] top-0 bottom-0 w-4 bg-ink transform -translate-x-1/2 rounded-full hidden md:block z-0"></div>
        
        <div className="flex flex-col gap-16 relative z-10 hidden md:flex">
          {MODULOS_PANC.map((modulo, index) => {
            const isCompleted = (perfil?.completedQuizzes || []).includes(modulo.id);
            const isLeft = index % 2 === 0;

            return (
              <div key={modulo.id} className={`flex items-center w-full ${isLeft ? 'justify-start' : 'justify-end'} relative`}>
                
                {/* Horizontal connection line */}
                <div className={`absolute top-1/2 w-1/4 h-2 bg-ink ${isLeft ? 'left-1/2' : 'right-1/2'} z-0`}></div>

                <motion.div 
                  whileHover={{ scale: 1.03 }}
                  className="w-[45%] bg-white border-4 border-ink shadow-[8px_8px_0px_rgba(0,0,0,1)] p-6 relative z-10 transition-colors cursor-pointer hover:bg-yellow-50"
                  onClick={() => setActiveModulo(modulo)}
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className={`w-12 h-12 ${isCompleted ? 'bg-neon-green' : modulo.cor} border-2 border-ink flex items-center justify-center flex-shrink-0 shadow-[4px_4px_0px_rgba(0,0,0,1)]`}>
                      {isCompleted ? <CheckCircle2 size={20} className="text-ink" /> : <Unlock size={20} className="text-ink" />}
                    </div>
                    <div className="flex gap-2">
                      <span className={`text-[10px] font-black uppercase border border-ink px-2 py-1 ${isCompleted ? 'bg-neon-green text-ink' : 'bg-neon-blue text-white'}`}>
                        {isCompleted ? 'Concluído' : `Módulo ${index + 1}`}
                      </span>
                    </div>
                  </div>
                  <h3 className="text-xl font-black uppercase mb-2">{modulo.titulo}</h3>
                  <p className="text-sm text-terra-700 font-bold hidden xl:block">{modulo.descricao}</p>
                </motion.div>
                
                {/* Map Node (The Circle in the middle) */}
                <div className="absolute left-[50%] top-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20">
                  <div className={`w-16 h-16 rounded-full border-4 border-ink flex items-center justify-center shadow-[4px_4px_0px_rgba(0,0,0,1)] ${isCompleted ? 'bg-neon-green' : 'bg-neon-blue'}`}>
                    {isCompleted ? <CheckCircle2 size={24} className="text-ink" /> : <span className="text-2xl font-black">{index + 1}</span>}
                  </div>
                </div>

              </div>
            );
          })}
        </div>
        
        {/* Mobile Fallback (Simpler List) */}
        <div className="flex flex-col gap-6 md:hidden">
          {MODULOS_PANC.map((modulo, index) => {
            const isCompleted = (perfil?.completedQuizzes || []).includes(modulo.id);
            return (
              <div 
                key={modulo.id} 
                onClick={() => setActiveModulo(modulo)}
                className="bg-white border-4 border-ink p-6 shadow-[8px_8px_0px_rgba(0,0,0,1)] flex gap-4 items-center cursor-pointer hover:bg-yellow-50"
              >
                <div className={`w-16 h-16 rounded-full border-4 border-ink flex-shrink-0 flex items-center justify-center shadow-[2px_2px_0px_rgba(0,0,0,1)] ${isCompleted ? 'bg-neon-green' : modulo.cor}`}>
                   {isCompleted ? <CheckCircle2 size={24} className="text-ink" /> : <Unlock size={24} className="text-ink" />}
                </div>
                <div>
                  <div className="flex gap-2 mb-1">
                    <span className={`text-[10px] font-black uppercase inline-block ${isCompleted ? 'text-ink bg-neon-green px-2 py-0.5' : 'text-white bg-neon-blue px-2 py-0.5'}`}>
                      {isCompleted ? 'Concluído' : `Módulo ${index + 1}`}
                    </span>
                  </div>
                  <h3 className="text-lg font-black uppercase leading-tight">{modulo.titulo}</h3>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Feature 2: Biblioteca de Materiais */}
      <section className="bg-yellow-50 border-4 border-ink p-8 md:p-12 shadow-[12px_12px_0px_rgba(0,0,0,1)]">
        <div className="flex items-center gap-3 mb-8">
          <BookOpen size={36} className="text-neon-blue" />
          <div>
            <h2 className="text-3xl font-display font-bold text-terra-800 mb-4">Biblioteca Digital PANC</h2>
            <p className="font-bold text-terra-600">Baixe os materiais oficiais e e-books da rede Pancs no Quintal.</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {EBOOKS.map((ebook, index) => (
            <div key={ebook.id} className="bg-white border-4 border-ink p-6 flex flex-col hover:-translate-y-2 transition-transform duration-300">
               <div className="w-16 h-20 bg-orange-100 border-2 border-ink shadow-[2px_2px_0px_rgba(0,0,0,1)] mb-4 flex items-center justify-center flex-shrink-0 relative overflow-hidden">
                 <div className="absolute top-0 right-0 w-8 h-8 bg-white border-b-2 border-l-2 border-ink"></div>
                 <FileText size={24} className="text-orange-500" />
               </div>
               <h3 className="font-black uppercase text-lg mb-1">{ebook.titulo}</h3>
               <p className="text-terra-500 font-bold text-xs mb-6 uppercase flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-neon-green inline-block"></span> PDF • {ebook.tamanho}</p>
               
               <a 
                 href={ebook.arquivoUrl} 
                 target="_blank" 
                 rel="noopener noreferrer" 
                 className="mt-auto flex items-center justify-center gap-2 w-full py-3 bg-ink text-white font-black uppercase text-sm hover:bg-terra-900 transition-colors"
               >
                 Baixar Arquivo <Download size={16} />
               </a>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};

const PlantarPage = ({ perfil, setPerfil, discoverPanc }: any) => {
  const [filtroEspaco, setFiltroEspaco] = useState('Todos');
  const [filtroLuz, setFiltroLuz] = useState('Todas');
  const [cicloStep, setCicloStep] = useState(1);
  const [expandedPanc, setExpandedPanc] = useState<string | null>(null);
  const [isInventarioOpen, setIsInventarioOpen] = useState(false);
  const [isEtiquetasOpen, setIsEtiquetasOpen] = useState(false);
  const [targetCompanionId, setTargetCompanionId] = useState<number | null>(null);
  const [isSimulatorView, setIsSimulatorView] = useState(false);
  const targetPlantaNome = targetCompanionId ? perfil?.plantas?.find((p:any) => p.id === targetCompanionId)?.nome : undefined;
  const mesAtual = new Date().getMonth() + 1; // 1-12
  
  const plantasFiltradas = PANCS_CATALOGO.filter((panc: any) => {
    const dEspaco = filtroEspaco === 'Todos' || panc.espaco === filtroEspaco;
    const dLuz = filtroLuz === 'Todas' || panc.luz === filtroLuz;
    return dEspaco && dLuz;
  });

  const handlePlant = (panc: any) => {
    if (targetCompanionId) {
       const basePlanta = perfil.plantas.find((p:any) => p.id === targetCompanionId);
       if (!basePlanta) return;
       const pancA = PANCS_CATALOGO.find(p => p.id === basePlanta.pancId);
       let synergy = false;
       if (pancA?.companheiras?.toLowerCase().includes(panc.nome.toLowerCase())) synergy = true;
       if (panc.companheiras?.toLowerCase().includes(basePlanta.nome.toLowerCase())) synergy = true;
       
       const updatedPlanta = {
         ...basePlanta,
         companheiraId: panc.id,
         companheiraNome: panc.nome,
         sinergiaAtiva: synergy
       };
       const newPlantas = perfil.plantas.map((p:any) => p.id === targetCompanionId ? updatedPlanta : p);
       setPerfil({...perfil, plantas: newPlantas, xp: (perfil.xp || 0) + 10 });
       try { playSFX('achievement'); } catch(e){}
       setTargetCompanionId(null);
    } else {
      const novaPlanta = {
        id: Date.now(),
        pancId: panc.id,
        nome: panc.nome,
        dataPlantio: new Date().toISOString().split('T')[0],
        dataUltimaRega: new Date().toISOString().split('T')[0],
        frequenciaRega: panc.rega || 2,
        regasCount: 1,
      };
      setPerfil({...perfil, plantas: [...(perfil.plantas || []), novaPlanta], xp: (perfil.xp || 0) + 10 });
      try { playSFX('stamp'); } catch(e){}
    }
  };

  const handleDeletePlanta = (id: number) => {
    setPerfil({ ...perfil, plantas: (perfil.plantas || []).filter((p: any) => p.id !== id) });
  };

  const handleRegarPlanta = (id: number) => {
    const pt = (perfil.plantas || []).find((p:any) => p.id === id);
    const xpGain = pt?.sinergiaAtiva ? 10 : 5;
    const newPlantas = (perfil.plantas || []).map((p: any) => p.id === id ? { ...p, dataUltimaRega: new Date().toISOString().split('T')[0], regasCount: (p.regasCount || 0) + 1 } : p);
    setPerfil({ ...perfil, plantas: newPlantas, xp: (perfil.xp || 0) + xpGain });
    try { playSFX('mission'); } catch(e){}
  };
  
  const handleUpdateFoto = (id: number, e: any) => {
       const file = e.target.files?.[0];
       if (file) {
         const reader = new FileReader();
         reader.onloadend = () => {
           const newPlantas = (perfil.plantas || []).map((p: any) => p.id === id ? { ...p, fotoUrl: reader.result as string } : p);
           setPerfil({ ...perfil, plantas: newPlantas });
         };
         reader.readAsDataURL(file);
       }
  };

  return (
    <div className="py-12 px-4 max-w-7xl mx-auto space-y-16">
      
      {/* Header */}
      <header className="mb-12">
        <h1 className="text-6xl mb-4 font-black uppercase tracking-tighter">Bíblia do Cultivo</h1>
        <p className="text-xl text-terra-700 max-w-2xl font-bold">
          Seu painel de controle agroecológico para a região de Sorocaba. Plante no seu Canteiro Virtual, filtre pelo seu ambiente e domine o ciclo completo.
        </p>
      </header>

      {/* Canteiro Pessoal */}
      <section className="bg-white border-4 border-ink p-4 md:p-8 shadow-[12px_12px_0px_rgba(0,0,0,1)] relative overflow-hidden mb-16 flex flex-col items-center">
         <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 border-b-4 border-ink pb-4 gap-4 md:gap-0 w-full">
           <div className="flex flex-wrap items-center gap-3">
             <div className="w-12 h-12 bg-neon-green border-2 border-ink flex items-center justify-center shadow-[2px_2px_0px_rgba(0,0,0,1)]">
               <Sprout size={24} className="text-ink" />
             </div>
             <h2 className="text-3xl font-black uppercase tracking-tight">Seu Canteiro</h2>
             <div className="bg-ink text-white font-black uppercase text-xs md:text-sm px-3 py-1.5 border-2 border-neon-green ml-auto md:ml-2 flex items-center gap-2 shadow-[2px_2px_0px_rgba(34,197,94,1)]">
               <Zap size={14} className="text-neon-green" /> {perfil?.xp || 0} XP
             </div>
           </div>
           
           <div className="flex w-full md:w-auto gap-2">
             <button 
               onClick={() => setIsSimulatorView(!isSimulatorView)} 
               className={`flex-1 md:flex-none p-2 md:p-3 border-4 border-ink font-black uppercase text-[10px] flex items-center justify-center gap-2 transition-all ${isSimulatorView ? 'bg-ink text-white' : 'bg-white hover:bg-gray-100'}`}
             >
               {isSimulatorView ? <MapIcon size={16} /> : <Box size={16} />} {isSimulatorView ? 'Ver Lista' : 'Ver Quintal'}
             </button>
             <button 
               onClick={() => setIsEtiquetasOpen(true)}
               className="flex-1 md:flex-none p-2 md:p-3 bg-white border-4 border-ink font-black uppercase text-[10px] flex items-center justify-center gap-2 hover:bg-orange-50 transition-all"
             >
               <Printer size={16} /> Etiquetas
             </button>
             <button onClick={() => { setTargetCompanionId(null); setIsInventarioOpen(true); }} className="flex-1 md:flex-none p-3 md:p-4 bg-ink text-neon-green hover:bg-neon-green hover:text-ink hover:shadow-[4px_4px_0px_rgba(0,0,0,1)] hover:-translate-y-1 hover:-translate-x-1 border-4 border-transparent hover:border-ink font-black uppercase flex items-center justify-center gap-2 text-sm md:text-base transition-all">
               <Sprout size={18} /> Plantar
             </button>
           </div>
         </div>

         {(!perfil?.plantas || perfil.plantas.length === 0) ? (
            <div className="w-full text-center py-12 bg-terra-50 border-2 border-dashed border-terra-300">
               <Sprout size={48} className="mx-auto text-terra-300 mb-4" />
               <p className="text-xl font-black uppercase text-terra-500 mb-2">Seu canteiro está vazio!</p>
               <p className="font-bold text-sm text-terra-400">Abra sua Bolsa de Sementes e plante seu primeiro cultivo PANC.</p>
            </div>
         ) : isSimulatorView ? (
            <div className="w-full h-[600px]">
              <Horta2D plantas={perfil.plantas} onRegar={handleRegarPlanta} />
            </div>
         ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full place-items-center">
               {(perfil.plantas || []).map((planta: any) => (
                 <div key={planta.id} className="w-full max-w-[500px] h-[550px] md:h-[600px] border-4 border-ink bg-gray-950 overflow-hidden relative group">
                   <HortaVirtualPlanta 
                     planta={planta}
                     onUpdateFoto={handleUpdateFoto}
                     onDelete={handleDeletePlanta}
                     onRegar={handleRegarPlanta}
                     onAddCompanion={(id) => { setTargetCompanionId(id); setIsInventarioOpen(true); }}
                   />
                 </div>
               ))}
            </div>
         )}
         
         <GeradorEtiquetas 
           isOpen={isEtiquetasOpen} 
           onClose={() => setIsEtiquetasOpen(false)} 
           plantas={perfil?.plantas || []} 
         />
         
         <InventarioSementes 
           isOpen={isInventarioOpen} 
           onClose={() => { setIsInventarioOpen(false); setTargetCompanionId(null); }} 
           unlockedPancs={perfil?.discoveredPancs || []} 
           onPlant={handlePlant} 
           targetPlantaName={targetPlantaNome}
         />
      </section>

      {/* Feature 2: Calendário de Plantio */}
      <section className="bg-yellow-50 border-4 border-ink p-8 shadow-[12px_12px_0px_rgba(0,0,0,1)] relative overflow-hidden">
        <div className="flex items-center gap-3 mb-6">
          <Calendar size={32} className="text-orange-500" />
          <h2 className="text-3xl font-black uppercase">Calendário Sorocabano</h2>
        </div>
        <p className="font-bold text-terra-700 mb-6">Mês atual: <span className="text-xl text-ink uppercase">{new Date().toLocaleString('pt-BR', { month: 'long' })}</span>. Ideal para plantar AGORA:</p>
        
        <div className="flex flex-wrap gap-4">
          {PANCS_CATALOGO.filter((p: any) => p.mesesPlantio?.includes(mesAtual)).map(panc => (
            <div key={panc.id} className="bg-white border-2 border-ink px-4 py-2 flex items-center gap-3 font-black uppercase text-sm group hover:bg-neon-green cursor-pointer transition-colors">
              <Sprout size={16} /> {panc.nome}
            </div>
          ))}
          {PANCS_CATALOGO.filter((p: any) => p.mesesPlantio?.includes(mesAtual)).length === 0 && (
            <div className="italic text-terra-500">Nenhuma PANC recomendada para iniciar especificamente neste mês.</div>
          )}
        </div>
      </section>

      {/* Feature 1: Filtro Inteligente & Feature 3: Visual Specs */}
      <section>
        <div className="flex items-center gap-3 mb-6">
          <Filter size={32} className="text-neon-blue" />
          <h2 className="text-3xl font-black uppercase">Filtro Inteligente</h2>
        </div>
        
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="flex-1 bg-white border-4 border-ink p-2">
            <label className="block text-[10px] font-black uppercase text-terra-500 mb-1 px-2">Tem espaço?</label>
            <select value={filtroEspaco} onChange={e => setFiltroEspaco(e.target.value)} className="w-full bg-transparent font-bold text-lg outline-none px-2 cursor-pointer">
              <option value="Todos">Qualquer um</option>
              <option value="Vaso">Pouco (Vaso/Apto)</option>
              <option value="Quintal">Muito (Quintal/Lote)</option>
            </select>
          </div>
          <div className="flex-1 bg-white border-4 border-ink p-2">
            <label className="block text-[10px] font-black uppercase text-terra-500 mb-1 px-2">Bate Sol?</label>
            <select value={filtroLuz} onChange={e => setFiltroLuz(e.target.value)} className="w-full bg-transparent font-bold text-lg outline-none px-2 cursor-pointer">
              <option value="Todas">Tanto faz</option>
              <option value="Sol Pleno">Bate Sol o Dia Todo</option>
              <option value="Meia Sombra">Só Bate Sol de Manhã/Tarde</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {plantasFiltradas.map((panc: any) => (
            <div key={panc.id} className="bg-white border-4 border-ink shadow-[8px_8px_0px_rgba(0,0,0,1)] hover:shadow-[12px_12px_0px_rgba(0,0,0,1)] hover:-translate-y-1 hover:-translate-x-1 transition-all flex flex-col">
              {/* Preview compacto - Brutalista */}
              <div className="flex flex-col sm:flex-row border-b-4 border-ink">
                <div className="sm:w-48 h-48 sm:h-auto border-b-4 sm:border-b-0 sm:border-r-4 border-ink relative overflow-hidden flex-shrink-0 bg-terra-100">
                  <img src={panc.imagem} alt={panc.nome} className="w-full h-full object-cover" />
                  {panc.epocaIdeal && (
                    <div className="absolute top-0 left-0 bg-neon-green text-ink border-b-4 border-r-4 border-ink text-[10px] font-black uppercase px-2 py-1">
                      {"\ud83d\udcc5"} {panc.epocaIdeal}
                    </div>
                  )}
                </div>
                <div className="p-4 md:p-6 flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight mb-3 line-clamp-1">{panc.nome}</h3>
                    
                    <div className="flex gap-2 mb-4 flex-wrap">
                      <span className={`px-2 py-1 border-2 border-ink text-[10px] font-black uppercase ${panc.dificuldade === 'Fácil' ? 'bg-green-400 text-ink' : 'bg-orange-400 text-ink'}`}>Dificuldade: {panc.dificuldade}</span>
                      <span className="px-2 py-1 border-2 border-ink bg-gray-200 text-ink text-[10px] font-black uppercase">{panc.espaco}</span>
                      <span className="px-2 py-1 border-2 border-ink bg-blue-300 text-ink text-[10px] font-black uppercase">{panc.tempoColheita}</span>
                    </div>

                    <div className="flex items-center gap-4 mb-4 bg-gray-50 border-2 border-ink p-2 w-fit">
                      <div className="flex items-center gap-1" title="Necessidade de Água">
                        <Droplets size={14} className={panc.rega >= 1 ? "text-blue-500 fill-blue-500" : "text-gray-300"} />
                        <Droplets size={14} className={panc.rega >= 2 ? "text-blue-500 fill-blue-500" : "text-gray-300"} />
                        <Droplets size={14} className={panc.rega >= 3 ? "text-blue-500 fill-blue-500" : "text-gray-300"} />
                      </div>
                      <div className="w-px h-4 bg-ink"></div>
                      <div className="flex items-center gap-1 font-black text-[10px] uppercase text-ink" title="Luz Solar">
                        {panc.luz === 'Sol Pleno' ? <Sun size={14} className="text-orange-500" /> : <Sun size={14} className="text-gray-400" />}
                        {panc.luz}
                      </div>
                    </div>

                    <p className="text-sm font-bold text-terra-800 line-clamp-2 md:line-clamp-3 mb-4">{panc.beneficio}</p>
                  </div>
                  
                  <button
                    onClick={() => { setExpandedPanc(expandedPanc === panc.id ? null : panc.id); discoverPanc(panc.id); }}
                    className={`w-full flex items-center justify-between px-4 py-3 text-sm font-black uppercase tracking-wider border-4 border-ink transition-all ${
                      expandedPanc === panc.id 
                        ? 'bg-ink text-neon-green shadow-none translate-y-1 translate-x-1' 
                        : 'bg-neon-green text-ink shadow-[4px_4px_0px_rgba(0,0,0,1)] hover:bg-green-400 active:shadow-none active:translate-y-1 active:translate-x-1'
                    }`}
                  >
                    <span>{"\ud83c\udf31"} {expandedPanc === panc.id ? 'Ocultar Guia' : 'Guia de Plantio'}</span>
                    <ChevronDown size={18} className={`transition-transform duration-300 ${expandedPanc === panc.id ? 'rotate-180 text-neon-green' : 'text-ink'}`} />
                  </button>
                </div>
              </div>

              {/* Detalhes expandidos - Brutalista e Limpo */}
              <AnimatePresence>
                {expandedPanc === panc.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden bg-terra-50"
                  >
                    <div className="p-4 md:p-6 space-y-4">
                      {/* Resumo cultivo */}
                      <div className="bg-white border-2 border-ink p-4 shadow-[4px_4px_0px_rgba(0,0,0,1)]">
                        <p className="font-black uppercase text-xs text-ink mb-2">Resumo Agroecológico</p>
                        <p className="text-sm font-medium text-terra-900 leading-relaxed">{panc.cultivo}</p>
                      </div>

                      {/* Guia detalhado num formato vertical confortável para leitura */}
                      {panc.comoPlantarDetalhado && (
                        <div className="bg-white border-2 border-ink p-4 shadow-[4px_4px_0px_rgba(0,0,0,1)] space-y-4">
                          <p className="font-black uppercase text-xs text-ink border-b-2 border-ink pb-2 mb-4">Passo a Passo</p>
                          {panc.comoPlantarDetalhado.split(' | ').map((item: string, idx: number) => {
                            const parts = item.split(': ');
                            const label = parts[0];
                            const text = parts.slice(1).join(': ');
                            const configs = [
                              { bg: 'bg-amber-400', icon: '\ud83e\udea8' }, // Solo
                              { bg: 'bg-green-400', icon: '\ud83c\udf31' }, // Plantio
                              { bg: 'bg-blue-400', icon: '\ud83d\udca7' }, // Rega
                              { bg: 'bg-emerald-400', icon: '\u2702\ufe0f' }, // Colheita
                              { bg: 'bg-red-400', icon: '\u26a0\ufe0f' }, // Erro
                              { bg: 'bg-yellow-400', icon: '\ud83c\udf1f' }, // Dica
                            ];
                            const c = configs[idx % configs.length];
                            return (
                              <div key={idx} className="flex gap-3">
                                <div className={`w-10 h-10 flex-shrink-0 flex items-center justify-center border-2 border-ink ${c.bg} shadow-[2px_2px_0px_rgba(0,0,0,1)]`}>
                                  <span className="text-lg">{c.icon}</span>
                                </div>
                                <div className="flex-1">
                                  <p className="font-black uppercase text-[11px] text-ink mb-0.5">{label}</p>
                                  <p className="text-[13px] font-medium text-terra-900 leading-snug">{text}</p>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}

                      {/* Companheiras e pragas */}
                      <div className="flex flex-col sm:flex-row gap-4">
                        {panc.companheiras && (
                          <div className="flex-1 bg-purple-200 border-2 border-ink p-4 shadow-[4px_4px_0px_rgba(0,0,0,1)]">
                            <p className="font-black uppercase text-[10px] text-ink mb-1 flex items-center gap-1">{"\ud83e\udd1d"} Ajudam no Canteiro</p>
                            <p className="text-sm font-bold text-ink">{panc.companheiras}</p>
                          </div>
                        )}
                        {panc.pragas && (
                          <div className="flex-1 bg-red-200 border-2 border-ink p-4 shadow-[4px_4px_0px_rgba(0,0,0,1)]">
                            <p className="font-black uppercase text-[10px] text-ink mb-1 flex items-center gap-1">{"\ud83d\udc1b"} Inimigos Comuns</p>
                            <p className="text-sm font-bold text-ink">{panc.pragas}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
          {plantasFiltradas.length === 0 && (
             <div className="col-span-full text-center py-12 border-4 border-dashed border-terra-300">
               <p className="text-2xl font-black uppercase text-terra-500">Nenhuma planta encontrada.</p>
             </div>
          )}
        </div>
      </section>

    </div>
  );
};

const SegurancaPage = () => {
  return (
    <div className="py-6 px-3 md:py-12 md:px-4 max-w-5xl mx-auto space-y-10 md:space-y-16">

      {/* ═══ HERO ═══ */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center py-6 md:py-10"
      >
        <div className="inline-flex items-center justify-center w-16 h-16 md:w-20 md:h-20 bg-emerald-900 border-2 md:border-4 border-ink shadow-[3px_3px_0px_rgba(0,0,0,1)] mb-5">
          <ShieldCheck size={32} className="text-neon-green" />
        </div>
        <h1 className="text-3xl md:text-5xl font-black uppercase tracking-tighter text-ink mb-3 leading-tight">
          Guia de Segurança
        </h1>
        <p className="text-sm md:text-base text-terra-600 font-bold max-w-sm mx-auto leading-relaxed">
          Tudo que você precisa saber para consumir PANCs com segurança.
        </p>
      </motion.div>

      {/* ═══ REGRA DE OURO ═══ */}
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.15 }}
        className="bg-red-600 text-white border-2 md:border-4 border-ink p-6 md:p-10 shadow-[6px_6px_0px_rgba(0,0,0,1)] md:shadow-[10px_10px_0px_rgba(0,0,0,1)] flex flex-col md:flex-row items-center gap-5 md:gap-8"
      >
        <div className="w-16 h-16 md:w-20 md:h-20 bg-white/10 border-2 border-white/30 flex items-center justify-center flex-shrink-0">
          <AlertCircle size={36} className="text-yellow-300" />
        </div>
        <div className="text-center md:text-left">
          <h2 className="text-xl md:text-3xl font-black uppercase mb-1">Na dúvida, não coma.</h2>
          <p className="text-sm font-bold opacity-80">Se não tem certeza do que é, não consuma. Simples assim.</p>
        </div>
      </motion.div>

      {/* ═══ SEMÁFORO ═══ */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-lg md:text-xl font-black uppercase text-ink mb-6 md:mb-8 flex items-center gap-2">
          <ShieldCheck size={20} className="text-emerald-600" /> Nível de segurança
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { icon: <CheckCircle2 size={28} className="text-green-700" />, bg: 'bg-green-50', border: 'border-green-600', shadow: 'rgba(22,163,74,1)', title: 'Pode comer', desc: 'Espécie conhecida e bem documentada.' },
            { icon: <AlertTriangle size={28} className="text-yellow-600" />, bg: 'bg-yellow-50', border: 'border-yellow-500', shadow: 'rgba(234,179,8,1)', title: 'Cozinhar antes', desc: 'Precisa de preparo. Não consuma cru.' },
            { icon: <AlertCircle size={28} className="text-red-700" />, bg: 'bg-red-50', border: 'border-red-600', shadow: 'rgba(220,38,38,1)', title: 'Não consuma', desc: 'Risco alto. Consulte um especialista.' },
          ].map((level, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.1 }}
              whileHover={{ y: -3 }}
              className={`${level.bg} border-2 md:border-4 ${level.border} p-5 md:p-6 flex items-start gap-4`}
              style={{ boxShadow: `4px 4px 0px ${level.shadow}` }}
            >
              <div className="flex-shrink-0 mt-0.5">{level.icon}</div>
              <div>
                <h3 className="font-black text-base md:text-lg uppercase text-ink mb-1">{level.title}</h3>
                <p className="text-xs md:text-sm text-terra-700 font-bold">{level.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* ═══ 4 PASSOS ═══ */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-lg md:text-xl font-black uppercase text-ink mb-6 md:mb-8 flex items-center gap-2">
          <Crosshair size={20} className="text-ink" /> Antes de comer
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {[
            { icon: <Search size={24} className="text-ink" />, label: 'Identifique', sub: 'Compare com fotos confiáveis.', bg: 'bg-blue-50', border: 'border-blue-300', shadow: 'rgba(147,197,253,1)' },
            { icon: <Leaf size={24} className="text-ink" />, label: 'Qual parte?', sub: 'Nem tudo é comestível.', bg: 'bg-emerald-50', border: 'border-emerald-300', shadow: 'rgba(110,231,183,1)' },
            { icon: <Flame size={24} className="text-ink" />, label: 'Precisa cozinhar?', sub: 'Algumas exigem fervura.', bg: 'bg-orange-50', border: 'border-orange-300', shadow: 'rgba(253,186,116,1)' },
            { icon: <MapPin size={24} className="text-ink" />, label: 'Onde colheu?', sub: 'Evite beira de estrada.', bg: 'bg-purple-50', border: 'border-purple-300', shadow: 'rgba(196,181,253,1)' },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.08 }}
              whileHover={{ y: -3 }}
              className={`${item.bg} border-2 ${item.border} p-4 md:p-5 text-center`}
              style={{ boxShadow: `3px 3px 0px ${item.shadow}` }}
            >
              <div className="inline-flex items-center justify-center w-10 h-10 md:w-12 md:h-12 border-2 border-ink bg-white mb-3">
                {item.icon}
              </div>
              <h4 className="font-black text-xs md:text-sm uppercase text-ink leading-tight">{item.label}</h4>
              <p className="text-[10px] md:text-xs text-terra-600 font-bold mt-1">{item.sub}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* ═══ IDENTIFICAÇÃO ═══ */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="bg-emerald-950 border-2 md:border-4 border-ink p-5 md:p-10 shadow-[4px_4px_0px_rgba(34,197,94,1)] md:shadow-[8px_8px_0px_rgba(34,197,94,1)]"
      >
        <h2 className="text-lg md:text-xl font-black uppercase text-neon-green mb-6 md:mb-8 flex items-center gap-2">
          <Eye size={20} /> Como identificar
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            { num: '1', icon: <Eye size={20} className="text-neon-green" />, text: 'Observe folhas, caule e flores' },
            { num: '2', icon: <Search size={20} className="text-neon-green" />, text: 'Compare em mais de uma fonte' },
            { num: '3', icon: <AlertTriangle size={20} className="text-neon-green" />, text: 'Nome popular engana — pesquise o científico' },
            { num: '4', icon: <ShieldCheck size={20} className="text-neon-green" />, text: 'Ficou em dúvida? Não coma' },
          ].map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.1 }}
              className="flex items-center gap-4 bg-white/5 border border-white/10 p-4 hover:bg-white/10 hover:border-neon-green/50 transition-all"
            >
              <div className="w-10 h-10 bg-white/5 border border-white/20 flex items-center justify-center flex-shrink-0">
                {step.icon}
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-neon-green font-black text-xl">{step.num}</span>
                <span className="text-white font-black text-sm uppercase leading-tight">{step.text}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* ═══ O QUE COMER ═══ */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-lg md:text-xl font-black uppercase text-ink mb-6 md:mb-8 flex items-center gap-2">
          <CheckCircle2 size={20} className="text-emerald-600" /> Partes comestíveis
        </h2>
        <div className="space-y-2">
          {[
            { nome: 'Ora-pro-nóbis', partes: ['Folhas', 'Flores', 'Frutos'], status: 'Cru', color: 'bg-green-500' },
            { nome: 'Peixinho', partes: ['Folhas'], status: 'Refogado', color: 'bg-orange-400' },
            { nome: 'Taioba', partes: ['Folhas'], status: 'Cozido', color: 'bg-red-500' },
            { nome: 'Beldroega', partes: ['Folhas', 'Caules'], status: 'Cru', color: 'bg-green-500' },
            { nome: 'Capuchinha', partes: ['Folhas', 'Flores', 'Sementes'], status: 'Cru', color: 'bg-green-500' },
            { nome: 'Bertalha', partes: ['Folhas'], status: 'Cozido', color: 'bg-red-500' },
            { nome: 'Serralha', partes: ['Folhas'], status: 'Refogado', color: 'bg-orange-400' },
          ].map((plant, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -8 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.2, delay: i * 0.04 }}
              className="bg-white border-2 border-ink p-3 md:p-4 flex flex-wrap items-center gap-3 hover:bg-neon-green/5 transition-colors shadow-[2px_2px_0px_rgba(0,0,0,1)]"
            >
              <Leaf size={18} className="text-emerald-600 flex-shrink-0" />
              <span className="font-black text-sm text-ink uppercase flex-1 min-w-[90px]">{plant.nome}</span>
              <div className="flex flex-wrap gap-1">
                {plant.partes.map((p, j) => (
                  <span key={j} className="text-[10px] font-black uppercase bg-terra-100 text-ink px-2 py-0.5 border border-ink/30">
                    {p}
                  </span>
                ))}
              </div>
              <span className={`text-[10px] font-black uppercase text-white px-3 py-1 ${plant.color}`}>
                {plant.status}
              </span>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-4 bg-orange-50 border-2 md:border-4 border-orange-400 p-4 md:p-5 flex items-start gap-3 shadow-[3px_3px_0px_rgba(251,146,60,1)]"
        >
          <Flame size={20} className="text-orange-500 flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="font-black text-sm uppercase text-orange-800 mb-1">Taioba e Bertalha: sempre cozinhe!</h4>
            <p className="text-xs text-terra-700 font-bold">Cruas causam irritação forte na garganta. Ferva pelo menos 10 minutos.</p>
          </div>
        </motion.div>
      </motion.section>

      {/* ═══ LIMPEZA ═══ */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="bg-sky-50 border-2 md:border-4 border-ink p-5 md:p-8 shadow-[4px_4px_0px_rgba(56,189,248,1)]"
      >
        <h2 className="text-lg md:text-xl font-black uppercase text-ink mb-5 flex items-center gap-2">
          <Droplets size={20} className="text-sky-500" /> Como lavar
        </h2>
        <div className="grid grid-cols-3 gap-2 md:gap-4 text-center">
          {[
            { icon: <Droplets size={24} className="text-sky-600" />, num: '1', text: 'Lave folha a folha' },
            { icon: <ShieldCheck size={24} className="text-sky-600" />, num: '2', text: 'Água sanitária 15 min' },
            { icon: <Droplets size={24} className="text-sky-600" />, num: '3', text: 'Enxágue bem' },
          ].map((step, i) => (
            <div key={i} className="bg-white border-2 border-ink p-3 md:p-5 shadow-[2px_2px_0px_rgba(0,0,0,1)]">
              <div className="inline-flex items-center justify-center w-10 h-10 border-2 border-sky-300 bg-sky-50 mb-2">
                {step.icon}
              </div>
              <div className="text-xl md:text-2xl font-black text-sky-500 mb-1">{step.num}</div>
              <p className="text-[10px] md:text-xs font-black text-ink uppercase leading-tight">{step.text}</p>
            </div>
          ))}
        </div>
      </motion.section>

      {/* ═══ PRAGAS ═══ */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-lg md:text-xl font-black uppercase text-ink mb-6 md:mb-8 flex items-center gap-2">
          <Bug size={20} className="text-red-500" /> Sua planta tá doente?
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
          {[
            { icon: <Bug size={20} className="text-red-500" />, problem: 'Pulgões brancos', fix: 'Sabão de coco + água. Borrife 3 dias seguidos.', fixIcon: <Droplets size={16} className="text-green-600" /> },
            { icon: <Bug size={20} className="text-orange-500" />, problem: 'Lesmas e caracóis', fix: 'Potinho com cerveja velha enterrado no chão.', fixIcon: <CheckCircle2 size={16} className="text-green-600" /> },
            { icon: <Leaf size={20} className="text-yellow-500" />, problem: 'Folhas amarelando', fix: 'Húmus de minhoca ou borra de café curtida.', fixIcon: <Sprout size={16} className="text-green-600" /> },
            { icon: <AlertTriangle size={20} className="text-blue-500" />, problem: 'Fungo branco', fix: 'Leite + água borrifado com sol da manhã.', fixIcon: <Sun size={16} className="text-green-600" /> },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.08 }}
              whileHover={{ y: -2 }}
              className="bg-white border-2 md:border-4 border-ink p-4 md:p-5 shadow-[3px_3px_0px_rgba(0,0,0,1)]"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-9 h-9 border-2 border-ink flex items-center justify-center bg-red-50 flex-shrink-0">
                  {item.icon}
                </div>
                <h4 className="font-black text-sm uppercase text-ink">{item.problem}</h4>
              </div>
              <div className="bg-emerald-50 border-2 border-emerald-300 p-3 flex items-start gap-3 shadow-[2px_2px_0px_rgba(16,185,129,0.4)]">
                <div className="flex-shrink-0 mt-0.5">{item.fixIcon}</div>
                <p className="text-xs md:text-sm font-black text-emerald-800">{item.fix}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* ═══ EMERGÊNCIA ═══ */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="bg-red-600 text-white border-2 md:border-4 border-ink p-5 md:p-10 shadow-[6px_6px_0px_rgba(0,0,0,1)] md:shadow-[10px_10px_0px_rgba(0,0,0,1)]"
      >
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 md:w-16 md:h-16 bg-white/10 border-2 border-white/30 mb-4">
            <AlertCircle size={32} className="text-yellow-300" />
          </div>
          <h2 className="text-xl md:text-3xl font-black uppercase mb-2">Passou mal?</h2>
          <p className="text-sm font-bold opacity-80 max-w-xs mx-auto">
            Pare de comer. Não provoque vômito. Ligue agora:
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-4">
          {[
            { icon: <Phone size={22} />, nome: 'CIATOX', num: '0800-014-8110', sub: 'Intoxicação' },
            { icon: <HeartPulse size={22} />, nome: 'SAMU', num: '192', sub: 'Urgência' },
            { icon: <AlertCircle size={22} />, nome: 'Bombeiros', num: '193', sub: 'Socorro' },
          ].map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.02 }}
              className="bg-white text-ink border-2 md:border-4 border-ink p-4 md:p-6 text-center shadow-[3px_3px_0px_rgba(0,0,0,1)]"
            >
              <div className="inline-flex items-center justify-center w-10 h-10 border-2 border-ink bg-red-50 mb-2 text-red-600">
                {item.icon}
              </div>
              <span className="block text-[10px] font-black uppercase text-terra-500 tracking-widest">{item.sub}</span>
              <h3 className="text-base md:text-lg font-black uppercase">{item.nome}</h3>
              <div className="text-xl md:text-2xl font-black text-red-600 mt-1">{item.num}</div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* ═══ LEMBRE SEMPRE ═══ */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="bg-ink text-white border-2 md:border-4 border-ink p-5 md:p-8 shadow-[4px_4px_0px_rgba(34,197,94,1)]"
      >
        <h3 className="text-center text-xs md:text-sm font-black uppercase text-neon-green mb-4 tracking-widest">
          Lembre sempre
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-center">
          {[
            { icon: <FileText size={20} className="text-neon-green" />, text: 'Site não substitui especialista' },
            { icon: <Leaf size={20} className="text-neon-green" />, text: 'Nem toda parte da planta se come' },
            { icon: <ShieldCheck size={20} className="text-neon-green" />, text: 'Na dúvida, não coma' },
          ].map((item, i) => (
            <div key={i} className="flex flex-col items-center gap-2 bg-white/5 border border-white/10 p-4">
              {item.icon}
              <p className="text-xs font-black uppercase text-white/90">{item.text}</p>
            </div>
          ))}
        </div>
      </motion.div>

    </div>
  );
};

const PrivacidadePage = () => (
  <div className="py-24 px-4 max-w-4xl mx-auto space-y-12">
    <div className="bg-white border-4 border-ink p-12 shadow-[12px_12px_0px_rgba(0,0,0,1)] relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-neon-green/10 -rotate-45 translate-x-16 -translate-y-16"></div>
      <h1 className="text-6xl font-black uppercase mb-8 leading-none">Privacidade & <br/><span className="text-neon-green">LGPD</span></h1>
      <div className="w-24 h-4 bg-neon-green mb-12"></div>
      
      <div className="space-y-8 text-lg font-bold leading-relaxed">
        <section className="border-l-8 border-ink pl-8 py-4">
          <p>Sua privacidade é fundamental. No <span className="text-neon-green">PANCS NO QUINTAL</span>, operamos sob a lógica da transparência radical e coletividade.</p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-black uppercase flex items-center gap-2 italic"> <Lock className="text-neon-green" /> O que coletamos?</h2>
          <p className="text-terra-600">Não rastreamos você para fins comerciais. Quando você se cadastra no Passaporte PANC, coletamos seu e-mail e nome apenas para gerenciar suas conquistas e medalhas no sistema. Esses dados são armazenados de forma segura em infraestrutura Google (Firebase).</p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-black uppercase flex items-center gap-2 italic"> <ShieldCheck className="text-neon-green" /> LGPD e Seus Direitos</h2>
          <p className="text-terra-600">Em conformidade com a Lei Geral de Proteção de Dados (L13.709/2018), você tem o direito de solicitar a exclusão de qualquer dado seu a qualquer momento através do nosso contato oficial.</p>
        </section>

        <section className="bg-terra-50 border-4 border-ink p-6">
          <p className="text-sm italic opacity-70 text-center uppercase tracking-widest font-black">"O conhecimento deve ser livre, mas a sua identidade é sagrada e respeitada aqui."</p>
        </section>
      </div>
    </div>
  </div>
);

const TermosPage = () => (
    <div className="py-24 px-4 max-w-4xl mx-auto space-y-12">
        <div className="bg-white border-4 border-ink p-12 shadow-[12px_12px_0px_rgba(0,0,0,1)] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-orange-400/10 -rotate-45 translate-x-16 -translate-y-16"></div>
            <h1 className="text-6xl font-black uppercase mb-8 leading-none">Termos de <br/><span className="text-orange-400">USO</span></h1>
            <div className="w-24 h-4 bg-orange-400 mb-12"></div>

            <div className="space-y-8 text-lg font-bold leading-relaxed">
                <section className="border-l-8 border-ink pl-8 py-4 bg-orange-50/50">
                    <p>Ao navegar por este sistema, você aceita as regras de convivência e segurança da nossa rede comunitária de PANCs.</p>
                </section>

                <section className="space-y-4">
                    <h2 className="text-2xl font-black uppercase flex items-center gap-2 italic"><AlertTriangle className="text-orange-400" /> Segurança Culinária</h2>
                    <p className="text-terra-600">Toda identificação de planta feita por vídeo ou foto deve ser validada por fontes confiáveis antes do consumo. O Pancs no Quintal é uma ferramenta de apoio educacional e não se responsabiliza por intoxicações decorrentes de identificação equivocada fora de nossas mentorias presenciais.</p>
                </section>

                <section className="space-y-4">
                    <h2 className="text-2xl font-black uppercase flex items-center gap-2 italic"><Globe className="text-orange-400" /> Licença de Uso</h2>
                    <p className="text-terra-600">Todo conteúdo textual e didático gerado aqui é regido pela licença <span className="underline">Creative Commons (BY-NC-SA)</span>. Você pode compartilhar e adaptar, desde que cite a fonte, não use para fins comerciais e mantenha a mesma licença.</p>
                </section>

                <div className="bg-ink text-white p-6 border-4 border-white/10 text-center">
                    <p className="text-sm uppercase tracking-widest font-black">Sorocaba, SP - v1.0 2026</p>
                </div>
            </div>
        </div>
    </div>
);

const AcessibilidadePage = () => (
    <div className="py-24 px-4 max-w-4xl mx-auto space-y-12">
        <div className="bg-white border-4 border-ink p-12 shadow-[12px_12px_0px_rgba(34,197,94,1)] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-neon-green/10 -rotate-45 translate-x-16 -translate-y-16"></div>
            <h1 className="text-6xl font-black uppercase mb-8 leading-none">Nossa <br/><span className="text-neon-green">Acessibilidade</span></h1>
            <div className="w-24 h-4 bg-neon-green mb-12"></div>

            <div className="space-y-8 text-lg font-bold leading-relaxed">
                <section className="border-l-8 border-neon-green pl-8 py-4">
                    <p>O conhecimento sobre PANCs deve estar disponível para todos. Nosso site foi projetado com ferramentas nativas de inclusão.</p>
                </section>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="border-4 border-ink p-6 bg-paper">
                        <div className="bg-ink text-neon-green w-12 h-12 flex items-center justify-center mb-4"><Eye size={24} /></div>
                        <h3 className="font-black uppercase mb-2">Alto Contraste</h3>
                        <p className="text-sm text-terra-600">Modifica totalmente as cores para maximizar a visibilidade de quem possui baixa visão.</p>
                    </div>
                    <div className="border-4 border-ink p-6 bg-paper">
                        <div className="bg-ink text-neon-green w-12 h-12 flex items-center justify-center mb-4"><Type size={24} /></div>
                        <h3 className="font-black uppercase mb-2">Fonte Dislexia</h3>
                        <p className="text-sm text-terra-600">Utiliza a fonte OpenDyslexic, facilitando a leitura para pessoas com dislexia.</p>
                    </div>
                    <div className="border-4 border-ink p-6 bg-paper">
                        <div className="bg-ink text-neon-green w-12 h-12 flex items-center justify-center mb-4"><ZoomIn size={24} /></div>
                        <h3 className="font-black uppercase mb-2">Ampliação de Texto</h3>
                        <p className="text-sm text-terra-600">Aumenta a escala tipográfica sem quebrar o layout do site (zoom dinâmico).</p>
                    </div>
                </div>

                <section className="space-y-4 bg-terra-50 p-6 border-4 border-ink border-dashed">
                    <h2 className="text-2xl font-black uppercase italic">Dicas de Navegação</h2>
                    <ul className="list-disc pl-6 space-y-2 text-terra-700">
                        <li>Use a tecla <kbd className="bg-ink text-white px-2 py-1 rounded">Tab</kbd> para navegar entre links e botões.</li>
                        <li>O "Skip Link" no topo permite pular diretamente para o conteúdo principal.</li>
                        <li>O widget flutuante no canto inferior direito abre todas as opções visuais instantaneamente.</li>
                    </ul>
                </section>
            </div>
        </div>
    </div>
);

const Footer = ({ setActiveTab, setIsResourcesOpen }: any) => {
  const [lgpdOpen, setLgpdOpen] = useState(false);
  const [termosOpen, setTermosOpen] = useState(false);
  return (
  <>
  <LgpdModal isOpen={lgpdOpen} onClose={() => setLgpdOpen(false)} />
  <TermosModal isOpen={termosOpen} onClose={() => setTermosOpen(false)} />
  <footer className="bg-ink text-white py-16 px-4 border-t-4 border-neon-green">
    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
      <div className="md:col-span-2">
        <div className="flex items-center space-x-2 mb-6 md:mb-0">
          <Leaf className="w-8 h-8 text-terra-200" />
          <span className="font-display font-bold text-xl">PANCS NO QUINTAL</span>
        </div>
        <p className="text-terra-300 max-w-md mb-8">
          Uma iniciativa de regeneração urbana e social em Sorocaba. Transformando territórios através da educação, ecologia e tecnologia.
        </p>
        <div className="flex gap-4">
          <motion.button 
            whileHover={{ y: -4, x: -4, boxShadow: "4px 4px 0px rgba(34,197,94,1)" }}
            whileTap={{ scale: 0.95 }}
            onClick={() => window.open('https://wa.me/5515999999999', '_blank')}
            className="w-12 h-12 border-2 border-white/20 flex items-center justify-center hover:bg-neon-green hover:text-ink hover:border-ink transition-colors duration-200"
            aria-label="Comunidade e Chat"
          >
            <MessageSquare size={24} />
          </motion.button>
          
          <motion.button 
            whileHover={{ y: -4, x: -4, boxShadow: "4px 4px 0px rgba(56,189,248,1)" }}
            whileTap={{ scale: 0.95 }}
            onClick={() => window.open('https://bairrosvivos.org', '_blank')}
            className="w-12 h-12 border-2 border-white/20 flex items-center justify-center hover:bg-sky-400 hover:text-ink hover:border-ink transition-colors duration-200"
            aria-label="Site Oficial"
          >
            <Globe size={24} />
          </motion.button>
          
          <motion.button 
            whileHover={{ y: -4, x: -4, boxShadow: "4px 4px 0px rgba(250,204,21,1)" }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsResourcesOpen(true)}
            className="w-12 h-12 border-2 border-white/20 flex items-center justify-center hover:bg-yellow-400 hover:text-ink hover:border-ink transition-colors duration-200"
            aria-label="Informações do Projeto"
          >
            <Info size={24} />
          </motion.button>
        </div>
      </div>
      
      <div>
        <h4 className="font-display font-bold mb-6 uppercase tracking-widest text-terra-500">Navegação</h4>
        <ul className="space-y-3 text-terra-300">
          <li><button onClick={() => setActiveTab('home')} className="hover:text-neon-green">Início</button></li>
          <li><button onClick={() => setActiveTab('aprender')} className="hover:text-neon-green">Aprender</button></li>
          <li><button onClick={() => setActiveTab('plantar')} className="hover:text-neon-green">Plantar</button></li>
          <li><button onClick={() => setActiveTab('biblioteca')} className="hover:text-neon-green">Receitas</button></li>

        </ul>
      </div>

      <div>
        <h4 className="font-display font-bold mb-6 uppercase tracking-widest text-terra-500">Contato</h4>
        <ul className="space-y-4 text-terra-300">
          <li>
            <span className="text-[10px] uppercase font-bold text-terra-500 block mb-1">E-mail</span>
            <a
              href="mailto:julio.cghenrique@gmail.com"
              className="flex items-center gap-2 hover:text-white transition-colors"
            >
              <Mail size={15} />
              julio.cghenrique@gmail.com
            </a>
          </li>
          <li>
            <span className="text-[10px] uppercase font-bold text-terra-500 block mb-2">Instagram</span>
            <div className="flex flex-col gap-2">
              <a
                href="https://instagram.com/juliocghenrique"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <Instagram size={15} />
                @juliocghenrique
              </a>
              <a
                href="https://instagram.com/nlrbassi"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <Instagram size={15} />
                @nlrbassi
              </a>
            </div>
          </li>
          <li className="mt-2">
            <span className="text-[10px] uppercase font-bold text-terra-500 block mb-1">Site</span>
            <a
              href="https://sorocaba.sp.gov.br"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-white transition-colors"
            >
              <Globe size={15} />
              sorocaba.sp.gov.br
            </a>
          </li>
        </ul>
      </div>
    </div>
    <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-terra-500">
      <p>© 2026 Pancs no Quintal Sorocaba — por Julio Cesar e Ana Laura Bassi ❤️</p>
      <div className="flex gap-6">
        <button onClick={() => setLgpdOpen(true)} className="hover:underline cursor-pointer">Privacidade & LGPD</button>
        <button onClick={() => setTermosOpen(true)} className="hover:underline cursor-pointer">Termos de Uso</button>
      </div>
    </div>
  </footer>
  </>
  );
};

const LaboratorioPage = () => null; // Removed in favor of PlantarPage

const BibliotecaPage = ({ targetPancFilter, setTargetPancFilter, discoverPanc, trackDownload }: any) => {
  const [selectedReceita, setSelectedReceita] = useState<any>(null);
  const [showSafetyCheck, setShowSafetyCheck] = useState(false);
  const [pendingReceita, setPendingReceita] = useState<any>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const handleReceitaClick = (receita: any) => {
    if (receita.requiresChecklist) {
      setPendingReceita(receita);
      setShowSafetyCheck(true);
    } else {
      setSelectedReceita(receita);
    }
  };

  useEffect(() => {
    if (targetPancFilter) {
      setSearchTerm(targetPancFilter);
      setTargetPancFilter(null);
    }
  }, [targetPancFilter, setTargetPancFilter]);

  const filteredReceitas = RECEITAS_PANC.filter(receita => 
    receita.nome.toLowerCase().includes(searchTerm.toLowerCase()) || 
    receita.pancPrincipal.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="py-12 px-4 max-w-7xl mx-auto relative">
      <AnimatePresence>
        {showSafetyCheck && pendingReceita && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[150] bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-white border-4 border-red-500 shadow-[12px_12px_0px_rgba(239,68,68,1)] max-w-lg w-full p-8"
            >
              <div className="flex items-center gap-4 mb-6 text-red-600">
                <AlertTriangle size={48} className="animate-pulse flex-shrink-0" />
                <h2 className="text-3xl font-black uppercase leading-tight">Atenção Extrema!</h2>
              </div>
              <p className="text-lg font-bold text-ink mb-4">
                A receita <span className="text-red-600 underline">{pendingReceita.nome}</span> utiliza <span className="uppercase text-red-600 font-black">{pendingReceita.pancPrincipal}</span>.
              </p>
              <div className="bg-red-50 p-4 border-l-4 border-red-500 mb-6 text-sm font-bold text-red-900">
                Esta planta crua contém altas doses de cristais de oxalato de cálcio, que agem como agulhas microscópicas na garganta, causando asfixia severa.
              </div>
              <p className="font-black uppercase text-center bg-ink text-yellow-400 p-2 mb-8">BRANQUEAMENTO (FERVURA) OBRIGATÓRIO.</p>
              
              <div className="flex flex-col gap-4">
                <button 
                  onClick={() => {
                    setShowSafetyCheck(false);
                    setSelectedReceita(pendingReceita);
                    setPendingReceita(null);
                  }}
                  className="w-full bg-red-600 text-white font-black uppercase text-xl py-4 hover:bg-red-700 transition-colors border-4 border-ink shadow-[4px_4px_0px_rgba(0,0,0,1)]"
                >
                  Confirmar Ciência dos Riscos
                </button>
                <button 
                  onClick={() => {
                    setShowSafetyCheck(false);
                    setPendingReceita(null);
                  }}
                  className="w-full bg-white text-ink font-black uppercase text-xl py-4 hover:bg-gray-100 transition-colors border-4 border-ink"
                >
                  Cancelar e Voltar
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <header className="mb-12 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <h1 className="text-5xl mb-4 font-black uppercase">Receitas & Saberes PANC</h1>
          <p className="text-xl text-terra-700 max-w-2xl">
            O que fazer com o que você colheu? Explore nosso catálogo de receitas deliciosas, nutritivas e fáceis de fazer.
          </p>
        </div>
        <div className="relative w-full md:w-80 flex-shrink-0">
          <input 
            type="text" 
            placeholder="PESQUISAR RECEITA OU PANC..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white border-4 border-ink p-3 font-bold text-sm uppercase focus:outline-none focus:bg-neon-green/5 placeholder:text-terra-300 shadow-[4px_4px_0px_rgba(0,0,0,1)]"
          />
          <Search size={20} className="absolute right-4 top-1/2 -translate-y-1/2 text-ink" />
        </div>
      </header>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
        {filteredReceitas.map((receita) => (
          <div key={receita.id} className="card-paper flex flex-col md:flex-row p-0 overflow-hidden hover:shadow-[12px_12px_0px_rgba(34,197,94,1)] transition-all cursor-pointer group" onClick={() => handleReceitaClick(receita)}>
            <div className="w-full md:w-48 h-48 md:h-auto border-b-4 md:border-b-0 md:border-r-4 border-ink relative overflow-hidden flex-shrink-0">
              <img src={receita.imagem} alt={receita.nome} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 scale-110 group-hover:scale-100" referrerPolicy="no-referrer" />
              <div className="absolute top-2 left-2 bg-white border-2 border-ink px-2 py-1 text-[10px] font-black uppercase shadow-[2px_2px_0px_rgba(0,0,0,1)]">
                {receita.tempo}
              </div>
            </div>
            <div className="p-6 flex flex-col flex-grow">
              <span className="text-xs font-black uppercase tracking-widest text-terra-500 mb-2">{receita.pancPrincipal}</span>
              <h3 className="text-2xl font-black uppercase mb-4 leading-tight">{receita.nome}</h3>
              <div className="flex gap-4 mt-auto mb-4">
                <span className="text-xs font-bold border border-ink bg-terra-50 px-2 py-1 flex items-center gap-1"><User size={14}/> {receita.porcoes}</span>
                <span className="text-xs font-bold border border-ink bg-orange-100 px-2 py-1 flex items-center gap-1"><CheckCircle2 size={14}/> {receita.dificuldade}</span>
              </div>
              <button className="text-sm font-black uppercase text-neon-green hover:underline flex items-center gap-2">Ver Receita <ArrowRight size={16}/></button>
            </div>
          </div>
        ))}
      </div>

      <div className="mb-10 text-center max-w-2xl mx-auto">
          <h2 className="text-3xl font-display font-bold text-terra-800 mb-4">Downloads Gratuitos</h2>
          <p className="text-sm text-terra-600 mb-6 font-bold">Apostilas gratuitas financiadas pelo Pancs no Quintal.</p>
          <div className="bg-yellow-100 p-4 rounded-lg flex items-center shadow-inner mt-4 border border-yellow-300">
          <div className="space-y-4">
            {EBOOKS.map((ebook) => (
              <a 
                key={ebook.id} 
                href={ebook.arquivoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 border-2 border-ink hover:bg-neon-blue/10 cursor-pointer font-bold transition-colors group"
              >
                <div>
                  <h4 className="uppercase text-sm mb-1">{ebook.titulo}</h4>
                  <span className="text-[10px] text-terra-500 font-mono">PDF • {ebook.tamanho}</span>
                </div>
                <div className="w-10 h-10 flex border-2 border-ink items-center justify-center bg-white group-hover:bg-neon-blue group-hover:text-white transition-colors">
                  <Download size={20} className="text-ink group-hover:text-white" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Recipe Modal */}
      <AnimatePresence>
        {selectedReceita && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-ink/80 backdrop-blur-sm">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="bg-paper border-4 border-ink max-w-3xl w-full max-h-[90vh] overflow-y-auto relative shadow-[16px_16px_0px_rgba(0,0,0,1)] flex flex-col md:flex-row"
            >
              <button 
                onClick={() => setSelectedReceita(null)} 
                className="absolute top-4 right-4 p-2 bg-ink text-white hover:bg-neon-green hover:text-ink transition-colors z-10 shadow-[2px_2px_0px_rgba(255,255,255,0.5)]"
              >
                <X size={24} />
              </button>

              <div className="w-full md:w-2/5 h-64 md:h-auto relative border-b-4 md:border-b-0 md:border-r-4 border-ink">
                <img src={selectedReceita.imagem} alt={selectedReceita.nome} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-ink to-transparent">
                  <span className="bg-neon-green text-ink border-2 border-ink px-2 py-1 text-xs font-black uppercase inline-block">
                    {selectedReceita.pancPrincipal}
                  </span>
                </div>
              </div>

              <div className="p-8 md:w-3/5 space-y-6">
                <h2 className="text-3xl font-black uppercase leading-tight mb-2">{selectedReceita.nome}</h2>
                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="text-[10px] font-bold uppercase border border-ink bg-terra-100 px-2 py-1">{selectedReceita.tempo}</span>
                  <span className="text-[10px] font-bold uppercase border border-ink bg-orange-100 px-2 py-1">{selectedReceita.dificuldade}</span>
                  <span className="text-[10px] font-bold uppercase border border-ink bg-neon-blue/20 px-2 py-1">{selectedReceita.porcoes}</span>
                </div>

                <div>
                  <h4 className="font-black uppercase tracking-widest text-terra-500 text-sm mb-3 flex items-center gap-2">
                    <CheckCircle2 size={16}/> Ingredientes
                  </h4>
                  <ul className="space-y-2 text-ink">
                    {selectedReceita.ingredientes.map((ingItem: string, idx: number) => (
                      <li key={idx} className="flex gap-2 text-sm items-start">
                        <span className="text-neon-green mt-1">■</span> <span className="font-bold">{ingItem}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t-2 border-ink pt-6">
                  <h4 className="font-black uppercase tracking-widest text-terra-500 text-sm mb-3 flex items-center gap-2">
                    <ArrowRight size={16}/> Modo de Preparo
                  </h4>
                  <ol className="space-y-4">
                    {selectedReceita.modoPreparo.map((passo: string, idx: number) => (
                      <li key={idx} className="flex gap-4 items-start">
                        <span className="w-6 h-6 shrink-0 bg-ink text-white flex items-center justify-center font-bold text-xs">{idx + 1}</span>
                        <span className="text-sm font-medium leading-relaxed">{passo}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                {selectedReceita.arquivoUrl && (
                  <div className="pt-4 mt-8 border-t-2 border-ink">
                    <a 
                      onClick={() => { 
                        const panc = PANCS_CATALOGO.find(p => p.nome === selectedReceita.pancPrincipal); 
                        if(panc) discoverPanc(panc.id); 
                        trackDownload(selectedReceita.id);
                      }} 
                      href={selectedReceita.arquivoUrl} 
                      download 
                      className="w-full btn-cyber bg-neon-blue flex items-center justify-center gap-2"
                    >
                      <Download size={20} /> Baixar Receita (PDF)
                    </a>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};



// ── Sound effects system using Web Audio API ──
const playSFX = (type: 'stamp' | 'achievement' | 'mission') => {
  try {
    const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();

    if (type === 'stamp') {
      // Gentle pluck — warm and organic
      const notes = [392, 523.25, 659.25]; // G4, C5, E5
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, ctx.currentTime + i * 0.08);
        gain.gain.setValueAtTime(0.18, ctx.currentTime + i * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.08 + 0.5);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + i * 0.08);
        osc.stop(ctx.currentTime + i * 0.08 + 0.5);
      });
    } else if (type === 'achievement') {
      // Triumphant fanfare — ascending sparkle
      const notes = [523.25, 659.25, 783.99, 1046.50, 1318.51]; // C5 E5 G5 C6 E6
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, ctx.currentTime + i * 0.12);
        gain.gain.setValueAtTime(0.12, ctx.currentTime + i * 0.12);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.12 + 0.6);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + i * 0.12);
        osc.stop(ctx.currentTime + i * 0.12 + 0.6);
      });
      // Add a shimmery harmonic on top
      const shimmer = ctx.createOscillator();
      const shimGain = ctx.createGain();
      shimmer.type = 'sine';
      shimmer.frequency.setValueAtTime(2093, ctx.currentTime + 0.3);
      shimGain.gain.setValueAtTime(0.06, ctx.currentTime + 0.3);
      shimGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.2);
      shimmer.connect(shimGain);
      shimGain.connect(ctx.destination);
      shimmer.start(ctx.currentTime + 0.3);
      shimmer.stop(ctx.currentTime + 1.2);
    } else {
      // Mission — quick satisfying coin
      const notes = [783.99, 1046.50]; // G5, C6
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'square';
        osc.frequency.setValueAtTime(freq, ctx.currentTime + i * 0.06);
        gain.gain.setValueAtTime(0.08, ctx.currentTime + i * 0.06);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.06 + 0.25);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + i * 0.06);
        osc.stop(ctx.currentTime + i * 0.06 + 0.25);
      });
    }
    setTimeout(() => ctx.close(), 2000);
  } catch (_) { /* Audio not supported */ }
};

// ── Celebration particle overlay ──
const CelebrationOverlay = ({ show, color = '#22c55e' }: { show: boolean; color?: string }) => {
  if (!show) return null;
  const particles = Array.from({ length: 24 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    delay: Math.random() * 0.3,
    size: 4 + Math.random() * 8,
    hue: Math.random() * 360,
    drift: -50 + Math.random() * 100,
  }));

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ duration: 2, ease: 'easeOut' }}
      className="absolute inset-0 pointer-events-none overflow-hidden z-50 rounded-xl"
    >
      {particles.map(p => (
        <motion.div
          key={p.id}
          initial={{ y: '50%', x: `${p.x}%`, scale: 0, opacity: 1 }}
          animate={{
            y: '-120%',
            x: `${p.x + p.drift}%`,
            scale: [0, 1.5, 0.8],
            opacity: [1, 1, 0],
            rotate: Math.random() * 720,
          }}
          transition={{ duration: 1.2 + Math.random() * 0.8, delay: p.delay, ease: 'easeOut' }}
          style={{
            position: 'absolute',
            width: p.size,
            height: p.size,
            borderRadius: Math.random() > 0.5 ? '50%' : '2px',
            background: `hsl(${p.hue}, 80%, 60%)`,
            boxShadow: `0 0 ${p.size}px hsl(${p.hue}, 80%, 60%)`,
          }}
        />
      ))}
    </motion.div>
  );
};

const PassaporteModal = ({ isOpen, onClose, perfil, setPerfil, sessionUser, setIsAuthModalOpen, handleLogout }: any) => {
  const [isEditing, setIsEditing] = useState(false);
  const [formPerfil, setFormPerfil] = useState(perfil);
  const [activeSection, setActiveSection] = useState<'perfil' | 'selos' | 'stats' | 'conquistas' | 'missoes'>('perfil');
  const [claimedMissions, setClaimedMissions] = useState<string[]>([]);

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
  const achievements: { id: string; name: string; desc: string; icon: React.ReactNode; unlocked: boolean; rarity: 'common' | 'rare' | 'epic' | 'legendary' }[] = [
    { id: 'primeiro_broto', name: 'Primeiro Broto', desc: 'Completou o primeiro quiz', icon: <Sprout size={20} />, unlocked: quizzesCount >= 1, rarity: 'common' },
    { id: 'chef_roca', name: 'Chef da Roça', desc: 'Baixou 3 receitas', icon: <BookOpen size={20} />, unlocked: recipesCount >= 3, rarity: 'common' },
    { id: 'botanico_raiz', name: 'Botânico Raiz', desc: 'Acertou 100% em um quiz', icon: <Award size={20} />, unlocked: perfil.hasPerfectQuiz, rarity: 'rare' },
    { id: 'explorador', name: 'Explorador', desc: 'Visitou todas as regiões (5)', icon: <MapPin size={20} />, unlocked: regionsCount >= 5, rarity: 'epic' },
    { id: 'farmaceutico', name: 'Farmacêutico de Quintal', desc: 'Completou módulo Segurança', icon: <ShieldCheck size={20} />, unlocked: (perfil.completedQuizzes || []).includes('seguranca'), rarity: 'rare' },
    { id: 'colecionador', name: 'Colecionador', desc: 'Descobriu 10 PANCs', icon: <Target size={20} />, unlocked: discoveredCount >= 10, rarity: 'epic' },
    { id: 'mestre_quiz', name: 'Mestre dos Quizzes', desc: 'Completou 5 quizzes', icon: <Zap size={20} />, unlocked: quizzesCount >= 5, rarity: 'rare' },
    { id: 'veterano', name: 'Veterano', desc: '30 dias no projeto', icon: <Calendar size={20} />, unlocked: daysSinceJoin >= 30, rarity: 'rare' },
    { id: 'verificado', name: 'Identidade Verificada', desc: 'Perfil verificado', icon: <CheckCircle2 size={20} />, unlocked: perfil.isVerificado, rarity: 'epic' },
    { id: 'todas_pancs', name: 'Enciclopédia Viva', desc: 'Descobriu todas as PANCs', icon: <Award size={20} />, unlocked: discoveredCount >= totalPancs, rarity: 'legendary' },
  ];
  const unlockedCount = achievements.filter(a => a.unlocked).length;

  // ── Dynamic missions ──
  const missions = [
    { id: 'm1', name: 'Explore o catálogo', desc: 'Descubra uma PANC nova', xp: 30, action: () => setPerfil({...perfil, xp: perfil.xp + 30, discoveredPancs: [...(perfil.discoveredPancs || []), 'panc_' + Date.now()]}) },
    { id: 'm2', name: 'Quiz relâmpago', desc: 'Complete qualquer quiz', xp: 50, action: () => setPerfil({...perfil, xp: perfil.xp + 50, completedQuizzes: [...(perfil.completedQuizzes || []), 'quiz_' + Date.now()]}) },
    { id: 'm3', name: 'Baixe uma receita', desc: 'Salve um PDF de receita', xp: 20, action: () => setPerfil({...perfil, xp: perfil.xp + 20, downloadedRecipes: [...(perfil.downloadedRecipes || []), 'rec_' + Date.now()]}) },
    { id: 'm4', name: 'Viaje pelo mapa', desc: 'Explore uma nova região', xp: 40, action: () => setPerfil({...perfil, xp: perfil.xp + 40, visitedRegions: [...(perfil.visitedRegions || []), 'reg_' + Date.now()]}) },
  ];

  // ── Certificate PDF (print-to-PDF via new window) ──
  const generateCertificate = () => {
    const dataHoje = new Date().toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' });
    const modulosCompletos = (perfil.completedQuizzes || []).map((id: string) => {
      const modulo = MODULOS_PANC.find(m => m.id === id);
      return modulo ? modulo.titulo : id;
    });

    const html = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <title>Certificado PANC — ${perfil.nome || 'Participante'}</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      font-family: 'Georgia', serif;
      background: #fef9f0;
      color: #1a1a1a;
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: 100vh;
      padding: 20px;
    }
    .cert {
      width: 794px;
      min-height: 560px;
      background: #fff;
      border: 8px solid #1a1a1a;
      padding: 48px 56px;
      position: relative;
      box-shadow: 12px 12px 0 #1a1a1a;
    }
    .cert::before {
      content: '';
      position: absolute;
      inset: 10px;
      border: 2px solid #2d6a4f;
      pointer-events: none;
    }
    .header {
      text-align: center;
      border-bottom: 3px solid #1a1a1a;
      padding-bottom: 20px;
      margin-bottom: 28px;
    }
    .logo-row {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 12px;
      margin-bottom: 8px;
    }
    .leaf-icon { font-size: 28px; }
    .org-name {
      font-size: 13px;
      font-weight: bold;
      letter-spacing: 4px;
      text-transform: uppercase;
      color: #2d6a4f;
    }
    .cert-title {
      font-size: 36px;
      font-weight: bold;
      text-transform: uppercase;
      letter-spacing: 6px;
      color: #1a1a1a;
      margin-top: 4px;
    }
    .cert-subtitle {
      font-size: 13px;
      letter-spacing: 2px;
      color: #555;
      margin-top: 6px;
    }
    .body-text {
      text-align: center;
      font-size: 15px;
      color: #333;
      margin-bottom: 16px;
      line-height: 1.6;
    }
    .name {
      font-size: 34px;
      font-weight: bold;
      color: #1a1a1a;
      text-align: center;
      border-bottom: 2px solid #1a1a1a;
      display: inline-block;
      padding: 0 40px 6px;
      margin: 8px 0 16px;
      font-style: italic;
    }
    .name-wrapper { text-align: center; }
    .program-desc {
      text-align: center;
      font-size: 14px;
      color: #444;
      line-height: 1.7;
      max-width: 560px;
      margin: 0 auto 24px;
    }
    .modules-section {
      background: #f0f7f4;
      border: 2px solid #2d6a4f;
      padding: 16px 24px;
      margin-bottom: 24px;
    }
    .modules-title {
      font-size: 11px;
      font-weight: bold;
      letter-spacing: 3px;
      text-transform: uppercase;
      color: #2d6a4f;
      margin-bottom: 10px;
    }
    .modules-list {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    .module-tag {
      background: #2d6a4f;
      color: #fff;
      padding: 4px 12px;
      font-size: 12px;
      font-weight: bold;
      letter-spacing: 1px;
    }
    .stats-row {
      display: flex;
      justify-content: space-around;
      margin-bottom: 28px;
    }
    .stat-item { text-align: center; }
    .stat-value { font-size: 22px; font-weight: bold; color: #2d6a4f; }
    .stat-label { font-size: 11px; letter-spacing: 2px; text-transform: uppercase; color: #666; }
    .footer {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      border-top: 2px solid #1a1a1a;
      padding-top: 16px;
    }
    .footer-left { font-size: 12px; color: #555; line-height: 1.8; }
    .footer-right { text-align: right; font-size: 12px; color: #555; }
    .signature-line {
      width: 180px;
      border-bottom: 2px solid #1a1a1a;
      margin-bottom: 4px;
    }
    .watermark {
      position: absolute;
      bottom: 70px;
      right: 60px;
      font-size: 80px;
      opacity: 0.04;
      font-weight: bold;
      color: #2d6a4f;
      transform: rotate(-20deg);
      pointer-events: none;
    }
    @media print {
      body { background: white; padding: 0; }
      .cert { box-shadow: none; }
    }
  </style>
</head>
<body>
<div class="cert">
  <div class="watermark">PANC</div>
  <div class="header">
    <div class="logo-row">
      <span class="leaf-icon">🌿</span>
      <span class="org-name">Bairros Vivos • Sorocaba</span>
      <span class="leaf-icon">🌿</span>
    </div>
    <div class="cert-title">Certificado</div>
    <div class="cert-subtitle">Programa de Formação em Plantas Alimentícias Não Convencionais</div>
  </div>

  <p class="body-text">Certificamos que</p>
  <div class="name-wrapper">
    <span class="name">${perfil.nome || 'Participante'}</span>
  </div>
  <p class="program-desc">
    concluiu com êxito o <strong>Programa PANC — Bairros Vivos Sorocaba</strong>,
    demonstrando conhecimento em identificação botânica, cultivo agroecológico,
    culinária, segurança alimentar e uso medicinal de Plantas Alimentícias Não Convencionais,
    atingindo o nível <strong>${level.name} (${perfil.xp} XP)</strong>.
  </p>

  ${modulosCompletos.length > 0 ? `
  <div class="modules-section">
    <div class="modules-title">Módulos Concluídos</div>
    <div class="modules-list">
      ${modulosCompletos.map((m: string) => `<span class="module-tag">${m}</span>`).join('')}
    </div>
  </div>` : ''}

  <div class="stats-row">
    <div class="stat-item">
      <div class="stat-value">${discoveredCount}</div>
      <div class="stat-label">PANCs Exploradas</div>
    </div>
    <div class="stat-item">
      <div class="stat-value">${quizzesCount}</div>
      <div class="stat-label">Quizzes Concluídos</div>
    </div>
    <div class="stat-item">
      <div class="stat-value">${unlockedCount}/${achievements.length}</div>
      <div class="stat-label">Conquistas</div>
    </div>
    <div class="stat-item">
      <div class="stat-value">${perfil.xp}</div>
      <div class="stat-label">Pontos XP</div>
    </div>
  </div>

  <div class="footer">
    <div class="footer-left">
      <strong>Data de emissão:</strong> ${dataHoje}<br>
      <strong>Bairro:</strong> ${perfil.bairro || 'Sorocaba'}<br>
      <strong>Nível:</strong> ${level.name}
    </div>
    <div class="footer-right">
      <div class="signature-line"></div>
      <div>Coordenação do Pancs no Quintal</div>
      <div style="font-size:10px;color:#888">Bairros Vivos — Sorocaba/SP</div>
    </div>
  </div>
</div>
<script>
  window.onload = function() { window.print(); };
</script>
</body>
</html>`;

    const win = window.open('', '_blank');
    if (win) {
      win.document.write(html);
      win.document.close();
    }
  };

  // ── Share ──
  const sharePassaporte = () => {
    const text = `🌿 *Meu Passaporte PANC*\n\n${perfil.nome || 'Explorador'}\nNível: ${level.name} ${level.icon} (${perfil.xp} XP)\nPANCs: ${discoveredCount}/${totalPancs}\nConquistas: ${unlockedCount}/${achievements.length}\n\n🌱 Pancs no Quintal`;
    if (navigator.share) {
      navigator.share({ title: 'Meu Passaporte PANC', text });
    } else {
      const url = `https://wa.me/?text=${encodeURIComponent(text)}`;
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
              onClick={() => {
                setActiveSection(tab.key);
                if (tab.key === 'selos' && discoveredCount > 0) playSFX('stamp');
                if (tab.key === 'conquistas' && unlockedCount > 0) playSFX('achievement');
              }}
              className={`flex items-center gap-1.5 px-3 py-2.5 text-[10px] md:text-xs font-black uppercase tracking-wide transition-colors whitespace-nowrap ${
                activeSection === tab.key
                  ? 'bg-neon-green text-ink'
                  : 'text-white/70 hover:text-white hover:bg-white/10'
              }`}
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
                      <div className="h-full bg-neon-green transition-all" style={{ width: `${level.next ? Math.min(100, ((perfil.xp - (level.nextXp === 100 ? 0 : level.nextXp === 300 ? 100 : 300)) / (level.nextXp - (level.nextXp === 100 ? 0 : level.nextXp === 300 ? 100 : 300))) * 100) : 100}%` }}></div>
                    </div>
                    <p className="text-[10px] font-bold text-terra-400 mt-0.5">
                      {level.next ? `Faltam ${level.nextXp - perfil.xp} XP para ${level.next}` : 'Nível Máximo!'}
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
                <button 
                  onClick={() => {
                    if (!sessionUser) {
                      alert("Crie uma conta ou faça login no seu Passaporte PANC para poder baixar o certificado oficial!");
                      setIsAuthModalOpen(true);
                    } else {
                      generateCertificate();
                    }
                  }} 
                  className="w-full py-2.5 bg-neon-green border-2 border-ink font-black uppercase text-xs shadow-[3px_3px_0px_rgba(0,0,0,1)] hover:shadow-[4px_4px_0px_rgba(0,0,0,1)] hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2"
                >
                  <Award size={14} /> Baixar Certificado
                </button>
              )}

              {/* Cloud Sync Status Card */}
              <div className="border-2 border-ink p-3.5 bg-terra-50 text-xs font-bold space-y-2 mt-4 shadow-[2px_2px_0px_rgba(0,0,0,1)]">
                <div className="flex justify-between items-center border-b border-dashed border-terra-200 pb-1.5">
                  <span className="uppercase text-[9px] font-black text-terra-500 tracking-wider">Sincronização na Nuvem</span>
                  {sessionUser ? (
                    <span className="text-emerald-600 font-black uppercase text-[10px] flex items-center gap-1">✓ Conectado</span>
                  ) : (
                    <span className="text-orange-600 font-black uppercase text-[10px]">⚠ Apenas Local</span>
                  )}
                </div>
                {sessionUser ? (
                  <p className="text-terra-700 text-[10px] leading-relaxed">Seu progresso está salvo de forma segura na nuvem do Supabase associado a <strong>{sessionUser.email}</strong>.</p>
                ) : (
                  <p className="text-terra-700 text-[10px] leading-relaxed">Seu progresso atual está salvo apenas neste navegador. Crie uma conta ou entre para sincronizar suas conquistas e jogar de outros dispositivos!</p>
                )}
                
                {sessionUser ? (
                  <button 
                    onClick={handleLogout} 
                    className="w-full py-2 border-2 border-ink bg-red-100 hover:bg-red-200 text-red-700 uppercase font-black text-[10px] tracking-wider transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-[2px_2px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-0.5 hover:translate-y-0.5"
                  >
                    Sair da Conta (Logout)
                  </button>
                ) : (
                  <button 
                    onClick={() => {
                      onClose(); // Close PassaporteModal
                      setIsAuthModalOpen(true); // Open AuthModal
                    }} 
                    className="w-full py-2 border-2 border-ink bg-neon-green text-ink hover:bg-white hover:text-ink uppercase font-black text-[10px] tracking-wider transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-[2px_2px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-0.5 hover:translate-y-0.5"
                  >
                    Criar Passaporte ou Entrar
                  </button>
                )}
              </div>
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
            <div className="space-y-6">
              <div className="flex justify-between items-baseline">
                <h3 className="font-black text-sm uppercase text-ink flex items-center gap-2"><Leaf size={16} /> Álbum de Figurinhas</h3>
                <span className="text-xs font-black text-terra-500">{discoveredCount}/{totalPancs} Selos</span>
              </div>

              {['folhosa', 'fruto', 'flor', 'raiz', 'palmito'].map(cat => {
                const pancsInCat = (PANCS_CATALOGO || []).filter((p: any) => p.categoria?.trim().toLowerCase() === cat);
                if (pancsInCat.length === 0) return null;
                
                const discoveredInCat = pancsInCat.filter((p: any) => (perfil.discoveredPancs || []).includes(p.id));
                const isFamilyComplete = discoveredInCat.length === pancsInCat.length;

                return (
                  <div key={cat} className={`border-2 md:border-4 p-4 ${isFamilyComplete ? 'border-yellow-400 bg-yellow-50 shadow-[4px_4px_0px_rgba(250,204,21,1)]' : 'border-ink bg-white'}`}>
                    <div className="flex justify-between items-center mb-3">
                      <h4 className="font-black uppercase text-xs flex items-center gap-2">
                        {isFamilyComplete && <Award size={14} className="text-yellow-600 animate-bounce" />}
                        Família: {cat}s
                      </h4>
                      <span className={`text-[10px] font-black px-2 py-0.5 ${isFamilyComplete ? 'bg-yellow-400 text-ink' : 'bg-terra-100 text-terra-500'}`}>
                        {discoveredInCat.length}/{pancsInCat.length}
                      </span>
                    </div>
                    
                    <div className="grid grid-cols-4 sm:grid-cols-5 gap-2">
                      {pancsInCat.map((panc: any, stampIdx: number) => {
                        const discovered = (perfil.discoveredPancs || []).includes(panc.id);
                        return (
                          <motion.div
                            key={panc.id}
                            initial={{ opacity: 0, scale: 0.6 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ 
                              delay: stampIdx * 0.05, 
                              type: 'spring', 
                              stiffness: 400, 
                              damping: 20 
                            }}
                            whileHover={discovered ? { scale: 1.15, rotate: 3, zIndex: 10 } : { scale: 1.05 }}
                            whileTap={discovered ? { scale: 0.95 } : {}}
                            className={`aspect-square border-2 flex flex-col items-center justify-center relative overflow-hidden cursor-pointer ${
                              discovered 
                                ? `border-ink bg-white shadow-[2px_2px_0px_rgba(0,0,0,1)] ${isFamilyComplete ? 'ring-2 ring-yellow-400 ring-offset-1' : ''}` 
                                : 'border-dashed border-terra-300 bg-terra-50 hover:border-terra-400'
                            }`}
                          >
                            {discovered ? (
                              <>
                                <motion.img 
                                  src={panc.image || panc.imagem} 
                                  className="w-full h-full object-cover p-0.5" 
                                  alt={panc.nome}
                                  initial={{ scale: 1.3, opacity: 0 }}
                                  animate={{ scale: 1, opacity: 1 }}
                                  transition={{ delay: stampIdx * 0.05 + 0.1, duration: 0.4, ease: 'easeOut' }}
                                />
                                {/* Green shimmer */}
                                <motion.div 
                                  className="absolute inset-0 pointer-events-none"
                                  initial={{ opacity: 0.6 }}
                                  animate={{ opacity: 0 }}
                                  transition={{ duration: 1.5, delay: stampIdx * 0.05 }}
                                  style={{
                                    background: 'radial-gradient(circle, rgba(34,197,94,0.4) 0%, transparent 70%)',
                                  }}
                                />
                                <motion.div 
                                  className="absolute -top-1 -right-1 bg-white border border-ink rounded-full p-0.5"
                                  initial={{ scale: 0 }}
                                  animate={{ scale: 1 }}
                                  transition={{ delay: stampIdx * 0.05 + 0.2, type: 'spring', stiffness: 500 }}
                                >
                                  <CheckCircle2 size={10} className="text-green-600" />
                                </motion.div>
                              </>
                            ) : (
                              <motion.div
                                animate={{ opacity: [0.3, 0.6, 0.3] }}
                                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                              >
                                <HelpCircle size={16} className="text-terra-300" />
                              </motion.div>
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
          {/* ═══ STATS TAB ═══ */}
          {activeSection === 'stats' && (
            <div className="space-y-4">
              <h3 className="font-black text-sm uppercase text-ink flex items-center gap-2"><BarChart3 size={16} /> Suas Estatísticas</h3>

              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: 'PANCs descobertas', val: `${discoveredCount}/${totalPancs}`, pct: (discoveredCount/totalPancs)*100, color: 'bg-emerald-500' },
                  { label: 'Quizzes completos', val: quizzesCount, pct: Math.min(100, quizzesCount * 20), color: 'bg-blue-500' },
                  { label: 'Receitas baixadas', val: recipesCount, pct: Math.min(100, recipesCount * 16), color: 'bg-orange-400' },
                  { label: 'Regiões visitadas', val: `${regionsCount}/5`, pct: (regionsCount/5)*100, color: 'bg-purple-500' },
                  { label: 'Dias no projeto', val: daysSinceJoin, pct: Math.min(100, daysSinceJoin * 3.3), color: 'bg-pink-500' },
                  { label: 'XP total', val: perfil.xp, pct: Math.min(100, (perfil.xp/600)*100), color: 'bg-neon-green' },
                ].map((stat, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.06 }}
                    className="bg-white border-2 border-ink p-4 shadow-[4px_4px_0px_rgba(0,0,0,1)] hover:shadow-[6px_6px_0px_rgba(0,0,0,1)] hover:-translate-y-0.5 transition-all"
                  >
                    <div className="flex justify-between items-start mb-1">
                      <div className="text-2xl font-black text-ink tracking-tight">{stat.val}</div>
                      <div className={`w-2 h-2 rounded-full ${stat.color} animate-pulse`}></div>
                    </div>
                    <div className="text-[10px] font-black uppercase text-terra-500 mb-3 tracking-wider">{stat.label}</div>
                    <div className="w-full h-1.5 bg-terra-100 border border-ink/20 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${Math.min(100, stat.pct)}%` }}
                        transition={{ duration: 0.8, delay: i * 0.1 }}
                        className={`h-full ${stat.color}`}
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
                        className={`p-2 text-center border-2 ${visited ? 'border-ink bg-neon-green shadow-[2px_2px_0px_rgba(0,0,0,1)]' : 'border-dashed border-terra-300 bg-white cursor-pointer hover:border-ink'} transition-all`}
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
            <div className="space-y-5">
              <div className="flex justify-between items-center">
                <h3 className="font-black text-sm uppercase text-ink flex items-center gap-2"><Award size={16} /> Conquistas Holográficas</h3>
                <motion.span 
                  className="text-xs font-black text-terra-500 bg-terra-100 px-2 py-0.5 border border-terra-300 rounded-full"
                  initial={{ scale: 0.8 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  {unlockedCount}/{achievements.length}
                </motion.span>
              </div>

              {/* Rarity legend */}
              <div className="flex flex-wrap gap-2 justify-center">
                {[
                  { label: 'Comum', color: 'bg-gray-300', count: achievements.filter(a => a.rarity === 'common').length },
                  { label: 'Raro', color: 'bg-blue-400', count: achievements.filter(a => a.rarity === 'rare').length },
                  { label: 'Épico', color: 'bg-purple-400', count: achievements.filter(a => a.rarity === 'epic').length },
                  { label: 'Lendário', color: 'bg-yellow-400', count: achievements.filter(a => a.rarity === 'legendary').length },
                ].map(r => (
                  <motion.div 
                    key={r.label} 
                    className="flex items-center gap-1.5 text-[9px] font-black uppercase text-terra-600"
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                  >
                    <div className={`w-2.5 h-2.5 rounded-full ${r.color}`} />
                    {r.label} ({r.count})
                  </motion.div>
                ))}
              </div>

              <p className="text-[10px] text-terra-400 text-center italic">Mova o mouse sobre os selos desbloqueados para ver o efeito holográfico ✨</p>

              <div className="space-y-3">
                {achievements.map((ach, i) => (
                  <motion.div
                    key={ach.id}
                    className="relative"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ 
                      delay: i * 0.07, 
                      type: 'spring', 
                      stiffness: 250, 
                      damping: 22 
                    }}
                  >
                    {/* Celebration overlay for unlocked achievements */}
                    {ach.unlocked && (
                      <CelebrationOverlay show={true} />
                    )}
                    <HolographicStamp
                      icon={ach.icon}
                      name={ach.name}
                      desc={ach.desc}
                      unlocked={ach.unlocked}
                      rarity={ach.rarity}
                      index={i}
                    />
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
                <AnimatePresence mode="popLayout">
                {missions.filter(m => !claimedMissions.includes(m.id)).map((mission, i) => (
                  <motion.div
                    key={mission.id}
                    layout
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ 
                      opacity: 0, 
                      scale: 0.5, 
                      x: 200, 
                      rotateZ: 15,
                      filter: 'blur(8px)',
                      transition: { duration: 0.5, ease: 'backIn' }
                    }}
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
                          onClick={() => {
                            if (!sessionUser) {
                              alert("Crie uma conta ou faça login no seu Passaporte PANC para poder resgatar missões e ganhar prêmios!");
                              onClose(); // Close PassaporteModal
                              setIsAuthModalOpen(true); // Open AuthModal
                              return;
                            }
                            playSFX('mission');
                            mission.action();
                            // Delay then hide the mission with animation
                            setTimeout(() => {
                              setClaimedMissions(prev => [...prev, mission.id]);
                            }, 150);
                          }}
                          className="mt-1 px-3 py-1 bg-ink text-neon-green font-black uppercase text-[10px] hover:bg-emerald-800 transition-colors active:scale-90 active:bg-neon-green active:text-ink"
                        >
                          Resgatar
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
                </AnimatePresence>

                {/* All missions claimed message */}
                {missions.filter(m => !claimedMissions.includes(m.id)).length === 0 && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-8 border-2 border-dashed border-terra-300 bg-terra-50"
                  >
                    <Trophy size={32} className="mx-auto text-yellow-500 mb-3" />
                    <h4 className="font-black text-sm uppercase text-ink mb-1">Todas as missões completadas! 🎉</h4>
                    <p className="text-[10px] font-bold text-terra-500">Volte amanhã para novas aventuras PANC.</p>
                  </motion.div>
                )}
              </div>

              {/* Certificate CTA */}
              {perfil.xp >= 100 && (
                <div className="bg-emerald-50 border-2 border-ink p-4 text-center shadow-[3px_3px_0px_rgba(34,197,94,1)]">
                  <Award size={24} className="text-emerald-600 mx-auto mb-2" />
                  <h4 className="font-black text-sm uppercase text-ink mb-1">Certificado disponível!</h4>
                  <p className="text-[10px] font-bold text-terra-500 mb-3">Você alcançou {perfil.xp} XP. Baixe seu certificado.</p>
                  <button 
                    onClick={() => {
                      if (!sessionUser) {
                        alert("Crie uma conta ou faça login no seu Passaporte PANC para poder baixar o certificado oficial!");
                        onClose();
                        setIsAuthModalOpen(true);
                      } else {
                        generateCertificate();
                      }
                    }} 
                    className="px-4 py-2 bg-neon-green border-2 border-ink font-black uppercase text-xs shadow-[2px_2px_0px_rgba(0,0,0,1)] hover:-translate-y-0.5 transition-all"
                  >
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

const ResourcesModal = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[160] bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <motion.div 
        initial={{ scale: 0.9, y: 20, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.9, y: 20, opacity: 0 }}
        className="bg-paper border-4 border-ink max-w-2xl w-full max-h-[85vh] overflow-hidden flex flex-col shadow-[16px_16px_0px_rgba(0,0,0,1)]"
      >
        <div className="p-6 border-b-4 border-ink flex justify-between items-center bg-neon-blue/10">
          <h2 className="text-3xl font-black uppercase flex items-center gap-3">
            <BookOpen size={32} className="text-neon-blue" /> Recursos & Manuais
          </h2>
          <button 
            onClick={onClose}
            className="w-10 h-10 bg-white border-2 border-ink flex items-center justify-center hover:bg-red-500 hover:text-white transition-colors shadow-[2px_2px_0px_rgba(0,0,0,1)]"
          >
            <X size={20} />
          </button>
        </div>

        <div className="flex-grow overflow-y-auto p-6 space-y-4 custom-scrollbar">
          <p className="text-sm font-bold text-terra-600 mb-6 border-l-4 border-neon-blue pl-4 italic">
            Conhecimento é a base da segurança. Baixe os guias oficiais financiados e selecionados pelo Pancs no Quintal Sorocaba.
          </p>
          
          <div className="grid grid-cols-1 gap-4">
            {EBOOKS.map((ebook) => (
              <motion.a 
                key={ebook.id} 
                href={ebook.arquivoUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ x: 5 }}
                className="flex items-center justify-between p-5 border-2 border-ink bg-white hover:bg-neon-blue/5 transition-all group"
              >
                <div className="flex-grow pr-4">
                  <h4 className="font-black uppercase text-sm mb-1 group-hover:text-neon-blue transition-colors">{ebook.titulo}</h4>
                  <p className="text-[10px] text-terra-500 leading-tight mb-2 line-clamp-2">{ebook.descricao}</p>
                  <span className="inline-block bg-terra-100 text-[9px] font-black uppercase px-2 py-0.5 border border-ink/20">{ebook.tamanho}</span>
                </div>
                <div className="shrink-0 w-12 h-12 bg-white border-2 border-ink flex items-center justify-center group-hover:bg-neon-blue group-hover:text-white transition-colors shadow-[4px_4px_0px_rgba(34,197,94,1)]">
                  <Download size={24} />
                </div>
              </motion.a>
            ))}
          </div>
        </div>

        <div className="p-4 bg-ink text-white text-[10px] font-black uppercase tracking-widest text-center">
          Pancs no Quintal Sorocaba • Conhecimento Livre • 2026
        </div>
      </motion.div>
    </div>
  );
};

// ── Client-side data obfuscation / encryption for localStorage ──
const OBFUSCATION_KEY = 'pancs_quintal_key_2026';

const encryptLocalData = (text: string): string => {
  try {
    let result = '';
    for (let i = 0; i < text.length; i++) {
      const charCode = text.charCodeAt(i) ^ OBFUSCATION_KEY.charCodeAt(i % OBFUSCATION_KEY.length);
      result += String.fromCharCode(charCode);
    }
    return btoa(unescape(encodeURIComponent(result)));
  } catch {
    return text;
  }
};

const decryptLocalData = (base64: string): string => {
  try {
    const decoded = decodeURIComponent(escape(atob(base64)));
    let result = '';
    for (let i = 0; i < decoded.length; i++) {
      const charCode = decoded.charCodeAt(i) ^ OBFUSCATION_KEY.charCodeAt(i % OBFUSCATION_KEY.length);
      result += String.fromCharCode(charCode);
    }
    return result;
  } catch {
    return base64;
  }
};

// ── Profile mapping and merging helpers for Supabase ──
const mapDbToPerfil = (dbProfile: any, localPerfil: any, userObj?: any) => {
  if (!dbProfile) return localPerfil;
  const dbName = (dbProfile.nome && dbProfile.nome !== 'Explorador PANC' && dbProfile.nome !== 'Meu Passaporte') ? dbProfile.nome : '';
  const authName = userObj?.user_metadata?.full_name || userObj?.user_metadata?.name || '';
  const localName = (localPerfil.nome && localPerfil.nome !== 'Explorador PANC' && localPerfil.nome !== 'Meu Passaporte') ? localPerfil.nome : '';
  const finalName = dbName || authName || localName || 'Explorador PANC';

  return {
    ...localPerfil,
    nome: finalName,
    bairro: dbProfile.bairro || localPerfil.bairro || '',
    whatsapp: dbProfile.whatsapp || localPerfil.whatsapp || '',
    bio: dbProfile.bio || localPerfil.bio || '',
    fotoUrl: dbProfile.foto_url || localPerfil.fotoUrl || '',
    isVerificado: dbProfile.is_verificado !== undefined ? dbProfile.is_verificado : localPerfil.isVerificado,
    xp: dbProfile.xp !== undefined ? dbProfile.xp : localPerfil.xp,
    missoes_concluidas: dbProfile.missoes_concluidas !== undefined ? dbProfile.missoes_concluidas : localPerfil.missoes_concluidas,
    discoveredPancs: Array.isArray(dbProfile.discovered_pancs) ? dbProfile.discovered_pancs : localPerfil.discoveredPancs || [],
    completedQuizzes: Array.isArray(dbProfile.completed_quizzes) ? dbProfile.completed_quizzes : localPerfil.completedQuizzes || [],
    downloadedRecipes: Array.isArray(dbProfile.downloaded_recipes) ? dbProfile.downloaded_recipes : localPerfil.downloadedRecipes || [],
    visitedRegions: Array.isArray(dbProfile.visited_regions) ? dbProfile.visited_regions : localPerfil.visitedRegions || [],
    hasPerfectQuiz: dbProfile.has_perfect_quiz !== undefined ? dbProfile.has_perfect_quiz : localPerfil.hasPerfectQuiz,
    joinDate: dbProfile.join_date || localPerfil.joinDate || new Date().toISOString(),
    plantas: Array.isArray(dbProfile.plantas) ? dbProfile.plantas : localPerfil.plantas || [],
    isAdmin: dbProfile.is_admin || false,
  };
};

const mapPerfilToDb = (perfil: any) => {
  return {
    nome: perfil.nome,
    bairro: perfil.bairro,
    whatsapp: perfil.whatsapp,
    bio: perfil.bio,
    foto_url: perfil.fotoUrl,
    is_verificado: perfil.isVerificado,
    xp: perfil.xp,
    missoes_concluidas: perfil.missoes_concluidas,
    discovered_pancs: perfil.discoveredPancs || [],
    completed_quizzes: perfil.completedQuizzes || [],
    downloaded_recipes: perfil.downloadedRecipes || [],
    visited_regions: perfil.visitedRegions || [],
    has_perfect_quiz: perfil.hasPerfectQuiz,
    join_date: perfil.joinDate,
    plantas: perfil.plantas || [],
  };
};

const mergePlants = (localPlants: any[], remotePlants: any[]) => {
  const map = new Map();
  remotePlants.forEach(p => map.set(p.id, p));
  localPlants.forEach(p => {
    if (!map.has(p.id)) {
      map.set(p.id, p);
    } else {
      map.set(p.id, { ...map.get(p.id), ...p });
    }
  });
  return Array.from(map.values());
};

const mergeProfiles = (local: any, remote: any) => {
  const localName = (local.nome && local.nome !== 'Explorador PANC' && local.nome !== 'Meu Passaporte') ? local.nome : '';
  const remoteName = (remote.nome && remote.nome !== 'Explorador PANC' && remote.nome !== 'Meu Passaporte') ? remote.nome : '';
  return {
    nome: remoteName || localName || 'Explorador PANC',
    bairro: remote.bairro || local.bairro || 'Sorocaba',
    whatsapp: remote.whatsapp || local.whatsapp || '',
    bio: remote.bio || local.bio || '',
    fotoUrl: remote.fotoUrl || local.fotoUrl || '',
    isVerificado: remote.isVerificado || local.isVerificado || false,
    xp: Math.max(local.xp || 0, remote.xp || 0),
    missoes_concluidas: Math.max(local.missoes_concluidas || 0, remote.missoes_concluidas || 0),
    discoveredPancs: Array.from(new Set([...(local.discoveredPancs || []), ...(remote.discoveredPancs || [])])),
    completedQuizzes: Array.from(new Set([...(local.completedQuizzes || []), ...(remote.completedQuizzes || [])])),
    downloadedRecipes: Array.from(new Set([...(local.downloadedRecipes || []), ...(remote.downloadedRecipes || [])])),
    visitedRegions: Array.from(new Set([...(local.visitedRegions || []), ...(remote.visitedRegions || [])])),
    hasPerfectQuiz: local.hasPerfectQuiz || remote.hasPerfectQuiz || false,
    joinDate: remote.joinDate || local.joinDate || new Date().toISOString(),
    plantas: mergePlants(local.plantas || [], remote.plantas || []),
    isAdmin: remote.isAdmin || false,
  };
};

// Main App Component
export default function App() {
  const [lowData, setLowData] = useState(false);
  const [activeTab, setActiveTab] = useState('home');
  const [isPassaporteOpen, setIsPassaporteOpen] = useState(false);
  const [isResourcesOpen, setIsResourcesOpen] = useState(false);
  const [sessionUser, setSessionUser] = useState<any>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isHelpOpen, setIsHelpOpen] = useState(false);

  // ── Terms acceptance gate ──
  const TERMS_KEY = 'pancs_terms_accepted_v1';
  const [termsAccepted, setTermsAccepted] = useState<boolean>(() => {
    try { return localStorage.getItem(TERMS_KEY) === 'true'; } catch { return false; }
  });
  const handleAcceptTerms = () => {
    try { localStorage.setItem(TERMS_KEY, 'true'); } catch {}
    setTermsAccepted(true);
  };

  const [targetPancFilter, setTargetPancFilter] = useState<string | null>(null);
  const [selectedPancId, setSelectedPancId] = useState<string | null>(null);

  // ── Persistence key ──
  const STORAGE_KEY = 'bairros_vivos_perfil_v2';
  const syncDoneRef = useRef(true); // Default to true (guest mode)

  // Demo default — reset to zero for proper user progression
  const demoPerfil = {
    nome: 'Explorador PANC',
    bairro: 'Sorocaba',
    whatsapp: '',
    bio: 'Apaixonado por plantas alimentícias não convencionais do quintal.',
    fotoUrl: '',
    isVerificado: false,
    xp: 0,
    missoes_concluidas: 0,
    discoveredPancs: [],
    completedQuizzes: [],
    downloadedRecipes: [],
    visitedRegions: [],
    hasPerfectQuiz: false,
    joinDate: new Date().toISOString(),
    plantas: [],
  };

  // Global Profile State — loads from localStorage, falls back to demo defaults
  const [perfil, setPerfil] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const decrypted = stored.startsWith('{') ? stored : decryptLocalData(stored);
        const parsed = JSON.parse(decrypted);
        return { ...demoPerfil, ...parsed };
      }
    } catch {
      // ignore parse errors
    }
    return demoPerfil;
  });

  const discoverPancById = (pancId: string) => {
    setPerfil(prev => {
      if ((prev.discoveredPancs || []).includes(pancId)) return prev;
      return {
        ...prev,
        discoveredPancs: [...(prev.discoveredPancs || []), pancId],
        xp: (prev.xp || 0) + 15 // Award 15 XP for discovering a new PANC
      };
    });
    playSFX('stamp');
  };

  const trackRecipeDownload = (recipeId: string) => {
    setPerfil(prev => {
      if ((prev.downloadedRecipes || []).includes(recipeId)) return prev;
      return {
        ...prev,
        downloadedRecipes: [...(prev.downloadedRecipes || []), recipeId],
        xp: (prev.xp || 0) + 25 // Award 25 XP for downloading a recipe
      };
    });
    playSFX('mission'); // Play mission/reward sound
  };


  // ── Sync profile from Supabase and handle merge ──
  const syncProfileFromSupabase = async (userObj: any) => {
    try {
      // 1. Fetch current profile from Supabase
      const { data: dbProfile, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userObj.id)
        .single();

      if (error && error.code !== 'PGRST116') {
        console.error("Erro ao buscar perfil:", error);
        return;
      }

      // Check if this is the admin email
      const isAdminEmail = userObj.email === 'admin@bairrosvivos.com';

      // 2. If it's the admin email, force unlock everything
      if (isAdminEmail) {
        const adminData = {
          nome: 'Administrador PANC',
          bairro: 'Sorocaba',
          whatsapp: '',
          bio: 'Conta de Administrador do site Pancs no Quintal.',
          fotoUrl: '',
          isVerificado: true,
          xp: 1000,
          missoes_concluidas: 4,
          discoveredPancs: PANCS_CATALOGO.map(p => p.id),
          completedQuizzes: ['identificacao', 'cultivo', 'gastronomia', 'seguranca', 'empreendedorismo', 'farmacia'],
          downloadedRecipes: ['r1', 'r2', 'r3', 'r4', 'r5'],
          visitedRegions: ['norte', 'nordeste', 'centro', 'sudeste', 'sul'],
          hasPerfectQuiz: true,
          joinDate: new Date().toISOString(),
          plantas: [],
          isAdmin: true,
        };
        setPerfil(adminData);
        const dbData = mapPerfilToDb(adminData);
        await supabase.from('profiles').upsert({ id: userObj.id, email: userObj.email, ...dbData });
        return;
      }

      // 3. Otherwise, do regular merging
      const currentLocalStr = localStorage.getItem(STORAGE_KEY);
      let currentLocal: any = {};
      if (currentLocalStr) {
        try {
          const decrypted = currentLocalStr.startsWith('{') ? currentLocalStr : decryptLocalData(currentLocalStr);
          currentLocal = JSON.parse(decrypted);
        } catch {
          currentLocal = {};
        }
      }
      
      let merged: any;
      if (dbProfile) {
        const mappedRemote = mapDbToPerfil(dbProfile, currentLocal, userObj);
        merged = mergeProfiles(currentLocal, mappedRemote);
      } else {
        // If profile doesn't exist in DB yet, create it with local data
        const authName = userObj.user_metadata?.full_name || userObj.user_metadata?.name || '';
        const localName = (currentLocal.nome && currentLocal.nome !== 'Explorador PANC' && currentLocal.nome !== 'Meu Passaporte') ? currentLocal.nome : '';
        merged = {
          ...demoPerfil,
          ...currentLocal,
          nome: authName || localName || 'Explorador PANC',
          email: userObj.email,
        };
      }

      setPerfil(merged);
      syncDoneRef.current = true; // Sync complete, enable writes

      // Save back to DB to ensure DB has the merged fields
      const dbData = mapPerfilToDb(merged);
      await supabase.from('profiles').upsert({ id: userObj.id, email: userObj.email, ...dbData });
    } catch (err) {
      console.error("Erro na sincronização do perfil:", err);
    }
  };

  const handleLogout = async () => {
    try {
      // Race signOut against a 600ms timeout to avoid hanging indefinitely if offline/blocked
      await Promise.race([
        supabase.auth.signOut(),
        new Promise((resolve) => setTimeout(resolve, 600))
      ]);
    } catch (err) {
      console.error("Erro ao fazer signOut no Supabase:", err);
    } finally {
      // Clear main app data
      localStorage.removeItem(STORAGE_KEY);
      
      // Manually purge Supabase token/session keys from localStorage to ensure logout
      try {
        for (let i = 0; i < localStorage.length; i++) {
          const key = localStorage.key(i);
          if (key && (key.startsWith('sb-') || key.includes('supabase'))) {
            localStorage.removeItem(key);
          }
        }
      } catch (e) {
        console.error("Erro ao limpar chaves do Supabase:", e);
      }
      
      // Reload page to reset all React state
      window.location.reload();
    }
  };

  // ── Listen to Supabase Authentication State Changes ──
  useEffect(() => {
    // Check initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSessionUser(session?.user ?? null);
      if (session?.user) {
        syncDoneRef.current = false;
        syncProfileFromSupabase(session.user);
      } else {
        syncDoneRef.current = true;
      }
    });

    // Listen for changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      const u = session?.user ?? null;
      setSessionUser(u);
      if ((event === 'SIGNED_IN' || event === 'USER_UPDATED') && u) {
        syncDoneRef.current = false;
        await syncProfileFromSupabase(u);
      } else if (event === 'SIGNED_OUT') {
        syncDoneRef.current = true;
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  // ── Persist to localStorage and Supabase on every change ──
  const isInitialMount = useRef(true);
  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }
    try {
      const plainText = JSON.stringify(perfil);
      const encrypted = encryptLocalData(plainText);
      localStorage.setItem(STORAGE_KEY, encrypted);
    } catch (error) {
      // ignore quota errors
    }

    // Sync to Supabase if logged in and initial sync is complete
    if (sessionUser && syncDoneRef.current) {
      const dbData = mapPerfilToDb(perfil);
      supabase.from('profiles').update(dbData).eq('id', sessionUser.id)
        .then(({ error }) => {
          if (error) console.error("Erro ao sincronizar perfil com o Supabase:", error);
        });
    }
  }, [perfil, sessionUser]);

  // A11y State
  const [isA11yMenuOpen, setIsA11yMenuOpen] = useState(false);
  const [highContrast, setHighContrast] = useState(false);
  const [largeText, setLargeText] = useState(false);
  const [dyslexicFont, setDyslexicFont] = useState(false);

  // Offline status detection
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const handleReceitaClick = (pancNome: string) => {
    setTargetPancFilter(pancNome);
    setActiveTab('biblioteca');
  };


  return (
    <div className={`
      ${lowData ? 'low-data-mode' : ''}
      ${highContrast ? 'high-contrast-mode' : ''}
      ${largeText ? 'large-text-mode' : ''}
      ${dyslexicFont ? 'dyslexic-font-mode' : ''}
      min-h-screen flex flex-col transition-all duration-300
    `}>
      {!termsAccepted ? (
        <TermsGate onAccept={handleAcceptTerms} />
      ) : (
        <>
          <a href="#main-content" className="skip-link font-bold focus:!top-0">Pular para o conteúdo principal</a>

          {/* Offline Banner */}
          <AnimatePresence>
            {!isOnline && (
              <motion.div 
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="bg-orange-500 text-white text-[10px] font-black uppercase tracking-widest py-1.5 flex items-center justify-center gap-2 border-b-2 border-ink"
              >
                <WifiOff size={14} /> Você está em modo offline. O catálogo continua disponível.
              </motion.div>
            )}
          </AnimatePresence>

          <Navbar 
            lowData={lowData} 
            setLowData={setLowData} 
            activeTab={activeTab} 
            setActiveTab={setActiveTab} 
            onPassaporteClick={() => setIsPassaporteOpen(true)}
            sessionUser={sessionUser}
            perfil={perfil}
          />

          <main id="main-content" className="flex-grow">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 18, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -18, scale: 0.98 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              >
                {activeTab === 'home' && <TabuleiroHome setActiveTab={setActiveTab} onReceitaClick={handleReceitaClick} onPancSelect={setSelectedPancId} />}
                {activeTab === 'aprender' && (
                  <AprenderPage 
                    perfil={perfil} 
                    setPerfil={setPerfil} 
                    sessionUser={sessionUser}
                    setIsAuthModalOpen={setIsAuthModalOpen}
                  />
                )}
                {activeTab === 'farmacia' && <FarmaciaPage />}
                {activeTab === 'plantar' && <PlantarPage perfil={perfil} setPerfil={setPerfil} discoverPanc={discoverPancById} />}
                {activeTab === 'biblioteca' && <BibliotecaPage discoverPanc={discoverPancById} trackDownload={trackRecipeDownload} targetPancFilter={targetPancFilter} setTargetPancFilter={setTargetPancFilter} />}
                {activeTab === 'seguranca' && <SegurancaPage />}
                {activeTab === 'identificar' && <PlantIdentifier onPancSelect={(id) => { setSelectedPancId(id); }} />}
                {activeTab === 'privacidade' && <PrivacidadePage />}
                {activeTab === 'termos' && <TermosPage />}
                {activeTab === 'acessibilidade' && <AcessibilidadePage />}
              </motion.div>
            </AnimatePresence>
          </main>

          <Footer setActiveTab={setActiveTab} setIsResourcesOpen={setIsResourcesOpen} />
          
          <AnimatePresence>
            {selectedPancId && PANCS_CATALOGO.find(p => p.id === selectedPancId) && (
              <PancDetail 
                panc={PANCS_CATALOGO.find(p => p.id === selectedPancId)} 
                onBack={() => setSelectedPancId(null)} 
              />
            )}
          </AnimatePresence>
          
          <PassaporteModal 
            isOpen={isPassaporteOpen} 
            onClose={() => setIsPassaporteOpen(false)} 
            perfil={perfil}
            setPerfil={setPerfil}
            sessionUser={sessionUser}
            setIsAuthModalOpen={setIsAuthModalOpen}
            handleLogout={handleLogout}
          />

          <AuthModal 
            isOpen={isAuthModalOpen}
            onClose={() => setIsAuthModalOpen(false)}
            onSuccess={() => {
              setIsAuthModalOpen(false);
              setIsPassaporteOpen(true);
            }}
          />

          <HelpModal 
            isOpen={isHelpOpen}
            onClose={() => setIsHelpOpen(false)}
            setActiveTab={setActiveTab}
          />

          <AnimatePresence>
            {isResourcesOpen && (
              <ResourcesModal 
                isOpen={isResourcesOpen} 
                onClose={() => setIsResourcesOpen(false)} 
              />
            )}
          </AnimatePresence>
        </>
      )}
      
      {/* Floating Accessibility Widget */}
      <div className="fixed bottom-6 right-6 z-[600] flex flex-col items-end gap-2">
        <AnimatePresence>
          {isA11yMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.9 }}
              className="bg-paper border-4 border-ink p-4 mb-2 shadow-[8px_8px_0px_rgba(34,197,94,1)] w-72 flex flex-col gap-3"
            >
              <h4 className="font-black uppercase tracking-widest border-b-2 border-ink pb-2 mb-2 flex items-center justify-between">
                <span>Acessibilidade</span>
                <button onClick={() => setIsA11yMenuOpen(false)} className="hover:text-terra-500"><X size={16} /></button>
              </h4>
              
              <button 
                onClick={() => setHighContrast(!highContrast)}
                className={`flex justify-between items-center p-3 border-2 border-ink text-left font-bold transition-colors ${highContrast ? 'bg-ink text-white' : 'bg-white hover:bg-terra-50'}`}
              >
                <div className="flex items-center gap-3"><Eye size={20} /> Alto Contraste</div>
                <span className="text-xs uppercase">{highContrast ? 'Ligado' : 'Desligado'}</span>
              </button>

              <button 
                onClick={() => setLargeText(!largeText)}
                className={`flex justify-between items-center p-3 border-2 border-ink text-left font-bold transition-colors ${largeText ? 'bg-ink text-white' : 'bg-white hover:bg-terra-50'}`}
              >
                <div className="flex items-center gap-3"><ZoomIn size={20} /> Ampliar Texto</div>
                <span className="text-xs uppercase">{largeText ? 'Ligado' : 'Desligado'}</span>
              </button>

              <button 
                onClick={() => setDyslexicFont(!dyslexicFont)}
                className={`flex justify-between items-center p-3 border-2 border-ink text-left font-bold transition-colors ${dyslexicFont ? 'bg-ink text-white' : 'bg-white hover:bg-terra-50'}`}
              >
                <div className="flex items-center gap-3"><Type size={20} /> Fonte Dislexia</div>
                <span className="text-xs uppercase">{dyslexicFont ? 'Ligado' : 'Desligado'}</span>
              </button>

              {(highContrast || largeText || dyslexicFont) && (
                <button 
                  onClick={() => {
                    setHighContrast(false);
                    setLargeText(false);
                    setDyslexicFont(false);
                  }}
                  className="mt-2 text-xs font-black uppercase text-terra-500 hover:text-ink underline flex justify-center items-center py-2"
                >
                  Restaurar Padrões
                </button>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {termsAccepted && (
          <button 
            aria-label="Abrir guia de ajuda"
            onClick={() => setIsHelpOpen(true)}
            className="w-14 h-14 rounded-full border-4 border-ink bg-amber-400 text-ink flex items-center justify-center shadow-[4px_4px_0px_rgba(0,0,0,1)] hover:scale-110 transition-transform cursor-pointer mb-1"
            title="Guia de Ajuda & FAQs"
          >
            <HelpCircle size={28} />
          </button>
        )}

        <button 
          aria-label={isA11yMenuOpen ? "Fechar menu de acessibilidade" : "Abrir menu de acessibilidade"}
          aria-expanded={isA11yMenuOpen}
          onClick={() => setIsA11yMenuOpen(!isA11yMenuOpen)}
          className={`w-14 h-14 rounded-full border-4 border-ink flex items-center justify-center shadow-[4px_4px_0px_rgba(0,0,0,1)] hover:scale-110 transition-transform ${isA11yMenuOpen ? 'bg-neon-green text-ink' : 'bg-ink text-white'}`}
          title="Opções de Acessibilidade"
        >
          {isA11yMenuOpen ? <X size={28} /> : <Globe size={28} />}
        </button>
      </div>
    </div>
  );
}

// Helper Icons (mocking missing ones from lucide)
const Cpu = ({ size, className }: any) => <Target size={size} className={className} />;
