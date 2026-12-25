// Shared card styles and renderer for the guide infographics.
const { chromium } = require(process.env.PW);
const path = require('path');
const fs = require('fs');
const os = require('os');
const ROOT = path.resolve(__dirname, '../../..');
const f = (p) => 'file://' + path.join(ROOT, p);
const FONT = f('node_modules/@fontsource-variable/archivo/files/archivo-latin-standard-normal.woff2');
const LOGO = f('public/wp-content/uploads/2024/10/AlterPhase-Logo-Full-Siding.png');
const $ = (n) => '$' + n.toLocaleString('en-US');

const base = `
@font-face { font-family: Archivo; src: url('${FONT}') format('woff2'); font-weight: 100 900; font-stretch: 62% 125%; }
* { box-sizing: border-box; margin: 0; padding: 0; }
body { width: 1200px; overflow: hidden; font-family: Archivo, sans-serif; }
.c { position: relative; width: 1200px; height: var(--h); overflow: hidden; background: #f4f1ea; color: #0a1322; }
.head { padding: 64px 64px 0; }
.kick { display: inline-flex; align-items: center; gap: 12px; font-size: 30px; font-weight: 850; letter-spacing: .14em; text-transform: uppercase; color: #b07d10; }
.kick::before { content: ''; width: 42px; height: 4px; background: #f4ae2c; }
h1 { font-size: 72px; line-height: 1.03; font-weight: 900; font-stretch: 114%; letter-spacing: -0.02em; margin-top: 14px; }
.sub { font-size: 34px; line-height: 1.35; margin-top: 16px; font-weight: 600; color: #4a5568; }
.brand { position: absolute; left: 0; right: 0; bottom: 0; height: 130px; display: flex; align-items: center; justify-content: space-between; padding: 0 56px; background: #061530; color: #fff; font-size: 30px; font-weight: 800; }
.brand img { height: 66px; background: #fff; border-radius: 14px; padding: 8px 12px; }
.brand b { color: #fbc45a; font-size: 38px; font-stretch: 110%; }
.rows { margin: 44px 64px 0; display: grid; gap: 24px; }
.row .t { display: flex; justify-content: space-between; align-items: baseline; font-size: 40px; font-weight: 800; margin-bottom: 8px; }
.row .t span { font-weight: 900; color: #10346f; font-stretch: 108%; }
.row .t small { font-size: 28px; font-weight: 700; color: #6b7280; margin-left: 10px; }
.track { position: relative; height: 30px; border-radius: 15px; background: #e2dccf; }
.bar { position: absolute; top: 0; bottom: 0; border-radius: 13px; background: linear-gradient(90deg, #1d4b96, #10346f); }
.hot .bar { background: linear-gradient(90deg, #f4ae2c, #d9520b); }
.note { margin: 34px 64px 0; padding: 26px 32px; border-radius: 22px; background: #10346f; color: #fff; display: flex; align-items: center; justify-content: space-between; gap: 24px; }
.note small { font-size: 30px; font-weight: 700; color: #c8d3e8; display: block; }
.note strong { font-size: 60px; font-weight: 900; color: #fbc45a; font-stretch: 112%; }
.note em { font-style: normal; font-size: 30px; font-weight: 800; text-align: right; line-height: 1.3; }
`;
const page = (body) => `<!doctype html><html><head><meta charset="utf-8"><style>${base}</style></head><body><div class="c">${body}<div class="brand"><img src="${LOGO}"><span>alterphaseroofing.com</span><b>(929) 370-1552</b></div></div></body></html>`;
const bar = (lo, hi, max) => `<div class="track"><div class="bar" style="left:${(lo / max) * 100}%;width:${((hi - lo) / max) * 100}%"></div></div>`;

async function render(cards) {
  const b = await chromium.launch({ args: ['--allow-file-access-from-files'] });
  await Promise.all(cards.map(async ([dir, name, body, h]) => {
    const out = path.join(ROOT, 'public/images/guides', dir);
    fs.mkdirSync(out, { recursive: true });
    const pg = await b.newPage({ viewport: { width: 1200, height: h } });
    const file = path.join(os.tmpdir(), name + '.html');
    fs.writeFileSync(file, page(body).replace('<div class="c">', `<div class="c" style="--h:${h}px">`));
    await pg.goto('file://' + file); await pg.evaluate(() => document.fonts.ready); await pg.waitForTimeout(150);
    await pg.screenshot({ path: path.join(out, name + '.jpg'), type: 'jpeg', quality: 84 });
    console.log('ok', name);
  }));
  await b.close();
}
module.exports = { $, bar, render };
