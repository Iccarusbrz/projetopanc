const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'constants.ts');
let content = fs.readFileSync(filePath, 'utf8');

// Deduplicate 'categoria' lines
// Search for multiple 'categoria' lines in a row and keep one
content = content.split('\n').filter((line, index, arr) => {
  if (line.includes('categoria: ') && arr[index - 1]?.includes('categoria: ')) {
    return false;
  }
  return true;
}).join('\n');

// Also fix some potential trailing comma issues if any were created
// and ensure proper indentation for categoria
content = content.replace(/\s+categoria:\s+'(\w+)'/g, "\n    categoria: '$1'");

fs.writeFileSync(filePath, content);
console.log('✅ constants.ts deduplicated and formatted!');
