// scripts/download-images.js (CommonJS version)
// Run with: node scripts/download-images.js

const fs = require('fs');
const path = require('path');
const https = require('https');

const dataPath = path.join(__dirname, '..', 'data', 'products.json');
const outDir = path.join(__dirname, '..', 'public', 'images');

if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

const productsRaw = fs.readFileSync(dataPath, 'utf8');
let products;

try {
  products = JSON.parse(productsRaw);
} catch (err) {
  console.error("❌ ERROR: Cannot parse products.json. Check your file.");
  process.exit(1);
}

function download(url, dest) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(dest);
    https.get(url, (res) => {
      if (res.statusCode !== 200) {
        file.close();
        fs.unlink(dest, () => {});
        return reject(new Error("HTTP " + res.statusCode));
      }

      res.pipe(file);
      file.on('finish', () => file.close(resolve));
    }).on('error', (err) => {
      file.close();
      fs.unlink(dest, () => {});
      reject(err);
    });
  });
}

(async () => {
  console.log(`Downloading ${products.length} images...\n`);

  for (const p of products) {
    const filename = `product${p.id}.jpg`;
    const localPath = path.join(outDir, filename);
    const url = p.image;

    try {
      console.log(`Downloading: ${url}`);
      await download(url, localPath);
      p.image = `/images/${filename}`;
    } catch (err) {
      console.error(`❌ Failed: ${url}, using fallback.jpg`);
      p.image = `/images/fallback.jpg`;
    }
  }

  fs.writeFileSync(dataPath, JSON.stringify(products, null, 2));
  console.log(`\n✔ DONE — All images saved locally & products.json updated!`);
})();
