const fs = require('fs');

const data = JSON.parse(fs.readFileSync('node_modules/@react-jvectormap/brazil/dist/brMill.json', 'utf8'));
const paths = data.content.paths;

const regions = {
  'norte': ['ac', 'ap', 'am', 'pa', 'ro', 'rr', 'to'],
  'nordeste': ['al', 'ba', 'ce', 'ma', 'pb', 'pe', 'pi', 'rn', 'se'],
  'centro': ['go', 'mt', 'ms', 'df'],
  'sudeste': ['es', 'mg', 'rj', 'sp'],
  'sul': ['pr', 'rs', 'sc']
};

let svgContent = `<svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 220000 194010"
      className="w-full h-full drop-shadow-[0_0_15px_rgba(34,197,94,0.3)]"
    >\n`;

for (const [regionName, states] of Object.entries(regions)) {
  svgContent += `  <g \n    id="${regionName}" \n    onClick={() => handleRegionClick('${regionName}')} \n    className={\`cursor-pointer transition-all duration-300 \${selectedRegion === '${regionName}' ? 'fill-emerald-400 drop-shadow-[0_0_10px_rgba(52,211,153,0.8)]' : 'fill-emerald-900/50 hover:fill-emerald-600/60'} stroke-emerald-500/30 stroke-[500] hover:stroke-emerald-400\`}\n  >\n`;
  for (const state of states) {
    if (paths[state.toUpperCase()] || paths[state]) {
      const p = paths[state.toUpperCase()] || paths[state];
      svgContent += `    <path d="${p.path}" />\n`;
    } else {
      console.error('Missing state', state);
    }
  }
  svgContent += `  </g>\n`;
}

svgContent += `</svg>`;

fs.writeFileSync('C:/Users/julio/Desktop/bairros-vivos-sorocaba/brazil_map.jsx', svgContent);
console.log('Map built successfully.');
