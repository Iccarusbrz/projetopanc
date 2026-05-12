const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'constants.ts');
let content = fs.readFileSync(filePath, 'utf8');

// 1. Add to MODULOS_PANC
const modulosMatch = content.indexOf('export const MODULOS_PANC = [');
if (modulosMatch !== -1) {
    const endOfModulos = content.indexOf('];', modulosMatch) + 1;
    let modulosArray = content.substring(modulosMatch, endOfModulos);
    
    if (!modulosArray.includes("'empreendedorismo'")) {
        const insertPosition = modulosArray.lastIndexOf('}');
        const newModules = `,
  {
    id: 'empreendedorismo',
    titulo: 'Empreendedorismo de Quintal',
    descricao: 'Aprenda a fazer dinheiro com a horta! Produza mudas, geleias e p\u00f5es f\u00e1ceis para vender na comunidade local.',
    nivel: 'Avan\u00e7ado',
    cor: 'bg-yellow-500',
    icone: 'Award'
  },
  {
    id: 'farmacia',
    titulo: 'Farm\u00e1cia Viva Urbana',
    descricao: 'Crie um arsenal de sa\u00fade no quintal: ch\u00e1s potentes, xaropes contra a tosse e emplastros para curar pequenas feridas.',
    nivel: 'M\u00e9dio',
    cor: 'bg-purple-500',
    icone: 'FileText'
  }`;
        const updatedModulos = modulosArray.slice(0, insertPosition + 1) + newModules + modulosArray.slice(insertPosition + 1);
        content = content.replace(modulosArray, updatedModulos);
    }
}

// 2. Add to CONTEUDO_MODULOS
const conteudoMatch = content.indexOf('export const CONTEUDO_MODULOS: Record<string, any> = {');
if (conteudoMatch !== -1) {
    const endOfConteudo = content.indexOf('};', conteudoMatch) + 1;
    let conteudoObj = content.substring(conteudoMatch, endOfConteudo);
    
    if (!conteudoObj.includes("empreendedorismo: {")) {
        const lastKeyEnd = conteudoObj.lastIndexOf('    `\n  }');
        
        const newContent = `,
  empreendedorismo: {
    videoUrl: 'https://www.youtube.com/embed/AJOQo4KQTsw', // Placeholder
    texto: \`
### Mato \u00e9 Dinheiro: Fazendo a Horta Pagar as Contas

A agroecologia tamb\u00e9m deve gerar renda local! Em vez de s\u00f3 comer, voc\u00ea pode montar um pequeno neg\u00f3cio de impacto onde at\u00e9 o mato do quintal se transforma em valor.

![Feira PANC](https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=800)

#### 1. A F\u00e1brica de Mudas de Ora-pro-n\u00f3bis
Pense nisso: um galhinho vira uma muda em 15 dias. Se voc\u00ea cortar 50 galhos do seu canteiro, os espetar em copinhos de pl\u00e1stico reciclados com terra adubada, m\u00eas que vem ter\u00e1 50 mudas lindas.
* Vendendo cada muda a R$ 10 em feiras locais = R$ 500 de renda extra com LIXO org\u00e2nico e galhos!
* N\u00e3o custa nada e as pessoas amam plantas prontas para o consumo.

#### 2. Kits PANC e Geleias "Nutella de Mato"
Voc\u00ea tamb\u00e9m pode agregar muito valor atrav\u00e9s de produtos processados que as pessoas n\u00e3o t\u00eam paci\u00eancia de fazer:
* **Geleia de Capuchinha ou Hibisco:** Flores coloridas viram doces car\u00edssimos em emp\u00f3rios, mas custam s\u00f3 a\u00e7\u00facar pra fazer no fog\u00e3o de casa!
* **P\u00e3o Verde de Serralha:** A galera fitness e vegana do bairro PAGA CARO por p\u00e3es diferentes e org\u00e2nicos.
* **Picles de Capuchinha:** Aproveite at\u00e9 as sementes fazendo um conserva com vinagre \u2014 imitam alcaparras com um sabor \u00fanico.

> [!TIP]
> **Marketing de Vizinhan\u00e7a**
> Crie um grupo de WhatsApp com sua rua. Ao inv\u00e9s de vender longe, troque mensagens avisando "Forneada de P\u00e3o de Ora-pro-n\u00f3bis saindo quente \u00e0s 16h!". A demanda local sempre engole a produ\u00e7\u00e3o. \`
  },
  farmacia: {
    videoUrl: 'https://www.youtube.com/embed/-uR4aUjLjAw', // Placeholder
    texto: \`
### A Botic\u00e1ria Urbana: O Ouro Medicinal das Plantas

Em vez de correr \u00e0 farm\u00e1cia na primeira dor de barriga ou arranh\u00e3o, repense: seu vaso tem a cura! A \u00fanica regra \u00e9 usar corretamente as concentra\u00e7\u00f5es e os m\u00e9todos (ch\u00e1, xarope, ou emplastro).

![Preparo de rem\u00e9dios](https://images.unsplash.com/photo-1512069772995-ec65ed45afd6?auto=format&fit=crop&q=80&w=800)

#### 1. A Diferen\u00e7a: Planta Fresca vs Planta Seca
Um erro cl\u00e1ssico: a planta verde direto do p\u00e9 tem MUITA \u00c1GUA. Para fazer um ch\u00e1 potente com planta verde, voc\u00ea precisa do **triplo** da quantidade em relac\u00e3o \u00e0 planta seca industrializada.
Para evitar cheiro de mato fraco no seu ch\u00e1, esmague as folhas rec\u00e9m colhidas e deixe escaldar (n\u00e3o ferver!) com as formiguinhas d'\u00e1gua no fundo da chaleira (antes do ponto de fervura cega).

#### 2. Xarope Caseiro de Peixinho (Pot\u00eancia Pulmonar)
Tosse al\u00e9rgica de criancinha \u00e0s 2h da manh\u00e3? Levante, colha 10 folhas grandes de Peixinho-da-horta! Lave bem, pique os talos peludos.  
Numa tigela de barro, monte camadas de a\u00e7\u00facar mascavo e folhas de peixinho amontoadas. Feche o pote e deixe no sereno (escuro/fresco) a noite.
No dia seguinte m\u00e1gico, o a\u00e7\u00facar vai "puxar" os expectorantes naturais e criar um caldo viscoso amarelo e doce. D\u00ea 1 colher \u00e0 crian\u00e7a antes de dormir. O peito limpa na hora.

#### 3. Emplastros R\u00e1pidos: S.O.S Pele
A planta n\u00e3o precisa ir s\u00f3 para o l\u00edquido!  
Ralou o joelho no asfalto? Crian\u00e7a caiu andando de bicicleta? No desespero sem \u00e1lcool em gel em casa, busque a m\u00e1gica das super-curativas (Dente-de-Le\u00e3o / Capeba). 
* Macere 2 ou 3 folhas de Dente-de-Le\u00e3o com pil\u00e3o. Fa\u00e7a um emplastro apertando toda aquela papa verdinha contra a derme sangrante. Amarrar em volta. Expurga sujeira com sua seiva analg\u00e9sica.

> [!CAUTION]
> Crendice n\u00e3o substitui Soro Antiof\u00eddico ou hospital e cirurgia! N\u00e3o tente curar quadros s\u00e9rios s\u00f3 na planta. A Farm\u00e1cia Viva actua primariamente em quadros inflamat\u00f3rios menores, resfriados e machucados dom\u00e9sticos di\u00e1rios! \`
  }`;
        
        const updatedConteudo = conteudoObj.slice(0, lastKeyEnd + 7) + newContent + conteudoObj.slice(lastKeyEnd + 7);
        content = content.replace(conteudoObj, updatedConteudo);
    }
}

// 3. Add Quiz data
const existingExport = 'export const QUIZ_SEGURANCA';
if (content.indexOf(existingExport) !== -1 && content.indexOf('export const QUIZ_EMPREENDEDORISMO') === -1) {
  content += `\n
export const QUIZ_EMPREENDEDORISMO = [
  {
    pergunta: "Qual \u00e9 a t\u00e9cnica mais rent\u00e1vel para reproduzir Ora-pro-n\u00f3bis vendendo para a comunidade local na feira?",
    opcoes: [
        "Extra\u00e7\u00e3o da semente com pin\u00e7a sob o farol",
        "Por estaquia (espetando peda\u00e7os do galho adulto adubados em copinhos pl\u00e1sticos reciclados)",
        "N\u00e3o se vende, s\u00f3 d\u00e1 na Mata Atl\u00e2ntica",
        "Hibridiza\u00e7\u00e3o em laborat\u00f3rio quimio-gen\u00e9tico"
    ],
    resposta: 1,
    explicacao: "Estaquia custa absolutamente zero reais (r\u00e1pido) e \u00e9 o jeito mais inteligente de escalar mudas em massa. O lucro local para mudinhas de Ora \u00e9 gigantesco sem precisar sementes!"
  },
  {
    pergunta: "Para atrair vizinhos pelo WhatsApp, qual produto processado tem um imenso apelo de Feira Comunit\u00e1ria por causa do apelo Fitness/Vegano?",
    opcoes: [
        "Rapadura e querosene",
        "Sal grosso batido da mangueira",
        "P\u00e3es Verdes (Serralha/Ora-pro-n\u00f3bis) e Geleia PANC colorida com Capuchinha",
        "Churrasco"
    ],
    resposta: 2,
    explicacao: "Agregar valor nas farinhas ao criar p\u00e3es de cor (P\u00e3es verdes s\u00e3o um trunfo visual de vendas), al\u00e9m do docinho de Geleia que \u00e9 ex\u00f3tico mas vindo do quintal!"
  }
];

export const QUIZ_FARMACIA = [
  {
    pergunta: "O a\u00e7\u00facar mascavo empilhado com folhas em um balc\u00e3o na penumbra da noite do Peixinho-da-horta serve perfeitamente para qu\u00ea na Farm\u00e1cia Viva?",
    opcoes: [
        "Caldo para molho",
        "Puxar as \u00e1guas e \u00f3leos num licor/Xarope Expectorante natural de excel\u00eancia p/ beb\u00eas resfriados e tosse grossa",
        "Mata formigas",
        "Afastar \u00e1caro"
    ],
    resposta: 1,
    explicacao: "A\u00e7\u00facar no peixinho \u00e9 milagre! O m\u00e9todo da osmo-extra\u00e7\u00e3o fria saca todos os antibacterianos e a medicina purificante num caldinho viscoso e docinho curador pro pulm\u00e3o sujo do beb\u00ea!"
  },
  {
    pergunta: "Nunca devemos tratar um Ch\u00e1 de planta rec\u00e9m podada fresca no mato com os mesmos volumes das sach\u00eas finos comprados no mercado. Por que?",
    opcoes: [
        "A de sacolinha fede mais e polui a \u00e1gua suja do Rio.",
        "A planta in-natura esconde veneno m\u00e1gico.",
        "Na \u00e1rvore verde o n\u00edvel d'\u00e1gua da c\u00e9lula \u00e9 alto. Voc\u00ea quer as medicinas ativas: precisa amassar (socar pro \u00f3leo vazar) e usar TR\u00caS vezes mais na panela para alcan\u00e7ar pot\u00eancia equipar\u00e1vel ao pozinho seco rascante de caxinha da Swift.",
        "Ambos s\u00e3o s\u00f3 \u00e1gua sem fundo."
    ],
    resposta: 2,
    explicacao: "Ervas frescas requerem macera\u00e7\u00e3o forte + dose avolumada pois s\u00e3o 80% molhadas, enquanto as folhinhas moidas de prateleiras s\u00e3o peso bruto bot\u00e2nico desidratado."
  }
];

export const FLASHCARDS_EMPREENDEDORISMO = [
  {
    id: 'fce1',
    frenteUrl: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=400',
    versoTitulo: 'Feirinha de Varanda',
    versoDescricao: 'Transformar galhos \u00f3rf\u00e3os ca\u00eddos ap\u00f3s temporais e praguetas da rua num potinho de muda reciclado. Margem L\u00edquida fant\u00e1stica vendida entre a vizinhan\u00e7a para enraizar sa\u00fade e moeda nos \u00f3cios informais!'
  },
  {
    id: 'fce2',
    frenteUrl: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=400',
    versoTitulo: 'P\u00e3es Verdes da Comunidade',
    versoDescricao: 'Injetar Serralhas e Taiobas num liquidificador antes de sovar o p\u00e3o de forno faz a massa ficar Esmeralda, crocante de ferro! Vegan\u00edas da Metr\u00f3pole s\u00e3o obcecadas e amam dar bons r\u00e9is valendo os org\u00e2nicos raros!'
  }
];

export const FLASHCARDS_FARMACIA = [
  {
    id: 'fcf1',
    frenteUrl: '/images/peixinho.jpg',
    versoTitulo: 'O Xarope Doce do Sil\u00eancio',
    versoDescricao: 'Deite a\u00e7ucar grosso em cima de fil\u00e9s m\u00falmtiplos grossos felpudos da orelha de capuchinho. Na calada de tr\u00eas noites deitara um licor denso que \u00e9 m\u00edssil letal e curador na tosse catarrenta aguda que asmassem aos netinhos noturnamente na UTI improvisada da v\u00f3 Maria!'
  },
  {
    id: 'fcf2',
    frenteUrl: 'https://images.unsplash.com/photo-1512069772995-ec65ed45afd6?auto=format&fit=crop&q=80&w=400',
    versoTitulo: 'Dermato-Emplastros Express',
    versoDescricao: 'Nossa av\u00f3 sempre mastigava ou moidava (no amassador de madeira) sementes cruas de tanchagem espalhando no roxo rec\u00e9m esfolad\u00e3o de sangue da roda m\u00e1gica do Skate al\u00e9m da ladeira. Sarava e sugava a aresta num sopro natural sem \u00e1lcool em micoses de p\u00f3rticos ranhosos.'
  }
];
`
}

fs.writeFileSync(filePath, content, 'utf8');
console.log('Added Empreendedorismo and Farmacia modules.');
