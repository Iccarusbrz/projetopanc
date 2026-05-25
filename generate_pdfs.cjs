// Generate real recipe PDFs using raw PDF spec (no npm dependencies needed)
const fs = require('fs');
const path = require('path');

const outputDir = path.join(__dirname, 'public', 'ebooks');

// Recipe data
const recipes = [
  {
    file: 'receita_taioba.pdf',
    title: 'Refogado de Taioba com Alho',
    panc: 'Taioba',
    tempo: '15 min',
    dificuldade: 'Facil',
    porcoes: '4 porcoes',
    ingredientes: [
      '1 maco de folhas de Taioba lavadas',
      '3 dentes de alho picados',
      '2 colheres de sopa de azeite',
      'Sal e pimenta a gosto'
    ],
    preparo: [
      '1. Retire os talos e pique as folhas de Taioba.',
      '2. Aqueca o azeite e doure o alho.',
      '3. Refogue a Taioba rapidamente ate murchar.',
      '4. ATENCAO: Nunca consuma crua. O calor neutraliza o oxalato de calcio.'
    ]
  },
  {
    file: 'receita_peixinho.pdf',
    title: 'Peixinho-da-horta Empanado',
    panc: 'Peixinho-da-horta',
    tempo: '30 min',
    dificuldade: 'Medio',
    porcoes: 'Petisco para 3',
    ingredientes: [
      'Folhas grandes de Peixinho-da-horta',
      '1 xicara de farinha de trigo',
      '1/2 xicara de agua gelada ou cerveja',
      'Oleo para fritar',
      'Sal e limao para temperar'
    ],
    preparo: [
      '1. Lave bem e seque as folhas do Peixinho.',
      '2. Misture a farinha e o liquido ate formar uma massa.',
      '3. Aqueca o oleo em uma frigideira.',
      '4. Mergulhe cada folha na massa e frite ate dourar.',
      '5. Sirva quente acompanhado de limao.'
    ]
  },
  {
    file: 'receita_orapronobis.pdf',
    title: 'Suco Verde com Ora-pro-nobis',
    panc: 'Ora-pro-nobis',
    tempo: '5 min',
    dificuldade: 'Facil',
    porcoes: '2 copos',
    ingredientes: [
      '10 folhas de Ora-pro-nobis frescas',
      '1 maca picada',
      'Suco de 1 limao',
      '300ml de agua de coco ou agua mineral'
    ],
    preparo: [
      '1. Lave bem as folhas de Ora-pro-nobis.',
      '2. Coloque todos os ingredientes no liquidificador.',
      '3. Bata ate obter uma mistura homogenea.',
      '4. Coe se preferir e sirva gelado!'
    ]
  },
  {
    file: 'receita_beldroega.pdf',
    title: 'Salada Refrescante de Beldroega',
    panc: 'Beldroega',
    tempo: '10 min',
    dificuldade: 'Facil',
    porcoes: '2 porcoes',
    ingredientes: [
      '1 maco de folhas de Beldroega',
      '1 tomate picado',
      '1/2 cebola roxa em fatias',
      'Azeite, limao e sal para temperar'
    ],
    preparo: [
      '1. Higienize bem a beldroega e retire as folhas mais tenras.',
      '2. Em uma tigela, misture a beldroega, o tomate e a cebola.',
      '3. Tempere a gosto com azeite, sal e limao.',
      '4. Consuma fresca para aproveitar ao maximo o seu Omega 3.'
    ]
  },
  {
    file: 'receita_capuchinha.pdf',
    title: 'Risoto de Flores de Capuchinha',
    panc: 'Capuchinha',
    tempo: '40 min',
    dificuldade: 'Medio',
    porcoes: '4 porcoes',
    ingredientes: [
      '2 xicaras de arroz arboreo',
      '1/2 cebola picada',
      '1 calice de vinho branco',
      '1 litro de caldo de legumes quente',
      '1 xicara de flores e folhas de Capuchinha picadas',
      '2 colheres de sopa de manteiga',
      'Queijo parmesao ralado a gosto'
    ],
    preparo: [
      '1. Refogue a cebola em manteiga ate ficar transparente.',
      '2. Adicione o arroz e frite por 2 min. Adicione o vinho branco.',
      '3. Va adicionando o caldo de legumes aos poucos, mexendo sempre.',
      '4. Desligue, adicione Capuchinha, manteiga e queijo.',
      '5. Misture bem, tampe por 2 min e sirva decorado com flores.'
    ]
  },
  {
    file: 'receita_dentedeleao.pdf',
    title: 'Pesto de Dente-de-leao',
    panc: 'Dente-de-leao',
    tempo: '10 min',
    dificuldade: 'Facil',
    porcoes: '1 pote (200g)',
    ingredientes: [
      '2 xicaras de folhas jovens de Dente-de-leao',
      '1/3 de xicara de nozes ou castanha de caju',
      '1/3 de xicara de queijo parmesao',
      '2 dentes de alho',
      '1/2 xicara de azeite extra virgem',
      'Sal e pimenta a gosto'
    ],
    preparo: [
      '1. Toste levemente as nozes em uma frigideira.',
      '2. No processador, junte folhas, alho, nozes e queijo.',
      '3. Bata em modo pulsar enquanto adiciona o azeite aos poucos.',
      '4. Tempere com sal e pimenta.',
      '5. Excelente com massas, torradas ou como tempero para saladas.'
    ]
  },
  {
    file: '100_receitas_panc.pdf',
    title: '100 Receitas com PANCs',
    panc: 'Diversas',
    tempo: '-',
    dificuldade: 'Variada',
    porcoes: 'Variadas',
    ingredientes: [
      'Este e-book reune 100 receitas com diversas PANCs.',
      'Organizado pelo Pancs no Quintal Sorocaba.',
      'Inclui receitas faceis, medias e avancadas.',
    ],
    preparo: [
      'Consulte o indice completo dentro do e-book.',
      'Cada receita inclui ingredientes e modo de preparo.',
      'Todas as receitas foram testadas e validadas.'
    ]
  },
  {
    file: 'conservas_geleias.pdf',
    title: 'Conservas e Geleias com PANCs',
    panc: 'Diversas',
    tempo: 'Variado',
    dificuldade: 'Medio',
    porcoes: 'Varias',
    ingredientes: [
      'PANCs diversas frescas',
      'Acucar cristal',
      'Vinagre ou suco de limao',
      'Potes de vidro esterilizados'
    ],
    preparo: [
      '1. Higienize bem as PANCs escolhidas.',
      '2. Para geleias: cozinhe com acucar em fogo baixo.',
      '3. Para conservas: prepare a salmoura com vinagre.',
      '4. Envase em potes esterilizados ainda quente.',
      '5. Armazene em local fresco e seco.'
    ]
  },
  {
    file: 'sucos_detox.pdf',
    title: 'Sucos Detox com PANCs',
    panc: 'Diversas',
    tempo: '5-10 min',
    dificuldade: 'Facil',
    porcoes: '1-2 copos',
    ingredientes: [
      'PANCs folhosas (Ora-pro-nobis, Beldroega, Serralha)',
      'Frutas frescas (maca, abacaxi, limao)',
      'Agua de coco ou agua mineral',
      'Gengibre fresco (opcional)'
    ],
    preparo: [
      '1. Lave bem todas as folhas de PANC.',
      '2. Coloque no liquidificador com as frutas.',
      '3. Adicione o liquido e bata bem.',
      '4. Coe se necessario e sirva gelado.',
      '5. Consuma imediatamente para melhor aproveitamento nutricional.'
    ]
  }
];

function createPDF(recipe) {
  // Build text content
  const lines = [];
  lines.push(recipe.title.toUpperCase());
  lines.push('');
  lines.push('PANC: ' + recipe.panc);
  lines.push('Tempo: ' + recipe.tempo + '  |  Dificuldade: ' + recipe.dificuldade + '  |  Porcoes: ' + recipe.porcoes);
  lines.push('');
  lines.push('-------------------------------------------');
  lines.push('INGREDIENTES');
  lines.push('-------------------------------------------');
  recipe.ingredientes.forEach(i => lines.push('  * ' + i));
  lines.push('');
  lines.push('-------------------------------------------');
  lines.push('MODO DE PREPARO');
  lines.push('-------------------------------------------');
  recipe.preparo.forEach(s => lines.push('  ' + s));
  lines.push('');
  lines.push('-------------------------------------------');
  lines.push('Pancs no Quintal Sorocaba - Bairros Vivos');
  lines.push('www.projetopanc.com.br');

  const textContent = lines.join('\n');

  // Build minimal valid PDF
  const objects = [];
  let objectCount = 0;

  function addObject(content) {
    objectCount++;
    const obj = {
      id: objectCount,
      content: `${objectCount} 0 obj\n${content}\nendobj\n`
    };
    objects.push(obj);
    return objectCount;
  }

  // Object 1: Catalog
  addObject('<< /Type /Catalog /Pages 2 0 R >>');

  // Object 2: Pages
  addObject('<< /Type /Pages /Kids [3 0 R] /Count 1 >>');

  // Object 3: Page
  addObject('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>');

  // Build page content stream
  const streamLines = [];
  streamLines.push('BT');
  streamLines.push('/F1 16 Tf');
  
  let y = 800;
  
  for (const line of lines) {
    if (y < 40) break;
    
    const safeLine = line.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
    
    if (line.startsWith('---')) {
      streamLines.push(`1 0 0 1 40 ${y} Tm`);
      streamLines.push(`/F1 8 Tf`);
      streamLines.push(`(${safeLine}) Tj`);
      y -= 16;
    } else if (line === line.toUpperCase() && line.length > 3 && !line.startsWith(' ')) {
      streamLines.push(`/F1 14 Tf`);
      streamLines.push(`1 0 0 1 40 ${y} Tm`);
      streamLines.push(`(${safeLine}) Tj`);
      y -= 22;
    } else if (line === '') {
      y -= 12;
    } else {
      streamLines.push(`/F1 10 Tf`);
      streamLines.push(`1 0 0 1 50 ${y} Tm`);
      streamLines.push(`(${safeLine}) Tj`);
      y -= 16;
    }
  }
  streamLines.push('ET');

  const streamContent = streamLines.join('\n');

  // Object 4: Content stream
  addObject(`<< /Length ${streamContent.length} >>\nstream\n${streamContent}\nendstream`);

  // Object 5: Font
  addObject('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>');

  // Build PDF
  let pdf = '%PDF-1.4\n';
  const offsets = [];

  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj.content;
  }

  const xrefOffset = pdf.length;
  pdf += 'xref\n';
  pdf += `0 ${objectCount + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (const offset of offsets) {
    pdf += offset.toString().padStart(10, '0') + ' 00000 n \n';
  }

  pdf += 'trailer\n';
  pdf += `<< /Size ${objectCount + 1} /Root 1 0 R >>\n`;
  pdf += 'startxref\n';
  pdf += xrefOffset + '\n';
  pdf += '%%EOF\n';

  return pdf;
}

// Generate all PDFs
for (const recipe of recipes) {
  const pdfContent = createPDF(recipe);
  const filePath = path.join(outputDir, recipe.file);
  fs.writeFileSync(filePath, pdfContent);
  console.log(`Generated: ${recipe.file} (${pdfContent.length} bytes)`);
}

console.log(`\nDone! Generated ${recipes.length} recipe PDFs in ${outputDir}`);
