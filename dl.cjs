const https = require('https');
const fs = require('fs');

const images = [
  ['tomate', 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/89/Tomato_je.jpg/400px-Tomato_je.jpg'],
  ['batata', 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/Patates.jpg/400px-Patates.jpg'],
  ['cebola', 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/25/Onion_on_White.JPG/400px-Onion_on_White.JPG'],
  ['banana', 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Bananas_white_background_DS.jpg/400px-Bananas_white_background_DS.jpg'],
  ['manga', 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/Hapus_Mango.jpg/400px-Hapus_Mango.jpg'],
  ['cenoura', 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/bd/Carrots_at_Lonsdale_Quay_Market.jpg/400px-Carrots_at_Lonsdale_Quay_Market.jpg'],
  ['alface', 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/22/Romaine_lettuce.jpg/400px-Romaine_lettuce.jpg'],
  ['feijao', 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/Kidney_beans.jpg/400px-Kidney_beans.jpg'],
  ['couve', 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/Collard_Greens_-_1_Bunch.jpg/400px-Collard_Greens_-_1_Bunch.jpg'],
  ['mandioca', 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Cassava_root.jpg/400px-Cassava_root.jpg'],
  ['abacate', 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c9/Avocado_Hass_-_single_and_halved.jpg/400px-Avocado_Hass_-_single_and_halved.jpg'],
  ['milho', 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f6/Corn_on_the_cob.jpg/400px-Corn_on_the_cob.jpg'],
  ['laranja', 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c4/Orange-Fruit-Pieces.jpg/400px-Orange-Fruit-Pieces.jpg'],
  ['pimento', 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/82/Red_Bell_Pepper.jpg/400px-Red_Bell_Pepper.jpg'],
  ['amendoim', 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/23/Peanuts.jpg/400px-Peanuts.jpg'],
  ['limao', 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Lemon.jpg/400px-Lemon.jpg']
];

const opts = {
  headers: {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
    'Accept': 'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8'
  }
};

async function download() {
  for (let [name, url] of images) {
    await new Promise((resolve) => {
      https.get(url, opts, (res) => {
        if (res.statusCode === 301 || res.statusCode === 302) {
           https.get(res.headers.location, opts, (res2) => {
             const file = fs.createWriteStream(`public/images/${name}.jpg`);
             res2.pipe(file);
             file.on('finish', () => { file.close(); resolve(); });
           });
        } else {
           const file = fs.createWriteStream(`public/images/${name}.jpg`);
           res.pipe(file);
           file.on('finish', () => { file.close(); resolve(); });
        }
      }).on('error', () => resolve());
    });
    console.log('Downloaded', name);
  }
  console.log('Done downloading all images');
}
download();
