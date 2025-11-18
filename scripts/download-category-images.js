// scripts/download-category-images.js
// CommonJS script for Node. Run: node scripts/download-category-images.js

const fs = require('fs');
const https = require('https');
const path = require('path');

const dataPath = path.join(__dirname, '..', 'data', 'products.json');
if (!fs.existsSync(dataPath)) {
  console.error('ERROR: data/products.json not found');
  process.exit(1);
}

const products = JSON.parse(fs.readFileSync(dataPath, 'utf8'));

// Category -> sample Unsplash images (these are stable image IDs)
// You can expand these arrays with more URLs if you want more variety
const categoryMap = {
  Clothing: [
    'https://images.unsplash.com/photo-1520975912770-9f23c5f8d6a6',
    'https://images.unsplash.com/photo-1520975912770-9f23c5f8d6a6'
  ],
  Accessories: [
    'https://images.unsplash.com/photo-1518544881577-6c6f7b3d9b3d',
    'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f'
  ],
  Footwear: [
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff',
    'https://images.unsplash.com/photo-1519744792095-2f2205e87b6f'
  ],
  Gadgets: [
    'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9',
    'https://images.unsplash.com/photo-1510557880182-3d4d3a5d28c6'
  ],
  Home: [
    'https://images.unsplash.com/photo-1505691723518-36a6f1a1a0ed',
    'https://images.unsplash.com/photo-1493666438817-866a91353ca9'
  ],
  Outdoor: [
    'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee',
    'https://images.unsplash.com/photo-1501785888041-af3ef285b470'
  ],
  Fitness: [
    'https://images.unsplash.com/photo-1546491764-0b7b4f3d2e8d',
    'https://images.unsplash.com/photo-1517964104571-414b9b44c5d1'
  ],
  Beauty: [
    'https://images.unsplash.com/photo-1526045612212-70caf35c14df',
    'https://images.unsplash.com/photo-1501004318641-b39e6451bec6'
  ],
  Kids: [
    'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9',
    'https://images.unsplash.com/photo-1541998523-9c8f8c8b9d39'
  ],
  Kitchen: [
    'https://images.unsplash.com/photo-1504674900247-0877df9cc836',
    'https://images.unsplash.com/photo-1498654896293-37aacf113fd9'
  ]
};

// Ensure output folder
const outDir = path.join(__dirname, '..', 'public', 'images', 'products');
fs.mkdirSync(outDir, { recursive: true });

// simple download helper (returns promise)
function download(url, dest) {
  return new Promise((resolve, reject) => {
    const stream = fs.createWriteStream(dest);
    // add size params for consistent images
    const u = url + '?w=800&h=800&fit=crop';
    https.get(u, (res) => {
      if (res.statusCode !== 200) {
        stream.close();
        fs.unlink(dest, () => {});
        return reject(new Error('HTTP ' + res.statusCode));
      }
      res.pipe(stream);
      stream.on('finish', () => stream.close(resolve));
    }).on('error', (err) => {
      stream.close();
      fs.unlink(dest, () => {});
      reject(err);
    });
  });
}

(async () => {
  console.log('Starting category-based image download for', products.length, 'products');

  for (let i = 0; i < products.length; i++) {
    const p = products[i];
    const cat = p.category || 'Clothing';
    const choices = categoryMap[cat] || categoryMap['Clothing'];
    // choose one URL deterministically based on index so repeats are varied
    const url = choices[i % choices.length];
    const outFile = path.join(outDir, `product${p.id}.jpg`);

    try {
      process.stdout.write(`Downloading product ${p.id} (${p.title}) ... `);
      await download(url, outFile);
      p.image = `/images/products/product${p.id}.jpg`;
      console.log('OK');
    } catch (err) {
      console.log('FAILED — using fallback');
      p.image = '/images/fallback.jpg';
    }
  }

  // write updated products.json
  fs.writeFileSync(dataPath, JSON.stringify(products, null, 2), 'utf8');
  console.log('\nAll done — products.json updated and images saved to public/images/products/');
})();

