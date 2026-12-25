// Phone- and tablet-size WebP copies of the large photos and infographics used
// in heroes and guides, served through srcset (src/lib/responsive.ts). Writes
// public/r/<same path>-<width>.webp for every image referenced in src/.
// Run after adding images: npm run images
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = path.resolve(import.meta.dirname, '../..');
const PUB = path.join(ROOT, 'public');
const WIDTHS = [480, 800, 1200];
const files = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? files(path.join(d, e.name)) : [path.join(d, e.name)]);
const refs = new Set();
for (const f of files(path.join(ROOT, 'src'))) if (/\.(md|astro|ts)$/.test(f)) {
  const s = fs.readFileSync(f, 'utf8');
  for (const m of s.matchAll(/\/(?:wp-content\/uploads|images\/guides)\/[\w./-]+?\.(?:jpe?g|png|webp)/g)) refs.add(m[0]);
  for (const dir of s.matchAll(/`?'?(\/images\/guides\/[\w-]+)'?;/g)) { const abs = path.join(PUB, dir[1]); if (fs.existsSync(abs)) for (const g of files(abs)) refs.add('/' + path.relative(PUB, g)); }
}
let made = 0;
await Promise.all([...refs].map(async (r) => {
  const src = path.join(PUB, r);
  if (!fs.existsSync(src) || fs.statSync(src).size < 40 * 1024) return;
  const { width } = await sharp(src).metadata();
  for (const w of WIDTHS) {
    if (w > width) continue;
    const out = path.join(PUB, 'r', r.replace(/\.\w+$/, '') + `-${w}.webp`);
    if (fs.existsSync(out) && fs.statSync(out).mtimeMs >= fs.statSync(src).mtimeMs) continue;
    fs.mkdirSync(path.dirname(out), { recursive: true });
    await sharp(src).resize({ width: w }).webp({ quality: /guides/.test(r) ? 78 : 70 }).toFile(out);
    made++;
  }
}));
console.log(`responsive images written: ${made} (from ${refs.size} referenced)`);
