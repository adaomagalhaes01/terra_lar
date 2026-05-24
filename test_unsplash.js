const https = require('https');

const ids = [
  '1592924357228-91a4daadcfea', // Tomate
  '1518977676601-b53f82aba655', // Batata/Roots
  '1618512496248-a07ce814f0ac', // Cebola
  '1603833665858-e61d17a86224', // Banana
  '1553279768-865429fd015f', // Manga
  '1598170845058-32b9d6a5da37', // Cenoura
  '1622206151226-18ca2c9ab4a1', // Alface
  '1551462147-37885acc36f1', // Feijão
  '1524179091875-bf99a9a6af57', // Couve
  '1604321783871-a36d4ccc3a75', // Mandioca
  '1523049673857-eb18f1d7b578', // Abacate
  '1558742586-35b86b45a968', // Milho
  '1611080626919-7cf5a9dbab5b', // Laranja
  '1563565375-f3fdfdbefa8a', // Pimento
  '1596040033229-a9821ebd058d', // Amendoim
  '1590502593747-42a996111139'  // Limão
];

async function check() {
  for (let id of ids) {
    const url = `https://images.unsplash.com/photo-${id}?w=400`;
    await new Promise(r => {
      https.get(url, (res) => {
        console.log(`${id}: ${res.statusCode}`);
        res.resume(); // consume response body
        r();
      }).on('error', e => {
        console.log(`${id}: ERROR`, e.message);
        r();
      });
    });
  }
}
check();
