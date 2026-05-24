const https = require('https');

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

const items = ['Tomato', 'Potato', 'Onion', 'Banana', 'Mango', 'Carrot', 'Lettuce', 'Bean', 'Kale', 'Cassava', 'Avocado', 'Maize', 'Orange_(fruit)', 'Bell_pepper', 'Peanut', 'Lemon'];

async function run() {
    for (let item of items) {
        const img = await getWikiImage(item);
        console.log(`${item}: ${img}`);
    }
}
run();
