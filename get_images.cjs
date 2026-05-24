const https = require('https');
const fs = require('fs');

async function getWikiImage(keyword) {
    return new Promise((resolve, reject) => {
        const url = `https://en.wikipedia.org/w/api.php?action=query&titles=${keyword}&prop=pageimages&format=json&pithumbsize=800`;
        https.get(url, (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => {
                try {
                    const json = JSON.parse(data);
                    const pages = json.query.pages;
                    const pageId = Object.keys(pages)[0];
                    if (pages[pageId] && pages[pageId].thumbnail) {
                        resolve(pages[pageId].thumbnail.source);
                    } else {
                        resolve(null);
                    }
                } catch (e) {
                    resolve(null);
                }
            });
        }).on('error', () => resolve(null));
    });
}

const items = [
  {id: 1, k: 'Tomato'},
  {id: 2, k: 'Potato'},
  {id: 3, k: 'Onion'},
  {id: 4, k: 'Banana'},
  {id: 5, k: 'Mango'},
  {id: 6, k: 'Carrot'},
  {id: 7, k: 'Lettuce'},
  {id: 8, k: 'Bean'},
  {id: 9, k: 'Kale'},
  {id: 10, k: 'Cassava'},
  {id: 11, k: 'Avocado'},
  {id: 12, k: 'Maize'},
  {id: 13, k: 'Orange_(fruit)'},
  {id: 14, k: 'Bell_pepper'},
  {id: 15, k: 'Peanut'},
  {id: 16, k: 'Lemon'}
];

async function run() {
    let mockData = fs.readFileSync('src/data/mockData.ts', 'utf8');
    for (let item of items) {
        let img = await getWikiImage(item.k);
        if (!img) {
            console.log("Failed to get image for", item.k);
            img = 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/Eq_it-na_pizza-margherita_sep2005_sml.jpg/800px-Eq_it-na_pizza-margherita_sep2005_sml.jpg';
        }
        console.log(`${item.k}: ${img}`);
        
        // Find the line for this ID and replace the image URL
        // Example: { id: 1, ... image: '...', badge: ... }
        const regex = new RegExp(`({ id: ${item.id},.*?image: ')(.*?)('.*?})`);
        mockData = mockData.replace(regex, `$1${img}$3`);
    }
    fs.writeFileSync('src/data/mockData.ts', mockData);
    console.log('Done replacing images in mockData.ts');
}
run();
