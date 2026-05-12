const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'constants.ts');
let content = fs.readFileSync(filePath, 'utf8');

const categorizacao = {
  'ora-pro-nobis': 'folhosa',
  'peixinho': 'folhosa',
  'taioba': 'folhosa',
  'beldroega': 'folhosa',
  'capuchinha': 'flor',
  'dente-de-leao': 'folhosa',
  'maxixe': 'fruto',
  'chuchu-de-vento': 'fruto',
  'portulaca': 'flor',
  'gueroba': 'palmito',
  'major-gomes': 'folhosa',
  'mandioca-mansa': 'raiz',
  'physalis': 'fruto'
};

// Simple regex replacement to add categoria: '...' before the closing brace of each object in PANCS_CATALOGO
// We find each object by searching for the id
for (const [id, cat] of Object.entries(categorizacao)) {
  const searchStr = new RegExp(`id: '${id}',`);
  const match = content.match(searchStr);
  if (match) {
    // Find the next closing brace after this ID
    const startIdx = match.index;
    const endIdx = content.indexOf('},', startIdx);
    if (endIdx !== -1) {
      const objContent = content.substring(startIdx, endIdx);
      if (!objContent.includes('categoria:')) {
        content = content.substring(0, endIdx) + `    categoria: '${cat}'\n  ` + content.substring(endIdx);
        console.log(`✓ Added category '${cat}' to ${id}`);
      }
    }
  }
}

fs.writeFileSync(filePath, content);
console.log('✓ constants.ts updated with PANC categories');
