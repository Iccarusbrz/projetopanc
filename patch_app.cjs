const fs = require('fs');
const path = require('path');

const appPath = path.join(__dirname, 'src', 'App.tsx');
let content = fs.readFileSync(appPath, 'utf8');

// 1. Remove Vozes da Terra
const startVozes = content.indexOf('{/* Stories Section */}');
if (startVozes !== -1) {
  const endVozesStr = '          ))}\r\n        </div>\r\n      </div>\r\n    </div>';
  const endVozesStr2 = '          ))}\n        </div>\n      </div>\n    </div>';
  let endVozes = content.indexOf(endVozesStr, startVozes);
  let endLen = endVozesStr.length;
  if (endVozes === -1) {
    endVozes = content.indexOf(endVozesStr2, startVozes);
    endLen = endVozesStr2.length;
  }
  
  if (endVozes !== -1) {
    content = content.substring(0, startVozes) + '    </div>' + content.substring(endVozes + endLen);
    console.log('Removed Vozes da Terra');
  } else {
    console.log('Could not find end of Vozes da Terra');
  }
}

// 2. Remove PlantingCycle3D import
content = content.replace("import { PlantingCycle3D } from './components/PlantingCycle3D';\n", "");
content = content.replace("import { PlantingCycle3D } from './components/PlantingCycle3D';\r\n", "");

fs.writeFileSync(appPath, content, 'utf8');
console.log('Patch complete.');
