const fs = require('fs');

const file = 'src/constants.ts';
let content = fs.readFileSync(file, 'utf8');

const replacements = {
  'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&q=80&w=800': '/images/trapoeraba.jpg',
  'https://images.unsplash.com/photo-1622206151226-18ca2c9ab4a1?auto=format&fit=crop&q=80&w=800': '/images/almeirao-roxo.jpg',
  'https://images.unsplash.com/photo-1599598425947-5202ed56bc11?auto=format&fit=crop&q=80&w=800': '/images/capeba.png',
  'https://images.unsplash.com/photo-1596243881260-e4b21664c39e?auto=format&fit=crop&q=80&w=800': '/images/begonia.png',
  'https://images.unsplash.com/photo-1610450949065-1f280e340cf3?auto=format&fit=crop&q=80&w=800': '/images/beijinho.png',
  'https://images.unsplash.com/photo-1541336528065-8fbfad468a4e?auto=format&fit=crop&q=80&w=800': '/images/lirio-amarelo.png',
  'https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?auto=format&fit=crop&q=80&w=800': '/images/pixirica.jpg',
  'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&q=80&w=800': '/images/capuchinha.jpg',
  'https://images.unsplash.com/photo-1599813359196-0e1ce53ce991?auto=format&fit=crop&q=80&w=800': '/images/azedinha.png',
  'https://images.unsplash.com/photo-1620211110977-50a1df277028?auto=format&fit=crop&q=80&w=800': '/images/bertalha.png',
  'https://images.unsplash.com/photo-1596791654160-c3d31ff2de5c?auto=format&fit=crop&q=80&w=800': '/images/dente-de-leao.png'
};

for (const [url, localPath] of Object.entries(replacements)) {
  content = content.split(url).join(localPath);
}

fs.writeFileSync(file, content, 'utf8');
console.log('Replaced all images.');
