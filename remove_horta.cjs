const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'App.tsx');
let content = fs.readFileSync(filePath, 'utf8');
const lines = content.split('\n');

// 1. Remove nav button (desktop) - line 455
// 2. Remove nav button (mobile) - line 498
// 3. Remove render line - line 2438
// 4. Remove entire MinhaHortaPage component - lines 1715 to 1959

// Find exact line indices (0-based)
const removeLines = new Set();

// Find and mark nav buttons
lines.forEach((line, i) => {
  if (line.includes("setActiveTab('minha-horta')") && line.includes('Minha Horta')) {
    removeLines.add(i);
    console.log(`Marking nav line ${i + 1}: ${line.trim().substring(0, 60)}...`);
  }
  if (line.includes("activeTab === 'minha-horta'") && line.includes('MinhaHortaPage')) {
    removeLines.add(i);
    console.log(`Marking render line ${i + 1}: ${line.trim().substring(0, 60)}...`);
  }
});

// Find MinhaHortaPage component boundaries
const startLine = lines.findIndex(l => l.startsWith('const MinhaHortaPage'));
const endLine = lines.findIndex((l, i) => i > startLine && /^const \w+/.test(l));

console.log(`MinhaHortaPage component: lines ${startLine + 1} to ${endLine}`);

// Mark component lines for removal
for (let i = startLine; i < endLine; i++) {
  removeLines.add(i);
}

// Filter out removed lines
const newLines = lines.filter((_, i) => !removeLines.has(i));

fs.writeFileSync(filePath, newLines.join('\n'));
console.log(`Removed ${removeLines.size} lines total. New file: ${newLines.length} lines.`);
