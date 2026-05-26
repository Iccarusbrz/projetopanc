import { Trilha, Historia, Evento, Receita, EBook } from './types';

export const MODULOS_PANC = [
  {
    id: 'identificacao',
    titulo: 'Identificação Botânica',
    descricao: 'Aprenda a reconhecer as PANCs no seu quintal e nas calçadas com segurança. Não confunda comida com mato!',
    nivel: 'Básico',
    cor: 'bg-emerald-500',
    icone: 'Search'
  },
  {
    id: 'cultivo',
    titulo: 'Plantio & Manejo',
    descricao: 'Como preparar o solo, plantar mudas e cuidar do seu canteiro de PANCs usando técnicas de agroecologia.',
    nivel: 'Básico',
    cor: 'bg-lime-500',
    icone: 'Leaf'
  },
  {
    id: 'gastronomia',
    titulo: 'Culinária & Nutrição',
    descricao: 'Receitas práticas: de refogados a sobremesas. Descubra o valor nutricional e os sabores surpreendentes.',
    nivel: 'Médio',
    cor: 'bg-orange-500',
    icone: 'Utensils'
  },
  {
    id: 'seguranca',
    titulo: 'Segurança & Sobrevivência Urbana',
    descricao: 'Regras de ouro para não se intoxicar. Metais pesados, calçadas, branqueamento obrigatório e testes de alergia.',
    nivel: 'Crítico',
    cor: 'bg-red-500',
    icone: 'ShieldCheck'
  },
  {
    id: 'empreendedorismo',
    titulo: 'Empreendedorismo de Quintal',
    descricao: 'Aprenda a fazer dinheiro com a horta! Produza mudas, geleias e pães fáceis para vender na comunidade local.',
    nivel: 'Avançado',
    cor: 'bg-yellow-500',
    icone: 'Award'
  },
  {
    id: 'farmacia',
    titulo: 'Farmácia Viva Urbana',
    descricao: 'Crie um arsenal de saúde no quintal: chás potentes, xaropes contra a tosse e emplastros para curar pequenas feridas.',
    nivel: 'Médio',
    cor: 'bg-purple-500',
    icone: 'FileText'
  }
];

export const CONTEUDO_MODULOS: Record<string, any> = {
  identificacao: {
    videoUrl: 'https://www.youtube-nocookie.com/embed/HIML2MO4u_s', // Guia de Identificação PANC
    texto: `
### Guia Completo: Como Reconhecer PANCs Sem Risco

A identificação botânica é o **primeiro e mais importante passo**. A natureza está cheia de comida maravilhosa de graça crescendo nas calçadas, mas também há plantas venenosas. Quem não conhece, confunde alface com mato!

![Identificação Botânica Visual](/images/identificacao-botanica.png)

Para não errar, nós usamos os **"Sentidos do Caçador de PANCs"**:

1. **A Visão (O Olho Atento):**
   * Preste atenção na **borda da folha**: Ela é lisa? Ela tem "dentes" parecendo uma serra (como a Serralha)?
   * Qual o **formato**? A Taioba, por exemplo, parece uma orelha de elefante onde o recorte ("V" da folha) encontra o talinho principal.

2. **O Tato (O Toque Curioso):**
   * Passe o dedo na folha. O **Peixinho-da-horta** tem um toque de veludo, cheio de pelinhos brancos/prateados. Se for liso, não é o Peixinho!

3. **O Olfato (O Cheiro da Terra):**
   * Algumas plantas denunciam o que são pelo cheiro. Amasse um pedacinho da folha na mão. 

> [!WARNING]
> **O PERIGO DAS CALÇADAS E TERRENOS BALDIOS**
> Nunca colha PANCs em ruas onde passam muitos carros (o escapamento solta metais pesados que a planta engole) ou em locais onde cachorros fazem xixi diariamente. A planta até pode ser comestível, mas a sujeira do ambiente a torna tóxica para você! Prefira colher em quintais protegidos ou praças limpas.


#### A REGRA DE OURO
***Na dúvida, NÃO COMA.*** 
Acha que encontrou uma PANC, mas não tem 100% de certeza? Tire uma foto com o celular, abra o aplicativo Pancs no Quintal e mostre para um especialista ou vizinho mais velho.
    `
  },
  cultivo: {
    videoUrl: 'https://www.youtube-nocookie.com/embed/-uR4aUjLjAw', // Plantio e Manejo PANC
    texto: `
### Mãos na Terra: O Segredo de um Quintal Produtivo

O maior erro de quem começa a plantar é achar que a planta come água e sol. **A planta come a Terra!** Se a terra for fraca, a planta nasce fraca e pega bicho.

![Solo rico e minhocas](/images/cultivo_solo_v2.png)

#### 1. A Terra é Viva (Não jogue veneno!)
Esqueça adubos químicos comprados em loja. Para ter PANCs fortes, precisamos "dar comida" pros bichinhos da terra (minhocas e bactérias boas). 
* Junte pó de café, casca de ovo e restos de verdura, misture na terra do seu vaso ou quintal e deixe descansar por uns dias. Isso vira o melhor adubo do mundo: o **Composto Orgânico**.

#### 2. Como Fazer "Nascer" uma Planta (Propagação)
Você não precisa comprar sementes em saquinhos. As PANCs são rústicas e fáceis de pegar:
* **Por Estaca (Galhinho):** Pegue um galho da Ora-pro-nóbis saudável, tire as folhas de baixo e enterre a ponta na terra fofa. Em duas semanas ele cria raiz!
* **Por Rizoma (Batatinha):** A Taioba cresce a partir de uma "batata" debaixo da terra. Basta cortar um pedaço e enterrar na sombra.

#### 3. O Cobertor da Terra (A Regra de Ouro do Plantio)
A terra **NUNCA DEVE FICAR NUA** (sem nada por cima, tomando sol direto).
* Pegue folhas secas das árvores na rua, grama cortada ou palha, e cubra toda a terra em volta da sua plantinha. 
* *Por que?* Isso funciona como um "cobertor" no frio e um "guarda-sol" no calor. A terra embaixo dessa palha fica sempre geladinha e úmida, e você precisa regar muito menos!

![Cobertura Morta no Solo](/images/cultivo_solo_v2.png)

> [!IMPORTANT]
> **E OS BICHINHOS?** (Pragas)
> Um ou dois pulgões na folha é natureza. O problema é quando o vaso infesta! Se isso acontecer, não use veneno. Faça uma "Calda de Sabão": Rale meia barra de sabão de coco, dilua em água quente, espere esfriar, coloque num borrifador e jogue nas folhas no fim da tarde. O pulgão escorrega e vai embora!
    `
  },
  gastronomia: {
    videoUrl: 'https://www.youtube-nocookie.com/embed/AJOQo4KQTsw', // Culinária e Gastronomia PANC
    texto: `
### Feijão com Arroz Rico: PANCs na Cozinha

Muitas PANCs eram a comida dos nossos avós quando não havia dinheiro para ir ao mercado. E adivinhe? Elas têm **muito mais vitaminas e fibras** do que a alface ou o repolho de hoje em dia.

A Ora-pro-nóbis, por exemplo, tem tanta proteína que ganhou o apelido de *"Carne dos Pobres"*. 

![Prato colorido com plantas PANCs](/images/gastronomia_prato_v2.png)

Mas para comer bem, é preciso saber preparar. Veja as dicas de mestre:

#### A Técnica do BRANQUEAMENTO (Salva-Vidas da Taioba!)
Tem PANCs que **NUNCA PODEM SER COMIDAS CRUAS**. A Taioba, por exemplo, tem uns cristalzinhos (oxalato) que, se você comer crua, sua garganta vai pinicar e fechar! Para tirar, fazemos o **Branqueamento**:

1. Ferva muita água numa panela.
2. Jogue a folha picada da Taioba.
3. Conte 2 minutos de relógio fervendo (a água vai mudar de cor).
4. Escorra e passe logo em água gelada. Pronto! Agora pode refogar com alho e cebola sossegado.

#### 3 Truques para Colocar no Dia a Dia:
* **No Feijão:** Quando o feijão estiver quase pronto no fogo, pique folhas frescas de Ora-pro-nóbis ou Serralha dentro da panela. Dá cor, dá saúde e a criançada nem percebe o gosto.
* **Empanadinho de Ouro:** O Peixinho-da-horta frito é a melhor isca para visitas. Faça uma massinha rala de farinha e água gelada (ou cerveja), mergulhe a folha do peixinho e frite em óleo quente. Fica crocante igual filé de peixe!
* **A Salada de Ômega 3:** Achou Beldroega no quintal? Essa não precisa ferver! Lave bem, pique e misture com tomate, a cebola e bastante limão. É um remédio natural pro coração.

![Fritando peixinho da horta](/images/receita_peixinho.png)
    `
  },
  seguranca: {
    videoUrl: 'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ', // Placeholder
    texto: `
### Alerta Vermelho: Nem todo mato é comida!

A cidade não é uma floresta intocada. O maior risco das PANCs urbanas não é a planta em si, mas **onde ela cresce e como é preparada**.

![Sinal de Atenção na Natureza](/images/seguranca_alerta_v2.png)

#### 1. O Perigo Invisível das Calçadas
Nunca coma plantas colhidas em calçadas movimentadas, avenidas largas ou terrenos baldios vazados.
*   **Chumbo e Fumaça:** O escapamento dos carros solta metais pesados que as plantas absorvem em suas raízes e folhas. Você não consegue lavar chumbo na pia!
*   **Xixi de Cachorro:** Terrenos abertos são banheiros públicos de cães de rua e ratos, transmitindo parasitas perigosos.
*   **A Regra:** Só colha de **quintais fechados**, hortas comunitárias orgânicas ou vasos na varanda! A planta "limpa" é tão importante quanto identificar a espécie certa.

#### 2. Teste de Sensibilidade (Alergias)
Você nunca comeu Capuchinha na vida? Não faça uma salada gigante no primeiro dia.
*   Pegue um pedacinho da folha crua e esfregue levemente na parte de dentro do seu pulso. Espere 15 minutos. Se ficar vermelho, inchado ou coçar muito, indicando alergia severa.
*   Se passar no teste do pulso, coma **apenas uma colher** na primeira vez e espere dois dias. O estômago de cada pessoa reage de forma única a fibras e compostos muito rústicos presentes nas PANCs.

#### 3. Branqueamento Obrigatório (A regra da Taioba)
Algumas plantas, como a Taioba Verdadeira, possuem uma defesa natural severa: **Cristais de Oxalato de Cálcio**. Se você consumir cru, esses micro-cristais agirão como agulhas de vidro microscópicas que rasgarão sua garganta e você sentirá sufocamento.

Para destruir os cristais e comer em paz, usamos o método do **Branqueamento**:
1. Ferva bastante água numa panela funda (tem que estar borbulhando).
2. Mergulhe as folhas picadas rapidamente.
3. Deixe fervendo forte por **exatos 2 minutos**.
4. Retire com escumadeira e jogue imediatamente em uma bacia com água e gelo para parar o cozimento e não perder o verde.
5. Escorra. Só agora os cristais derreteram e a planta está segura para ir ao fogo na manteiga!

> [!CAUTION]
> As plantas gêmeas venenosas existem! Cuidado extremo com o Tajá-bravo (que imita a Taioba perfeitamente mas é hiper-tóxica, inclusive após cozimento) e as Falsas Serralhas. **Sempre use vários guias com fotos ou prefira tirar a 1ª muda de viveiristas e vizinhos experientes.** Na dúvida ABSOLUTA, não coloque na panela!
    `
 ,
  empreendedorismo: {
    videoUrl: 'https://www.youtube-nocookie.com/embed/59ibU6f1Bl0', // Video sobre PANCs e Empreendedorismo
    texto: `
### Mato é Dinheiro: Fazendo a Horta Pagar as Contas

A agroecologia também deve gerar renda local! Em vez de só comer, você pode montar um pequeno negócio de impacto onde até o mato do quintal se transforma em valor.

![Feira PANC](/images/empreendedorismo_feira_v2.png)

#### 1. A Fábrica de Mudas de Ora-pro-nóbis
Pense nisso: um galhinho vira uma muda em 15 dias. Se você cortar 50 galhos do seu canteiro, os espetar em copinhos de plástico reciclados com terra adubada, mês que vem terá 50 mudas lindas.
* Vendendo cada muda a R$ 10 em feiras locais = R$ 500 de renda extra com LIXO orgânico e galhos!
* Não custa nada e as pessoas amam plantas prontas para o consumo.

#### 2. Kits PANC e Geleias "Nutella de Mato"
Você também pode agregar muito valor através de produtos processados que as pessoas não têm paciência de fazer:
* **Geleia de Capuchinha ou Hibisco:** Flores coloridas viram doces caríssimos em empórios, mas custam só açúcar pra fazer no fogão de casa!
* **Pão Verde de Serralha:** A galera fitness e vegana do bairro PAGA CARO por pães diferentes e orgânicos.
* **Picles de Capuchinha:** Aproveite até as sementes fazendo um conserva com vinagre — imitam alcaparras com um sabor único.

> [!TIP]
> **Marketing de Vizinhança**
> Crie um grupo de WhatsApp com sua rua. Ao invés de vender longe, troque mensagens avisando "Forneada de Pão de Ora-pro-nóbis saindo quente às 16h!". A demanda local sempre engole a produção. `
  },
  farmacia: {
    videoUrl: 'https://www.youtube-nocookie.com/embed/-uR4aUjLjAw', // Placeholder
    texto: `
### A Boticária Urbana: O Ouro Medicinal das Plantas

Em vez de correr à farmácia na primeira dor de barriga ou arranhão, repense: seu vaso tem a cura! A única regra é usar corretamente as concentrações e os métodos (chá, xarope, ou emplastro).

![Preparo de remédios](/images/farmacia_remedios_v2.png)

#### 1. A Diferença: Planta Fresca vs Planta Seca
Um erro clássico: a planta verde direto do pé tem MUITA ÁGUA. Para fazer um chá potente com planta verde, você precisa do **triplo** da quantidade em relacão à planta seca industrializada.
Para evitar cheiro de mato fraco no seu chá, esmague as folhas recém colhidas e deixe escaldar (não ferver!) com as formiguinhas d'água no fundo da chaleira (antes do ponto de fervura cega).

#### 2. Xarope Caseiro de Peixinho (Potência Pulmonar)
Tosse alérgica de criancinha às 2h da manhã? Levante, colha 10 folhas grandes de Peixinho-da-horta! Lave bem, pique os talos peludos.  
Numa tigela de barro, monte camadas de açúcar mascavo e folhas de peixinho amontoadas. Feche o pote e deixe no sereno (escuro/fresco) a noite.
No dia seguinte mágico, o açúcar vai "puxar" os expectorantes naturais e criar um caldo viscoso amarelo e doce. Dê 1 colher à criança antes de dormir. O peito limpa na hora.

#### 3. Emplastros Rápidos: S.O.S Pele
A planta não precisa ir só para o líquido!  
Ralou o joelho no asfalto? Criança caiu andando de bicicleta? No desespero sem álcool em gel em casa, busque a mágica das super-curativas (Dente-de-Leão / Capeba). 
* Macere 2 ou 3 folhas de Dente-de-Leão com pilão. Faça um emplastro apertando toda aquela papa verdinha contra a derme sangrante. Amarrar em volta. Expurga sujeira com sua seiva analgésica.

> [!CAUTION]
> Crendice não substitui Soro Antiofídico ou hospital e cirurgia! Não tente curar quadros sérios só na planta. A Farmácia Viva actua primariamente em quadros inflamatórios menores, resfriados e machucados domésticos diários! `
  } }
};

export const QUIZ_IDENTIFICACAO = [
  {
    pergunta: "Qual destas características é fundamental para identificar o Peixinho-da-horta?",
    opcoes: [
      "Folhas lisas e brilhantes",
      "Folhas aveludadas e cor prateada",
      "Espinhos grandes no caule",
      "Frutos vermelhos redondos"
    ],
    resposta: 1,
    explicacao: "O Peixinho-da-horta (Stachys byzantina) é facilmente reconhecido por suas folhas cobertas de pelos finos que dão uma textura aveludada e cor prateada."
  },
  {
    pergunta: "Sobre a Taioba, o que é VERDADEIRO para sua identificação segura?",
    opcoes: [
      "A folha tem um recorte que chega até o talo (formato de 'V')",
      "Pode ser consumida crua sem problemas",
      "Não possui talo, as folhas saem direto da terra",
      "As folhas são sempre pequenas e redondas"
    ],
    resposta: 0,
    explicacao: "A Taioba verdadeira tem o recorte da folha encontrando o talo. Se o recorte não encontra o talo, pode ser um 'Inhame-bravo', que é tóxico."
  },
  {
    pergunta: "A Ora-pro-nóbis (Pereskia aculeata) pertence a qual família botânica?",
    opcoes: [
      "Gramíneas",
      "Cactáceas (Cactos)",
      "Leguminosas",
      "Rosáceas"
    ],
    resposta: 1,
    explicacao: "Apesar de ter folhas, a Ora-pro-nóbis é um cacto! Por isso ela possui espinhos e é tão resistente à seca."
  },
  {
    pergunta: "Qual o principal risco de colher PANCs em calçadas muito movimentadas?",
    opcoes: [
      "A planta ser menos saborosa",
      "A planta crescer mais devagar",
      "Contaminação por metais pesados e poluição",
      "Não há risco nenhum"
    ],
    resposta: 2,
    explicacao: "Plantas em áreas urbanas poluídas podem absorver metais pesados dos escapamentos e sujeira da rua. Prefira colher em quintais ou áreas protegidas."
  },
  {
    pergunta: "O que significa a sigla PANC?",
    opcoes: [
      "Plantas Anuais Nativas do Cerrado",
      "Plantas Alimentícias Não Convencionais",
      "Plantas Agrícolas de Nutrição Concentrada",
      "Programa de Alimentação Natural e Consciente"
    ],
    resposta: 1,
    explicacao: "PANC significa Plantas Alimentícias Não Convencionais — plantas comestíveis que são ignoradas pela agricultura e comércio convencional, mas crescem ao nosso redor como 'mato'."
  },
  {
    pergunta: "A Serralha pode ser confundida com qual outra planta não comestível?",
    opcoes: [
      "Babosa (Aloe vera)",
      "Datura (Trombeteira) — tóxica",
      "Similares com folha recortada e flor amarela, como o Dente-de-Leão, mas ambas são comestíveis",
      "Comigo-ninguém-pode — muito venenosa"
    ],
    resposta: 2,
    explicacao: "A Serralha e o Dente-de-leão têm folhas recortadas e flores amarelas parecidas, mas ambas são comestíveis e seguras. O cuidado maior é não confundi-las com plantas de folhas recortadas tóxicas como a Cicuta."
  },
  {
    pergunta: "Qual dos sentidos é mais importante na identificação botânica de PANCs no campo?",
    opcoes: [
      "O paladar — provar um pedacinho antes de identificar",
      "A visão aliada ao olfato — forma, textura e cheiro são os guias primários",
      "A audição — plantas comestíveis fazem um som especial ao balançar",
      "Nenhum sentido ajuda, é preciso laboratório"
    ],
    resposta: 1,
    explicacao: "A visão (forma da folha, bordas, cor) e o olfato (amassar a folha e sentir o cheiro) são as ferramentas primárias do botanista de campo. Provar antes de identificar é perigoso!"
  },
  {
    pergunta: "Qual característica visual identifica a Beldroega (Portulaca oleracea)?",
    opcoes: [
      "Folhas grandes e espinosas como a palma",
      "Caule suculento avermelhado e folhas pequenas carnudas brilhantes",
      "Flores roxas grandes e frutos verdes",
      "Talo oco e folhas com pelos brancos"
    ],
    resposta: 1,
    explicacao: "A Beldroega é uma planta rasteira com caules suculentos frequentemente avermelhados e folhas pequenas, carnudas e brilhantes. Nasce em frestas e canteiros ensolarados."
  },
  {
    pergunta: "Por que o Jambu (Acmella oleracea) é fácil de identificar?",
    opcoes: [
      "Porque tem folhas enormes roxas",
      "Porque provoca formigamento e dormência na boca ao morder uma folha ou flor",
      "Porque exala cheiro forte de alho",
      "Porque suas raízes são vermelhas"
    ],
    resposta: 1,
    explicacao: "O Jambu contém espilantol, uma substância que causa formigamento e leve dormência na boca — sensação inconfundível. Esta propriedade anestésica é o seu 'cartão de visitas' botânico."
  },
  {
    pergunta: "Qual é a 'Regra de Ouro' da identificação segura de PANCs?",
    opcoes: [
      "Se tem espinho, pode comer",
      "Se um animal come, o humano também pode",
      "Na dúvida, NÃO COMA — pesquise antes",
      "Flores coloridas são sempre seguras"
    ],
    resposta: 2,
    explicacao: "A Regra de Ouro é simples: NA DÚVIDA, NÃO COMA. Animais têm metabolismos diferentes e podem ingerir plantas tóxicas para humanos. Sempre identifique 100% antes de consumir."
  }
];

export const FLASHCARDS_IDENTIFICACAO = [
  {
    id: 'f1',
    frenteUrl: '/images/taioba.jpg',
    versoTitulo: 'Taioba (Xanthosoma sagittifolium)',
    versoDescricao: 'Reconheça: folha em formato de orelha de elefante com recorte que ENCONTRA o talo (formato "V"). Se o recorte não alcança o talo, pode ser Inhame-bravo — tóxico! Sempre cozinhe: cristais de oxalato de cálcio na folha crua irritam gravemente a garganta. 2 minutos de fervura os elimina. Rica em ferro e vitamina A — mais que cenoura e espinafre!'
  },
  {
    id: 'f2',
    frenteUrl: '/images/serralha.jpg',
    versoTitulo: 'Serralha (Sonchus oleraceus)',
    versoDescricao: 'Reconheça: folhas com bordas serrilhadas (como uma serra), talo que solta seiva branca ao quebrar, flores amarelas pequenas parecidas com dente-de-leão. Cresce em calçadas e jardins o ano todo. Colha ANTES de florescer — após a flor, fica muito amarga. Refogue com alho ou use em sucos detox. Limpa o fígado e é rica em vitaminas A, D, E e C.'
  },
  {
    id: 'f3',
    frenteUrl: '/images/peixinho.jpg',
    versoTitulo: 'Peixinho-da-horta (Stachys byzantina)',
    versoDescricao: 'Reconheça: folhas cobertas de pelos finos e brancos — toque aveludado e cor prateada inconfundíveis. Parece pelúcia! Em climas quentes raramente floresce. Segredo do preparo: NUNCA molhe as folhas ao regar (os pelos acumulam água e apodrecem). Empane em massa leve de cerveja e frite — o sabor e textura de peixe frito são surpreendentes. Também faz xarope expectorante poderoso com açúcar mascavo.'
  },
  {
    id: 'f4',
    frenteUrl: '/images/ora-pro-nobis.jpg',
    versoTitulo: 'Ora-pro-nóbis (Pereskia aculeata)',
    versoDescricao: 'Reconheça: é um CACTO com folhas! Caules mais velhos têm espinhos afiados; as ponteiras novas são macias. Folhas brilhantes, ovais e suculentas. A "Carne dos Pobres" de Minas Gerais contém 25% de proteína na folha seca — mais que ovo! Multiplica-se facilmente por estaquia. Fácil de virar cerca-viva produtiva. Comestível crua em saladas ou refogada rapidamente com alho.'
  },
  {
    id: 'f5',
    frenteUrl: '/images/beldroega.jpg',
    versoTitulo: 'Beldroega (Portulaca oleracea)',
    versoDescricao: 'Reconheça: planta rasteira, caules suculentos frequentemente avermelhados, folhas pequenas carnudas e brilhantes. Nasce espontânea em frestas e canteiros. A planta terrestre com MAIS ômega-3 do planeta! Coma CRUA em saladas para preservar o ômega-3 (o calor destrói). Se encontrar no quintal, não arranque — é ouro verde. Pronta para colher em apenas 25-30 dias!'
  },
  {
    id: 'f6',
    frenteUrl: '/images/panc_jambu.png',
    versoTitulo: 'Jambu (Acmella oleracea)',
    versoDescricao: 'Reconheça: planta rasteira com flores amarelas e vermelhas. O teste infalível: morda uma folha ou flor — o formigamento e dormência na língua são imediatos e inconfundíveis! Contém espilantol, anestésico vegetal usado há séculos na Amazônia contra dor de dente. Essencial no tacacá e pato no tucupi do norte. Também estimula a salivação e o sistema imunológico.'
  }
];

export const FLASHCARDS_CULTIVO = [
  {
    id: 'fc1',
    frenteUrl: '/images/cultivo_plantio_v2.png',
    versoTitulo: 'Estaquia — Multiplicação de Graça',
    versoDescricao: 'Técnica: corte galhos saudáveis de 20-30cm, retire as folhas da metade inferior, mergulhe 2min em água oxigenada diluída (opcional, evita fungo) e fincque 2/3 na terra úmida e afofada. Em 10-20 dias aparecem raízes brancas. Funciona para: Ora-pro-nóbis, Capeba, Trapoeraba, Bertalha. Custo: R$0. Pode gerar dezenas de mudas de um único galho para vender ou doar!'
  },
  {
    id: 'fc2',
    frenteUrl: '/images/cultivo_solo_v2.png',
    versoTitulo: 'Cobertura Morta — O Cobertor da Terra',
    versoDescricao: 'O que é: camada de 5-10cm de folhas secas, palha, papelão ou bagaço de cana sobre o solo da horta. Por que usar: reduz evaporação em até 70%, elimina ervas daninhas por bloqueio de luz, regula a temperatura do solo, e vira adubo rico ao se decompor (minhocas adoram!). Use qualquer material orgânico seco disponível — nem precisa comprar. Renovar a cada 2-3 meses.'
  },
  {
    id: 'fc3',
    frenteUrl: '/images/cultivo_solo_v2.png',
    versoTitulo: 'Compostagem — O Adubo Vivo',
    versoDescricao: 'Como fazer: alternce camadas de material "verde" (restos de comida, borra de café, cascas) com material "marrom" (folhas secas, papelão). Mantenha úmido e revolva a cada semana. Em 60-90 dias vira húmus escuro e rico — o melhor adubo do mundo. Proibido: carne, gordura, fezes de animal doméstico, cítricos em excesso. 1 balde de composto enriquece 4 vasos de 20L. É o ciclo fechado da agroecologia!'
  },
  {
    id: 'fc4',
    frenteUrl: '/images/cultivo_plantio_v2.png',
    versoTitulo: 'Plantio Associado — A Turma da Horta',
    versoDescricao: 'Estratégia: combinar plantas que se beneficiam mutuamente. Exemplos clássicos: Capuchinha + Tomate (a capuchinha atrai pulgões para si, protegendo o tomate); Alecrim + qualquer folhosa (o aroma repele insetos); Beldroega + Feijão (cobertura viva que mantém umidade). Evite: plantar duas "competidoras pesadas" lado a lado (ex: duas PANCs que disputam o mesmo nutriente). A diversidade é a força da horta!'
  },
  {
    id: 'fc5',
    frenteUrl: '/images/cultivo_solo_v2.png',
    versoTitulo: 'Regas Inteligentes',
    versoDescricao: 'O maior erro é regar as folhas. Plantas como o Peixinho-da-horta apodrecem se suas folhas ficarem molhadas! Sempre mire no solo, perto da raiz. Melhor horário: início da manhã ou fim de tarde, quando o sol está fraco (evita evaporação e choque térmico). PANCs nativas, por serem rústicas, precisam de muito menos água que as verduras de mercado.'
  }
];

export const FLASHCARDS_GASTRONOMIA = [
  {
    id: 'fg1',
    frenteUrl: '/images/taioba.jpg',
    versoTitulo: 'O Branqueamento — Técnica Essencial',
    versoDescricao: 'Quando usar: Taioba, Bertalha, Azedinha (em grandes quantidades) — plantas ricas em oxalato de cálcio. Como fazer: 1) Ferva água abundante; 2) Mergulhe as folhas por EXATAMENTE 2 minutos; 3) Transfira IMEDIATAMENTE para tigela com água gelada e gelo (choque térmico); 4) Esprema e use. O calor desfaz os cristais irritantes. O choque mantém a cor verde-viva e para o cozimento. Não pule o choque térmico — sem ele a folha escurece e amolece.'
  },
  {
    id: 'fg2',
    frenteUrl: '/images/receita_sucoverde_ora.png',
    versoTitulo: 'Sucos Verdes PANC — Máximo Nutrição',
    versoDescricao: 'Base ideal: 1 maçã (doçura) + suco de limão + 200ml água de coco. PANCs para bater cruas: Beldroega (ômega-3 se perde no calor — DEVE ser crua), Ora-pro-nóbis (proteínas e ferro), Capuchinha (vitamina C e picância suave). NUNCA bata crua: Taioba, Bertalha (exigem fervura). Segredo: bata os sólidos primeiro com pouca água, depois complete. Beba imediatamente — vitaminas oxidam em 15min após bater.'
  },
  {
    id: 'fg3',
    frenteUrl: '/images/gastronomia_prato_v2.png',
    versoTitulo: 'Substituições Diretas na Cozinha',
    versoDescricao: 'Guia rápido de substituição: Espinafre → Bertalha (no verão) ou Ora-pro-nóbis (o ano todo). Limão → Azedinha (mesma acidez, mais suave). Rúcula → Serralha ou Almeirão-roxo (amargor parecido). Alcaparra → Sementes verdes de Capuchinha em conserva de vinagre. Agrião → Trapoeraba (textura crocante similar). Flores decorativas comestíveis → Capuchinha, Begônia, Beijinho. Use como a base: refogar com alho+azeite 2 minutos em fogo alto funciona para 80% das PANCs folhosas.'
  },
  {
    id: 'fg4',
    frenteUrl: '/images/gastronomia_prato_v2.png',
    versoTitulo: 'Flores Comestíveis — Arte e Sabor',
    versoDescricao: 'PANCs florais e seus sabores: Capuchinha (laranja/vermelha) = picante, sabor de rabanete. Begônia = ácido, substitui limão em saladas. Beijinho = neutro/suave, ideal para decoração de sobremesas. Lírio-amarelo (botão fechado) = levemente proteico, frite ou refogue. Como cristalizar: pincele com clara levemente batida → polvilhe açúcar fino → seque em papel por 24h. Validade: 2 semanas em pote fechado. Sempre colha flores de manhã, recém-abertas.'
  }
];

export const FLASHCARDS_SEGURANCA = [
  {
    id: 'fs1',
    frenteUrl: '/images/identificacao-botanica.png',
    versoTitulo: 'A Regra de Ouro — Locais Seguros vs. Perigosos',
    versoDescricao: 'NUNCA colete em: avenidas movimentadas (metais pesados dos escapamentos), locais com urina/fezes de animais (Leptospira, Toxocara), terrenos com histórico de agrotóxico, perto de lixões. SEGURO: quintais orgânicos particulares, hortas comunitárias conhecidas, praças limpas afastadas do trânsito. Regra de ouro: SE NA DÚVIDA, NÃO COMA — e identifique 100% antes de qualquer consumo!'
  },
  {
    id: 'fs2',
    frenteUrl: '/images/taioba.jpg',
    versoTitulo: 'Oxalato de Cálcio — O Inimigo Invisível',
    versoDescricao: 'O que é: cristais microscópicos em forma de agulha presentes em Taioba, Bertalha e Inhame. O que causa: ardência e coceira intensa na garganta, dificuldade de engolir, em casos graves edema. Como eliminar: fervura a 100°C por 2 MINUTOS COMPLETOS elimina 95% dos cristais. Choque térmico para o cozimento. Plantas com oxalato NUNCA devem ser consumidas cruas. Se sentir ardência na garganta após ingerir folha: beba água, busque ajuda se piorar.'
  },
  {
    id: 'fs3',
    frenteUrl: '/images/seguranca_alerta_v2.png',
    versoTitulo: 'Teste do Pulso — Seu Escudo contra Alergias',
    versoDescricao: 'Protocolo completo para PANC nova: 1) Esfregue pedaço pequeno cru no pulso interno; 2) Aguarde 15 minutos (vermelhidão = alergia, pare); 3) Se ok, mastigue e cuspa um pedacinho minúsculo; 4) Aguarde 30 min; 5) Se nenhuma reação, coma pequena quantidade na refeição; 6) Aguarde 24h antes de comer em quantidade normal. Grupos de atenção especial: gestantes, crianças pequenas, pessoas com doenças renais (oxalatos) e quem usa anticoagulantes (interação com vitamina K de folhosas).'
  },
  {
    id: 'fs4',
    frenteUrl: '/images/seguranca_alerta_v2.png',
    versoTitulo: 'Metais Pesados — Absorção Silenciosa',
    versoDescricao: 'Como funciona: raízes e folhas absorvem chumbo, cádmio e arsênico do solo contaminado — invisíveis e inodoros. Acumulam-se no corpo ao longo do tempo causando danos neurológicos e renais. Zonas de risco: raio de 50m de avenidas com tráfego intenso, antigas áreas industriais, terrenos com histórico de pintura ou descarte de baterias. Solução: lave em água corrente abundante, descarte as primeiras lavagens, prefira sempre locais com solo sabidamente limpo. Raízes absorvem mais que folhas.'
  }
];



export const QUIZ_CULTIVO = [
  {
    pergunta: "Qual a principal vantagem de plantar PANCs em relação às hortaliças convencionais?",
    opcoes: [
      "Elas crescem mais rápido em qualquer clima do mundo",
      "São mais rústicas, exigem menos água e insumos",
      "Não precisam de terra para crescer",
      "As sementes são vendidas em todos os supermercados"
    ],
    resposta: 1,
    explicacao: "As PANCs são plantas rústicas e muitas vezes espontâneas, perfeitamente adaptadas ao clima local, exigindo menos cuidados, água e adubação orgânica."
  },
  {
    pergunta: "A Taioba precisa de qual tipo de ambiente para se desenvolver bem?",
    opcoes: [
      "Sol pleno o dia todo e solo seco",
      "Muita sombra e solo arenoso",
      "Sombra parcial e solo úmido, rico em matéria orgânica",
      "Solo encharcado, igual ao arroz"
    ],
    resposta: 2,
    explicacao: "A Taioba gosta de solos ricos, úmidos, mas bem drenados, desenvolvendo-se super bem sob a meia-sombra de outras plantas maiores."
  },
  {
    pergunta: "Como a maioria das PANCs rústicas, como a Ora-pro-nóbis, pode ser multiplicada?",
    opcoes: [
      "Apenas por sementes compradas",
      "Por estaquia (plantio de pedaços do caule/galhos)",
      "Por enxertia com cactos de floricultura",
      "Somente por mudas de laboratório"
    ],
    resposta: 1,
    explicacao: "Muitas PANCs como a Ora-pro-nóbis pegam facilmente se você enterrar um galho (estaca) saudável na terra rica em matéria orgânica."
  },
  {
    pergunta: "Por que manter o solo coberto com folhas secas é uma técnica agroecológica recomendada?",
    opcoes: [
      "Para esconder a sujeira da horta",
      "Para manter a umidade, proteger os microrganismos e evitar ervas daninhas",
      "Para aquecer a terra no verão",
      "Apenas para melhorar o visual"
    ],
    resposta: 1,
    explicacao: "A cobertura morta (folhas secas, palha) funciona como um cobertor térmico e úmido que protege a vida do solo e nutre a terra ao se decompor."
  },
  {
    pergunta: "O que é 'compostagem domiciliar' e para que serve na horta de PANCs?",
    opcoes: [
      "Comprar adubo químico em saquinhos na loja",
      "Transformar restos orgânicos (cascas, borra de café, folhas) em adubo natural rico",
      "Misturar areia com cal para melhorar o solo",
      "Plantar em vasos de isopor para reciclar material"
    ],
    resposta: 1,
    explicacao: "A compostagem transforma restos de cozinha e jardim em húmus — o adubo mais rico e barato que existe. É a base da agroecologia urbana: fechar o ciclo de nutrientes sem gastar nada."
  },
  {
    pergunta: "Qual é a técnica certa para colher folhas de uma PANC sem matar a planta?",
    opcoes: [
      "Arrancar a planta toda e replantá-la depois",
      "Cortar apenas as folhas externas e mais velhas, mantendo a roseta central intacta",
      "Cortar o caule principal na base",
      "Colher todas as folhas de uma vez e esperar rebrotar"
    ],
    resposta: 1,
    explicacao: "A colheita correta é sempre pelas folhas externas mais antigas. O centro (roseta ou broto apical) é o motor de crescimento da planta. Preservá-lo garante produção contínua por meses."
  },
  {
    pergunta: "Por que a Capuchinha produz mais flores em solo POBRE?",
    opcoes: [
      "Porque ela é uma cactácea que ama areia",
      "Porque em solo rico ela gasta energia fazendo muita folhagem e 'esquece' de florescer",
      "Porque solos ricos têm fungos que matam suas flores",
      "Não é verdade — ela ama solo rico como qualquer planta"
    ],
    resposta: 1,
    explicacao: "A Capuchinha em solo muito rico investe energia em folhas e não em flores. Solo pobre a 'estresa' levemente, estimulando a reprodução via floração abundante — exatamente o que queremos!"
  },
  {
    pergunta: "Qual PANC é ideal para quem tem apenas um vaso pequeno na varanda com sol de manhã?",
    opcoes: [
      "Mandioca-mansa — rústica e produtiva",
      "Gueroba — palmeira que não exige espaço",
      "Beldroega ou Azedinha — pequenas, rápidas e se adaptam bem a vasos",
      "Taioba — cresce em qualquer lugar"
    ],
    resposta: 2,
    explicacao: "A Beldroega e a Azedinha são perfeitas para espaços pequenos: crescem rápido (30-45 dias), são compactas, produzem bem em vasos e podem ser cultivadas praticamente o ano todo."
  },
  {
    pergunta: "Qual é a melhor época para regar a horta de PANCs para evitar evaporação e fungos?",
    opcoes: [
      "Ao meio-dia, quando o sol está forte e aquece a água",
      "Às 17h em diante ou de manhã cedo — nunca ao sol forte",
      "À noite, pois a planta dorme e absorve mais",
      "Não importa o horário, só a quantidade"
    ],
    resposta: 1,
    explicacao: "Regar no calor do dia causa evaporação rápida (a planta não aproveita) e pode queimar folhas molhadas. Regar à noite com folhas molhadas favorece fungos. O ideal é manhã cedo ou fim da tarde."
  },
  {
    pergunta: "O que são 'plantas companheiras' no contexto da agroecologia?",
    opcoes: [
      "Plantas que crescem próximas por acidente e competem pelos nutrientes",
      "Espécies que convivem e se beneficiam mutuamente, repelindo pragas ou atraindo polinizadores",
      "Plantas importadas que crescem junto com as nativas",
      "Qualquer planta que cresce ao lado de outra"
    ],
    resposta: 1,
    explicacao: "Plantas companheiras são combinações estratégicas. A Capuchinha, por exemplo, atrai pulgões para si, protegendo os tomates. O Alecrim repele muitos insetos. Esta 'conversa' entre plantas é a base do plantio associado."
  }
];

export const QUIZ_GASTRONOMIA = [
  {
    pergunta: "O que é o processo de 'branqueamento' necessário para algumas PANCs como a Taioba?",
    opcoes: [
      "Deixar de molho na água com cloro",
      "Ferver rapidamente em água e depois mergulhar em água gelada",
      "Secar a planta ao sol antes de comer",
      "Bater no liquidificador com leite"
    ],
    resposta: 1,
    explicacao: "O branqueamento (fervura rápida) ajuda a neutralizar fatores antinutricionais, como o oxalato de cálcio presente na Taioba, tornando-a segura para o consumo."
  },
  {
    pergunta: "A Ora-pro-nóbis é conhecida popularmente como 'Carne dos Pobres' por causa de qual nutriente?",
    opcoes: [
      "Gorduras ômega 3",
      "Alta concentração de proteínas",
      "Vitamina C",
      "Carboidratos complexos"
    ],
    resposta: 1,
    explicacao: "Ela possui cerca de 25% de proteína na folha seca, sendo uma excelente complementação nutricional para dietas veganas ou de baixo custo."
  },
  {
    pergunta: "Qual destas PANCs é famosa por ser empanada e frita servindo como petisco?",
    opcoes: [
      "Serralha",
      "Beldroega",
      "Peixinho-da-horta",
      "Caruru"
    ],
    resposta: 2,
    explicacao: "O Peixinho-da-horta, quando empanado e frito, adquire uma textura e um sabor que lembram muito peixe frito, sendo um sucesso garantido."
  },
  {
    pergunta: "Você encontrou Beldroegas na sua horta. Qual a melhor maneira de consumir para aproveitar seu Ômega 3?",
    opcoes: [
      "Cozinhando por 2 horas",
      "Assando no forno até torrar",
      "Crua em saladas ou em sucos verdes",
      "Sempre frita em óleo quente"
    ],
    resposta: 2,
    explicacao: "A Beldroega pode ser consumida crua e essa é a melhor forma de preservar suas altas taxas de Ômega 3 e vitaminas sensíveis ao calor."
  },
  {
    pergunta: "Qual parte da Capuchinha NÃO é comestível?",
    opcoes: [
      "As flores",
      "As folhas",
      "As sementes imaturas (picles)",
      "Todas as partes são comestíveis — flores, folhas e sementes"
    ],
    resposta: 3,
    explicacao: "A Capuchinha é uma das PANCs mais completas: flores, folhas e sementes imaturas (usadas como alcaparra/picles) são todas comestíveis e deliciosas. As flores têm sabor picante que surpreende!"
  },
  {
    pergunta: "O que acontece na boca ao comer Jambu?",
    opcoes: [
      "Ardência intensa como pimenta",
      "Formigamento e dormência anestésica temporária",
      "Sabor doce e ácido ao mesmo tempo",
      "Nenhuma sensação especial"
    ],
    resposta: 1,
    explicacao: "O Jambu contém espilantol, um anestésico vegetal natural. A sensação de formigamento e dormência na língua é inconfundível e apreciada na culinária nortista brasileira (tacacá, pato no tucupi)."
  },
  {
    pergunta: "Qual PANC pode substituir o limão em uma receita graças ao seu sabor ácido natural?",
    opcoes: [
      "Ora-pro-nóbis",
      "Taioba",
      "Azedinha (Rumex acetosa)",
      "Serralha"
    ],
    resposta: 2,
    explicacao: "A Azedinha possui ácido oxálico e ascórbico que criam um sabor cítrico idêntico ao limão. É usada em saladas e molhos como substituta natural do limão — com a vantagem de crescer no quintal!"
  },
  {
    pergunta: "Como incorporar Ora-pro-nóbis ao pão caseiro para enriquecer com proteínas?",
    opcoes: [
      "Colocar as folhas cruas por cima após assar",
      "Bater as folhas no liquidificador com a água da receita e adicionar à massa",
      "Secar e ralar as folhas e polvilhar por cima como farinha de tempero",
      "Não funciona — a proteína some no calor do forno"
    ],
    resposta: 1,
    explicacao: "Bater as folhas de Ora-pro-nóbis com a água da receita e usar na massa é a técnica clássica. O pão fica verde, nutritivo e a proteína vegetal é parcialmente preservada mesmo no forno."
  },
  {
    pergunta: "Qual PANC é o melhor substituto do espinafre no VERÃO, quando o espinafre não aguenta o calor?",
    opcoes: [
      "Beldroega",
      "Bertalha (Basella alba)",
      "Capuchinha",
      "Dente-de-leão"
    ],
    resposta: 1,
    explicacao: "A Bertalha é chamada de 'o espinafre do verão'. Prospera no calor intenso, tem gosto e textura semelhantes, e ainda tem bônus: a mucilagem das folhas engrossa caldos e sopas naturalmente."
  },
  {
    pergunta: "Qual é a técnica correta para fazer um pesto de PANC (como dente-de-leão ou serralha) menos amargo?",
    opcoes: [
      "Ferver as folhas por 30 minutos antes de processar",
      "Branquear as folhas em água fervente por 1-2 minutos para suavizar o amargor",
      "Adicionar muito açúcar para contrabalancear",
      "Não há como reduzir o amargor"
    ],
    resposta: 1,
    explicacao: "O branqueamento rápido (1-2 minutos em água fervente + água gelada) reduz significativamente o amargor das folhas sem destruir todos os nutrientes. Perfeito para pestos e recheios onde o amargor intenso seria excessivo."
  }
];

export const QUIZ_SEGURANCA = [
  {
    pergunta: "Por que você NÃO DEVE colher PANCs nas calçadas de uma avenida movimentada?",
    opcoes: [
      "Porque as pessoas vão rir de você",
      "Porque as plantas de calçada não têm gosto",
      "Plantas absorvem metais pesados (chumbo) do escapamento dos carros e sujeira da rua",
      "Pois ali só nascem espécies que dão azar"
    ],
    resposta: 2,
    explicacao: "Plantas urbanas sofrem com a poluição pesada. Metais tóxicos do trânsito acumulam-se no solo e vão direto para as folhas, causando intoxicação a longo prazo se consumidos."
  },
  {
    pergunta: "O que é o Teste de Sensibilidade (ou Teste do Pulso)?",
    opcoes: [
      "Tomar o pulso para ver se o coração aguenta a comida",
      "Esfregar um pedaço da planta na pele do pulso e esperar 15 min para checar alergias",
      "Tatear a planta para ver se ela arranha o pulso",
      "Cozinhar a planta junto com o seu pulso"
    ],
    resposta: 1,
    explicacao: "Antes de comer qualquer mato comestível pela primeira vez, sempre faça um teste de contato. Se a pele do pulso reagir, seu estômago também irá!"
  },
  {
    pergunta: "O que a Taioba possui que exige a FERVURA OBRIGATÓRIA (Branqueamento)?",
    opcoes: [
      "Espinhos venenosos invisíveis",
      "Altas taxas de chumbo e ferro doce",
      "Cristais afiados de Oxalato de Cálcio que rasgam e irritam severamente a garganta",
      "Gosto de peixe cru"
    ],
    resposta: 2,
    explicacao: "O oxalato de cálcio atua como agulhas microscópicas na garganta. Fervê-las em água borbulhante por cerca de 2 minutos derrete esses cristais completamente."
  },
  {
    pergunta: "Por que NÃO se deve colher PANCs em áreas onde cachorros passeiam frequentemente?",
    opcoes: [
      "Os cachorros comem as plantas e não sobra nada",
      "A urina e fezes de animais contaminam o solo com bactérias e parasitas como Toxocara",
      "Os cachorros ficam com raiva se alguém colher 'comida deles'",
      "Não há problema algum — urina é natural"
    ],
    resposta: 1,
    explicacao: "A urina e fezes de animais contaminam o solo com patógenos como bactérias, parasitas (Toxocara, Leptospira) e vírus. Mesmo lavando bem, plantas baixas podem ter absorvido contaminantes pelo solo."
  },
  {
    pergunta: "Qual é a sequência CORRETA de segurança antes de consumir uma PANC desconhecida pela primeira vez?",
    opcoes: [
      "Provar → identificar → pesquisar → comer bastante",
      "Identificar 100% → fazer Teste do Pulso → esperar 15 min → provar pequena quantidade → esperar 24h",
      "Perguntar ao vizinho → comer → ver se passa mal",
      "Fotografar → postar nas redes → esperar alguém identificar → comer"
    ],
    resposta: 1,
    explicacao: "A sequência correta é: 1) Identificar com CERTEZA; 2) Fazer o Teste do Pulso (15 min); 3) Provar uma quantidade mínima; 4) Aguardar 24h antes de consumir em quantidade. Nunca pule etapas!"
  },
  {
    pergunta: "O que significa uma planta ter toxicidade 'Exige Fervura' no guia de PANCs?",
    opcoes: [
      "A planta é venenosa e não pode ser consumida de jeito nenhum",
      "A planta é segura crua mas o gosto melhora com cozimento",
      "A planta possui compostos que são neutralizados pelo calor — comer crua causa irritação ou intoxicação",
      "A planta precisa ser fervida por 4 horas para ser segura"
    ],
    resposta: 2,
    explicacao: "'Exige Fervura' significa que a planta contém substâncias (como oxalatos ou glicosídeos) que são deativadas pelo calor. Fervura rápida de 2-5 minutos é geralmente suficiente, mas consumir crua pode causar problemas."
  },
  {
    pergunta: "Se alguém sentir coceira intensa na garganta após comer uma folha verde desconhecida, o que fazer?",
    opcoes: [
      "Tomar água gelada e continuar comendo para 'acostumar'",
      "Parar imediatamente, tomar bastante água, e se piorar procurar atendimento médico urgente",
      "Engolir rápido para passar pela garganta mais depressa",
      "É normal — todas as plantas causam coceira no início"
    ],
    resposta: 1,
    explicacao: "Coceira ou ardência na garganta após ingestão de planta desconhecida é sinal de alerta! Pode ser oxalato de cálcio (Taioba crua) ou planta tóxica. Pare imediatamente, hidrate-se e busque ajuda médica se os sintomas persistirem ou piorarem."
  },
  {
    pergunta: "Por que NÃO se deve confiar que 'se o pássaro come, o humano também pode'?",
    opcoes: [
      "Pássaros são menos inteligentes que humanos",
      "Aves e mamíferos têm metabolismos diferentes — muitas plantas tóxicas para humanos são inofensivas para aves",
      "Os pássaros também morrem comendo berries venenosas",
      "É uma crença válida e confiável na identificação botânica"
    ],
    resposta: 1,
    explicacao: "Aves possuem enzimas hepáticas e sistemas digestivos radicalmente diferentes. Bagas de Solanáceas (como a jurubeba) são seguras para pássaros mas tóxicas para humanos. NUNCA use animais como 'teste de segurança'."
  },
  {
    pergunta: "Qual é o tempo mínimo recomendado de branqueamento para a Taioba antes do consumo?",
    opcoes: [
      "30 segundos em água morna",
      "2 minutos em água fervente vigorosa, seguido de água gelada",
      "15 minutos em fogo baixo",
      "Não precisa de branqueamento — apenas lavar bem"
    ],
    resposta: 1,
    explicacao: "O branqueamento da Taioba requer água em ebulição vigorosa (100°C) por pelo menos 2 minutos para desfazer os cristais de oxalato. A água gelada logo após ('choque térmico') para o cozimento e mantém a cor verde viva."
  },
  {
    pergunta: "Em qual situação é SEGURO colher PANCs em área urbana?",
    opcoes: [
      "Em qualquer calçada, desde que lave bem as folhas",
      "Em praças e jardins municipais que usam agrotóxicos regulamente",
      "Em quintais particulares orgânicos, hortas comunitárias ou área afastada de tráfego e animais",
      "Perto de lixões e terrenos abandonados — ali a terra é fértil"
    ],
    resposta: 2,
    explicacao: "O local ideal de coleta é quintais particulares sem agrotóxico, hortas comunitárias certificadas, ou áreas verdes distantes de tráfego intenso e circulação de animais. O histórico do solo é tão importante quanto a planta em si."
  }
];


export const HISTORIAS: Historia[] = [
  {
    id: '1',
    bairro: 'Éden',
    autor: 'Dona Maria',
    titulo: 'A Ora-pro-nóbis da Sorte',
    resumo: 'Como uma cerca viva de Ora-pro-nóbis virou a principal fonte de proteína e renda da minha família.'
  },
  {
    id: '2',
    bairro: 'Vitoria Régia',
    autor: 'Seu Zé',
    titulo: 'Beldroega não é Mato',
    resumo: 'O dia em que descobri que o "matinho" que eu arrancava era uma das plantas mais ricas em Ômega 3.'
  }
];

export const PANCS_CATALOGO = [
  {
    id: 'ora-pro-nobis',
    nome: 'Ora-pro-nóbis',
    cientifico: 'Pereskia aculeata',
    beneficio: 'Rica em proteínas (25%) e ferro. Ótima para anemia.',
    uso: 'Folhas em refogados, omeletes, pães e sucos verdes.',
    cultivo: 'Plante por estacas (galhos de 20-30cm) em solo rico em matéria orgânica. Enterre 2/3 do galho e mantenha úmido por 2 semanas. Sol pleno, regas 2x/semana após pegar. Cresce como cerca-viva e produz em 3-4 meses. Colha as folhas jovens sem arrancar o galho. Adube com composto a cada 60 dias.',
    comoPlantarDetalhado: 'SOLO: Misture 3 partes de terra com 1 de composto e 1 de areia. | PLANTIO: Corte galhos saudáveis de 20-30cm, retire as folhas da metade inferior e enterre 2/3 em solo úmido. | REGA: Diária nas 2 primeiras semanas, depois 2x por semana. | COLHEITA: A partir de 90 dias. Retire só as folhas jovens das pontas. | ERRO COMUM: Regar demais após enraizada — ela é um cacto e apodrece! | DICA DE OURO: Faça uma cerca-viva com ela: além de bonita, dá comida o ano todo.',
    companheiras: 'Taioba, Feijão-de-corda, Banana',
    pragas: 'Cochonilha (use calda de sabão de coco)',
    epocaIdeal: 'Set-Fev (meses quentes)',
    nutricional: 'Considerada a "Carne dos Pobres", suas folhas secas contêm incríveis 25% de proteína de alta qualidade, além de altos níveis de Ferro, Cálcio, Magnésio, Manganês e Vitamina C. As folhas frescas são mucilaginosas (baba parecida com a do quiabo), atuando profundamente na saúde intestinal e fornecendo fibras excepcionais.',
    medicinal: 'Na medicina popular, o chá de suas folhas é usado como anti-inflamatório, cicatrizante e para alívio de úlceras gástricas, além de tratar quadros fortes de anemia pela altíssima biodisponibilidade do ferro.',
    cor: 'bg-emerald-100',
    imagem: '/images/ora-pro-nobis.jpg',
    espaco: 'Quintal',
    luz: 'Sol Pleno',
    tempoColheita: 'Longo',
    dificuldade: 'Fácil',
    rega: 1,
    mesesPlantio: [9, 10, 11, 12, 1, 2],
    toxicidade: 'cru_seguro',
    categoria: 'folhosa',
  },
  {
    id: 'peixinho',
    nome: 'Peixinho-da-horta',
    cientifico: 'Stachys byzantina',
    beneficio: 'Ação expectorante e calmante para a tosse.',
    uso: 'Empanado e frito (tem gosto de peixe!), ou em chás quentes.',
    cultivo: 'Plante por divisão de touceira ou mudas em solo bem drenado. Prefere clima ameno (inverno paulista). Evite molhar diretamente as folhas aveludadas. Colha as folhas maiores da base após 60 dias.',
    comoPlantarDetalhado: 'SOLO: Drenagem é tudo! Use 2 partes terra, 1 areia grossa, 1 composto. Faça furos extras no vaso. | PLANTIO: Plante mudas separando touceiras. Espaçamento de 20cm. | REGA: Regue o solo, NUNCA as folhas (os pelos acumulam água e apodrecem). 2-3x por semana. | COLHEITA: 60 dias. Retire as folhas mais externas e grandes. | ERRO COMUM: Molhar as folhas aveludadas — causa fungo e apodrece a planta. | DICA DE OURO: Ideal para vaso na varanda que pega sol de manhã. Empane e frite — vicia!',
    companheiras: 'Alecrim, Tomilho, Lavanda',
    pragas: 'Fungos (evite molhar as folhas, use canela em pó no solo)',
    epocaIdeal: 'Mar-Ago (meses frios)',
    nutricional: 'Apesar de popular por ser consumido frito como petisco, o peixinho-da-horta fornece bons níveis de fibras alimentares e minerais essenciais. É fonte de Potássio e Cálcio, e seu consumo como alimento ajuda a variar o cardápio com baixa densidade calórica.',
    medicinal: 'Tradicionalmente usado como chá para aliviar irritações na garganta, tosse seca e asma (ação béquica e biliar). Possui comprovada ação antibacteriana e expectorante natural graças aos seus óleos essenciais.',
    cor: 'bg-blue-100',
    imagem: '/images/peixinho.jpg',
    espaco: 'Vaso',
    luz: 'Meia Sombra',
    tempoColheita: 'Rápido',
    dificuldade: 'Médio',
    rega: 2,
    mesesPlantio: [3, 4, 5, 6, 7, 8],
    toxicidade: 'cru_seguro',
    categoria: 'folhosa'
  },
  {
    id: 'beldroega',
    nome: 'Beldroega',
    cientifico: 'Portulaca oleracea',
    beneficio: 'Uma das maiores fontes vegetais de Ômega 3.',
    uso: 'Saladas cruas, sopas e sucos.',
    cultivo: 'Nasce espontânea em solos férteis e ensolarados. Se encontrar no quintal, não arranque! Para plantar, espalhe sementes por cima da terra e não enterre. Muito sol e regas leves. Colha em 30 dias.',
    comoPlantarDetalhado: 'SOLO: Qualquer terra fértil serve. Ela ama sol direto. | PLANTIO: Espalhe as sementinhas POR CIMA da terra e pressione levemente. Não enterre! Elas precisam de luz para germinar. | REGA: Leve, 1x ao dia. Solo úmido, nunca encharcado. | COLHEITA: 25-30 dias! Uma das mais rápidas. Corte os ramos tenros inteiros. | ERRO COMUM: Arrancar do quintal achando que é mato — ela é a planta terrestre com mais Ômega-3 do planeta! | DICA DE OURO: Coma CRUA em saladas para aproveitar o Ômega-3 (o calor destrói).',
    companheiras: 'Tomate, Alface, Cenoura',
    pragas: 'Raramente atacada (planta extremamente rústica)',
    epocaIdeal: 'O ano todo',
    nutricional: 'Verdadeiro superalimento: é a planta terrestre que mais possui Ácido Alfa-Linolênico (Ômega-3), fundamental para a saúde cardiovascular e mental. Contém Vitamina A fortíssima (betacaroteno), Vitamina C, complexo B e minerais como Magnésio e Potássio.',
    medicinal: 'O suco das folhas mastigadas ou em emplastro é usado contra queimaduras e picadas de inseto. Consumida internamente, atua como diurético, vermífugo e anti-inflamatório, combatendo inflamações urinárias.',
    cor: 'bg-yellow-100',
    imagem: '/images/beldroega.jpg',
    espaco: 'Vaso',
    luz: 'Sol Pleno',
    tempoColheita: 'Rápido',
    dificuldade: 'Fácil',
    rega: 1,
    mesesPlantio: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    toxicidade: 'cru_seguro',
    categoria: 'folhosa'
  },
  {
    id: 'serralha',
    nome: 'Serralha',
    cientifico: 'Sonchus oleraceus',
    beneficio: 'Desintoxicante natural e rica em vitaminas.',
    uso: 'Refogada como o espinafre ou em sucos detox.',
    cultivo: 'Plante sementes direto no solo a 0.5cm de profundidade. Sol pleno, solo razoavelmente fértil. Germina em 7-10 dias. Colha folhas jovens antes da floração (ficam amargas demais depois).',
    comoPlantarDetalhado: 'SOLO: Qualquer solo razoável em nutrientes. Adicione composto se for muito argiloso. | PLANTIO: Semeie a 0.5cm de profundidade, espaçamento de 15cm. Germina em 7-10 dias. | REGA: 2-3x por semana. Manter solo úmido mas sem encharcar. | COLHEITA: 30-40 dias. Colha ANTES de florescer — após a flor, as folhas ficam muito amargas. | ERRO COMUM: Esperando florescer pra colher — o sabor fica insuportável! Colha jovem. | DICA DE OURO: Ela nasce sozinha em canteiros. Se vir na calçada limpa, pode coletar sementes.',
    companheiras: 'Milho, Abóbora, Feijão',
    pragas: 'Pulgões (use calda de fumo ou água com sabão)',
    epocaIdeal: 'Mar-Ago (outono/inverno)',
    nutricional: 'Possui forte sabor amargo que indica alta presença de compostos antioxidantes e flavonoides. É riquíssima em Vitaminas A, D, E e C. Suas folhas carregam excelentes quantidades de Cálcio e Ferro.',
    medicinal: 'Conhecida na medicina rústica europeia e sul-americana como protetora e purificadora do fígado (hepatoprotetora). Ajuda a desintoxicar o organismo, purificar o sangue e o seu chá quente auxilia na digestão de comidas muito gordurosas.',
    cor: 'bg-green-100',
    imagem: '/images/serralha.jpg',
    espaco: 'Vaso',
    luz: 'Sol Pleno',
    tempoColheita: 'Rápido',
    dificuldade: 'Fácil',
    rega: 2,
    mesesPlantio: [3, 4, 5, 6, 7, 8],
    toxicidade: 'atencao_identificacao',
    categoria: 'folhosa'
  },
  {
    id: 'taioba',
    nome: 'Taioba',
    cientifico: 'Xanthosoma sagittifolium',
    beneficio: 'Mais ferro que o espinafre.',
    uso: 'Nunca coma crua! Sempre cozida ou refogada.',
    cultivo: 'Plante o rizoma (batata) a 10cm de profundidade em solo rico e úmido. Sombra parcial obrigatória. Mantenha o solo sempre úmido com cobertura morta. Colha folhas grandes após 4-5 meses. NUNCA coma crua!',
    comoPlantarDetalhado: 'SOLO: Rico em matéria orgânica, sempre úmido. Misture 2 partes terra + 1 composto + cobertura de folhas secas por cima. | PLANTIO: Enterre o rizoma (batata) a 10cm de profundidade. Precisa de SOMBRA PARCIAL (debaixo de árvore é perfeito). | REGA: Diária ou a cada 2 dias. Ela ama umidade, simula um ambiente de mata. | COLHEITA: 4-5 meses. Corte as folhas grandes maduras pelo talo. | ERRO COMUM: Comer CRUA — os cristais de oxalato machucam a garganta! Sempre ferva 2 min + água gelada. | DICA DE OURO: Plante debaixo de bananeira ou arvore frutífera. A sombra parcial é perfeita.',
    companheiras: 'Bananeira, Mamão, Inhame',
    pragas: 'Lesmas (use armadilha de cerveja)',
    epocaIdeal: 'Ago-Nov (primavera)',
    nutricional: 'Possui folhas majestosas que entregam quantidades astronômicas de Vitamina A (muito mais que a cenoura) e Ferro (mais que o espinafre). Atenção: Contém oxalato de cálcio, sendo OBRIGATÓRIO o branqueamento e cozimento intenso antes do consumo.',
    medicinal: 'Usada para tratar anemias severas no meio rural. As folhas (sempre cozidas!) favorecem a saúde ocular pela grande quantidade de betacarotenos.',
    cor: 'bg-emerald-200',
    imagem: '/images/taioba.jpg',
    espaco: 'Quintal',
    luz: 'Meia Sombra',
    tempoColheita: 'Longo',
    dificuldade: 'Médio',
    rega: 3,
    mesesPlantio: [8, 9, 10, 11],
    toxicidade: 'exige_fervura',
    categoria: 'folhosa'
  },
  {
    id: 'trapoeraba',
    nome: 'Trapoeraba',
    cientifico: 'Tradescantia zebrina',
    beneficio: 'Propriedades anti-inflamatórias.',
    uso: 'Saladas ou refogados.',
    cultivo: 'Plante por estacas de 10-15cm em solo úmido com sombra parcial. Muito rústica, pega em qualquer lugar. Rega frequente. Colha ramos tenros a partir de 45 dias.',
    comoPlantarDetalhado: 'SOLO: Qualquer solo úmido e sombreado. | PLANTIO: Corte ramos de 10-15cm e deite sobre o solo úmido. Ela enraíza dos nós em poucos dias. | REGA: Frequente, gosta de umidade constante. | COLHEITA: 45 dias. Corte ponteiras tenras de 10cm. | ERRO COMUM: Plantar no sol direto — as folhas queimam e perdem a cor. | DICA DE OURO: Excelente para vasos pendentes na varanda com meia-sombra.',
    companheiras: 'Samambaia, Lírio-da-paz, Helicônia',
    pragas: 'Praticamente sem pragas',
    epocaIdeal: 'O ano todo',
    nutricional: 'Erva rasteira com pequenas flores vibrantes. Fornece boas doses de potássio, fósforo e fibras solúveis, sendo especialmente interessante seu uso cru em saladas mistas pela crocância do talo e delicadeza das folhas.',
    medicinal: 'O chá da trapoeraba é considerado altamente anti-inflamatório e estimulante da circulação. Era frequentemente usado pelos indígenas e caboclos como antirreumático e para reduzir inchaço de juntas.',
    cor: 'bg-indigo-50',
    imagem: '/images/trapoeraba.png',
    espaco: 'Vaso',
    luz: 'Meia Sombra',
    tempoColheita: 'Médio',
    dificuldade: 'Fácil',
    rega: 3,
    mesesPlantio: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    toxicidade: 'cru_seguro',
    categoria: 'folhosa'
  },
  {
    id: 'almeirao-roxo',
    nome: 'Almeirão-Roxo',
    cientifico: 'Lactuca canadensis',
    beneficio: 'Rico em antocianinas, minerais e fibras. Excelente antioxidante.',
    uso: 'Saladas cruas ou refogado com alho e limão. Misture com outras folhas para suavizar o amargor.',
    cultivo: 'Semeie a 0,5cm de profundidade em solo fértil, com sol pleno ou meia-sombra. Cresce rapidamente em clima ameno. Colha as folhas externas antes da floração.',
    comoPlantarDetalhado: 'SOLO: Qualquer solo fértil. Adicione composto para folhas mais macias. | PLANTIO: Semeie a 0,5cm, espaçamento de 15cm. Germina em 7-10 dias. | REGA: 2-3x por semana. Evite encharcar. | COLHEITA: 30-45 dias. Colha ANTES de florescer — após a flor, as folhas ficam excessivamente amargas. | ERRO COMUM: Esperando a planta crescer muito antes de colher. Prefira folhas jovens e tenras. | DICA DE OURO: A cor roxa intensa é sinal de antocianinas! Misture com alface verde para uma salada colorida e nutritiva.',
    companheiras: 'Rúcula, Cenoura, Rabanete',
    pragas: 'Pulgões (use calda de sabão de coco)',
    epocaIdeal: 'Mar-Set (outono/inverno)',
    nutricional: 'Possui forte coloração arroxeada, a qual denuncia a altíssima presença de antocianinas - os mesmos super-antioxidantes encontrados nos mirtilos e uvas vermelhas. Protegem a saúde das artérias e combatem radicais livres.',
    medicinal: 'Usado milenarmente no combate às infecções urinárias e distúrbios digestivos leves. Sua seiva leitosa acalma leves agitações nervosas.',
    cor: 'bg-purple-50',
    imagem: '/images/almeirao-roxo.png',
    espaco: 'Quintal',
    luz: 'Sol Pleno',
    tempoColheita: 'Médio',
    dificuldade: 'Fácil',
    rega: 2,
    mesesPlantio: [2, 3, 4, 5, 6, 7, 8, 9],
    toxicidade: 'cru_seguro',
    categoria: 'folhosa'
  },
  {
    id: 'capeba',
    nome: 'Capeba',
    cientifico: 'Piper umbellatum',
    beneficio: 'Auxilia problemas hepáticos e renais. Folhas grandes com aroma levemente apimentado.',
    uso: 'Embrulhar peixes e carnes para assar (como folha de bananeira), ou em chás medicinais. O contato direto com o alimento durante o cozimento transfere sabor e propriedades.',
    cultivo: 'Plante mudas em local sombreado e úmido. Solo rico em matéria orgânica. Cresce como arbusto de até 1,5m. Ideal para canteiros à sombra de árvores.',
    comoPlantarDetalhado: 'SOLO: Rico em matéria orgânica, bem úmido e sombreado. Adicione bastante composto. | PLANTIO: Plante mudas enraizadas ou estacas de 20cm em solo já preparado. Espaçamento de 50cm. | REGA: 3-4x por semana. Não deixe o solo secar — ela ama umidade constante de mata. | COLHEITA: 60-90 dias. Retire as folhas maiores da base. A planta rebrota continuamente. | ERRO COMUM: Plantar no sol direto — as folhas amarelam e queimam facilmente. Ela é planta de mata! | DICA DE OURO: Use as folhas grandes para embrulhar peixe com temperos e assar na brasa. O vapor interno cozinha e aromatiza perfeitamente.',
    companheiras: 'Taioba, Samambaias, Helicônias',
    pragas: 'Praticamente sem pragas em local sombreado e úmido',
    epocaIdeal: 'Set-Mar (meses quentes e chuvosos)',
    nutricional: 'Muito rica em cálcio, manganês e potássio. Apesar de ter forte componente medicinal, quando usada na culinária as folhas abertas oferecem sabor levemente apimentado sem calorias adicionais e ricas em fibras de arrasto.',
    medicinal: 'Estrela da medicina popular, seu extrato tem poderes antioxidantes que protegem e regeneram células do fígado danificadas por bebidas ou infecções. O chá das folhas ameniza cólicas violentas.',
    cor: 'bg-emerald-50',
    imagem: '/images/capeba.png',
    espaco: 'Quintal',
    luz: 'Meia Sombra',
    tempoColheita: 'Longo',
    dificuldade: 'Médio',
    rega: 3,
    mesesPlantio: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    toxicidade: 'atencao_identificacao',
    categoria: 'folhosa'
  },
  {
    id: 'begonia',
    nome: 'Begônia',
    cientifico: 'Begonia cucullata',
    beneficio: 'Flores e caules azedos ricos em vitamina C. Excelente para decoração gastronômica.',
    uso: 'Pétalas frescas em saladas, decoração de pratos e sobremesas. Caules suculentos picados em saladas de frutas. O sabor ácido substitui o limão em pequenas doses.',
    cultivo: 'Plante mudas ou sementes em vaso com solo úmido e drenado, em meia sombra. É perene e floresce o ano todo. Fácil de cultivar em varandas.',
    comoPlantarDetalhado: 'SOLO: Leve e bem drenado — misture terra, areia e composto em partes iguais. | PLANTIO: Plante mudas ou divida touceiras. Espaçamento de 20cm. Perfeita para vasos e bordaduras. | REGA: 2x por semana. Solo úmido mas sem encharcar a base (apodrece). | COLHEITA: Flores abertas podem ser colhidas diariamente. Colete de manhã para maior frescor e sabor. | ERRO COMUM: Plantar no sol pleno — as folhas queimam e perdem cor. Prefira meia-sombra. | DICA DE OURO: Congele as flores em cubos de gelo para uma apresentação surpreendente em drinques e sobremesas!',
    companheiras: 'Impatiens, Violetas, Trapoeraba',
    pragas: 'Ácaros em épocas secas (mantenha umidade)',
    epocaIdeal: 'O ano todo (perene)',
    nutricional: 'Tanto os caules quanto as flores carregam extrema concentração de Vitamina C (ácido ascórbico) - por isso seu sabor ácido e suculento. Um prato visualmente lindo, nutritivo e estimulante da imunidade.',
    medicinal: 'Tradicionalmente o suco azedo de Begônia era usado por navegantes no combate ao escorbuto (falta de Vit C). As folhas machucadas são um bálsamo refrescante em irritações e queimaduras de pele pequenas.',
    cor: 'bg-pink-100',
    imagem: '/images/begonia.png',
    espaco: 'Vaso',
    luz: 'Meia Sombra',
    tempoColheita: 'Rápido',
    dificuldade: 'Fácil',
    rega: 2,
    mesesPlantio: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    toxicidade: 'cru_seguro',
    categoria: 'flor'
  },
  {
    id: 'beijinho',
    nome: 'Beijinho',
    cientifico: 'Impatiens walleriana',
    beneficio: 'Flores comestíveis coloridas de sabor suave e adocicado. Planta de fácil cultivo.',
    uso: 'Pétalas frescas para decorar pratos, saladas e sobremesas. As flores podem ser cristalizadas com açúcar para confeitar bolos. O sabor é neutro e levemente adocicado.',
    cultivo: 'Plante mudas em solo úmido e sombreado. Cresce rapidamente e floresce abundantemente. Ideal para vasos em áreas internas ou varandas sem sol direto.',
    comoPlantarDetalhado: 'SOLO: Leve e rico em matéria orgânica, bem drenado. | PLANTIO: Plante mudas em vasos ou diretamente no canteiro sombreado. Espaçamento de 25cm. | REGA: Abundante — 3-4x por semana. É a planta que mais "pede água" pelo murchamento rápido das folhas. | COLHEITA: Flores disponíveis praticamente o ano todo. Colha flores recém abertas de manhã. | ERRO COMUM: Deixar secar — murcha rapidamente mas se regada a tempo se recupera bem. | DICA DE OURO: Cristalize as flores com clara de ovo levemente batida + açúcar fino. Seca em 24h e vira decoração comestível de chef!',
    companheiras: 'Begônia, Trapoeraba, Samambaias',
    pragas: 'Pulgões e ácaros em épocas secas',
    epocaIdeal: 'O ano todo (perene em clima tropical)',
    nutricional: 'Suas pétalas são principalmente decorativas, compostas grandemente por água, flavonóides e traços de potássio. Conferem cores intensas indicando antocianinas em espécies avermelhadas ou roxas, sem impacto calórico real.',
    medicinal: 'Exemplifica a terapia suave - não tem compostos químicos ríspidos para tratar doenças graves, sendo mais associada a fitoterápicos e antissépticos locais sutis para pequenas coceiras de infância feitas aos chás fracos.',
    cor: 'bg-red-50',
    imagem: '/images/beijinho.png',
    espaco: 'Vaso',
    luz: 'Sombra',
    tempoColheita: 'Médio',
    dificuldade: 'Fácil',
    rega: 3,
    mesesPlantio: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    toxicidade: 'cru_seguro',
    categoria: 'flor'
  },
  {
    id: 'lirio-amarelo',
    nome: 'Lírio-Amarelo',
    cientifico: 'Hemerocallis fulva',
    beneficio: 'Botões florais nutritivos ricos em proteína e vitaminas do complexo B.',
    uso: 'Botões fechados refogados ou empanados (nunca crus!). Pétalas abertas em saladas e sopas. Na culinária asiática são chamados de "agulhas de ouro" e usados secos em pratos tradicionais.',
    cultivo: 'Plante rizomas em solo fértil com sol pleno. É perene e muito rústica — cresce e se alastra facilmente. Praticamente sem necessidade de cuidados após estabelecida.',
    comoPlantarDetalhado: 'SOLO: Qualquer solo fértil e bem drenado. Tolera solos pobres. | PLANTIO: Divida e plante os rizomas a 5cm de profundidade, espaçamento de 40cm. | REGA: 2x por semana. Tolerante à seca após estabelecida. | COLHEITA: Colete os botões ANTES de abrirem completamente. Após abertos, as pétalas ficam mais delicadas para saladas. | ERRO COMUM: Consumir botões crus em grande quantidade — podem causar desconforto. Sempre refogue ou cozinhe. | DICA DE OURO: Seque os botões ao sol por 2-3 dias e guarde em pote seco. Reidratam perfeitamente em sopas e ensopados como a culinária chinesa faz há milênios!',
    companheiras: 'Capuchinha, Calêndula, Agapanto',
    pragas: 'Lesmas e caracóis nos brotos (armadilha de cerveja)',
    epocaIdeal: 'Mar-Jul (floração outono/inverno)',
    nutricional: 'Um sucesso na cozinha asiática (também chamada Árvore de Ouro). Os botões da flor inteiros contêm elevadas concentrações de proteínas (cerca de 5% no botão cru) e vitaminas do complexo B, especialmente niacina.',
    medicinal: 'Na China Antiga era chamado de flor do esquecimento. Acreditava-se, pela presença de compostos relaxantes no caule, que consumir a planta aliviava o stress agudo e a dor nervosa.',
    cor: 'bg-yellow-100',
    imagem: '/images/lirio-amarelo.png',
    espaco: 'Quintal',
    luz: 'Sol Pleno',
    tempoColheita: 'Longo',
    dificuldade: 'Médio',
    rega: 2,
    mesesPlantio: [3, 4, 5, 6, 9, 10, 11],
    toxicidade: 'exige_fervura',
    categoria: 'flor'
  },
  {
    id: 'pixirica',
    nome: 'Pixirica',
    cientifico: 'Miconia spp.',
    beneficio: 'Frutos roxo-escuros ricos em antioxidantes e açúcares naturais. Arbusto nativo da Mata Atlântica.',
    uso: 'Consumo in natura diretamente do galho. Geleia de pixirica, suco de frutas mistas, ou em vinagrete de frutas silvestres. O sabor é doce e levemente adstringente.',
    cultivo: 'Plante mudas nativas em solo ácido, úmido e sombreado. É um arbusto da Mata Atlântica — prefere ambientes que imitem a floresta. Cresce lentamente mas produz bastante.',
    comoPlantarDetalhado: 'SOLO: Ácido (pH 5-6), rico em matéria orgânica e úmido. Adicione folhas de pinus decompostas para acidificar. | PLANTIO: Plante mudas em local com sombra parcial, imitando o sub-bosque. Espaçamento de 1m. | REGA: 3-4x por semana. Nunca deixe secar — é planta de floresta úmida. | COLHEITA: Cachos de frutinhas roxo-escuras quando completamente maduras (roxas, quase pretas). Puxe o cacho inteiro. | ERRO COMUM: Plantar no sol pleno e em solo alcalino — a planta não se desenvolve fora do seu habitat natural. | DICA DE OURO: É uma planta nativa essencial para atrair pássaros ao quintal. Plante ao lado de outras nativas e crie um corredor ecológico urbano!',
    companheiras: 'Araçá, Gabiroba, Uvaia (outras nativas)',
    pragas: 'Muito resistente em solo com pH correto',
    epocaIdeal: 'Set-Dez (primavera chuvosa)',
    nutricional: 'Produz cachos de micro-frutas que ficam de um roxo extremamente escuro quase preto. Esta coloração é um selo de alto poder antioxidante que rejuvenesce células, além do açúcar natural que garante muita energia calórica boa na floresta.',
    medicinal: 'A casca do arbusto cozida em chás concentrados é um poderoso agente adstringente. Atua em ferimentos para conter inflamações externas e sangramentos leves de gengiva em culturas nativas.',
    cor: 'bg-blue-50',
    imagem: '/images/pixirica.png',
    espaco: 'Quintal',
    luz: 'Meia Sombra',
    tempoColheita: 'Longo',
    dificuldade: 'Médio',
    rega: 3,
    mesesPlantio: [9, 10, 11, 12],
    toxicidade: 'cru_seguro',
    categoria: 'fruto'
  },
  {
    id: 'capuchinha',
    nome: 'Capuchinha',
    cientifico: 'Tropaeolum majus',
    beneficio: 'Ação antibiótica natural. Flores deliciosas e picantes.',
    uso: 'As folhas, as flores picantes, e até as sementinhas (picles de capuchinha).',
    cultivo: 'Semeie direto no local definitivo (não gosta de transplante). Sol pleno, solo pobre é o ideal. Rasteira ou trepadeira conforme apoio. Flores, folhas e sementinhas são comestíveis. Colha flores abertas pela manhã.',
    comoPlantarDetalhado: 'SOLO: POBRE! Ela dá mais flores em solo pobre. Solo rico = muita folha e pouca flor. | PLANTIO: Semeie 2-3 sementes a 2cm de profundidade direto no vaso/canteiro final. Não transplante. | REGA: 2-3x por semana. Solo seco entre regas. | COLHEITA: 60-70 dias para primeiras flores. Colha pela manhã quando abrirem. | ERRO COMUM: Adubar muito — ela dá somente folhas e esquece de florescer! | DICA DE OURO: Plante ao lado da horta — ela atrai pulgões pra si, protegendo as outras plantas (armadilha-viva).',
    companheiras: 'Tomate, Repolho, Feijão (protetora natural)',
    pragas: 'Pulgões (ela atrai de propósito, protegendo outras plantas)',
    epocaIdeal: 'Mar-Set (outono/inverno)',
    nutricional: 'Incrivelmente nutritiva! Contém altas doses de Glucosinolatos (os compostos anti-câncer maravilhosos do repolho), muita Vitamina C natural para absorção instantânea e Luteína, que protegem e renovam a visão.',
    medicinal: 'Suas propriedades contêm forte antibiótico botânico e antifúngico cutâneo. É recomendada contra bronquite, tosse persistente, e seu suco aplicado na cabeça atua estimulando o folículo do cabelo no combate à queda capilar!',
    cor: 'bg-orange-100',
    imagem: '/images/capuchinha.png',
    espaco: 'Vaso',
    luz: 'Sol Pleno',
    tempoColheita: 'Médio',
    dificuldade: 'Fácil',
    rega: 2,
    mesesPlantio: [3, 4, 5, 6, 7, 8, 9, 10, 11],
    toxicidade: 'cru_seguro',
    categoria: 'flor'
  },
  {
    id: 'azedinha',
    nome: 'Azedinha',
    cientifico: 'Rumex acetosa',
    beneficio: 'Sabor de limão. Perfeita para quem tem pouco tempo.',
    uso: 'Cruas para fazer "suco de limão sem limão" ou em pratos ácidos e refogados leves.',
    cultivo: 'Plante sementes a 0.5cm ou divida touceiras. Sol parcial, solo úmido e rico. Rega frequente. Folhas prontas em 45-60 dias. Gosta de clima ameno.',
    comoPlantarDetalhado: 'SOLO: Rico, úmido e bem drenado. Ideal meia-sombra. | PLANTIO: Semeie a 0.5cm ou divida touceiras de mudas existentes. | REGA: Frequente! 3-4x por semana. Nunca deixe secar. | COLHEITA: 45-60 dias. Corte folhas externas, mantendo a roseta central viva. | ERRO COMUM: Deixar secar — as folhas murcham rápido e não recuperam. | DICA DE OURO: Perfeita para vasinho na cozinha. Use no lugar do limão em saladas — mesmo sabor cítrico!',
    companheiras: 'Morangos, Cebolinha, Hortelã',
    pragas: 'Lesmas (armadilha de cerveja)',
    epocaIdeal: 'Mar-Set (meses amenos)',
    nutricional: 'Esta folha carrega Ácido Oxálico e Ácido Ascórbico natural, que juntos criam o incrível "sabor de limão verde" em uma folhagem riquíssima em Ferro mineral e Cálcio. Consuma misturada a outras saladas neutras!',
    medicinal: 'Eficaz e famosa na homeopatia antiescorbútica (falta drástica de Vit C), é tida também como estimulante do apetite (aperiente). Por ter oxalatos, quem tem pedras nos rins graves a consome moderadamente ou branqueada!',
    cor: 'bg-green-100',
    imagem: '/images/azedinha.png',
    espaco: 'Vaso',
    luz: 'Meia Sombra',
    tempoColheita: 'Rápido',
    dificuldade: 'Fácil',
    rega: 3,
    mesesPlantio: [3, 4, 5, 6, 7, 8, 9],
    toxicidade: 'cru_seguro',
    categoria: 'folhosa'
  },
  {
    id: 'bertalha',
    nome: 'Bertalha',
    cientifico: 'Basella alba',
    beneficio: 'Tão ou mais rica em ferro que o espinafre, porém resistente ao calor do verão.',
    uso: 'Refogada e em sopas (as folhas formam uma base mucilaginosa que engrossa caldos e nutrem o estômago).',
    cultivo: 'Semeie em local definitivo ou plante mudas. Sol pleno, solo rico e úmido. Precisa de suporte para trepar. Clima quente é essencial. Colha folhas a partir de 60 dias.',
    comoPlantarDetalhado: 'SOLO: Rico em matéria orgânica e muito úmido. | PLANTIO: Semeie 2 sementes por cova a 1cm, ou transplante mudas com 10cm. Dê suporte (bambu/tela) pois é trepadeira. | REGA: Diária em dias quentes. Adora umidade. | COLHEITA: 60-70 dias. Colha folhas grandes e ponteiras. Quanto mais colhe, mais brota. | ERRO COMUM: Plantar no inverno — ela PRECISA de calor para crescer (acima de 25°C). | DICA DE OURO: Substitui o espinafre no verão quando ele não aguenta o calor. Mucilagem engros sa sopas e caldos.',
    companheiras: 'Quiabo, Maxixe, Jiló',
    pragas: 'Pulgões verdes (calda de sabão)',
    epocaIdeal: 'Set-Fev (verão)',
    nutricional: 'Possessora de altos índices de Ferro, Fósforo, Cálcio, Zinco e Manganês. Também chamada de "Alface dos pobres de verão India", tem fito-proteína de altíssima absorção natural e é uma usina de sais minerais e Complexo B essenciais.',
    medicinal: 'Esta planta age profundamente como um tônico reconstituinte protetor generalizado, devido ao muco estomacal benéfico que produz ao ser consumida. Muito administrada para tratar constipação intestinal e reidratar fezes secas e duras.',
    cor: 'bg-emerald-100',
    imagem: '/images/bertalha.png',
    espaco: 'Quintal',
    luz: 'Sol Pleno',
    tempoColheita: 'Médio',
    dificuldade: 'Fácil',
    rega: 3,
    mesesPlantio: [9, 10, 11, 12, 1, 2],
    toxicidade: 'exige_fervura',
    categoria: 'folhosa'
  },
  {
    id: 'dente-de-leao',
    nome: 'Dente-de-Leão',
    cientifico: 'Taraxacum officinale',
    beneficio: 'O "mato" mágico dos gramados recheado de vitaminas desintoxicantes.',
    uso: 'Cru na salada de quem gosta de amargor chicória, chá, ou raízes torradas viram café!',
    cultivo: 'Nasce espontânea em gramados e frestas. Para cultivar, semeie na superfície do solo e pressione. Sol pleno, rega moderada. Folhas prontas em 40 dias. Raízes prontas para café após 1 ano.',
    comoPlantarDetalhado: 'SOLO: Qualquer solo serve. Ela nasce até em frestas de cimento! | PLANTIO: Espalhe sementes por cima da terra e pressione sem enterrar. | REGA: Moderada, 2x por semana. Resiste a seca breve. | COLHEITA: Folhas jovens em 40 dias (menos amargas). Raízes para torrar e fazer café após 1 ano. | ERRO COMUM: Colher só folhas velhas — ficam extremamente amargas. Prefira SEMPRE as jovens do centro. | DICA DE OURO: Torre as raízes no forno, moa e faça café de dente-de-leão — sabor defumado sem cafeína!',
    companheiras: 'Camomila, Calêndula, Trevos',
    pragas: 'Nenhuma conhecida (planta invencível)',
    epocaIdeal: 'O ano todo',
    nutricional: 'Supera quase todos os vegetais no teor de Ferro, Cobre, Zinco, Cálcio e Vitamina A. Como raiz, carrega Inulina - prebiótico sagrado que alimenta a vida do seu microbioma intestinal garantindo boa imunidade vital permanente.',
    medicinal: 'Poderoso hepatoprotetor europeu centenário! Tônico natural de excelência que repara danos do fígado adoecido provocados por bebidas ácidas destrutivas, e um dos melhores extratos botânicos diuréticos purificantes dos rins sem perda de Minerais.',
    cor: 'bg-yellow-100',
    imagem: '/images/dente-de-leao.png',
    espaco: 'Vaso',
    luz: 'Sol Pleno',
    tempoColheita: 'Rápido',
    dificuldade: 'Fácil',
    rega: 1,
    mesesPlantio: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    toxicidade: 'atencao_identificacao',
    categoria: 'folhosa'
  },
  {
    id: 'jambu',
    nome: 'Jambu',
    cientifico: 'Acmella oleracea',
    beneficio: 'Sensação anestésica, salivação e vitaminas.',
    uso: 'Tacacá, pratos típicos nortistas, picles e licores.',
    cultivo: 'Solos úmidos a encharcados. Gosta de calor e água em abundância.',
    comoPlantarDetalhado: 'SOLO: Rico em matéria orgânica e bem úmido. | PLANTIO: Sementes na superfície ou estaquia. | REGA: Intensa, diária. | COLHEITA: 60-90 dias. | ERRO COMUM: Solo seco mata o jambu rapidamente. | DICA DE OURO: Suas flores amarelas têm a maior concentração da substância anestésica (espilantol).',
    companheiras: 'Taioba, Arroz, Inhame',
    pragas: 'Lesmas e Caracóis',
    epocaIdeal: 'Set-Mar (Chuvoso)',
    nutricional: 'Rico em ferro, vitamina C e antioxidantes. Contém espilantol, um anestésico e estimulante imunológico poderoso.',
    medicinal: 'Usado para dores de dente, infecções de garganta e como forte estimulante de salivação para secura bucal.',
    cor: 'bg-green-200',
    imagem: '/images/panc_jambu.png',
    espaco: 'Vaso',
    luz: 'Sol Pleno',
    tempoColheita: 'Médio',
    dificuldade: 'Fácil',
    rega: 3,
    mesesPlantio: [1, 2, 3, 10, 11, 12],
    toxicidade: 'cru_seguro',
    categoria: 'folhosa'
  },
  {
    id: 'cubiu',
    nome: 'Cubiu',
    cientifico: 'Solanum sessiliflorum',
    beneficio: 'Fruto com alta concentração de niacina (B3).',
    uso: 'Sucos exóticos, geleias, doces e molhos salgados ou assados.',
    cultivo: 'Requer clima muito quente e úmido. Solos profundos e férteis.',
    comoPlantarDetalhado: 'SOLO: Profundo e bem adubado. Pede muito nitrogênio. | PLANTIO: Sementes em sementeira, depois transplante rápido. | REGA: Diária, evitando encharcar frutos baixos. | COLHEITA: 6-8 meses. Cortar os frutos vermelhos. | ERRO COMUM: Plantar no frio, não tolera geadas de jeito nenhum. | DICA DE OURO: Substitui muito bem tomate no preparo de molhos cítricos picantes.',
    companheiras: 'Milho, Jambu, Pimentas',
    pragas: 'Pulgões do tomateiro (sujeito aos mesmos fungos de Solanáceas)',
    epocaIdeal: 'Set-Mar (Chuvoso quente)',
    nutricional: 'Incomparável na biodisponibilidade de Vitamina B3, sendo essencial na regulação dos níveis de colesterol ruim.',
    medicinal: 'A polpa do tomate-de-índio e suas folhas maceradas ajudam em quadros crónicos de triglicerídeos altos.',
    cor: 'bg-red-200',
    imagem: '/images/panc_cubiu.png',
    espaco: 'Quintal',
    luz: 'Sol Pleno',
    tempoColheita: 'Longo',
    dificuldade: 'Médio',
    rega: 3,
    mesesPlantio: [9, 10, 11, 12],
    toxicidade: 'cru_seguro',
    categoria: 'fruto'
  },
  {
    id: 'aria',
    nome: 'Ariá',
    cientifico: 'Goeppertia allouia',
    beneficio: 'Batatinha super crocante e saborosa crua.',
    uso: 'Aperitivos de raiz crua, saladas de maionese, purês neutros.',
    cultivo: 'Sombreamento total ou 70% luz. Nasce junto ao chão nas selvas.',
    comoPlantarDetalhado: 'SOLO: Extremamente fofo para o desenvolvimento das batatas. | PLANTIO: Planta-se as "coroas" ou batatinhas. Na SOMBRA FORTE. | REGA: Muita umidade, ambiente florestal constante. | COLHEITA: 10 a 12 meses após murcha total das folhas. | ERRO COMUM: Querer plantar no sol, ela queima em dois dias. | DICA DE OURO: O cozimento é de só 5 minutos para ela não perder a textura ímpar de castanha.',
    companheiras: 'Taiobas, Ararutas, Samambaias gigantes',
    pragas: 'Quase imune',
    epocaIdeal: 'Set-Dez (Início das chuvas)',
    nutricional: 'Altíssimo valor digestivo, repleta de carboidrato bom complexo, sendo a mais nobre raiz pan-amazônica por reter crocância cozida.',
    medicinal: 'Na terapêutica popular serve de cataplasmas ralados gelados indicados contra contusões.',
    cor: 'bg-amber-100',
    imagem: '/images/panc_aria.png',
    espaco: 'Quintal',
    luz: 'Sombra',
    tempoColheita: 'Longo',
    dificuldade: 'Médio',
    rega: 3,
    mesesPlantio: [9, 10, 11, 12, 1],
    toxicidade: 'cru_seguro',
    categoria: 'raiz'
  },
  {
    id: 'vinagreira',
    nome: 'Vinagreira',
    cientifico: 'Hibiscus sabdariffa',
    beneficio: 'Base do arroz de cuxá c/ poder antioxidante roxo.',
    uso: 'Folhas refogadas fortemente no cuxá, flores em chás/sucos tinturos.',
    cultivo: 'Exige forte radiação solar direta nas pontas. Tolerante ao solo castigado mas sensível ao alagamento excessivo e a geadas.',
    comoPlantarDetalhado: 'SOLO: Solo que drena muito bem (fundo arenoso). | PLANTIO: Semente no ponto final, ela não ama mudanças bruscas de vaso adulto. | REGA: Somente 2x na semana, tolera forte insolação ardente. | COLHEITA: 100 dias pras folhas maiores. O cálice floral pra chá no inverno. | ERRO COMUM: Cultivada em canteiro charcoso onde murcha a raiz. | DICA DE OURO: Ao esquentar, o ácido natural acentua (sabor único ácido azedinho-roxo) ideal para abatedouros de fervura de feijão.',
    companheiras: 'Cactus menores, feijão de porco',
    pragas: 'Bichos do fumo',
    epocaIdeal: 'Nov a Mai (Muito Sol)',
    nutricional: 'Bomba de Antocianina. Antioxidante e emagrecedora. O Chá solta cor vermelha escura viva, famosa base dietética rica em bio-ferros não-hemínicos.',
    medicinal: 'Reconhecida globalmente pela comprovada ação de redução de pressão em picos hipertensivos do coração.',
    cor: 'bg-red-300',
    imagem: '/images/panc_vinagreira.png',
    espaco: 'Quintal',
    luz: 'Sol Pleno',
    tempoColheita: 'Médio',
    dificuldade: 'Fácil',
    rega: 1,
    mesesPlantio: [10, 11, 12, 1, 2],
    toxicidade: 'cru_seguro',
    categoria: 'folhosa'
  },
  {
    id: 'caruru',
    nome: 'Caruru',
    cientifico: 'Amaranthus spp.',
    beneficio: 'Maior índice de cálcio e magnésio de matriz arbustiva.',
    uso: 'Receitas ancestrais de refogados (caruru baiano/nortista), tortas e omeletes.',
    cultivo: 'Mato selvagem espontâneo do Brasil. Germina aos montes após chuvas do final de primavera no solo.',
    comoPlantarDetalhado: 'SOLO: Terras compactas ou férteis da rua. | PLANTIO: Nasce sozinho! Se quiser, jogue sementes escurinhas a 1 cm da superfície em covas abertas. | REGA: Se manter molhado brota feito capim, rústico D+. | COLHEITA: 35 dias inicia-se os cortes novos limpos da inflorescência farpuda. | ERRO COMUM: Comer espinhentos, que indicam estresse severo maduro excessivo. | DICA DE OURO: Substitui couve-manteiga para criar charutos e empadões robustos verdes escuros.',
    companheiras: 'Sorgo, Quiabos, Bananeiras secas',
    pragas: 'Lagarta preta do sol',
    epocaIdeal: 'Ano Inteiro',
    nutricional: 'Dobra o poder cálcico e de potássio dos espinafres clássicos sem esfarelar em panela de pressão. A base folhada da África/Pindorama que nutriu gerações.',
    medicinal: 'Bactericida natural botânico. Antifermentativa leve em estômagos ressecados por estresse alimentar de carne mal processada.',
    cor: 'bg-emerald-300',
    imagem: '/images/panc_caruru.png',
    espaco: 'Quintal',
    luz: 'Sol Pleno',
    tempoColheita: 'Rápido',
    dificuldade: 'Fácil',
    rega: 1,
    mesesPlantio: [1, 2, 3, 4, 5, 8, 9, 10, 11, 12],
    toxicidade: 'cru_seguro',
    categoria: 'folhosa'
  },
  {
    id: 'palma',
    nome: 'Palma',
    cientifico: 'Opuntia ficus-indica',
    beneficio: 'Cacto sem espinhos que garante umidade/vida nos sertões escaldantes do mundo.',
    uso: 'Tortilhas d\'água cortada em lâminas finas ou moqueca vegetariana suculenta.',
    cultivo: 'Terreno mais drenante possível, o nordeste ensina as mudas que rebolam sol forte ardente 6 meses retos.',
    comoPlantarDetalhado: 'SOLO: Solo arenoso cru. Não pode alagar. | PLANTIO: Espete uma "raquete" cortada (que deixou secar na sombra por 3 dias sem mofar) pela metade no chão de areia. | REGA: Escassíssima! 1 vez e olhe lá em semanas chuvosas. | COLHEITA: 6 para consumo de guisadinhos verdes novos chamados "Nopalitos". | ERRO COMUM: Regar... Ela derrete ou mofa fácil se vir poça na coroa d\'água de vasos. | DICA DE OURO: Comê-las é consumir litros puríssimos filtrados subterrâneos que aplacam queimação ácida matinal.',
    companheiras: 'Mandacaru, Alóe Vera',
    pragas: 'Cochonilha brabíssima do cacto (dela advém os corantes rubis Carmim caros)',
    epocaIdeal: 'Anual em secura',
    nutricional: 'Base de dietas hispano-americanas do coração. Fibra mucilaginosa espetacular que chupa as gorduras pesadas do jantar e esvazia artérias da barriga sedentária.',
    medicinal: 'Tradicional pilar antidiabético natural, o mucilago nivela açúcar explosivo nas veias grossas em até trinta minutos.',
    cor: 'bg-lime-200',
    imagem: '/images/panc_palma.png',
    espaco: 'Quintal',
    luz: 'Sol Pleno',
    tempoColheita: 'Longo',
    dificuldade: 'Fácil',
    rega: 1,
    mesesPlantio: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    toxicidade: 'cru_seguro',
    categoria: 'folhosa'
  },
  {
    id: 'maxixe',
    nome: 'Maxixe',
    cientifico: 'Cucumis anguria',
    beneficio: 'Primavera de zinco e cálcio na pele áspera espinhuda que amacia cozida.',
    uso: 'Maxixada no feijão cozido em panelões de barro do Nordeste.',
    cultivo: 'Esbugalha pelo chão do calor e forma trepadeiras baixas ou cordões imensos no sol.',
    comoPlantarDetalhado: 'SOLO: Calcário básico ou adubado no esterco rico antigo. | PLANTIO: Covas rasas 2cm fundas espaçadas dão raízes a cada nó em chão frouxo. | REGA: Água fresca embaixo do pé no calor de rachar coco (sem encharcar). | COLHEITA: Consumir logo os ovinhos espetados, de preferência de ponta crua em 50 dias. | ERRO COMUM: Passar a fase dura amarelada sementeira. Ficam duros/incomíveis igual madeira podre esponjosa. | DICA DE OURO: A versão careca "lisa" dispensa cascas raladas agressivas faciais para preparos.',
    companheiras: 'Melancias caipiras, jerimuns',
    pragas: 'Broca nas estufinhas de chuvas e mosquitinhos nos brotos',
    epocaIdeal: 'Setembro a Maio',
    nutricional: 'Doses brutais concentradas raras de Potássio anti-cãibras noturnas das pernas cansadas, mineral de zinco imunizador de excelência e ferro do sangue limpo sertanejo.',
    medicinal: 'Indicado abertamente pós-cirurgias ou febres tropicais perigosas onde o doente se arrasta carente de vida rápida de absorver celular. Tônico.',
    cor: 'bg-green-100',
    imagem: '/images/panc_maxixe.png',
    espaco: 'Quintal',
    luz: 'Sol Pleno',
    tempoColheita: 'Médio',
    dificuldade: 'Fácil',
    rega: 2,
    mesesPlantio: [9, 10, 11, 12, 1, 2, 3],
    toxicidade: 'cru_seguro',
    categoria: 'fruto'
  },
  {
    id: 'chuchu-de-vento',
    nome: 'Chuchu-de-Vento',
    cientifico: 'Cyclanthera pedata',
    beneficio: 'Formato alienígena oco e textura que esvai a pressão arterial em chás da folha frita.',
    uso: 'Recheios com carne ou couves. Ensopados peruanos.',
    cultivo: 'Trepadeira vigorosa feroz nos ganchos aéreos altos dos biomas equatoriais.',
    comoPlantarDetalhado: 'SOLO: Suave. | PLANTIO: Direto encostado num caramanchão firme para poder fechar tetos lindos frescos d\'água verdejantes ocos flutuando. | REGA: Intensa sob chuvas ou murcha fácil sem aselhas profundas radiculares. | COLHEITA: Antes de ficarem cascas ressecadas vazias com sementes duras demais pretíssimas de espantar. | ERRO COMUM: Plantar em chãos soltos onde fungos apodrecem os chuchus macios aveludados. | DICA DE OURO: Dá pra comer fatiadinho como salada crua com pimenta preta ralada, refrescando lanches num dia torrencial suado quente!',
    companheiras: 'Tomatinhos pequenos do capão de quintal',
    pragas: 'Nematoides em solos já cansados pobres',
    epocaIdeal: 'Calores excessivos (Set a Fev)',
    nutricional: 'Conhecido por Caihuá, o tesouro andino dos antioxidantes peruanos para desobstrução renal e varredura do colesterol (colesterol-breaker verdadeiro e forte atestado).',
    medicinal: 'Atuação terapêutica milenar confirmada no nível estomacal por absorver trânsitos lentos, empurrando as sujeiras com o bolo alimentar pesado oco fibroso.',
    cor: 'bg-emerald-100',
    imagem: '/images/panc_chuchudevento.png',
    espaco: 'Quintal',
    luz: 'Meia Sombra',
    tempoColheita: 'Médio',
    dificuldade: 'Médio',
    rega: 3,
    mesesPlantio: [9, 10, 11, 1],
    toxicidade: 'cru_seguro',
    categoria: 'fruto'
  },
  {
    id: 'portulaca',
    nome: 'Portulaca (Beldroegão)',
    cientifico: 'Portulaca grandiflora',
    beneficio: 'Irmã da Beldroega clássica com as vitrines espetaculares das grandes flores decorativas matutinas.',
    uso: 'Saladas cítricas cruas crocantes coloridíssimas matinais e chás leves desinflamadores de roxos.',
    cultivo: 'Totalmente avessa à excessiva sombra e gelo, prefere canteiros de pleno meio dia inclemente sol forte desértico brabo.',
    comoPlantarDetalhado: 'SOLO: Se usar adubo gordo a planta se joga nas folhas gordonas molhadas, se em solo arenoso duro ela espreme e dá dezena de florzona enorme colorida néon diária deslumbrante! | PLANTIO: Sementinhas raras de minúsculas poeiras cinzas caem ou estacas caules carnudos espetados. | REGA: De vez em quando é excelente só (tem reservas aquáticas nos caules tubos). | COLHEITA: Contínua, sempre vai repondo após quebrarem-se as pontas grossas crocantes d\'água azedinha boa de mastigar. | ERRO COMUM: Encharcar pra mofar talos na terra barrenta molhada sem areia no mix. | DICA DE OURO: Espalhar elas no limite de bordas feias do mato das pedras de calçamento do sol! Estouram cor no concreto feio e somem em beldroegões florados enormes roxos/rosas!',
    companheiras: 'Cactos em geral, babosas',
    pragas: 'Folhas carnosas suculentas atraem rastejantes da umidade escura se não pegar sol direto inclemente total! ',
    epocaIdeal: 'Set-Mar (Quentes)',
    nutricional: 'Possessora dos grandes precursores mucilaginosos ácidos e base boa d\'água de frescor bucal anti-calor escaldão estival. Fonte Ômega cru excelente nos matagais secos quentes.',
    medicinal: 'Traduz uma função laxativa braba se em altas doses verdes maciças, ótima corretiva dos enjôos crônicos que ressecam barrigas apertadas gordas estressadas. ',
    cor: 'bg-pink-100',
    imagem: '/images/panc_portulaca.png',
    espaco: 'Vaso',
    luz: 'Sol Pleno',
    tempoColheita: 'Rápido',
    dificuldade: 'Fácil',
    rega: 1,
    mesesPlantio: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    toxicidade: 'cru_seguro',
    categoria: 'flor'
  },
  {
    id: 'gueroba',
    nome: 'Gueroba (Palmito-Amargo)',
    cientifico: 'Syagrus oleracea',
    beneficio: 'Palmito clássico super amargo de resistências extremas e de forte herança goiana no centro-oeste seco ardente do serrado bruto!',
    uso: 'Empadões goianos brabos e farofas com carnes/caldos que misturam amargosos a salgados de peões antigos pantanais caipiras em fogões de lenha!',
    cultivo: 'Demanda espaço rural pois o coqueirinho da gueroba sobe aos 10 metros fácil. As rosetas basais engrossam nos cinco primeiros anos rústicos até liberar estipes fartos brancos de amargo de chorar pro preparo.',
    comoPlantarDetalhado: 'SOLO: Amplo profundo resistente sem grande umidade chuvosa na copa pesada no alto solário! | PLANTIO: Cocos (sementes) exigentes demoradas na estufa até arventar raiz pivô imensa no solo cru ou cerrado solto. | REGA: Chão fundo aguenta só nas monções de chuvas severas sazonais normais do ano verde de dezembro! | COLHEITA: Anos após crescimento corta o palmito longo fino superior de até um metro suculento maciço esverdeado interno de fibras doces/amargantes vivíssimas! | ERRO COMUM: Plantar em caçambas, tem raiz reta pesadíssima pro chão matriz. | DICA DE OURO: Tirar a acidez na água quente 3 vezes se o palpite é amargo agressivo demais, mas os goianos raízes devoram cru puro cruento cortadão!',
    companheiras: 'Mangueiras, Jatobás antigos na sombra grande espaçada!',
    pragas: 'Broca do olho da palmeira no adulto de 10 anos grandão vulnerável.',
    epocaIdeal: 'Finals Quentes secos',
    nutricional: 'Meso concentrador absurdo proteico pra lanches de empadas rurais, possuindo sais pesados, ferro e fósforo nervosos em bases vegetais da matriz do coqueiro gigante no miolo suculento vital.',
    medicinal: 'Atuação amarga age na biliosa purgação do fígado! Os caipiras velhos relatam a desintoxicação braba pós excesso banhudo gordo porrezinhos do cerrado rural puro na mastigação rascante medicinal!',
    cor: 'bg-green-100',
    imagem: '/images/panc_gueroba.png',
    espaco: 'Quintal',
    luz: 'Sol Pleno',
    tempoColheita: 'Longo',
    dificuldade: 'Avançado',
    rega: 1,
    mesesPlantio: [11, 12, 1],
    toxicidade: 'cru_seguro',
    categoria: 'palmito'
  },
  {
    id: 'major-gomes',
    nome: 'Major-Gomes',
    cientifico: 'Talinum paniculatum',
    beneficio: 'As gordinhas de pontas floridas maravilhosas, carnuda das pedras nas frestas sem terra com sementes que estouram longe na bota! Cervejeiros fervem sua flor.',
    uso: 'Os talos engordurados crocantes sem fibra dura desmancham nas sopas quentes macias! As folhas recheiam sanduíches frescos cruentos no verão gordo suadouro sol escaldante.',
    cultivo: 'Nasce no asfalto quente se deixar suado limpo. Semeia as micro bolinhas pretas vermelhas da flor aérea fina rosada nos canteirões rasos das bordinhas e espera a chuva de dezembro que o talinho verde de folha gorda infla parecendo quiabinho gordo tenro suculento aquoso do bom.',
    comoPlantarDetalhado: 'SOLO: Quanto mais limpo arenoso pedregulhoso ela pega firme! | PLANTIO: Pó preto super nanico fino rola espalhando sem tapar no chão seco e molhando pro sol estourar raiz do mato na semana! | REGA: De dias pro sol rachar e ela encher barriga d\'água maciça da celulose gelada! | COLHEITA: O belo maço das folhas base verdes que ficam brilhosas gordas! Quebra crocante a mão na unha do pé da roseta na matriz inteira na base central gigante sem machucar raizona funda. | ERRO COMUM: Querer amimar no barro rico, afoga as gordinhas carnudas e elas rolam de podre gosmenta. | DICA DE OURO: Batata-de-major as vezes faz raiz tuberosa daóra que os mateiros do cerrado extraiam como mandiocas de água milagrosa pra sopão! Nutritiva pra caramba na crise da seca brava.',
    companheiras: 'Carurus de rua da esquina ou Beldroegas finas esparramadas rasteiras dos cantos urbanos sujos do asfalto quente!',
    pragas: 'Folhagem forte carrapuda imune aos insetinhos leves fracos das chuvas pesadas lavadoras do cerrado.',
    epocaIdeal: 'Chuvarada intensa (Nov a Mar)',
    nutricional: 'Possessora de matrizes vitais férreas grossas que não dissolvem fácil no cozimento leve quente de 5 min da frigideira ao óleo cheiroso! Vitamina da folhona verde reluzente espessa dura de ferro e cera viva pro cérebro macio vascular fluir.',
    medicinal: 'Raízes eram xaropes tonificantes que abriam apetite de acamados das febres, o muco estomacal das folhas na barriga doía no intestino preso seco relaxando em fibras do mato purificante nas vias biliares do fígado!',
    cor: 'bg-green-100',
    imagem: '/images/panc_majorgomes.png',
    espaco: 'Vaso',
    luz: 'Sol Pleno',
    tempoColheita: 'Médio',
    dificuldade: 'Fácil',
    rega: 2,
    mesesPlantio: [10, 11, 12, 1, 2],
    toxicidade: 'cru_seguro',
    categoria: 'folhosa'
  },
  {
    id: 'mandioca-mansa',
    nome: 'Mandioca-Mansa',
    cientifico: 'Manihot esculenta',
    beneficio: 'Aipim ou Macaxeira real livre de ácido cianídrico fatal dos rios profundos amazónicos raiz crua dos caboclos tupis brasileiros de norte a sul, panificadora da tapioca na frigideira branca do polvilho!',
    uso: 'Cozida fumegante em derretimento brabo de 3h, ou frita crocante em torresmos de raiz dourada, até casar no doce na palha milho! As brotações superiores MANIVAS fazem folhagens de molhos e ensopados na maniçoba brabíssima do Pará grossa maciças!',
    cultivo: 'Planta no seco da poeira solta das leiras, pau cortado enfiado até o toco liso pra chupar chuvas fortes de janeiro ardente no mato fundo limpo dos paus podres.',
    comoPlantarDetalhado: 'SOLO: Tão macio fundo descompacto no enxadão liso caipira do chão! Batata grossa tem q empurrar as bordas fofas senao entorta miudinha. | PLANTIO: Corta a maniva de 3 olhos (brotinhos brancos estufantes laterais no galho lenhoso liso da roça cinza grosso) enterra até sumir num morrinho cova leirona fofa solta funda redonda aos 3 metros da vizinha. | REGA: Água da chuva divina só 3 meses de início, depois ela vara secura do sertão puxando do inferno subterrâneo! | COLHEITA: Aos 10 meses nas precoces na mão de quem cava o leiro abrindo aos puxões fortes nas batatonas rachantes, antes ou nascem paus no miolo ocos lenhosas terríveis mastigadas da velhice do chão cru. | ERRO COMUM: Colher mandioca brava na ilusão russa roleta do fatal ou regar a mansa até o olho cego pra ela mofar a cabeça branca porosa farinhuda do caldo bom. | DICA DE OURO: Pra descascar rola liso se deixar no sol após corte os tocos por um diazinho solto a casca racha só no olhô!',
    companheiras: 'Sorgo milhão nas linhas cruzadas rurais espaçadas abertas ou abobrinhas da abóbora escoradas rasteiras limpas dos pés velhos',
    pragas: 'Ácaros da folha ou podridão cinza',
    epocaIdeal: 'Agosto forte até os Outubros caipiras do sol ameno antes das bicas das chuvas brutais pesadas na terra',
    nutricional: 'Balança mundial carboidratica milenar salvando os povos da inanição nos roçados brasileiros da história dos séculos. Fibra prebiótica estofante grossa sem amidos ruins, engordante macia dos açúcares brancos e tapiocas lisas polvilhadas secas assadeiras puríssimas vitais em potássio nervoso magnésico pro músculo cansado repor energia nas feiras quentes nortistas intensas do dia ralo longo calorento.',
    medicinal: 'Folhas maniçobas (cozidas por 7 diass brabos sem descanso sob fogo em fervura pra expelir os gases dos cianetos letais puros do verde negro do macaco velho tupi) reconstroem a hemoglobina de forma drástica milagrosa brutal de ferros minerais puros da lama! Amidos são banhos refrescantes curadores calmantes em sarnas graves no povo antigo da cura crua braba na oca do pau e da resina fresca.',
    cor: 'bg-yellow-200',
    imagem: '/images/panc_mandioca.png',
    espaco: 'Quintal',
    luz: 'Sol Pleno',
    tempoColheita: 'Longo',
    dificuldade: 'Médio',
    rega: 1,
    mesesPlantio: [8, 9, 10, 11],
    toxicidade: 'exige_fervura',
    categoria: 'raiz'
  },
  {
    id: 'physalis',
    nome: 'Physalis (Camapu)',
    cientifico: 'Physalis angulata',
    beneficio: 'Frutinha doce dentro de um papel balão botânico belo! As casulas soltam dos pés do pomar sulista chique da pâtisserie fina do outono dourado brabo do sul ao sudeste fresco em calores razoáveis limpos e das chuvas brandas.',
    uso: 'Chefs piram usando os tomatinhos doces puros enfeitando os doces finões brabos de chocolate grosso nozes inteiras chiques nas festonas da galera dourada!',
    cultivo: 'Espontânea em muita horta esquecida cresce em todo mato úmido meio sombreado, ou de enxerida nos vasos abertos sem muito dono duro e na beira de barrancos rurais limpos ou na terra solta das praças dos avelós do lixo urbano compostado na composteira da fazenda.',
    comoPlantarDetalhado: 'SOLO: Solo que tem humo escuro fininho na areia d\'água que escorra frouxa mas não racha de torrão seco duro! | PLANTIO: Esfarelar um solto microbiano das bolinhas dos gomos sementeiros num pote copo ou num cantinho e botar cisco leve solto da palhada. | REGA: Se manter chão escuro sempre a bichinha voa cresce enche matagal ramudo doidera. | COLHEITA: O balãozinho tem que secar marrom parecendo palha morta estalada com o amarelinho gordo visível redondo cheiroso limpo. | ERRO COMUM: Comer ele ainda com balão ou todo verde rijo fedidinha das nojeiras amargas fedorentas crueiras venenosildas pesadas ruins nos buchos! | DICA DE OURO: Esfolia a cera grudenta com água morna suave pra tirar aquele picos rançosos que a planta tem nas bagas do mato cru bruto na boca quente d\'água limpa!',
    companheiras: 'Tomatões dos parreirais rasteiros, e couves esgarçadas altinhas no frio',
    pragas: 'Lagartas varadeiras e esfoliadores foliares mastigão nas macias doces aromáticas dos arbustos',
    epocaIdeal: 'Meio de estações frescas no sol leve frouxo limpo outonais frios',
    nutricional: 'Fruto com mais altas doses estonteantes brabas das resinas fisalinas botânicas curadoras do sangue do imuno potente que regeneram células quebradiças envelhecidas flácidas ruins.',
    medicinal: 'Tradicionalíssimo no Brasil pro couro cabelo cresce-pelo ou chá de raízes poderosíssimo curativo dos machucados purulentos de inflamação aguda vermelha dura inchada no pé dormente duro ralado velho podre curandeira mágica amazônica!',
    cor: 'bg-yellow-100',
    imagem: '/images/panc_physalis.png',
    espaco: 'Vaso',
    luz: 'Meia Sombra',
    tempoColheita: 'Médio',
    dificuldade: 'Fácil',
    rega: 2,
    mesesPlantio: [3, 4, 8, 9, 10],
    toxicidade: 'cru_seguro',
    categoria: 'fruto'
  },
  {
    id: 'guaco',
    nome: 'Guaco',
    cientifico: 'Mikania glomerata',
    beneficio: 'Ação broncodilatadora e expectorante potente. Rico em cumarina.',
    uso: 'Principalmente na forma de xarope caseiro ou chás (uso medicinal).',
    cultivo: 'Trepadeira vigorosa. Plante por estacas ou mudas perto de cercas ou caramanchões. Sol pleno ou meia sombra. Gosta de solo úmido e rico em matéria orgânica.',
    comoPlantarDetalhado: 'SOLO: Rico e bem drenado. | PLANTIO: Estacas de 20cm enraízam fácil. Apoie perto de uma grade ou cerca, ela é trepadeira. | REGA: Regular, mantenha o solo úmido. | COLHEITA: O ano todo, colha as folhas maduras. | ERRO COMUM: Não dar suporte — ela precisa subir. | DICA DE OURO: As folhas amassam e soltam um cheiro forte característico de "remédio", que é a cumarina.',
    companheiras: 'Maracujá, Chuchu (outras trepadeiras vigorosas)',
    pragas: 'Bem resistente a pragas.',
    epocaIdeal: 'Ano todo',
    nutricional: 'Possui a cumarina como principal marcador químico, que relaxa a musculatura do pulmão.',
    medicinal: 'Reconhecido no Brasil pelo SUS (RENAME) como fitoterápico expectorante e broncodilatador. Trata tosse e asma. Atenção: Devido ao efeito da cumarina (anticoagulante), não deve ser usado por gestantes, lactantes, e quem toma remédios para circulação.',
    cor: 'bg-emerald-100',
    imagem: '/images/guaco.png',
    espaco: 'Quintal',
    luz: 'Sol Pleno',
    tempoColheita: 'Médio',
    dificuldade: 'Fácil',
    rega: 2,
    mesesPlantio: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    toxicidade: 'atencao_identificacao',
    categoria: 'medicinal'
  },
  {
    id: 'assa-peixe',
    nome: 'Assa-peixe',
    cientifico: 'Vernonia polyanthes',
    beneficio: 'Expectorante e diurético. Ótimo contra tosse teimosa.',
    uso: 'Folhas empanadas (ficam parecendo um peixinho frito) ou chás/xaropes.',
    cultivo: 'Arbusto grande e rústico que nasce espontâneo em pastos e terrenos baldios. Se plantar no quintal, dê espaço (chega a 3 metros).',
    comoPlantarDetalhado: 'SOLO: Nasce até em solos pobres e compactados. | PLANTIO: Propagação por sementes voadoras ou estaquia. | REGA: Baixa. Muito resistente à seca. | COLHEITA: O ano todo. | ERRO COMUM: Plantar em local apertado. | DICA DE OURO: As flores brancas atraem muitas abelhas e produzem um mel medicinal excelente.',
    companheiras: 'Goiabeira, Pitangueira (árvores rústicas)',
    pragas: 'Muito rústica, sem pragas significativas.',
    epocaIdeal: 'Ano todo',
    nutricional: 'Rica em minerais, pode ser consumida frita ou refogada.',
    medicinal: 'Tradicionalmente usada no Brasil para bronquite, gripes fortes e tosse com catarro. Faz ótima sinergia com o Guaco em xaropes caseiros.',
    cor: 'bg-green-100',
    imagem: '/images/assa-peixe.png',
    espaco: 'Quintal',
    luz: 'Sol Pleno',
    tempoColheita: 'Longo',
    dificuldade: 'Fácil',
    rega: 1,
    mesesPlantio: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    toxicidade: 'cru_seguro',
    categoria: 'medicinal'
  }
];

// ─── PLANT GROWTH TIMINGS ─────────────────────────────────────────────────────
// Defines species-specific germination days, total growth cycle, and weekly watering needs

export interface PlantTiming {
  germinacaoDias: number;    // days in seed stage before sprouting
  cicloTotalDias: number;    // total days from planting to full maturity
  regaSemanal: number;       // ideal waterings per week
}

export const PLANT_TIMINGS: Record<string, PlantTiming> = {
  'beldroega':       { germinacaoDias: 3,  cicloTotalDias: 25,  regaSemanal: 1 },
  'portulaca':       { germinacaoDias: 3,  cicloTotalDias: 25,  regaSemanal: 1 },
  'caruru':          { germinacaoDias: 5,  cicloTotalDias: 30,  regaSemanal: 1 },
  'dente-de-leao':   { germinacaoDias: 5,  cicloTotalDias: 35,  regaSemanal: 1 },
  'trapoeraba':      { germinacaoDias: 5,  cicloTotalDias: 40,  regaSemanal: 3 },
  'major-gomes':     { germinacaoDias: 5,  cicloTotalDias: 45,  regaSemanal: 2 },
  'serralha':        { germinacaoDias: 7,  cicloTotalDias: 35,  regaSemanal: 2 },
  'almeirao-roxo':   { germinacaoDias: 7,  cicloTotalDias: 40,  regaSemanal: 2 },
  'begonia':         { germinacaoDias: 7,  cicloTotalDias: 45,  regaSemanal: 2 },
  'beijinho':        { germinacaoDias: 7,  cicloTotalDias: 45,  regaSemanal: 3 },
  'capuchinha':      { germinacaoDias: 7,  cicloTotalDias: 55,  regaSemanal: 2 },
  'maxixe':          { germinacaoDias: 7,  cicloTotalDias: 45,  regaSemanal: 2 },
  'azedinha':        { germinacaoDias: 7,  cicloTotalDias: 50,  regaSemanal: 3 },
  'physalis':        { germinacaoDias: 10, cicloTotalDias: 55,  regaSemanal: 2 },
  'peixinho':        { germinacaoDias: 10, cicloTotalDias: 50,  regaSemanal: 2 },
  'bertalha':        { germinacaoDias: 10, cicloTotalDias: 55,  regaSemanal: 3 },
  'jambu':           { germinacaoDias: 10, cicloTotalDias: 60,  regaSemanal: 3 },
  'vinagreira':      { germinacaoDias: 10, cicloTotalDias: 70,  regaSemanal: 1 },
  'chuchu-de-vento': { germinacaoDias: 10, cicloTotalDias: 60,  regaSemanal: 3 },
  'guaco':           { germinacaoDias: 10, cicloTotalDias: 60,  regaSemanal: 2 },
  'ora-pro-nobis':   { germinacaoDias: 14, cicloTotalDias: 75,  regaSemanal: 1 },
  'taioba':          { germinacaoDias: 14, cicloTotalDias: 90,  regaSemanal: 3 },
  'capeba':          { germinacaoDias: 14, cicloTotalDias: 75,  regaSemanal: 3 },
  'lirio-amarelo':   { germinacaoDias: 14, cicloTotalDias: 80,  regaSemanal: 2 },
  'palma':           { germinacaoDias: 14, cicloTotalDias: 80,  regaSemanal: 1 },
  'mandioca-mansa':  { germinacaoDias: 14, cicloTotalDias: 90,  regaSemanal: 1 },
  'cubiu':           { germinacaoDias: 14, cicloTotalDias: 90,  regaSemanal: 3 },
  'assa-peixe':      { germinacaoDias: 14, cicloTotalDias: 80,  regaSemanal: 1 },
  'pixirica':        { germinacaoDias: 21, cicloTotalDias: 90,  regaSemanal: 3 },
  'aria':            { germinacaoDias: 21, cicloTotalDias: 90,  regaSemanal: 3 },
  'gueroba':         { germinacaoDias: 21, cicloTotalDias: 90,  regaSemanal: 1 },
};

export const DEFAULT_TIMING: PlantTiming = { germinacaoDias: 7, cicloTotalDias: 45, regaSemanal: 2 };

// Calculates growth % for a plant based on species timing, watering history, and synergy
export function calcularGrowth(
  diasPlantio: number,
  regasCount: number | undefined,
  pancId: string,
  sinergiaAtiva?: boolean
): number {
  const timing = PLANT_TIMINGS[pancId] ?? DEFAULT_TIMING;

  // 1. Base temporal growth (0 to 100)
  const crescTemporal = Math.min(100, (diasPlantio / timing.cicloTotalDias) * 100);

  // 2. Watering factor (0.15 to 1.0) — never fully zero so plant shows SOME progress
  const regasEsperadas = Math.max(1, (diasPlantio / 7) * timing.regaSemanal);
  const regasFeitas = regasCount ?? Math.max(1, Math.floor(diasPlantio / (7 / timing.regaSemanal)));
  const fatorRega = Math.min(1.0, Math.max(0.15, regasFeitas / regasEsperadas));

  // 3. Synergy bonus (+15%)
  const fatorSinergia = sinergiaAtiva ? 1.15 : 1.0;

  // 4. Final result clamped 0-100
  return Math.min(100, Math.max(0, crescTemporal * fatorRega * fatorSinergia));
}

export const PANC_DO_MES = {
  nome: 'Ora-pro-nóbis',
  titulo: 'A Carne dos Pobres',
  descricao: 'Com mais de 25% de proteína, esta planta é a rainha dos quintais de Sorocaba. Fácil de plantar por estaca e não exige quase nada de água.',
  dica: 'Use as folhas frescas no feijão para aumentar o valor nutritivo sem mudar o gosto!',
  imagem: '/images/ora-pro-nobis.jpg'
};

export const EVENTOS: Evento[] = [
  {
    id: 'e1',
    titulo: 'Mutirão de Plantio de Peixinho',
    data: '2026-04-12T14:00:00Z',
    local: 'Horta Comunitária do Éden',
    categoria: 'Mão na Massa'
  },
  {
    id: 'e2',
    titulo: 'Degustação de Geleia de Hibisco',
    data: '2026-04-18T09:00:00Z',
    local: 'Feira do Vitoria Régia',
    categoria: 'Gastronomia'
  },
  {
    id: 'e3',
    titulo: 'Oficina de Identificação Botânica',
    data: '2026-04-22T15:30:00Z',
    local: 'Parque das Águas',
    categoria: 'Educação'
  },
  {
    id: 'e4',
    titulo: 'Troca de Sementes e Mudas PANC',
    data: '2026-04-25T10:00:00Z',
    local: 'Centro Recreativo Central',
    categoria: 'Comunidade'
  }
];

export const RECEITAS_PANC: Receita[] = [
  {
    id: 'r1',
    nome: 'Refogado de Taioba com Alho',
    pancPrincipal: 'Taioba',
    tempo: '15 min',
    dificuldade: 'Fácil',
    porcoes: '4 porções',
    requiresChecklist: true,
    ingredientes: [
      '1 maço de folhas de Taioba lavadas',
      '3 dentes de alho picados',
      '2 colheres de sopa de azeite',
      'Sal e pimenta a gosto'
    ],
    modoPreparo: [
      'Retire os talos e pique a folhas de Taioba.',
      'Aqueça o azeite e doure o alho.',
      'Refogue a Taioba rapidamente até murchar.',
      'Atenção: A Taioba (Xanthosoma sagittifolium) nunca deve ser consumida crua. Garantir que as folhas estão bem refogadas neutraliza o oxalato de cálcio.'
    ],
    imagem: '/images/receita_taioba.png',
    arquivoUrl: '/ebooks/receita_taioba.pdf'
  },
  {
    id: 'r2',
    nome: 'Peixinho-da-horta Empanado',
    pancPrincipal: 'Peixinho-da-horta',
    tempo: '30 min',
    dificuldade: 'Médio',
    porcoes: 'Petisco para 3',
    ingredientes: [
      'Folhas grandes de Peixinho-da-horta',
      '1 xícara de farinha de trigo',
      '1/2 xícara de água gelada ou cerveja',
      'Óleo para fritar',
      'Sal e limão para temperar'
    ],
    modoPreparo: [
      'Lave bem e seque as folhas do Peixinho.',
      'Misture a farinha e o líquido até formar uma massa homogênea.',
      'Aqueça o óleo em uma frigideira.',
      'Mergulhe cada folha na massa e frite até dourar de ambos os lados.',
      'Sirva quente acompanhado de limão.'
    ],
    imagem: '/images/receita_peixinho.png',
    arquivoUrl: '/ebooks/receita_peixinho.pdf'
  },
  {
    id: 'r3',
    nome: 'Suco Verde com Ora-pro-nóbis',
    pancPrincipal: 'Ora-pro-nóbis',
    tempo: '5 min',
    dificuldade: 'Fácil',
    porcoes: '2 copos',
    ingredientes: [
      '10 folhas de Ora-pro-nóbis frescas',
      '1 maçã picada',
      'Suco de 1 limão',
      '300ml de água de coco ou água mineral'
    ],
    modoPreparo: [
      'Lave bem as folhas de Ora-pro-nóbis.',
      'Coloque todos os ingredientes no liquidificador.',
      'Bata até obter uma mistura homogênea.',
      'Coe se preferir e sirva gelado!'
    ],
    imagem: '/images/receita_sucoverde_ora.png',
    arquivoUrl: '/ebooks/receita_orapronobis.pdf'
  },
  {
    id: 'r4',
    nome: 'Salada Refrescante de Beldroega',
    pancPrincipal: 'Beldroega',
    tempo: '10 min',
    dificuldade: 'Fácil',
    porcoes: '2 porções',
    ingredientes: [
      '1 maço de folhas de Beldroega',
      '1 tomate picado',
      '1/2 cebola roxa em fatias',
      'Azeite, limão e sal para temperar'
    ],
    modoPreparo: [
      'Higienize bem a beldroega e retire as folhas mais tenras.',
      'Em uma tigela, misture a beldroega, o tomate e a cebola.',
      'Tempere a gosto com azeite, sal e limão.',
      'Consuma fresca para aproveitar ao máximo o seu Ômega 3.'
    ],
    imagem: '/images/receita_salada_beldroega.png',
    arquivoUrl: '/ebooks/receita_beldroega.pdf'
  },
  {
    id: 'r5',
    nome: 'Risoto de Flores de Capuchinha',
    pancPrincipal: 'Capuchinha',
    tempo: '40 min',
    dificuldade: 'Médio',
    porcoes: '4 porções',
    ingredientes: [
      '2 xícaras de arroz arbóreo',
      '1/2 cebola picada',
      '1 cálice de vinho branco',
      '1 litro de caldo de legumes quente',
      '1 xícara de flores e folhas de Capuchinha picadas',
      '2 colheres de sopa de manteiga',
      'Queijo parmesão ralado a gosto'
    ],
    modoPreparo: [
      'Refogue a cebola em uma colher de manteiga até ficar transparente.',
      'Adicione o arroz e frite por 2 minutos. Adicione o vinho branco e mexa até evaporar.',
      'Vá adicionando o caldo de legumes aos poucos, mexendo sempre, até o arroz ficar al dente.',
      'Desligue o fogo, adicione as flores e folhas de Capuchinha (guarde algumas para decorar), o restante da manteiga e o queijo.',
      'Misture bem, tampe por 2 minutos e sirva imediatamente decorado com as flores inteiras.'
    ],
    imagem: '/images/receita_risoto_capuchinha.png',
    arquivoUrl: '/ebooks/receita_capuchinha.pdf'
  },
  {
    id: 'r6',
    nome: 'Pesto de Dente-de-leão',
    pancPrincipal: 'Dente-de-leão',
    tempo: '10 min',
    dificuldade: 'Fácil',
    porcoes: '1 pote (200g)',
    ingredientes: [
      '2 xícaras de folhas jovens de Dente-de-leão lavadas',
      '1/3 de xícara de nozes ou castanha de caju',
      '1/3 de xícara de queijo parmesão',
      '2 dentes de alho',
      '1/2 xícara de azeite extra virgem',
      'Sal e pimenta a gosto'
    ],
    modoPreparo: [
      'Toste levemente as nozes em uma frigideira.',
      'No processador de alimentos ou liquidificador, junte as folhas de dente-de-leão, o alho, as nozes e o queijo.',
      'Bata em modo pulsar enquanto adiciona o azeite aos poucos, até formar uma pasta rústica.',
      'Tempere com sal e pimenta.',
      'Excelente para servir com massas, torradas ou como tempero para saladas.'
    ],
    imagem: '/images/receita_pesto_denteleao.png',
    arquivoUrl: '/ebooks/receita_dentedeleao.pdf'
  },
  {
    id: 'r7',
    nome: 'Omelete Verde de Ora-pro-nóbis',
    pancPrincipal: 'Ora-pro-nóbis',
    tempo: '10 min',
    dificuldade: 'Fácil',
    porcoes: '1 porção',
    ingredientes: [
      '2 ovos',
      '1 punhado de folhas de Ora-pro-nóbis frescas picadas',
      '1 dente de alho amassado',
      '1 colher de sopa de azeite',
      'Sal e pimenta a gosto',
      'Queijo (opcional)'
    ],
    modoPreparo: [
      'Bata os ovos em uma tigela com sal e pimenta.',
      'Refogue o alho no azeite por 30 segundos.',
      'Adicione as folhas de Ora-pro-nóbis e misture rapidamente por 1 minuto (ficam verde-brilhantes).',
      'Despeje os ovos batidos sobre as folhas na frigideira.',
      'Quando as bordas estiverem firmes, dobre o omelete ao meio.',
      'Sirva imediatamente. Adicione queijo ralado se desejar.'
    ],
    imagem: '/images/omelete_verde_orapronobis.png',
    arquivoUrl: '/ebooks/receita_omelete_opn.pdf'
  },
  {
    id: 'r8',
    nome: 'Chá Digestivo de Serralha e Gengibre',
    pancPrincipal: 'Serralha',
    tempo: '10 min',
    dificuldade: 'Fácil',
    porcoes: '2 xícaras',
    ingredientes: [
      '1 maço pequeno de folhas jovens de Serralha',
      '1 pedaço de 2cm de gengibre fresco fatiado',
      '500ml de água filtrada',
      'Mel a gosto',
      'Suco de meio limão'
    ],
    modoPreparo: [
      'Lave bem as folhas de Serralha.',
      'Aqueça a água até quase ferver (não deixe borbulhar).',
      'Despeje a água quente sobre as folhas de Serralha e o gengibre.',
      'Tampe e deixe em infusão por 8 minutos.',
      'Coe, adicione o suco de limão e adoce com mel.',
      'Beba após as refeições para auxiliar a digestão e desintoxicar o fígado.'
    ],
    imagem: '/images/cha_serralha_gengibre.png',
    arquivoUrl: '/ebooks/receita_cha_serralha.pdf'
  },
  {
    id: 'r9',
    nome: 'Tapioca com Creme de Bertalha',
    pancPrincipal: 'Bertalha',
    tempo: '20 min',
    dificuldade: 'Fácil',
    porcoes: '2 porções',
    requiresChecklist: true,
    ingredientes: [
      '200g de goma de tapioca hidratada',
      '1 maço de Bertalha branqueada (2 min em água fervente + água gelada)',
      '1 dente de alho',
      '2 colheres de sopa de azeite',
      'Sal e noz-moscada a gosto',
      '50g de queijo cottage ou ricota'
    ],
    modoPreparo: [
      'Branqueie a Bertalha: 2 minutos em água fervente, depois água gelada. Esprema bem e pique.',
      'Refogue o alho no azeite, adicione a Bertalha picada e tempere com sal e noz-moscada.',
      'Misture com o queijo cottage até formar um creme.',
      'Prepare a tapioca na chapa quente seca até firmar dos dois lados.',
      'Recheie com o creme de Bertalha e sirva dobrado.',
      'Dica: a mucilagem da Bertalha deixa o creme naturalmente cremoso sem precisar de creme de leite.'
    ],
    imagem: '/images/tapioca_creme_bertalha.png',
    arquivoUrl: '/ebooks/receita_tapioca_bertalha.pdf'
  },
  {
    id: 'r10',
    nome: 'Geleia de Pétalas de Capuchinha',
    pancPrincipal: 'Capuchinha',
    tempo: '45 min',
    dificuldade: 'Médio',
    porcoes: '2 potes de 200g',
    ingredientes: [
      '2 xícaras de pétalas de Capuchinha bem compactadas (sem o miolo verde)',
      '300g de açúcar cristal',
      'Suco de 1 limão',
      '100ml de água'
    ],
    modoPreparo: [
      'Lave delicadamente as pétalas e seque com papel toalha.',
      'Em uma panela, misture o açúcar, a água e o suco de limão.',
      'Leve ao fogo médio até o açúcar dissolver completamente.',
      'Adicione as pétalas e cozinhe em fogo baixo por 20-25 minutos, mexendo ocasionalmente.',
      'Teste o ponto: uma gota no prato frio deve firmar em 30 segundos.',
      'Envase quente em potes de vidro esterilizados e feche imediatamente.',
      'A geleia terá cor dourada-alaranjada e sabor adocicado com leve picância floral. Ótima com pão e queijo.'
    ],
    imagem: '/images/geleia_capuchinha.png',
    arquivoUrl: '/ebooks/receita_geleia_capuchinha.pdf'
  },
  {
    id: 'r11',
    nome: 'Carpaccio de Trapoeraba com Vinagrete Cítrico',
    pancPrincipal: 'Trapoeraba',
    tempo: '15 min',
    dificuldade: 'Fácil',
    porcoes: '2 porções',
    ingredientes: [
      '1 maço grande de Trapoeraba (ponteiras tenras de 10cm)',
      '1 laranja (suco + raspas da casca)',
      '2 colheres de sopa de azeite extra virgem',
      '1 colher de chá de vinagre de maçã',
      'Sal e pimenta rosa a gosto',
      'Sementes de romã ou girassol para decorar'
    ],
    modoPreparo: [
      'Selecione apenas as ponteiras mais tenras da Trapoeraba (evite talos grossos e duros).',
      'Lave bem e seque com cuidado.',
      'Em um bowl, misture o suco de laranja, as raspas, o azeite, o vinagre, sal e pimenta.',
      'Disponha as ramas de Trapoeraba em um prato formando um carpaccio.',
      'Regue com o vinagrete cítrico.',
      'Decore com as sementes e sirva imediatamente como entrada ou acompanhamento.',
      'O contraste entre a crocância da Trapoeraba e a acidez da laranja é surpreendente!'
    ],
    imagem: '/images/carpaccio_trapoeraba.png',
    arquivoUrl: '/ebooks/receita_carpaccio_trapoeraba.pdf'
  }
];

export const EBOOKS: EBook[] = [
  {
    id: 'eb1',
    titulo: 'Manual de Hortaliças Não-Convencionais (Embrapa)',
    descricao: 'Manual oficial da Embrapa com fichas técnicas detalhadas de hortaliças não convencionais cultivadas no Brasil, incluindo valor nutricional e formas de preparo.',
    arquivoUrl: 'https://www.embrapa.br/documents/1355008/0/Manual+de+Hortali%C3%A7as+N%C3%A3o-Convencionais.pdf',
    tamanho: 'PDF Oficial Embrapa'
  },
  {
    id: 'eb2',
    titulo: 'Plantas Alimentícias Não Convencionais no Brasil (PANC)',
    descricao: 'Publicação da Embrapa Hortaliças com catálogo ilustrado de PANCs, sua distribuição geográfica, uso culinário e orientações para cultivo em hortas urbanas.',
    arquivoUrl: 'https://www.embrapa.br/hortalicas/busca-de-publicacoes/-/publicacao/1064577/plantas-alimenticias-nao-convencionais-panc-no-brasil',
    tamanho: 'Embrapa Hortaliças'
  },
  {
    id: 'eb3',
    titulo: 'Segurança Alimentar com PANCs — Guia Prático (FAO/ONU)',
    descricao: 'Guia da FAO sobre alimentação sustentável com plantas nativas e não convencionais, abordando segurança alimentar, biodiversidade e resiliência alimentar urbana.',
    arquivoUrl: 'https://www.fao.org/3/i3107pt/i3107pt.pdf',
    tamanho: 'PDF FAO (ONU)'
  },
  {
    id: 'eb4',
    titulo: 'Hortas Urbanas e Agricultura Familiar — Ministério da Agricultura',
    descricao: 'Cartilha oficial do MAPA sobre implantação e manejo de hortas urbanas comunitárias, com técnicas de agroecologia acessíveis para qualquer quintal.',
    arquivoUrl: 'https://www.gov.br/agricultura/pt-br/assuntos/agricultura-familiar/garantia-safra/documentos-e-publicacoes/cartilha-hortas.pdf',
    tamanho: 'PDF Governo Federal'
  },
  {
    id: 'eb5',
    titulo: 'Culinária com PANCs — Receitas e Técnicas (IAC/SP)',
    descricao: 'Publicação do Instituto Agronômico de Campinas com receitas testadas e aprovadas usando PANCs do estado de São Paulo, incluindo técnicas de branqueamento e conservação.',
    arquivoUrl: 'https://www.iac.sp.gov.br/areadoinstituto/publicacoes/publicacoesonline.php',
    tamanho: 'IAC Campinas'
  }
];

export const REGIOES_PANC = {
  norte: { 
    nome: 'Norte', 
    especies: ['Jambu', 'Cubiu', 'Ariá', 'Taioba', 'Vinagreira', 'Caruru'],
    pancDestaque: 'Jambu',
    desc: 'O reino das plantas que "tremem"! O Jambu é a estrela, essencial no tacacá, mas a região oferece uma biodiversidade incrível de raízes e folhas espontâneas.' 
  },
  nordeste: { 
    nome: 'Nordeste', 
    especies: ['Palma', 'Maxixe', 'Beldroega', 'Ora-pro-nóbis', 'Chuchu-de-vento', 'Portulaca'],
    pancDestaque: 'Palma',
    desc: 'Resistência é a palavra. A Palma é um cacto que salva vidas e pratos, enquanto a Beldroega nasce em qualquer frestinha de terra seca.' 
  },
  centro: { 
    nome: 'Centro-Oeste', 
    especies: ['Gueroba', 'Serralha', 'Beldroega', 'Major-gomes', 'Caruru', 'Mandioca-mansa'],
    pancDestaque: 'Gueroba',
    desc: 'Cerrado brasileiro em sua potência. A Gueroba traz o amargor característico, e a Serralha cresce forte nos campos abertos.' 
  },
  sudeste: { 
    nome: 'Sudeste', 
    especies: ['Serralha', 'Beldroega', 'Caruru', 'Capuchinha', 'Bertalha', 'Almeirão-Roxo', 'Dente-de-Leão', 'Trapoeraba', 'Azedinha', 'Peixinho-da-Horta', 'Capeba', 'Begônia', 'Beijinho', 'Lírio-Amarelo', 'Pixirica', 'Taioba', 'Ora-pro-nóbis'],
    pancDestaque: 'Ora-pro-nóbis',
    desc: 'A maior diversidade de PANCs "esquecidas". Do Peixinho-da-horta que parece frito à Ora-pro-nóbis, a carne dos pobres.' 
  },
  sul: { 
    nome: 'Sul', 
    especies: ['Physalis', 'Peixinho-da-horta', 'Capuchinha', 'Azedinha', 'Dente-de-leão', 'Serralha'],
    pancDestaque: 'Physalis',
    desc: 'Clima ameno que favorece plantas delicadas como a Physalis e a Capuchinha, além das rústicas que gostam de frio como o Dente-de-leão.' 
  }
};


export const QUIZ_EMPREENDEDORISMO = [
  {
    pergunta: "Qual é a técnica mais rentável para reproduzir Ora-pro-nóbis vendendo para a comunidade local na feira?",
    opcoes: [
        "Extração da semente com pinça sob o farol",
        "Por estaquia (espetando pedaços do galho adulto adubados em copinhos plásticos reciclados)",
        "Não se vende, só dá na Mata Atlântica",
        "Hibridização em laboratório quimio-genético"
    ],
    resposta: 1,
    explicacao: "Estaquia custa absolutamente zero reais (rápido) e é o jeito mais inteligente de escalar mudas em massa. O lucro local para mudinhas de Ora é gigantesco sem precisar sementes!"
  },
  {
    pergunta: "Para atrair vizinhos pelo WhatsApp, qual produto processado tem um imenso apelo de Feira Comunitária por causa do apelo Fitness/Vegano?",
    opcoes: [
        "Rapadura e querosene",
        "Sal grosso batido da mangueira",
        "Pães Verdes (Serralha/Ora-pro-nóbis) e Geleia PANC colorida com Capuchinha",
        "Churrasco"
    ],
    resposta: 2,
    explicacao: "Agregar valor nas farinhas ao criar pães de cor (Pães verdes são um trunfo visual de vendas), além do docinho de Geleia que é exótico mas vindo do quintal!"
  },
  {
    pergunta: "Qual é o principal diferencial de uma muda de PANC vendida em 'copinho reciclado' comparado a uma muda comum de viveiro?",
    opcoes: [
      "A muda cresce mais rápido por estar em plástico reciclado",
      "O apelo sustentável e comunitário — agrega valor emocional e ambiental ao produto",
      "Copinhos reciclados têm melhor drenagem",
      "Não há diferença, é apenas estética"
    ],
    resposta: 1,
    explicacao: "O empreendedorismo de quintal vende mais do que plantas — vende história, sustentabilidade e conexão comunitária. Um copinho de iogurte reciclado conta uma história que uma sacola plástica de viveiro jamais contaria!"
  },
  {
    pergunta: "Qual estratégia de precificação é mais inteligente para vender mudas de PANC em uma feirinha de bairro?",
    opcoes: [
      "Cobrar o mesmo que os viveiros grandes",
      "Dar de graça para criar clientela futura de produtos processados",
      "Preço baixo acessível + combo (3 mudas por R$X) + receita impressa de brinde",
      "Cobrar alto pois são plantas raras"
    ],
    resposta: 2,
    explicacao: "A estratégia de combo (3 por X) aumenta o ticket médio, e uma receita de brinde cria valor e fideliza: o cliente experimenta, gosta e volta para comprar mais mudas e os produtos processados (pão, geleia, chá)."
  },
  {
    pergunta: "O que é 'agregar valor' no contexto de PANCs para empreendedorismo comunitário?",
    opcoes: [
      "Vender a planta por um preço mais alto do que vale",
      "Transformar a matéria-prima bruta (folha) em produtos com maior valor de mercado (pão, geleia, cosméticos, chás)",
      "Importar espécies raras para vender como PANCs",
      "Criar uma marca registrada para uma única planta"
    ],
    resposta: 1,
    explicacao: "Agregar valor transforma R$2 de folhas em R$15 de geleia, R$8 de pão verde, ou R$12 de cosméticos artesanais. É o coração do empreendedorismo de quintal — sair da venda de commodity para produto elaborado."
  },
  {
    pergunta: "Qual canal de venda tem menor custo e maior alcance local para começar a vender PANCs?",
    opcoes: [
      "Montar uma loja física com estoque",
      "WhatsApp Business + grupos de vizinhança + Instagram local — vendas diretas sem comissão",
      "Contratar representante de vendas",
      "Registrar empresa formal e entrar em supermercados"
    ],
    resposta: 1,
    explicacao: "WhatsApp Business com catálogo, grupos de bairro e Instagram são custo zero e criam relação pessoal de confiança. A venda direta entre vizinhos é o modelo mais eficiente para quem está começando."
  },
  {
    pergunta: "Qual produto de PANC tem melhor prateleira (dura mais tempo) para vender em feiras?",
    opcoes: [
      "Folhas frescas colhidas no dia",
      "Mudas vivas em copinhos",
      "Geleias, chás secos e temperos desidratados — produtos com meses de validade",
      "Sucos verdes naturais"
    ],
    resposta: 2,
    explicacao: "Geleias (validade 12 meses), chás secos (6-12 meses) e temperos desidratados são os 'produtos estrela' do empreendedor de PANC: produção em épocas de abundância, venda o ano todo, sem risco de perda."
  },
  {
    pergunta: "Como usar a 'Escola da Vizinhança' como estratégia de negócio com PANCs?",
    opcoes: [
      "Dar aulas particulares caras para poucas pessoas",
      "Oferecer oficinas gratuitas de culinária e plantio para criar confiança e clientes fiéis no bairro",
      "Criar um curso online pago antes de ter qualquer produto",
      "Não tem relação — ensinar e vender são coisas separadas"
    ],
    resposta: 1,
    explicacao: "Quem ensina, vira autoridade. Officinas gratuitas de culinária PANC, troca de mudas e mutirões de plantio constroem confiança e criam uma rede de clientes fiéis que voltam para comprar seus produtos processados."
  },
  {
    pergunta: "Qual é o melhor modelo de embalagem para um pão verde de PANC vendido na feirinha local?",
    opcoes: [
      "Sacola plástica descartável comum",
      "Caixa de papelão simples sem identificação",
      "Papel kraft com identificação da planta usada, modo de armazenamento e história curta do produto",
      "Sem embalagem — vender a granel"
    ],
    resposta: 2,
    explicacao: "Papel kraft (rústico, sustentável) + etiqueta com identidade visual + historia curta do ingrediente PANC transformam um pão em experiência. O cliente compra o produto, mas conta a história para os amigos — marketing gratuito!"
  },
  {
    pergunta: "Qual PANC tem maior potencial para produção de cosmético artesanal vendável (sabonete, creme)?",
    opcoes: [
      "Beldroega — ômega 3 torna a pele hidratada e jovem",
      "Taioba — rica em ferro que colore o cosmético",
      "Dente-de-leão — raiz tem propriedades anti-inflamatórias e efeito detox para a pele",
      "Ambas a Beldroega e o Dente-de-leão são excelentes opções"
    ],
    resposta: 3,
    explicacao: "Beldroega (ômega 3 hidratante) e Dente-de-leão (anti-inflamatório, detox) são as duas estrelas dos cosméticos PANC. Sabonetes, cremes e séruns com esses ingredientes têm altíssimo apelo no mercado natural e orgânico."
  }
];

export const QUIZ_FARMACIA = [
  {
    pergunta: "O açúcar mascavo empilhado com folhas de Peixinho-da-horta serve para quê na Farmácia Viva?",
    opcoes: [
        "Caldo para molho",
        "Xarope expectorante natural por osmo-extração — extrai os óleos medicinais das folhas sem calor",
        "Mata formigas",
        "Afastar ácaro"
    ],
    resposta: 1,
    explicacao: "O açúcar 'puxa' os compostos medicinais das folhas por osmose (sem calor), criando um xarope viscoso e naturalmente adoçado com propriedades expectorantes e antibacterianas. Perfeito para tosse."
  },
  {
    pergunta: "Por que ervas frescas recém-colhidas exigem maior quantidade no chá do que ervas secas de sachê?",
    opcoes: [
        "Ervas de sachê são mais antigas e perderam potência",
        "Ervas frescas têm alto teor de água (80%) — precisam de 3x mais volume para a mesma concentração de princípios ativos",
        "A embalagem plástica do sachê concentra o princípio ativo",
        "Não há diferença de quantidade"
    ],
    resposta: 1,
    explicacao: "Ervas frescas são 70-80% água. Para uma infusão com mesma concentração medicinal de 1g de erva seca, você precisa de 3-4g de erva fresca. Macere (amasse) antes de colocar na água quente para liberar os óleos essenciais."
  },
  {
    pergunta: "Qual PANC é usada na farmácia viva como antiparasitário intestinal natural?",
    opcoes: [
      "Ora-pro-nóbis — rica em proteínas",
      "Capuchinha — contém glucosinolatos com ação antiparasitária comprovada",
      "Beldroega — ômega 3 elimina parasitas",
      "Begônia — vitamina C mata vermes"
    ],
    resposta: 1,
    explicacao: "A Capuchinha possui glucosinolatos (os mesmos compostos do rábano e raiz-forte) com ação antiparasitária e antibacteriana comprovada em estudos. Era usada tradicionalmente como vermífugo e antibiótico natural."
  },
  {
    pergunta: "Como preparar um emplastro de Beldroega para queimaduras leves e picadas de inseto?",
    opcoes: [
      "Secar as folhas no sol e pulverizar sobre a ferida",
      "Ferver as folhas e usar a água como compressa quente",
      "Amassar as folhas frescas cruas até formar uma pasta e aplicar diretamente na área afetada",
      "Bater no liquidificador com vinagre e aplicar"
    ],
    resposta: 2,
    explicacao: "O emplastro de Beldroega crua é feito amassando as folhas até soltar o suco mucilaginoso. Aplicado diretamente, age como anti-inflamatório e refrescante. A mucilagem cria uma barreira protetora sobre a pele irritada."
  },
  {
    pergunta: "Qual é a diferença entre uma tintura, um chá e um xarope de PANC?",
    opcoes: [
      "São apenas nomes diferentes para o mesmo produto",
      "Tintura usa álcool como solvente (extrai mais compostos); chá usa água quente (rápido e suave); xarope usa açúcar/mel como conservante (dosagem concentrada)",
      "Tintura é para uso externo, chá é para beber, xarope é para a pele",
      "Xarope é o mais fraco e a tintura é a mais perigosa"
    ],
    resposta: 1,
    explicacao: "Cada método extrai compostos diferentes: álcool (tinturas) é mais eficiente para resinas e alcaloides; água quente (chás) extrai vitaminas e minerais; mel/açúcar (xaropes) conserva e extrai por osmose. A escolha depende do objetivo terapêutico."
  },
  {
    pergunta: "O chá de quais partes do Dente-de-leão tem ação diurética e protetora do fígado?",
    opcoes: [
      "Apenas das flores amarelas",
      "Das sementes voadores (papus brancos)",
      "Raiz torrada e folhas — ambas com propriedades hepatoprotetoras e diuréticas",
      "Apenas do caule suculento"
    ],
    resposta: 2,
    explicacao: "Tanto as folhas quanto a raiz do Dente-de-leão possuem compostos (taraxacina, taraxerina) com ação diurética e hepatoprotetora comprovada. A raiz torrada ainda serve como substituto do café sem cafeína!"
  },
  {
    pergunta: "Qual PANC tem ação anestésica local, podendo aliviar dor de dente temporariamente?",
    opcoes: [
      "Capuchinha — as flores adormecem a gengiva",
      "Jambu — o espilantol nas flores causa dormência anestésica",
      "Dente-de-leão — a seiva branca anestesia",
      "Ora-pro-nóbis — a mucilagem cobre e protege"
    ],
    resposta: 1,
    explicacao: "O Jambu contém espilantol, um anestésico vegetal potente. Morder uma flor de Jambu e pressionar contra o dente dolorido é um recurso de primeiros-socorros usado há séculos na Amazônia."
  },
  {
    pergunta: "Por que NÃO se deve usar chás medicinais de PANC como substituto de tratamento médico em doenças graves?",
    opcoes: [
      "Porque plantas medicinais nunca funcionam de verdade",
      "Porque plantas e medicamentos podem interagir, e doenças graves exigem diagnóstico preciso e medicação controlada",
      "Porque chás são ilegais como tratamento no Brasil",
      "Porque apenas médicos podem preparar chás corretamente"
    ],
    resposta: 1,
    explicacao: "A Farmácia Viva é complementar, não substituta. Plantas medicinais podem interagir com medicamentos (como o chá-verde com anticoagulantes), e doenças graves precisam de diagnóstico médico. Use PANCs para prevenção e cuidados leves."
  },
  {
    pergunta: "Como conservar corretamente ervas medicinais secas de PANCs em casa?",
    opcoes: [
      "Geladeira aberta sem tampa — o frio conserva",
      "Pote de vidro escuro com tampa hermética, em local seco e sem luz direta",
      "Saquinho plástico transparente na janela para pegar sol",
      "Não precisam de cuidados especiais"
    ],
    resposta: 1,
    explicacao: "Luz, umidade e calor são os inimigos das ervas secas. Potes de vidro escuros (ou âmbar) com tampa hermética, em local seco e fresco, preservam os princípios ativos por 6-12 meses. Identifique sempre com nome e data de coleta."
  },
  {
    pergunta: "Qual é o método correto para fazer um xarope caseiro de Peixinho-da-horta para tosse?",
    opcoes: [
      "Ferver as folhas por 1 hora e coar",
      "Alternar camadas de folhas limpas e açúcar mascavo em pote fechado, aguardar 48-72h para extração a frio",
      "Bater as folhas cruas no liquidificador com mel",
      "Macerar as folhas em álcool de cereais por 30 dias"
    ],
    resposta: 1,
    explicacao: "O xarope por osmo-extração a frio é o método correto: camadas alternadas de folhas + açúcar em pote fechado. Em 48-72h, o açúcar extrai os compostos medicinais sem calor, preservando princípios ativos termossensíveis. Rendimento: 200-300ml de xarope dourado."
  }
];

export const FLASHCARDS_EMPREENDEDORISMO = [
  {
    id: 'fce1',
    frenteUrl: '/images/empreendedorismo_feira_v2.png',
    versoTitulo: 'Mudas em Copinhos — Negócio de R$0',
    versoDescricao: 'Modelo: colete galhos de Ora-pro-nóbis, Capuchinha ou Trapoeraba (custo zero), prepare estacas de 20cm, plante em copinhos de iogurte reciclados com terra + composto. Em 3 semanas: muda enraizada pronta para vender. Preço sugerido: R$3-5 a unidade, R$10 o combo de 3 com receita impressa de brinde. Com 20 copinhos, a renda é de R$60-100. Canal de venda: WhatsApp do bairro, grupos de mães, feirinha de rua. Investimento inicial: R$0.'
  },
  {
    id: 'fce2',
    frenteUrl: '/images/empreendedorismo_feira_v2.png',
    versoTitulo: 'Pão Verde — Produto Estrela da Feira',
    versoDescricao: 'Receita base: bata no liquidificador 10 folhas de Ora-pro-nóbis ou Serralha com a água da receita do pão (não ferva — use crua para cor verde intensa). Use na massa normalmente. Resultado: pão verde-esmeralda com 30% mais proteína. Apelo de venda: é diferente, é saudável, é local, é instagramável. Embalagem: papel kraft + etiqueta com nome da PANC. Preço sugerido: R$15-25 por pão de 400g. Margem: ~60% sobre custo de ingredientes.'
  },
  {
    id: 'fce3',
    frenteUrl: '/images/empreendedorismo_feira_v2.png',
    versoTitulo: 'Geleia PANC — Produto de Maior Valor Agregado',
    versoDescricao: 'Receita base de geleia: 500g de pétalas de Capuchinha ou frutas de Pixirica + 350g de açúcar + suco de 1 limão. Cozinhe em fogo médio até engrossar (ponto de geleia). Envase em pote esterilizado quente. Validade: 12 meses. Custo estimado por pote de 200g: R$3-5. Preço de venda: R$18-25. Margem bruta: ~80%. Rótulo artesanal conta a história da planta — isso é o que justifica o preço premium. Pode vender online com entrega no bairro.'
  },
  {
    id: 'fce4',
    frenteUrl: '/images/empreendedorismo_feira_v2.png',
    versoTitulo: 'Oficina como Estratégia de Marketing',
    versoDescricao: 'Modelo: ofereça oficina gratuita de 2h no quintal ou praça (tema: culinária PANC ou como plantar). Limite: 10-15 pessoas. No final: mostre e venda seus produtos (mudas, geleias, pão). Resultado esperado: 70% dos participantes compram algo. Custo: praticamente zero (ingredientes de demonstração + sua hora). Benefício além da venda: cria reputação local de especialista, gera indicações boca a boca, forma uma rede de clientes fiéis que se tornam parceiros.'
  }
];

export const FLASHCARDS_FARMACIA = [
  {
    id: 'fcf1',
    frenteUrl: '/images/peixinho.jpg',
    versoTitulo: 'Peixinho-da-horta — Xarope Expectorante Caseiro',
    versoDescricao: 'Como fazer o xarope de osmo-extração: em um pote de vidro limpo, alterne camadas de folhas de Peixinho lavadas e secas com açúcar mascavo (mesma quantidade em peso). Feche com pano (respira, não fecha hermético). Aguarde 48-72h em temperatura ambiente. O açúcar "puxa" os compostos medicinais das folhas por osmose. Coe e guarde em geladeira por até 15 dias. Dose: 1 colher de chá a cada 4h para tosse e catarro. Para crianças acima de 2 anos: metade da dose.'
  },
  {
    id: 'fcf2',
    frenteUrl: '/images/farmacia_remedios_v2.png',
    versoTitulo: 'Beldroega — Emplastro Anti-inflamatório',
    versoDescricao: 'Uso externo: para queimaduras leves, picadas de inseto e irritações de pele. Como fazer: lave bem folhas frescas de Beldroega, amasse no pilão ou com garfo até soltar a mucilagem (líquido viscoso). Aplique a pasta diretamente sobre a área afetada. Cubra com gaze. Troque a cada 2h. A mucilagem cria barreira protetora, refresca e reduz inflamação. Atenção: uso EXTERNO apenas — não substitui tratamento médico em queimaduras graves ou feridas infectadas.'
  },
  {
    id: 'fcf3',
    frenteUrl: '/images/panc_jambu.png',
    versoTitulo: 'Jambu — Anestésico Natural de Emergência',
    versoDescricao: 'Uso: alívio temporário de dor de dente, afta e irritação de gengiva. Como usar: morda uma flor ou folha fresca de Jambu e pressione sobre o local dolorido por 2-3 minutos. O espilantol causa dormência anestésica que alivia por 20-40 minutos. Também serve: infusão concentrada de flores (1 punhado + 100ml água quente, 5 min) como bochecho. Importante: é um PALIATIVO de emergência — procure dentista para o problema real. Seguro para adultos e crianças acima de 5 anos.'
  },
  {
    id: 'fcf4',
    frenteUrl: '/images/farmacia_remedios_v2.png',
    versoTitulo: 'Chás Medicinais — Preparo Correto',
    versoDescricao: 'Infusão (folhas e flores): aqueça água até quase ferver (80-90°C), despeje sobre as ervas, tampe e aguarde 5-10 min. Decocção (raízes e cascas duras): coloque na água fria e ferva junto por 10-15 min. Ervas frescas: use 3x mais volume que a receita com erva seca (ex: 1 colher de erva seca = 3 colheres de erva fresca). Sempre macere (amasse) antes. Validade do chá preparado: 24h em geladeira. Dose padrão para adultos: 1 xícara (200ml) 2-3x ao dia.'
  }
];
