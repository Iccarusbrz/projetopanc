const fs = require('fs');
const https = require('https');
const path = require('path');

const images = {
  'trapoeraba.jpg': 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&q=80&w=800',
  'almeirao-roxo.jpg': 'https://images.unsplash.com/photo-1622206151226-18ca2c9ab4a1?auto=format&fit=crop&q=80&w=800',
  'capeba.jpg': 'https://images.unsplash.com/photo-1599598425947-5202ed56bc11?auto=format&fit=crop&q=80&w=800',
  'begonia.jpg': 'https://images.unsplash.com/photo-1596243881260-e4b21664c39e?auto=format&fit=crop&q=80&w=800',
  'beijinho.jpg': 'https://images.unsplash.com/photo-1610450949065-1f280e340cf3?auto=format&fit=crop&q=80&w=800',
  'lirio-amarelo.jpg': 'https://images.unsplash.com/photo-1541336528065-8fbfad468a4e?auto=format&fit=crop&q=80&w=800',
  'pixirica.jpg': 'https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?auto=format&fit=crop&q=80&w=800',
  'capuchinha.jpg': 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&q=80&w=800',
  'azedinha.jpg': 'https://images.unsplash.com/photo-1599813359196-0e1ce53ce991?auto=format&fit=crop&q=80&w=800',
  'bertalha.jpg': 'https://images.unsplash.com/photo-1620211110977-50a1df277028?auto=format&fit=crop&q=80&w=800',
  'dente-de-leao.jpg': 'https://images.unsplash.com/photo-1596791654160-c3d31ff2de5c?auto=format&fit=crop&q=80&w=800'
};

const dir = path.join(__dirname, 'public', 'images');

if (!fs.existsSync(dir)){
    fs.mkdirSync(dir, { recursive: true });
}

async function downloadImage(filename, url) {
    const filePath = path.join(dir, filename);
    return new Promise((resolve, reject) => {
        https.get(url, (response) => {
            if (response.statusCode === 200) {
                const file = fs.createWriteStream(filePath);
                response.pipe(file);
                file.on('finish', () => {
                    file.close();
                    console.log(`Downloaded ${filename}`);
                    resolve();
                });
            } else {
                reject(`Failed to download ${filename}: ${response.statusCode}`);
            }
        }).on('error', (err) => {
            fs.unlink(filePath, () => {});
            reject(err.message);
        });
    });
}

async function main() {
    for (const [filename, url] of Object.entries(images)) {
        try {
            await downloadImage(filename, url);
        } catch (e) {
            console.error(e);
        }
    }
}

main();
