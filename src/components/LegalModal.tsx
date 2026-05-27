import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShieldCheck, FileText, Mail, Instagram } from 'lucide-react';

// ─── SHARED MODAL WRAPPER ──────────────────────────────────────────────────────

interface ModalWrapperProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

const ModalWrapper: React.FC<ModalWrapperProps> = ({ isOpen, onClose, children }) => {
  if (!isOpen) return null;
  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-[300] flex items-center justify-center p-4 bg-ink/80 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, y: 20, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          exit={{ scale: 0.9, y: 20, opacity: 0 }}
          className="bg-paper border-4 border-ink max-w-2xl w-full relative shadow-[12px_12px_0px_rgba(0,0,0,1)] overflow-hidden flex flex-col max-h-[90vh]"
          onClick={(e) => e.stopPropagation()}
        >
          {children}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

// ─── SECTION COMPONENT ────────────────────────────────────────────────────────

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div className="mb-6">
    <h3 className="font-black uppercase text-xs tracking-widest text-ink border-l-4 border-neon-green pl-3 mb-3">
      {title}
    </h3>
    <div className="text-sm text-ink/80 leading-relaxed space-y-2">
      {children}
    </div>
  </div>
);

// ─── LGPD / PRIVACY POLICY MODAL ──────────────────────────────────────────────

interface LgpdModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LgpdModal: React.FC<LgpdModalProps> = ({ isOpen, onClose }) => (
  <ModalWrapper isOpen={isOpen} onClose={onClose}>
    {/* Close */}
    <button
      onClick={onClose}
      className="absolute top-4 right-4 p-2 bg-ink text-white hover:bg-red-600 transition-colors z-10 cursor-pointer"
      aria-label="Fechar"
    >
      <X size={18} />
    </button>

    {/* Header */}
    <div className="bg-emerald-400 border-b-4 border-ink p-6 shrink-0">
      <div className="flex items-center gap-3">
        <ShieldCheck size={34} className="text-ink shrink-0" />
        <div>
          <h2 className="text-2xl font-black uppercase text-ink leading-none">
            Privacidade & LGPD
          </h2>
          <p className="text-emerald-950 font-bold text-xs mt-1.5">
            Em conformidade com a Lei nº 13.709/2018 — Lei Geral de Proteção de Dados
          </p>
        </div>
      </div>
    </div>

    {/* Content */}
    <div className="overflow-y-auto p-6 space-y-1">
      <Section title="1. Quem somos">
        <p>
          O <strong>Pancs no Quintal Sorocaba</strong> é um projeto educacional e comunitário
          desenvolvido por <strong>Julio Cesar</strong> e <strong>Ana Laura Bassi</strong>,
          voltado à promoção de alimentação saudável e sustentável por meio das Plantas
          Alimentícias Não Convencionais (PANCs).
        </p>
        <p>
          Contato responsável:{' '}
          <a href="mailto:julio.cghenrique@gmail.com" className="font-bold underline hover:text-neon-green">
            julio.cghenrique@gmail.com
          </a>
        </p>
      </Section>

      <Section title="2. Dados que coletamos">
        <p>Este aplicativo funciona majoritariamente de forma <strong>local no seu dispositivo</strong>. Os dados armazenados incluem:</p>
        <ul className="list-disc pl-5 space-y-1 mt-2">
          <li><strong>Perfil do usuário:</strong> nome, bairro e avatar escolhidos por você.</li>
          <li><strong>Jardim Virtual:</strong> plantas cadastradas, datas de rega e fotos adicionadas.</li>
          <li><strong>Progresso educacional:</strong> trilhas concluídas, quizzes respondidos e XP acumulado.</li>
          <li><strong>Fotos de identificação:</strong> imagens enviadas para a IA de identificação de plantas (processadas pela API Google Gemini e não armazenadas em nossos servidores).</li>
        </ul>
      </Section>

      <Section title="3. Como usamos seus dados">
        <ul className="list-disc pl-5 space-y-1">
          <li>Personalizar sua experiência no aplicativo.</li>
          <li>Salvar seu progresso de aprendizado localmente.</li>
          <li>Exibir notificações de rega do jardim virtual.</li>
          <li>Não vendemos, compartilhamos nem transferimos seus dados a terceiros com fins comerciais.</li>
        </ul>
      </Section>

      <Section title="4. Base legal (LGPD Art. 7º)">
        <p>
          O tratamento dos dados se baseia no seu <strong>consentimento</strong> (Art. 7º, I) e no
          <strong> legítimo interesse</strong> educacional do projeto (Art. 7º, IX). Você pode
          retirar o consentimento a qualquer momento excluindo seus dados pelo aplicativo ou
          entrando em contato conosco.
        </p>
      </Section>

      <Section title="5. Armazenamento e segurança">
        <p>
          Seus dados são armazenados no <strong>localStorage do seu navegador</strong> (no seu
          próprio dispositivo). O cadastro opcional via e-mail utiliza o serviço{' '}
          <strong>Supabase</strong>, que adota criptografia padrão de mercado.
        </p>
        <p>
          Imagens enviadas para identificação de plantas são processadas pela API Google Gemini
          em tempo real e <strong>não são retidas</strong> em nossos servidores após o processamento.
        </p>
      </Section>

      <Section title="6. Seus direitos (LGPD Cap. III)">
        <ul className="list-disc pl-5 space-y-1">
          <li>Acesso aos dados pessoais tratados.</li>
          <li>Correção de dados incompletos ou desatualizados.</li>
          <li>Exclusão dos dados (use o botão "Redefinir Progresso" ou nos contate).</li>
          <li>Portabilidade dos dados.</li>
          <li>Revogação do consentimento a qualquer momento.</li>
        </ul>
      </Section>

      <Section title="7. Cookies e rastreadores">
        <p>
          Não utilizamos cookies de rastreamento publicitário. O armazenamento local
          (localStorage) é usado exclusivamente para salvar seu progresso no aplicativo.
        </p>
      </Section>

      <Section title="8. Menores de idade">
        <p>
          O aplicativo é destinado ao público geral. Para usuários com menos de 18 anos,
          recomendamos o uso com acompanhamento de um responsável.
        </p>
      </Section>

      <Section title="9. Contato e DPO">
        <p>
          Para exercer seus direitos ou tirar dúvidas sobre esta política:
        </p>
        <div className="flex flex-col gap-1 mt-2">
          <a href="mailto:julio.cghenrique@gmail.com" className="flex items-center gap-2 font-bold hover:underline">
            <Mail size={14} /> julio.cghenrique@gmail.com
          </a>
          <a href="https://instagram.com/juliocghenrique" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 font-bold hover:underline">
            <Instagram size={14} /> @juliocghenrique
          </a>
        </div>
      </Section>

      <p className="text-[11px] text-ink/50 border-t border-ink/20 pt-4 mt-4">
        Última atualização: Maio de 2026. Esta política pode ser atualizada periodicamente.
      </p>
    </div>
  </ModalWrapper>
);

// ─── TERMS OF USE MODAL ───────────────────────────────────────────────────────

interface TermosModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TermosModal: React.FC<TermosModalProps> = ({ isOpen, onClose }) => (
  <ModalWrapper isOpen={isOpen} onClose={onClose}>
    {/* Close */}
    <button
      onClick={onClose}
      className="absolute top-4 right-4 p-2 bg-ink text-white hover:bg-red-600 transition-colors z-10 cursor-pointer"
      aria-label="Fechar"
    >
      <X size={18} />
    </button>

    {/* Header */}
    <div className="bg-amber-400 border-b-4 border-ink p-6 shrink-0">
      <div className="flex items-center gap-3">
        <FileText size={34} className="text-ink shrink-0" />
        <div>
          <h2 className="text-2xl font-black uppercase text-ink leading-none">
            Termos de Uso
          </h2>
          <p className="text-amber-950 font-bold text-xs mt-1.5">
            Ao usar o aplicativo, você concorda com estes termos.
          </p>
        </div>
      </div>
    </div>

    {/* Content */}
    <div className="overflow-y-auto p-6 space-y-1">
      <Section title="1. Aceitação dos termos">
        <p>
          Ao acessar e utilizar o <strong>Pancs no Quintal Sorocaba</strong>, você concorda
          com estes Termos de Uso. Se não concordar, por favor, não utilize o aplicativo.
        </p>
      </Section>

      <Section title="2. Finalidade do aplicativo">
        <p>
          O aplicativo tem fins exclusivamente <strong>educacionais e comunitários</strong>.
          Seu objetivo é promover o conhecimento sobre Plantas Alimentícias Não Convencionais
          (PANCs), incentivar a agricultura urbana e conectar moradores de Sorocaba em torno
          da alimentação sustentável.
        </p>
      </Section>

      <Section title="3. Conteúdo informativo — não substitui orientação profissional">
        <p>
          ⚠️ As informações sobre plantas, receitas e uso medicinal disponibilizadas neste
          aplicativo têm caráter <strong>exclusivamente informativo e educacional</strong>.
        </p>
        <ul className="list-disc pl-5 space-y-1 mt-2">
          <li>Não substituem orientação de nutricionistas, médicos ou agrônomos.</li>
          <li>Sempre identifique corretamente a planta antes do consumo.</li>
          <li>Algumas plantas requerem preparo específico (cozimento, branqueamento). Leia as instruções com atenção.</li>
          <li>Em caso de dúvida, consulte um especialista.</li>
        </ul>
      </Section>

      <Section title="4. Identificação de plantas por IA">
        <p>
          A ferramenta de identificação de plantas utiliza inteligência artificial e{' '}
          <strong>não garante 100% de precisão</strong>. Jamais consuma uma planta baseando-se
          unicamente na identificação automática. Sempre confirme com fontes adicionais ou
          especialistas locais.
        </p>
      </Section>

      <Section title="5. Uso responsável">
        <p>O usuário se compromete a:</p>
        <ul className="list-disc pl-5 space-y-1 mt-2">
          <li>Utilizar o aplicativo apenas para fins lícitos e de acordo com estes termos.</li>
          <li>Não tentar comprometer a segurança, funcionamento ou integridade do sistema.</li>
          <li>Respeitar os demais usuários da comunidade de hortas e eventos.</li>
        </ul>
      </Section>

      <Section title="6. Conteúdo gerado pelo usuário">
        <p>
          Fotos, anotações e dados inseridos no jardim virtual são de sua exclusiva
          responsabilidade e ficam armazenados localmente no seu dispositivo.
          Não nos responsabilizamos pelo conteúdo inserido pelos usuários.
        </p>
      </Section>

      <Section title="7. Propriedade intelectual">
        <p>
          Todo o conteúdo original do aplicativo — textos, ilustrações, design, código-fonte
          e estrutura — é de propriedade de <strong>Julio Cesar e Ana Laura Bassi</strong>.
          É vedada a reprodução comercial sem autorização prévia por escrito.
        </p>
        <p className="mt-2">
          O uso educacional e não-comercial, com atribuição dos autores, é permitido e incentivado.
        </p>
      </Section>

      <Section title="8. Limitação de responsabilidade">
        <p>
          Os autores não se responsabilizam por danos decorrentes do uso inadequado das
          informações sobre plantas, falhas na identificação automática por IA, perda de
          dados armazenados localmente ou indisponibilidade temporária do serviço.
        </p>
      </Section>

      <Section title="9. Modificações">
        <p>
          Estes termos podem ser atualizados a qualquer momento. A continuidade do uso do
          aplicativo após alterações implica na aceitação dos novos termos.
        </p>
      </Section>

      <Section title="10. Contato">
        <div className="flex flex-col gap-1 mt-1">
          <a href="mailto:julio.cghenrique@gmail.com" className="flex items-center gap-2 font-bold hover:underline">
            <Mail size={14} /> julio.cghenrique@gmail.com
          </a>
          <a href="https://instagram.com/juliocghenrique" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 font-bold hover:underline">
            <Instagram size={14} /> @juliocghenrique
          </a>
        </div>
      </Section>

      <p className="text-[11px] text-ink/50 border-t border-ink/20 pt-4 mt-4">
        Última atualização: Maio de 2026 · Aplicativo Pancs no Quintal Sorocaba
      </p>
    </div>
  </ModalWrapper>
);
