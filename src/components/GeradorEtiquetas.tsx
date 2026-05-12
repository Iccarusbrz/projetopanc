import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Printer, Droplets, Sun, MapPin, QrCode, Sprout } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { Planta } from './HortaVirtualPlanta';
import { PANCS_CATALOGO } from '../constants';

interface GeradorEtiquetasProps {
  isOpen: boolean;
  onClose: () => void;
  plantas: Planta[];
}

export const GeradorEtiquetas: React.FC<GeradorEtiquetasProps> = ({ isOpen, onClose, plantas }) => {
  const handlePrint = () => {
    window.print();
  };

  const getPancData = (pancId: string) => {
    return PANCS_CATALOGO.find(p => p.id === pancId);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-0 md:p-4 bg-ink/90 backdrop-blur-md overflow-y-auto">
          {/* Modal Header (Non-printable) */}
          <div className="print:hidden fixed top-0 left-0 right-0 h-16 bg-white border-b-4 border-ink flex items-center justify-between px-6 z-[210]">
             <div className="flex items-center gap-3">
               <Printer size={24} className="text-orange-500" />
               <h2 className="text-xl font-black uppercase tracking-tight">Etiquetas de Quintal</h2>
             </div>
             <div className="flex items-center gap-4">
               <button 
                 onClick={handlePrint}
                 className="bg-neon-green border-2 border-ink px-4 py-1.5 font-black uppercase text-xs flex items-center gap-2 hover:bg-emerald-400 active:translate-y-1 transition-all shadow-[2px_2px_0px_rgba(0,0,0,1)]"
               >
                 <Printer size={16} /> Imprimir (PDF)
               </button>
               <button onClick={onClose} className="p-2 hover:bg-red-100 transition-colors">
                 <X size={24} />
               </button>
             </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="bg-white min-h-screen w-full max-w-[210mm] mt-16 md:mt-20 p-[10mm] md:p-[20mm] print:m-0 print:p-0 print:w-full print:shadow-none shadow-2xl relative"
          >
            {/* Printable Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-[10mm] print:grid-cols-2">
               {plantas.map((planta) => {
                 const panc = getPancData(planta.pancId);
                 const qrUrl = `${window.location.origin}/?panc=${planta.pancId}`;
                 
                 return (
                   <div 
                     key={planta.id} 
                     className="w-full h-[80mm] border-4 border-ink p-4 flex flex-col justify-between relative overflow-hidden bg-white print:break-inside-avoid"
                   >
                     {/* Bairros Vivos Watermark/Logo */}
                     <div className="absolute -top-4 -right-4 opacity-10 rotate-12">
                        <MapPin size={100} className="text-ink" />
                     </div>

                     {/* Header Label */}
                     <div className="flex justify-between items-start border-b-4 border-ink pb-3 mb-3">
                        <div>
                           <h3 className="text-2xl font-black uppercase tracking-tighter leading-none mb-1">
                             {planta.nome}
                           </h3>
                           <p className="text-[10px] font-bold text-terra-500 uppercase tracking-widest italic">
                              Quintal Bairros Vivos Sorocaba
                           </p>
                        </div>
                        <div className="bg-ink text-white p-1.5 border-2 border-neon-green shadow-[2px_2px_0px_rgba(34,197,94,1)]">
                           <Sprout size={18} className="text-neon-green" />
                        </div>
                     </div>

                     {/* Content Section */}
                     <div className="flex flex-1 gap-4 items-center">
                        {/* QR Code */}
                        <div className="border-4 border-ink p-1.5 bg-white shadow-[4px_4px_0px_rgba(0,0,0,1)]">
                           <QRCodeSVG value={qrUrl} size={90} />
                        </div>
                        
                        {/* Info Specs */}
                        <div className="flex flex-col gap-2 flex-1">
                           <div className="bg-orange-50 border-2 border-ink p-1.5 flex items-center gap-2">
                              <Sun size={14} className="text-orange-500" />
                              <span className="text-[10px] font-black uppercase text-ink">{panc?.luz || 'Pleno Sol'}</span>
                           </div>
                           <div className="bg-blue-50 border-2 border-ink p-1.5 flex items-center gap-2">
                              <Droplets size={14} className="text-blue-500" />
                              <span className="text-[10px] font-black uppercase text-ink">Rega {panc?.rega || '2'}x/semana</span>
                           </div>
                           <p className="text-[9px] font-bold text-ink/70 leading-tight border-l-2 border-terra-300 pl-2 mt-1">
                             Escaneie ao lado para ver o manual completo de cultivo e receitas.
                           </p>
                        </div>
                     </div>

                     {/* Footer Label */}
                     <div className="mt-3 pt-2 border-t-2 border-ink border-dashed flex justify-between items-center opacity-60">
                        <span className="text-[8px] font-black uppercase">ID: {planta.id} • PANC VIVA</span>
                        <span className="text-[8px] font-bold italic">www.vivos-sorocaba.org</span>
                     </div>
                   </div>
                 );
               })}

               {/* Empty Placeholder Labels for printing (if odd) */}
               {plantas.length % 2 !== 0 && (
                  <div className="w-full h-[80mm] border-4 border-ink p-4 flex items-center justify-center border-dashed opacity-20 print:hidden sm:flex">
                     <p className="text-xs font-black uppercase">Espaço Reservado para Mudas</p>
                  </div>
               )}
            </div>

            {/* Print CSS Injection */}
            <style dangerouslySetInnerHTML={{ __html: `
              @media print {
                @page {
                  size: A4;
                  margin: 10mm;
                  margin-top: 0;
                }
                body * {
                  visibility: hidden;
                }
                .print\\:block, .print\\:block * {
                  visibility: visible;
                }
                .print\\:hidden {
                   display: none !important;
                }
                /* Only show the modal content */
                .fixed.inset-0.z-\\[200\\] {
                  position: absolute !important;
                  top: 0 !important;
                  left: 0 !important;
                  background: white !important;
                  visibility: visible !important;
                  overflow: visible !important;
                  display: block !important;
                }
                .fixed.inset-0.z-\\[200\\] div {
                   visibility: visible !important;
                }
                /* Hide everything except the printable div */
                body {
                  background: white !important;
                }
                .shadow-2xl {
                  box-shadow: none !important;
                }
              }
            `}} />
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
