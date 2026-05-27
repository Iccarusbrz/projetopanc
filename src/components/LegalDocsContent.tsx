import React from 'react';
import { Mail, Instagram } from 'lucide-react';

export const ResumoDidaticoContent: React.FC = () => (
  <div className="space-y-4 sm:space-y-6 text-sm text-ink leading-relaxed">
    <div className="text-center max-w-lg mx-auto mb-1">
      <h2 className="text-sm sm:text-base font-black uppercase text-ink tracking-wide">
        Cultivando uma comunidade segura e consciente! 🌿
      </h2>
      <p className="text-[11px] sm:text-xs text-ink font-semibold mt-1 leading-relaxed">
        Boas-vindas ao <strong>Pancs no Quintal Sorocaba</strong>! Para darmos os primeiros passos neste universo botânico de forma segura, criamos este guia didático resumido para você entender tudo num piscar de olhos.
      </p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
      {/* Pilar 1: Gratuito */}
      <div className="bg-white border-2 border-ink p-3.5 relative shadow-[4px_4px_0px_#00f3ff] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_#00f3ff] transition-all">
        <div className="flex items-center gap-2 mb-1.5">
          <span className="text-lg">🆓</span>
          <h4 className="font-black text-xs sm:text-sm uppercase tracking-wider text-ink">
            100% Gratuito & Didático
          </h4>
        </div>
        <p className="text-[11px] sm:text-xs text-ink font-bold leading-relaxed">
          Este aplicativo é de utilidade comunitária, <span className="font-black underline">totalmente voluntário e gratuito</span>. Não há fins comerciais ou venda de produtos, por isso não existe relação de consumo.
        </p>
      </div>

      {/* Pilar 2: Saúde/IA */}
      <div className="bg-white border-2 border-ink p-3.5 relative shadow-[4px_4px_0px_#ff00ff] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_#ff00ff] transition-all">
        <div className="flex items-center gap-2 mb-1.5">
          <span className="text-lg">⚠️</span>
          <h4 className="font-black text-xs sm:text-sm uppercase tracking-wider text-ink">
            IA & Consumo Seguro
          </h4>
        </div>
        <p className="text-[11px] sm:text-xs text-ink font-bold leading-relaxed">
          O identificador por Inteligência Artificial é opinativo. <span className="font-black underline text-red-600">Não há garantia de precisão</span>. Nunca ingira plantas baseando-se apenas na IA. A responsabilidade botânica e alimentar é inteiramente sua!
        </p>
      </div>

      {/* Pilar 3: Propriedade/Respeito */}
      <div className="bg-white border-2 border-ink p-3.5 relative shadow-[4px_4px_0px_#ffeb3b] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_#ffeb3b] transition-all">
        <div className="flex items-center gap-2 mb-1.5">
          <span className="text-lg">🤝</span>
          <h4 className="font-black text-xs sm:text-sm uppercase tracking-wider text-ink">
            Respeito & Boa-Fé
          </h4>
        </div>
        <p className="text-[11px] sm:text-xs text-ink font-bold leading-relaxed">
          Todo o acervo original (textos, artes e código) é protegido. <span className="font-black underline">O plágio ou uso comercial são proibidos</span>. Uso educativo é livre com citação. Litígios infundados configuram má-fé.
        </p>
      </div>

      {/* Pilar 4: LGPD */}
      <div className="bg-white border-2 border-ink p-3.5 relative shadow-[4px_4px_0px_#39ff14] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_#39ff14] transition-all">
        <div className="flex items-center gap-2 mb-1.5">
          <span className="text-lg">🔒</span>
          <h4 className="font-black text-xs sm:text-sm uppercase tracking-wider text-ink">
            Privacidade & LGPD
          </h4>
        </div>
        <p className="text-[11px] sm:text-xs text-ink font-bold leading-relaxed">
          Respeitamos seus dados. Por padrão, seu progresso é salvo <span className="font-black underline">somente no seu próprio aparelho (localmente)</span>. O envio de dados ao banco na nuvem só ocorre se você optar por criar uma conta.
        </p>
      </div>
    </div>

    <div className="bg-emerald-50 border-2 border-emerald-500 p-2.5 text-center text-[10px] sm:text-xs text-emerald-950 font-bold">
      💡 Se preferir ler os termos jurídicos completos ou a política de privacidade integral, basta clicar nas abas no topo deste painel a qualquer momento.
    </div>
  </div>
);


export const TermosContent: React.FC = () => (
  <div className="space-y-6 text-sm text-ink/90 leading-relaxed">
    <div className="bg-emerald-50 border-l-4 border-emerald-500 p-4 mb-4 text-emerald-950">
      <p className="text-xs font-black uppercase text-emerald-800 tracking-wider mb-1">🤝 Nosso Acordo de Convivência e Segurança Comunitária</p>
      <p className="text-xs font-bold leading-normal">
        Ao clicar em aceitar, você concorda com estas diretrizes. Embora o aceite e a leitura sejam necessários para prosseguirmos de forma juridicamente segura no Brasil, buscamos redigir tudo de forma clara, didática e direta para que você conheça perfeitamente seus direitos e responsabilidades botânicas ao usar o aplicativo! 🌱
      </p>
    </div>

    <div>
      <h3 className="font-black uppercase text-xs tracking-widest text-ink border-l-4 border-neon-green pl-3 mb-2">1. Natureza Jurídica e Contrato de Adesão</h3>
      <p>
        Este documento constitui um <strong>Contrato de Adesão Eletrônico</strong> juridicamente válido e plenamente vinculante sob a égide do <strong>Código Civil Brasileiro (Lei nº 10.406/2002, arts. 107, 421, 422, 427 e 432)</strong>. O clique na caixa de seleção e a subsequente utilização do aplicativo manifestam a concordância expressa, inequívoca, irrevogável e irretratável com a totalidade destas cláusulas.
      </p>
    </div>

    <div>
      <h3 className="font-black uppercase text-xs tracking-widest text-ink border-l-4 border-neon-green pl-3 mb-2">2. Inadmissibilidade de Alegação de Desconhecimento</h3>
      <p>
        O usuário declara formalmente possuir plena capacidade civil e ter lido, compreendido e anuído a todas as disposições. Nos termos do <strong>Artigo 3º da Lei de Introdução às Normas do Direito Brasileiro (LINDB - Decreto-Lei nº 4.657/1942)</strong> (<em>"Ninguém se escusa de cumprir a lei, alegando que não a conhece"</em>) e do princípio da <strong>boa-fé objetiva (Artigo 422 do Código Civil)</strong>, é absolutamente <strong>inadmissível, ineficaz e nula</strong> qualquer alegação de desconhecimento, falta de leitura, distração ou incompreensão destas cláusulas para fins de isenção de obrigações ou tentativa de responsabilização civil ou penal dos autores.
      </p>
    </div>

    <div>
      <h3 className="font-black uppercase text-xs tracking-widest text-ink border-l-4 border-neon-green pl-3 mb-2">3. Ausência de Relação de Consumo (Inaplicabilidade do CDC)</h3>
      <p>
        Este aplicativo é disponibilizado de forma <strong>100% gratuita</strong>, com objetivos exclusivamente educacionais, científicos e de utilidade comunitária, inexistindo qualquer finalidade lucrativa, exploração comercial ou venda de serviços/produtos. Consequentemente, <strong>resta expressamente afastada a incidência do Código de Defesa do Consumidor (Lei nº 8.078/1990, arts. 2º e 3º)</strong>. Não há relação consumerista, de modo que não se aplicam teorias de responsabilidade objetiva do fornecedor.
      </p>
    </div>

    <div>
      <h3 className="font-black uppercase text-xs tracking-widest text-ink border-l-4 border-neon-green pl-3 mb-2">4. Isenção Total de Responsabilidade Civil e Riscos de Saúde</h3>
      <p>
        O uso de informações contidas no aplicativo é de <strong>risco e responsabilidade exclusiva do usuário</strong>.
      </p>
      <ul className="list-disc pl-5 mt-2 space-y-2">
        <li>
          <strong>Caráter Informativo:</strong> As descrições botânicas, receitas culinárias e usos terapêuticos das Plantas Alimentícias Não Convencionais (PANCs) têm propósito estritamente informativo e pedagógico, não substituindo consultas médicas, nutricionais, farmacológicas ou agronômicas.
        </li>
        <li>
          <strong>Limitação da Identificação por IA:</strong> A ferramenta de identificação baseada em Inteligência Artificial é um recurso meramente opinativo de suporte. Devido a variações de iluminação, qualidade da câmera e semelhanças botânicas, <strong>a precisão de identificação não é garantida (0% de infalibilidade)</strong>. Jamais consuma qualquer vegetal guiando-se exclusivamente pelo resultado do identificador.
        </li>
        <li>
          <strong>Isenção de Danos:</strong> Os desenvolvedores e idealizadores do projeto <strong>não respondem civil ou penalmente</strong> por quaisquer reações adversas, reações alérgicas, distúrbios digestivos, intoxicações, envenenamentos, lesões, incapacidade temporária ou permanente, ou óbito decorrentes do manuseio, preparo ou ingestão de plantas mencionadas no aplicativo. A confirmação botânica correta e a segurança alimentar cabem inteiramente ao usuário.
        </li>
      </ul>
    </div>

    <div>
      <h3 className="font-black uppercase text-xs tracking-widest text-ink border-l-4 border-neon-green pl-3 mb-2">5. Proteção de Propriedade Intelectual e Vedação de Plágio</h3>
      <p>
        Todo o acervo original contido no aplicativo — incluindo a estrutura lógica, banco de dados de espécies, textos descritivos, layouts visuais, artes e ilustrações 2D dinâmicas (SVGs) e código-fonte — constitui propriedade intelectual de <strong>Julio Cesar e Ana Laura Bassi</strong>, nos termos da <strong>Lei nº 9.610/1998 (Lei de Direitos Autorais)</strong>.
      </p>
      <ul className="list-disc pl-5 mt-2 space-y-2">
        <li>
          Fica expressamente <strong>proibida</strong> a reprodução, plágio, clonagem total ou parcial, engenharia reversa, redistribuição com fins comerciais ou extração automatizada de dados (scraping) do conteúdo sem autorização prévia por escrito.
        </li>
        <li>
          O uso acadêmico e de divulgação educativa comunitária é livre e incentivado, desde que respeitada a citação expressa da fonte e a indicação de autoria dos desenvolvedores.
        </li>
        <li>
          Quaisquer violações de propriedade intelectual serão objeto de ação judicial civil por perdas e danos (danos materiais e lucros cessantes) e de representação criminal sob o <strong>Artigo 184 do Código Penal Brasileiro</strong>.
        </li>
      </ul>
    </div>

    <div>
      <h3 className="font-black uppercase text-xs tracking-widest text-ink border-l-4 border-neon-green pl-3 mb-2">6. Frivolidade Processual, Abuso de Direito e Litigância de Má-Fé</h3>
      <p>
        Tendo em vista a natureza voluntária, comunitária e gratuita da ferramenta, o ajuizamento de ações judiciais infundadas, lides temerárias ou ameaças extrajudiciais sem lastro fático ou legal contra os desenvolvedores configurará <strong>Litigância de Má-Fé (arts. 79, 80 e 81 do Código de Processo Civil)</strong> e <strong>Abuso de Direito (Artigo 187 do Código Civil)</strong>.
      </p>
      <p className="mt-2">
        Nesses cenários, os desenvolvedores buscarão judicialmente o ressarcimento de todas as despesas incorridas para a defesa, incluindo perdas e danos, danos à honra objetiva e imagem pública, além do reembolso integral de honorários advocatícios contratuais, custas processuais e honorários sucumbenciais.
      </p>
    </div>

    <div>
      <h3 className="font-black uppercase text-xs tracking-widest text-ink border-l-4 border-neon-green pl-3 mb-2">7. Alterações Unilaterais e Foro</h3>
      <p>
        Estes Termos podem ser modificados a qualquer tempo de forma unilateral para adequações técnicas ou legais. O uso continuado da plataforma manifesta anuência às modificações vigentes.
      </p>
      <p className="mt-2">
        Para dirimir qualquer litígio resultante deste instrumento, as partes elegem, com exclusão de qualquer outro, por mais privilegiado que seja, o <strong>Foro da Comarca de Sorocaba/SP</strong>.
      </p>
    </div>

    <div>
      <h3 className="font-black uppercase text-xs tracking-widest text-ink border-l-4 border-neon-green pl-3 mb-2">8. Informações de Contato</h3>
      <div className="flex flex-col gap-1 mt-2 text-xs font-bold">
        <a href="mailto:julio.cghenrique@gmail.com" className="flex items-center gap-2 hover:underline">
          <Mail size={13} /> julio.cghenrique@gmail.com
        </a>
        <a href="https://instagram.com/juliocghenrique" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:underline">
          <Instagram size={13} /> @juliocghenrique
        </a>
      </div>
    </div>
    
    <p className="text-[10px] text-ink/40 border-t border-ink/10 pt-2">
      Versão 2.0 (Blindada) · Última atualização: Maio de 2026.
    </p>
  </div>
);

export const LgpdContent: React.FC = () => (
  <div className="space-y-6 text-sm text-ink/90 leading-relaxed">
    <div>
      <h3 className="font-black uppercase text-xs tracking-widest text-ink border-l-4 border-neon-green pl-3 mb-2">1. Controladores e Escopo</h3>
      <p>
        Em estrita observância à <strong>Lei Geral de Proteção de Dados (LGPD - Lei nº 13.709/2018)</strong>, os dados coletados neste aplicativo são controlados pelos desenvolvedores <strong>Julio Cesar</strong> e <strong>Ana Laura Bassi</strong>, com a finalidade exclusiva de viabilizar a experiência educativa do aplicativo.
      </p>
    </div>

    <div>
      <h3 className="font-black uppercase text-xs tracking-widest text-ink border-l-4 border-neon-green pl-3 mb-2">2. Natureza Local do Armazenamento</h3>
      <p>
        Para garantir o máximo nível de privacidade dos seus dados, a maioria das informações geradas no aplicativo (como plantas no jardim virtual, XP acumulado e anotações) é armazenada de forma estritamente <strong>local no navegador do seu dispositivo (via localStorage)</strong>. Os desenvolvedores não mantêm acesso ou controle remoto sobre o localStorage do usuário.
      </p>
    </div>

    <div>
      <h3 className="font-black uppercase text-xs tracking-widest text-ink border-l-4 border-neon-green pl-3 mb-2">3. Sincronização Opcional e Supabase</h3>
      <p>
        Caso o usuário decida voluntariamente criar um cadastro (passaporte) para sincronizar seu progresso, os dados do perfil (nome, e-mail e dados do jardim virtual) serão enviados e mantidos em servidores de banco de dados do <strong>Supabase</strong>. Esse tratamento adota rígidos padrões de segurança e criptografia de tráfego de dados.
      </p>
    </div>

    <div>
      <h3 className="font-black uppercase text-xs tracking-widest text-ink border-l-4 border-neon-green pl-3 mb-2">4. Bases Legais para Tratamento (Artigo 7º da LGPD)</h3>
      <p>
        O tratamento de dados pessoais promovido pelo aplicativo é amparado juridicamente pelas seguintes bases legais:
      </p>
      <ul className="list-disc pl-5 mt-2 space-y-2">
        <li>
          <strong>Consentimento Expresso (Art. 7º, I, LGPD):</strong> Fornecido no momento em que o usuário preenche dados de perfil voluntariamente e aceita as políticas.
        </li>
        <li>
          <strong>Legítimo Interesse (Art. 7º, IX, LGPD):</strong> Para a customização da interface pedagógica e controle de progresso didático do jardim virtual do próprio usuário.
        </li>
      </ul>
    </div>

    <div>
      <h3 className="font-black uppercase text-xs tracking-widest text-ink border-l-4 border-neon-green pl-3 mb-2">5. Dados Sensíveis e Imagens (Câmera de Identificação)</h3>
      <p>
        O aplicativo não solicita, trata ou armazena dados de natureza sensível (conforme art. 5º, II da LGPD). As imagens enviadas para a identificação botânica por IA são processadas de forma volátil pela API do Google Gemini em tempo real, sendo <strong>imediatamente descartadas</strong> após o processamento, sem qualquer armazenamento físico permanente ou indexação de biometria.
      </p>
    </div>

    <div>
      <h3 className="font-black uppercase text-xs tracking-widest text-ink border-l-4 border-neon-green pl-3 mb-2">6. Direitos do Titular (Artigo 18 da LGPD)</h3>
      <p>
        Como titular de dados pessoais, o usuário poderá a qualquer momento exercer seus direitos junto aos controladores:
      </p>
      <ul className="list-disc pl-5 mt-2 space-y-1">
        <li>Acessar ou confirmar a existência do tratamento local ou na nuvem.</li>
        <li>Corrigir dados cadastrais incorretos ou desatualizados.</li>
        <li>Revogar o consentimento e exigir a exclusão integral dos dados salvos no Supabase (entrando em contato ou utilizando a opção "Redefinir Progresso" no painel do aplicativo).</li>
      </ul>
    </div>

    <div>
      <h3 className="font-black uppercase text-xs tracking-widest text-ink border-l-4 border-neon-green pl-3 mb-2">7. Ausência de Compartilhamento Comercial</h3>
      <p>
        Sob nenhuma hipótese os dados coletados são comercializados, alugados ou compartilhados com terceiros para fins publicitários ou de marketing. Os dados são usados exclusivamente para fins internos de funcionamento do aplicativo.
      </p>
    </div>

    <div>
      <h3 className="font-black uppercase text-xs tracking-widest text-ink border-l-4 border-neon-green pl-3 mb-2">8. Canal de Comunicação / DPO</h3>
      <p>
        Para qualquer solicitação referente a dados pessoais ou exercício de direitos assegurados pela LGPD, o contato pode ser estabelecido diretamente com os idealizadores:
      </p>
      <div className="flex flex-col gap-1 mt-2 text-xs font-bold">
        <a href="mailto:julio.cghenrique@gmail.com" className="flex items-center gap-2 hover:underline">
          <Mail size={13} /> julio.cghenrique@gmail.com
        </a>
      </div>
    </div>
    
    <p className="text-[10px] text-ink/40 border-t border-ink/10 pt-2">
      Última atualização: Maio de 2026. Em conformidade com a Lei nº 13.709/2018.
    </p>
  </div>
);
