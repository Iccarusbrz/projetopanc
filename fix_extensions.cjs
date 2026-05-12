const fs = require('fs');
const file = 'src/constants.ts';
let content = fs.readFileSync(file, 'utf8');

content = content.replace(/\/images\/pixirica\.jpg/g, '/images/pixirica.png');
content = content.replace(/\/images\/capuchinha\.jpg/g, '/images/capuchinha.png');
content = content.replace(/\/images\/almeirao-roxo\.jpg/g, '/images/almeirao-roxo.png');
content = content.replace(/\/images\/trapoeraba\.jpg/g, '/images/trapoeraba.png');

fs.writeFileSync(file, content, 'utf8');
console.log('Extensions updated');
