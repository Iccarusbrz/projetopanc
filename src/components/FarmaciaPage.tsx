import React from 'react';
import { motion } from 'motion/react';
import { AlertTriangle, Info, Beaker, Leaf, ShieldAlert } from 'lucide-react';
import { PANCS_CATALOGO } from '../constants';

export const FarmaciaPage = () => {
  const farmaciaPancs = PANCS_CATALOGO.filter(p => 
    ['Ora-pro-nóbis', 'Aranto', 'Mastruz', 'Tanchagem'].includes(p.nome)
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 pb-32">
      <div className="border-4 border-ink bg-white shadow-[8px_8px_0px_rgba(0,0,0,1)] p-6 md:p-8">
        <h1 className="font-display font-black text-3xl md:text-5xl uppercase tracking-tighter text-ink mb-4">
          FARMÁCIA VIVA PANC
        </h1>
        <p className="text-lg font-bold text-terra-600 mb-6">
          O uso seguro e consciente das Plantas Alimentícias Não Convencionais como aliadas da saúde, baseado em conhecimento tradicional e evidências científicas.
        </p>

        <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-8 flex gap-4">
          <ShieldAlert className="text-red-500 shrink-0 w-8 h-8" />
          <div>
            <h3 className="font-black uppercase text-red-700 text-sm mb-1">Aviso Importante de Segurança e Saúde</h3>
            <p className="text-xs text-red-600 font-medium">
              As informações contidas nesta página têm caráter estritamente educacional. O uso de plantas com fins medicinais não substitui consultas, diagnósticos ou tratamentos médicos. Gestantes, lactantes, crianças e pessoas em uso contínuo de medicamentos devem consultar um profissional de saúde antes de utilizar qualquer planta medicinal. A identificação incorreta de uma planta pode causar intoxicação severa.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h2 className="font-black text-xl uppercase mb-4 flex items-center gap-2">
              <Beaker className="text-blue-500" /> Formas de Preparo Seguras
            </h2>
            <div className="space-y-4">
              <div className="border-2 border-ink p-4 bg-blue-50">
                <h3 className="font-black uppercase text-sm mb-1">Infusão</h3>
                <p className="text-xs text-ink/80">
                  <strong>Indicação:</strong> Folhas, flores e partes macias.<br />
                  <strong>Como fazer:</strong> Ferva a água, desligue o fogo, adicione a planta, tampe e abafe por 5 a 10 minutos. Coe e consuma.
                </p>
              </div>
              <div className="border-2 border-ink p-4 bg-orange-50">
                <h3 className="font-black uppercase text-sm mb-1">Decocção</h3>
                <p className="text-xs text-ink/80">
                  <strong>Indicação:</strong> Raízes, caules duros, cascas e sementes.<br />
                  <strong>Como fazer:</strong> Coloque a planta na água fria e leve ao fogo. Ferva por 10 a 15 minutos em recipiente tampado. Coe.
                </p>
              </div>
              <div className="border-2 border-ink p-4 bg-green-50">
                <h3 className="font-black uppercase text-sm mb-1">Maceração</h3>
                <p className="text-xs text-ink/80">
                  <strong>Indicação:</strong> Plantas com princípios ativos sensíveis ao calor (ex: mucilagens).<br />
                  <strong>Como fazer:</strong> Deixe a planta de molho em água fria ou temperatura ambiente por algumas horas (geralmente 12h a 24h).
                </p>
              </div>
              <div className="border-2 border-ink p-4 bg-purple-50">
                <h3 className="font-black uppercase text-sm mb-1">Cataplasma</h3>
                <p className="text-xs text-ink/80">
                  <strong>Indicação:</strong> Uso tópico (cicatrização, dores locais).<br />
                  <strong>Como fazer:</strong> Amasse as folhas frescas (geralmente lavadas e higienizadas) até formar uma pasta e aplique sobre o local, ou umedeça gaze em um chá forte.
                </p>
              </div>
            </div>
          </div>

          <div>
            <h2 className="font-black text-xl uppercase mb-4 flex items-center gap-2">
              <Leaf className="text-neon-green" /> PANCs Medicinais em Destaque
            </h2>
            <div className="grid grid-cols-1 gap-4">
              {farmaciaPancs.map((panc, idx) => (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  key={panc.id} 
                  className="border-2 border-ink p-4 flex gap-4 bg-white shadow-[4px_4px_0px_rgba(0,0,0,1)] hover:shadow-[6px_6px_0px_rgba(34,197,94,1)] transition-all"
                >
                  <img src={panc.imagem} alt={panc.nome} className="w-20 h-20 object-cover border-2 border-ink bg-terra-100" />
                  <div>
                    <h3 className="font-black uppercase text-sm mb-1">{panc.nome}</h3>
                    <p className="text-[10px] text-terra-600 mb-2 leading-tight">
                      <strong>Nome Científico:</strong> <em className="italic">{panc.nomeCientifico}</em>
                    </p>
                    <p className="text-xs text-ink">
                      {panc.nome === 'Ora-pro-nóbis' && "Rica em proteínas, ferro e mucilagem. Atua na recuperação nutricional e tem propriedades cicatrizantes e anti-inflamatórias (uso tópico e interno)."}
                      {panc.nome === 'Aranto' && "Possui compostos como bufadienolídeos com potencial anti-inflamatório e gastroprotetor relatado. Requer muita cautela no uso interno devido à toxicidade em altas doses."}
                      {panc.nome === 'Mastruz' && "Tradicionalmente usada como vermífugo e anti-inflamatório. Seu uso interno deve ser em doses precisas e por curto período, pois o ascaridol presente pode ser tóxico se mal administrado."}
                      {panc.nome === 'Tanchagem' && "Excelente cicatrizante, antimicrobiana e anti-inflamatória. A infusão das folhas é útil para gargarejos em dores de garganta e lavagem de ferimentos."}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
            
            <div className="mt-6 p-4 border-2 border-dashed border-ink bg-yellow-50 text-xs font-bold text-ink">
              <Info className="inline w-4 h-4 mr-1 text-yellow-600" />
              Para testar seus conhecimentos e aprender mais, acesse a página <strong>Aprender</strong> e procure pelas trilhas e flashcards de Farmácia!
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
