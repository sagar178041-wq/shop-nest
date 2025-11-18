// scripts/download-real-images.js
const fs = require("fs");
const https = require("https");

const products = JSON.parse(fs.readFileSync("data/products.json", "utf8"));

// 125 real product image URLs (Unsplash – safe, HD)
const urls = [
  "https://images.unsplash.com/photo-1521334884684-d80222895322", // clothing
  "https://images.unsplash.com/photo-1528701800489-20be9c2a1d38", // shoes
  "https://images.unsplash.com/photo-1585386959984-a4155225f8c7", // watch
  "https://images.unsplash.com/photo-1511381939415-c1d67d7d5a64", // bags
  "https://images.unsplash.com/photo-1585386959984-a4155225f8c7", // watch
  "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f", // headphones
  "https://images.unsplash.com/photo-1539874754764-5a9655913b49", // perfume
  "https://images.unsplash.com/photo-1503342250614-ca4407860c02", // decoration
  "https://images.unsplash.com/photo-1572635148818-ef6fd45eb394", // sunglasses
  "https://images.unsplash.com/photo-1542291026-7eec264c27ff", // shoes
];

// repeat URLs for 125 items
const allUrls = [];
for (let i = 0; i < 125; i++) {
  allUrls.push(urls[i % urls.length]);
}

fs.mkdirSync("public/images/products", { recursive: true });

function download(url, dest) {
  return new Promise((resolve) => {
    const file = fs.createWriteStream(dest);
    https.get(url + "?w=800&h=800&fit=crop", (res) => {
      res.pipe(file);
      file.on("finish", () => file.close(resolve));
    });
  });
}

(async () => {
  console.log("Downloading 125 real images...");

  for (let i = 0; i < allUrls.length; i++) {
    const out = `public/images/products/product${i + 1}.jpg`;
    await download(allUrls[i], out);
    products[i].image = `/images/products/product${i + 1}.jpg`;
    console.log("Downloaded:", out);
  }

  fs.writeFileSync("data/products.json", JSON.stringify(products, null, 2));

  console.log("\n✔ Done! 125 real images downloaded.");
})();

