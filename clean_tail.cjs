const fs = require('fs');
const path = require('path');

const appPath = path.join(__dirname, 'src', 'App.tsx');
let lines = fs.readFileSync(appPath, 'utf8').split('\n');

const mhIndex = lines.findIndex(l => l.includes('const MinhaHortaPage'));

if (mhIndex > -1) {
  // Delete lines mhIndex - 8 down to mhIndex - 1 (8 lines)
  // and replace mhIndex - 9 with '};'
  const startToKill = mhIndex - 8;
  
  // Replace the corrupted line
  lines[mhIndex - 9] = '};';
  
  // Cut the 8 garbage lines
  lines.splice(startToKill, 8);
  console.log('Fixed garbage lines before MinhaHortaPage');
}

fs.writeFileSync(appPath, lines.join('\n'), 'utf8');
