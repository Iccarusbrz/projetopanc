import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sprout, Lock } from 'lucide-react';
import { PANCS_CATALOGO } from '../constants';

interface InventarioSementesProps {
  isOpen: boolean;
  onClose: () => void;
  unlockedPancs: string[];
  onPlant: (panc: any) => void;
  targetPlantaName?: string;
}

export const InventarioSementes: React.FC<InventarioSementesProps> = ({ isOpen, onClose, unlockedPancs, onPlant, targetPlantaName }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 bg-ink/80 backdrop-blur-sm">
           <motion.div 
             initial={{ scale: 0.9, y: 20, opacity: 0 }}
             animate={{ scale: 1, y: 0, opacity: 1 }}
             exit={{ scale: 0.9, y: 20, opacity: 0 }}
             className="bg-paper border-4 border-ink max-w-2xl w-full max-h-[85vh] overflow-y-auto relative shadow-[12px_12px_0px_rgba(34,197,94,1)]"
           >
             <button onClick={onClose} className="absolute top-4 right-4 p-2 bg-ink text-white hover:bg-red-600 transition-colors z-10 shadow-[2px_2px_0px_rgba(255,255,255,0.5)]">
                <X size={24} />
             </button>

             <div className="bg-neon-green border-b-4 border-ink p-6 mb-4 flex items-center gap-4 sticky top-0 z-20 shadow-sm">
               <div className="w-16 h-16 bg-white border-4 border-ink flex items-center justify-center flex-shrink-0 shadow-[4px_4px_0px_rgba(0,0,0,1)]">
                 <Sprout size={32} className="text-emerald-700" />
               </div>
               <div>
                 <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-ink leading-tight">
                    {targetPlantaName ? 'Consórcio PANC' : 'Bolsa de Sementes'}
                 </h2>
                 <p className="text-emerald-900 font-bold text-sm leading-tight mt-1">
                    {targetPlantaName ? `Escolha uma parceira orgânica para ${targetPlantaName}` : 'Sementes liberadas pelo seu Passaporte'}
                 </p>
               </div>
             </div>

             <div className="p-6">
               <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                 {PANCS_CATALOGO.map((panc) => {
                   const isUnlocked = unlockedPancs.includes(panc.id);
                   
                   return (
                     <div 
                       key={panc.id}
                       className={`relative border-2 flex flex-col items-center p-3 text-center transition-all ${
                         isUnlocked 
                           ? 'border-ink bg-white cursor-pointer hover:-translate-y-1 hover:shadow-[4px_4px_0px_rgba(0,0,0,1)] hover:bg-green-50' 
                           : 'border-dashed border-terra-300 bg-terra-50 opacity-60 grayscale cursor-not-allowed'
                       }`}
                       onClick={() => {
                         if (isUnlocked) {
                           onPlant(panc);
                           onClose();
                         }
                       }}
                     >
                       {!isUnlocked && (
                         <div className="absolute top-2 right-2 bg-terra-200 border border-ink p-1 rounded-full z-10">
                           <Lock size={10} className="text-terra-600" />
                         </div>
                       )}
                       <div className="w-14 h-14 mb-2 overflow-hidden border-2 border-ink bg-terra-100 flex items-center justify-center">
                         {isUnlocked ? (
                           <img src={panc.imagem} alt={panc.nome} className="w-full h-full object-cover" />
                         ) : (
                           <Sprout size={20} className="text-terra-400" />
                         )}
                       </div>
                       <h3 className="font-black uppercase text-[10px] mb-1 line-clamp-1 w-full">{panc.nome}</h3>
                       <span className={`text-[8px] font-black uppercase px-1.5 py-0.5 ${isUnlocked ? 'bg-neon-green text-ink border border-ink' : 'bg-terra-200 text-terra-500'}`}>
                         {panc.dificuldade}
                       </span>
                     </div>
                   );
                 })}
               </div>
               
               <div className="mt-8 p-4 bg-orange-50 border-2 border-dashed border-orange-400 text-center">
                 <p className="text-xs font-bold text-orange-800 uppercase tracking-wide">
                   Complete trilhas e baixe receitas nativas para liberar novas mudas!
                 </p>
               </div>
             </div>
           </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
