const fs = require('fs');
let c = fs.readFileSync('src/constants.ts', 'utf8');

c = c.replace(/!\[Solo rico e minhocas\]\(https:\/\/images\.unsplash\.com[^\)]+\)/g, '![Solo rico e minhocas](/images/cultivo_solo.png)');
c = c.replace(/!\[Cobertura Morta no Solo\]\(https:\/\/images\.unsplash\.com[^\)]+\)/g, '![Cobertura Morta no Solo](/images/cultivo_solo.png)');
c = c.replace(/!\[Prato colorido com plantas PANCs\]\(https:\/\/images\.unsplash\.com[^\)]+\)/g, '![Prato colorido com plantas PANCs](/images/gastronomia_prato.png)');
c = c.replace(/!\[Fritando peixinho da horta\]\(https:\/\/images\.unsplash\.com[^\)]+\)/g, '![Fritando peixinho da horta](/images/receita_peixinho.png)');
c = c.replace(/!\[Sinal de Atenção na Natureza\]\(https:\/\/images\.unsplash\.com[^\)]+\)/g, '![Sinal de Atenção na Natureza](/images/seguranca_alerta.png)');
c = c.replace(/!\[Feira PANC\]\(https:\/\/images\.unsplash\.com[^\)]+\)/g, '![Feira PANC](/images/empreendedorismo_feira.png)');
c = c.replace(/!\[Preparo de remédios\]\(https:\/\/images\.unsplash\.com[^\)]+\)/g, '![Preparo de remédios](/images/farmacia_remedios.png)');

c = c.replace(/frenteUrl: 'https:\/\/images\.unsplash\.com\/photo-1592424003206[^']+'/g, "frenteUrl: '/images/cultivo_plantio.png'");
c = c.replace(/frenteUrl: 'https:\/\/images\.unsplash\.com\/photo-1516253593875[^']+'/g, "frenteUrl: '/images/cultivo_solo.png'");
c = c.replace(/frenteUrl: 'https:\/\/images\.unsplash\.com\/photo-1590682680695[^']+'/g, "frenteUrl: '/images/cultivo_solo.png'");
c = c.replace(/frenteUrl: 'https:\/\/images\.unsplash\.com\/photo-1416879595882[^']+'/g, "frenteUrl: '/images/cultivo_plantio.png'");
c = c.replace(/frenteUrl: 'https:\/\/images\.unsplash\.com\/photo-1622597467836[^']+'/g, "frenteUrl: '/images/receita_sucoverde_ora.png'");
c = c.replace(/frenteUrl: 'https:\/\/images\.unsplash\.com\/photo-1546069901[^']+'/g, "frenteUrl: '/images/gastronomia_prato.png'");
c = c.replace(/frenteUrl: 'https:\/\/images\.unsplash\.com\/photo-1493770348161[^']+'/g, "frenteUrl: '/images/gastronomia_prato.png'");
c = c.replace(/frenteUrl: 'https:\/\/images\.unsplash\.com\/photo-1542988538[^']+'/g, "frenteUrl: '/images/identificacao-botanica.png'");
c = c.replace(/frenteUrl: 'https:\/\/images\.unsplash\.com\/photo-1518531933037[^']+'/g, "frenteUrl: '/images/seguranca_alerta.png'");
c = c.replace(/frenteUrl: 'https:\/\/images\.unsplash\.com\/photo-1576086213369[^']+'/g, "frenteUrl: '/images/seguranca_alerta.png'");
c = c.replace(/frenteUrl: 'https:\/\/images\.unsplash\.com\/photo-1542838132[^']+'/g, "frenteUrl: '/images/empreendedorismo_feira.png'");
c = c.replace(/frenteUrl: 'https:\/\/images\.unsplash\.com\/photo-1509440159596[^']+'/g, "frenteUrl: '/images/empreendedorismo_feira.png'");
c = c.replace(/frenteUrl: 'https:\/\/images\.unsplash\.com\/photo-1488459716781[^']+'/g, "frenteUrl: '/images/empreendedorismo_feira.png'");
c = c.replace(/frenteUrl: 'https:\/\/images\.unsplash\.com\/photo-1556909114[^']+'/g, "frenteUrl: '/images/empreendedorismo_feira.png'");
c = c.replace(/frenteUrl: 'https:\/\/images\.unsplash\.com\/photo-1512069772995[^']+'/g, "frenteUrl: '/images/farmacia_remedios.png'");
c = c.replace(/frenteUrl: 'https:\/\/images\.unsplash\.com\/photo-1558618666[^']+'/g, "frenteUrl: '/images/farmacia_remedios.png'");

fs.writeFileSync('src/constants.ts', c);
console.log('Replaced successfully!');
