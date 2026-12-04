// Owner request: the home page no longer shows the products section ("Bawa pulang ritual yang cocok").
// Usage: node patch-hapus-produk-beranda.mjs <ggs-visit app dir>
import fs from "node:fs";
import path from "node:path";
const file = path.join(process.argv[2], "src/App.tsx");
let s = fs.readFileSync(file, "utf8");
const start = s.indexOf('      <section\n        className="home-products"');
if (start < 0) throw new Error("patch-hapus-produk-beranda: products section not found");
const end = s.indexOf("\n      </section>\n", start);
if (end < 0) throw new Error("patch-hapus-produk-beranda: section end not found");
s = s.slice(0, start) + s.slice(end + "\n      </section>\n".length);
fs.writeFileSync(file, s);
