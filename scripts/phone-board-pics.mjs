/* Phone sizes of the case study boards' pictures: public/lab/study-bento/p/<study>/m/<name>.avif, 1200 across, for every one wider than
   1300, and sizes-m.js, the list of them (sb-phone.js picks one when it is as sharp as the card needs). Run after adding or changing a
   picture: node scripts/phone-board-pics.mjs [study ...] */
import fs from "node:fs"; import path from "node:path"; import sharp from "sharp";
const P = path.resolve("public/lab/study-bento/p"), only = process.argv.slice(2), W = 1200, out = {}; let was = 0, now = 0;
for (const k of fs.readdirSync(P).filter((d) => fs.statSync(path.join(P, d)).isDirectory())) {
  const dir = path.join(P, k), m = path.join(dir, "m"); out[k] = [];
  for (const f of fs.readdirSync(dir).filter((x) => /\.(avif|webp)$/.test(x))) {
    const src = path.join(dir, f), n = f.replace(/\.\w+$/, ""), to = path.join(m, n + ".avif");
    if (!fs.existsSync(to) || only.includes(k)) { const i = sharp(src), { width } = await i.metadata(); if (width <= 1300) continue; fs.mkdirSync(m, { recursive: true }); await i.resize(W).avif({ quality: 66, effort: 5, chromaSubsampling: "4:4:4" }).toFile(to); }
    const a = fs.statSync(src).size, b = fs.statSync(to).size; if (b > a * 0.8) { fs.unlinkSync(to); continue; } was += a; now += b; out[k].push(n);
  }
  if (!out[k].length) delete out[k];
}
fs.writeFileSync(path.join(P, "../sizes-m.js"), "window.KXM=" + JSON.stringify(out) + ";\n");
console.log(Object.values(out).flat().length, "pictures", (was / 1e6).toFixed(1), "to", (now / 1e6).toFixed(1), "MB");
