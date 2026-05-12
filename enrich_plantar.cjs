const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'constants.ts');
let content = fs.readFileSync(filePath, 'utf8');

// Enriched cultivo data per PANC
const enrichments = {
  'ora-pro-nobis': {
    cultivo: "Plante por estacas (galhos de 20-30cm) em solo rico em mat\u00e9ria org\u00e2nica. Enterre 2/3 do galho e mantenha \u00famido por 2 semanas. Sol pleno, regas 2x/semana ap\u00f3s pegar. Cresce como cerca-viva e produz em 3-4 meses. Colha as folhas jovens sem arrancar o galho. Adube com composto a cada 60 dias.",
    comoPlantarDetalhado: "SOLO: Misture 3 partes de terra com 1 de composto e 1 de areia. | PLANTIO: Corte galhos saud\u00e1veis de 20-30cm, retire as folhas da metade inferior e enterre 2/3 em solo \u00famido. | REGA: Di\u00e1ria nas 2 primeiras semanas, depois 2x por semana. | COLHEITA: A partir de 90 dias. Retire s\u00f3 as folhas jovens das pontas. | ERRO COMUM: Regar demais ap\u00f3s enraizada \u2014 ela \u00e9 um cacto e apodrece! | DICA DE OURO: Fa\u00e7a uma cerca-viva com ela: al\u00e9m de bonita, d\u00e1 comida o ano todo.",
    companheiras: "Taioba, Feij\u00e3o-de-corda, Banana",
    pragas: "Cochonilha (use calda de sab\u00e3o de coco)",
    epocaIdeal: "Set-Fev (meses quentes)"
  },
  'peixinho': {
    cultivo: "Plante por divis\u00e3o de touceira ou mudas em solo bem drenado. Prefere clima ameno (inverno paulista). Evite molhar diretamente as folhas aveludadas. Colha as folhas maiores da base ap\u00f3s 60 dias.",
    comoPlantarDetalhado: "SOLO: Drenagem \u00e9 tudo! Use 2 partes terra, 1 areia grossa, 1 composto. Fa\u00e7a furos extras no vaso. | PLANTIO: Plante mudas separando touceiras. Espa\u00e7amento de 20cm. | REGA: Regue o solo, NUNCA as folhas (os pelos acumulam \u00e1gua e apodrecem). 2-3x por semana. | COLHEITA: 60 dias. Retire as folhas mais externas e grandes. | ERRO COMUM: Molhar as folhas aveludadas \u2014 causa fungo e apodrece a planta. | DICA DE OURO: Ideal para vaso na varanda que pega sol de manh\u00e3. Empane e frite \u2014 vicia!",
    companheiras: "Alecrim, Tomilho, Lavanda",
    pragas: "Fungos (evite molhar as folhas, use canela em p\u00f3 no solo)",
    epocaIdeal: "Mar-Ago (meses frios)"
  },
  'beldroega': {
    cultivo: "Nasce espont\u00e2nea em solos f\u00e9rteis e ensolarados. Se encontrar no quintal, n\u00e3o arranque! Para plantar, espalhe sementes por cima da terra e n\u00e3o enterre. Muito sol e regas leves. Colha em 30 dias.",
    comoPlantarDetalhado: "SOLO: Qualquer terra f\u00e9rtil serve. Ela ama sol direto. | PLANTIO: Espalhe as sementinhas POR CIMA da terra e pressione levemente. N\u00e3o enterre! Elas precisam de luz para germinar. | REGA: Leve, 1x ao dia. Solo \u00famido, nunca encharcado. | COLHEITA: 25-30 dias! Uma das mais r\u00e1pidas. Corte os ramos tenros inteiros. | ERRO COMUM: Arrancar do quintal achando que \u00e9 mato \u2014 ela \u00e9 a planta terrestre com mais \u00d4mega-3 do planeta! | DICA DE OURO: Coma CRUA em saladas para aproveitar o \u00d4mega-3 (o calor destr\u00f3i).",
    companheiras: "Tomate, Alface, Cenoura",
    pragas: "Raramente atacada (planta extremamente r\u00fastica)",
    epocaIdeal: "O ano todo"
  },
  'serralha': {
    cultivo: "Plante sementes direto no solo a 0.5cm de profundidade. Sol pleno, solo razoavelmente f\u00e9rtil. Germina em 7-10 dias. Colha folhas jovens antes da flora\u00e7\u00e3o (ficam amargas demais depois).",
    comoPlantarDetalhado: "SOLO: Qualquer solo razo\u00e1vel em nutrientes. Adicione composto se for muito argiloso. | PLANTIO: Semeie a 0.5cm de profundidade, espa\u00e7amento de 15cm. Germina em 7-10 dias. | REGA: 2-3x por semana. Manter solo \u00famido mas sem encharcar. | COLHEITA: 30-40 dias. Colha ANTES de florescer \u2014 ap\u00f3s a flor, as folhas ficam muito amargas. | ERRO COMUM: Esperando florescer pra colher \u2014 o sabor fica insuport\u00e1vel! Colha jovem. | DICA DE OURO: Ela nasce sozinha em canteiros. Se vir na calçada limpa, pode coletar sementes.",
    companheiras: "Milho, Ab\u00f3bora, Feij\u00e3o",
    pragas: "Pulg\u00f5es (use calda de fumo ou \u00e1gua com sab\u00e3o)",
    epocaIdeal: "Mar-Ago (outono/inverno)"
  },
  'taioba': {
    cultivo: "Plante o rizoma (batata) a 10cm de profundidade em solo rico e \u00famido. Sombra parcial obrigat\u00f3ria. Mantenha o solo sempre \u00famido com cobertura morta. Colha folhas grandes ap\u00f3s 4-5 meses. NUNCA coma crua!",
    comoPlantarDetalhado: "SOLO: Rico em mat\u00e9ria org\u00e2nica, sempre \u00famido. Misture 2 partes terra + 1 composto + cobertura de folhas secas por cima. | PLANTIO: Enterre o rizoma (batata) a 10cm de profundidade. Precisa de SOMBRA PARCIAL (debaixo de \u00e1rvore \u00e9 perfeito). | REGA: Di\u00e1ria ou a cada 2 dias. Ela ama umidade, simula um ambiente de mata. | COLHEITA: 4-5 meses. Corte as folhas grandes maduras pelo talo. | ERRO COMUM: Comer CRUA \u2014 os cristais de oxalato machucam a garganta! Sempre ferva 2 min + \u00e1gua gelada. | DICA DE OURO: Plante debaixo de bananeira ou arvore frut\u00edfera. A sombra parcial \u00e9 perfeita.",
    companheiras: "Bananeira, Mam\u00e3o, Inhame",
    pragas: "Lesmas (use armadilha de cerveja)",
    epocaIdeal: "Ago-Nov (primavera)"
  },
  'trapoeraba': {
    cultivo: "Plante por estacas de 10-15cm em solo \u00famido com sombra parcial. Muito r\u00fastica, pega em qualquer lugar. Rega frequente. Colha ramos tenros a partir de 45 dias.",
    comoPlantarDetalhado: "SOLO: Qualquer solo \u00famido e sombreado. | PLANTIO: Corte ramos de 10-15cm e deite sobre o solo \u00famido. Ela enra\u00edza dos n\u00f3s em poucos dias. | REGA: Frequente, gosta de umidade constante. | COLHEITA: 45 dias. Corte ponteiras tenras de 10cm. | ERRO COMUM: Plantar no sol direto \u2014 as folhas queimam e perdem a cor. | DICA DE OURO: Excelente para vasos pendentes na varanda com meia-sombra.",
    companheiras: "Samambaia, L\u00edrio-da-paz, Helicônia",
    pragas: "Praticamente sem pragas",
    epocaIdeal: "O ano todo"
  },
  'capuchinha': {
    cultivo: "Semeie direto no local definitivo (n\u00e3o gosta de transplante). Sol pleno, solo pobre \u00e9 o ideal. Rasteira ou trepadeira conforme apoio. Flores, folhas e sementinhas s\u00e3o comest\u00edveis. Colha flores abertas pela manh\u00e3.",
    comoPlantarDetalhado: "SOLO: POBRE! Ela d\u00e1 mais flores em solo pobre. Solo rico = muita folha e pouca flor. | PLANTIO: Semeie 2-3 sementes a 2cm de profundidade direto no vaso/canteiro final. N\u00e3o transplante. | REGA: 2-3x por semana. Solo seco entre regas. | COLHEITA: 60-70 dias para primeiras flores. Colha pela manh\u00e3 quando abrirem. | ERRO COMUM: Adubar muito \u2014 ela d\u00e1 somente folhas e esquece de florescer! | DICA DE OURO: Plante ao lado da horta \u2014 ela atrai pulg\u00f5es pra si, protegendo as outras plantas (armadilha-viva).",
    companheiras: "Tomate, Repolho, Feij\u00e3o (protetora natural)",
    pragas: "Pulg\u00f5es (ela atrai de prop\u00f3sito, protegendo outras plantas)",
    epocaIdeal: "Mar-Set (outono/inverno)"
  },
  'dente-de-leao': {
    cultivo: "Nasce espont\u00e2nea em gramados e frestas. Para cultivar, semeie na superf\u00edcie do solo e pressione. Sol pleno, rega moderada. Folhas prontas em 40 dias. Ra\u00edzes prontas para caf\u00e9 ap\u00f3s 1 ano.",
    comoPlantarDetalhado: "SOLO: Qualquer solo serve. Ela nasce at\u00e9 em frestas de cimento! | PLANTIO: Espalhe sementes por cima da terra e pressione sem enterrar. | REGA: Moderada, 2x por semana. Resiste a seca breve. | COLHEITA: Folhas jovens em 40 dias (menos amargas). Ra\u00edzes para torrar e fazer caf\u00e9 ap\u00f3s 1 ano. | ERRO COMUM: Colher s\u00f3 folhas velhas \u2014 ficam extremamente amargas. Prefira SEMPRE as jovens do centro. | DICA DE OURO: Torre as ra\u00edzes no forno, moa e fa\u00e7a caf\u00e9 de dente-de-le\u00e3o \u2014 sabor defumado sem cafe\u00edna!",
    companheiras: "Camomila, Calêndula, Trevos",
    pragas: "Nenhuma conhecida (planta invenc\u00edvel)",
    epocaIdeal: "O ano todo"
  },
  'azedinha': {
    cultivo: "Plante sementes a 0.5cm ou divida touceiras. Sol parcial, solo \u00famido e rico. Rega frequente. Folhas prontas em 45-60 dias. Gosta de clima ameno.",
    comoPlantarDetalhado: "SOLO: Rico, \u00famido e bem drenado. Ideal meia-sombra. | PLANTIO: Semeie a 0.5cm ou divida touceiras de mudas existentes. | REGA: Frequente! 3-4x por semana. Nunca deixe secar. | COLHEITA: 45-60 dias. Corte folhas externas, mantendo a roseta central viva. | ERRO COMUM: Deixar secar \u2014 as folhas murcham r\u00e1pido e n\u00e3o recuperam. | DICA DE OURO: Perfeita para vasinho na cozinha. Use no lugar do lim\u00e3o em saladas \u2014 mesmo sabor c\u00edtrico!",
    companheiras: "Morangos, Cebolinha, Hortel\u00e3",
    pragas: "Lesmas (armadilha de cerveja)",
    epocaIdeal: "Mar-Set (meses amenos)"
  },
  'bertalha': {
    cultivo: "Semeie em local definitivo ou plante mudas. Sol pleno, solo rico e \u00famido. Precisa de suporte para trepar. Clima quente \u00e9 essencial. Colha folhas a partir de 60 dias.",
    comoPlantarDetalhado: "SOLO: Rico em mat\u00e9ria org\u00e2nica e muito \u00famido. | PLANTIO: Semeie 2 sementes por cova a 1cm, ou transplante mudas com 10cm. Dê suporte (bambu/tela) pois é trepadeira. | REGA: Di\u00e1ria em dias quentes. Adora umidade. | COLHEITA: 60-70 dias. Colha folhas grandes e ponteiras. Quanto mais colhe, mais brota. | ERRO COMUM: Plantar no inverno \u2014 ela PRECISA de calor para crescer (acima de 25°C). | DICA DE OURO: Substitui o espinafre no ver\u00e3o quando ele n\u00e3o aguenta o calor. Mucilagem engros sa sopas e caldos.",
    companheiras: "Quiabo, Maxixe, Jiló",
    pragas: "Pulg\u00f5es verdes (calda de sab\u00e3o)",
    epocaIdeal: "Set-Fev (ver\u00e3o)"
  }
};

// For each PANC, update the cultivo field and add new fields
for (const [id, data] of Object.entries(enrichments)) {
  // Find the PANC object by id
  const idStr = `id: '${id}'`;
  const idx = content.indexOf(idStr);
  if (idx === -1) continue;
  
  // Replace cultivo
  const cultivoStart = content.indexOf("cultivo: '", idx);
  if (cultivoStart === -1 || cultivoStart > idx + 1000) continue;
  
  const cultivoEnd = content.indexOf("',\n", cultivoStart + 10);
  if (cultivoEnd === -1) continue;
  
  const oldCultivo = content.substring(cultivoStart, cultivoEnd + 3);
  const newCultivo = `cultivo: '${data.cultivo}',\n    comoPlantarDetalhado: '${data.comoPlantarDetalhado}',\n    companheiras: '${data.companheiras}',\n    pragas: '${data.pragas}',\n    epocaIdeal: '${data.epocaIdeal}',\n`;
  
  content = content.replace(oldCultivo, newCultivo);
  console.log(`Enriched: ${id}`);
}

fs.writeFileSync(filePath, content, 'utf8');
console.log('Done enriching constants.ts');
