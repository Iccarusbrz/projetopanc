const fs = require('fs');

const jsx = fs.readFileSync('C:/Users/julio/Desktop/bairros-vivos-sorocaba/brazil_map.jsx', 'utf8');

const componentCode = `import React from 'react';

interface BrazilMapProps {
  selectedRegion: string | null;
  onRegionClick: (region: string) => void;
}

export const BrazilMap: React.FC<BrazilMapProps> = ({ selectedRegion, onRegionClick }) => {
  const handleRegionClick = (region: string) => {
    onRegionClick(region);
  };

  return (
    ${jsx.trim()}
  );
};
`;

fs.writeFileSync('C:/Users/julio/Desktop/bairros-vivos-sorocaba/src/BrazilMap.tsx', componentCode);
console.log('src/BrazilMap.tsx created');
