// scripts/generate-products.js
// Run: node scripts/generate-products.js
const fs = require('fs');
const path = require('path');

const count = 125; // number of products to generate
const dataDir = path.join(__dirname, '..', 'data');
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });

const categories = ["Clothing","Accessories","Footwear","Gadgets","Home","Outdoor","Fitness","Beauty","Kids","Kitchen"];
const prices = [199,249,299,349,399,449,499,549,599,699,799,899,999,1199,1499,1999];

const products = [];
for (let i=1; i<=count; i++) {
  const id = String(i);
  const title = `Product ${String(i).padStart(3,'0')} — Essentials Item`;
  const price = prices[Math.floor(Math.random()*prices.length)];
  const category = categories[Math.floor(Math.random()*categories.length)];
  const description = "High-quality essential product for everyday use.";
  // public placeholder image (picsum.photos seeded so each id gives stable image)
  const image = `https://picsum.photos/seed/product${id}/800/800`;
  products.push({
    id,
    title,
    price,
    currency: "INR",
    description,
    image,
    category
  });
}

const outPath = path.join(dataDir, 'products.json');
fs.writeFileSync(outPath, JSON.stringify(products, null, 2), 'utf8');
console.log(`Wrote ${products.length} products to ${outPath}`);
