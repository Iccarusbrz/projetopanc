const fs = require('fs');
const path = require('path');

const appPath = path.join(__dirname, 'src', 'App.tsx');
let content = fs.readFileSync(appPath, 'utf8');
const lines = content.split('\n');

// Drop lines 1594 through 1602 (index 1593 through 1601)
// Wait, the index of lines 1594 is 1593. Let's check if line 1603 is `const MinhaHortaPage` 
// to be absolutely sure.
const index = lines.findIndex(l => l.includes('const MinhaHortaPage'));

if (index > -1) {
  // Let's find the `};` before this.
  let startDelete = -1;
  for (let i = index - 1; i >= 0; i--) {
     if (lines[i].trim() === '};' && lines[i-1].trim() === ');') {
       startDelete = i + 1;
       break;
     }
  }
  
  if (startDelete > -1) {
    lines.splice(startDelete, index - startDelete);
    console.log(`Deleted lines from ${startDelete+1} to ${index}`);
  }
}

content = lines.join('\n');

// Also fix missing Leaf import. We should add Leaf to the lucide-react imports.
if (content.includes('import {') && content.includes('lucide-react')) {
  content = content.replace("import { Search, MapPin, Search as Sprout", "import { Search, MapPin, Search as Sprout, Leaf");
  console.log("Added Leaf import - first check");
}

fs.writeFileSync(appPath, content, 'utf8');
