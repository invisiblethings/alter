// Renders the infographics for /roof-replacement-cost-in-brooklyn-ny/ as JPGs in
// public/images/guides/brooklyn-roof-cost/. Prices come from
// src/data/costs.ts (kept in sync by hand below). Then run
//   python3 scripts/images/add-metadata.py
// to write the EXIF/IPTC/XMP metadata. Run from the repository root:
//   PW=$(npm root -g)/playwright node scripts/images/brooklyn-roof-cost.cjs
const { chromium } = require(process.env.PW);
const path = require('path');
const fs = require('fs');
const os = require('os');
const ROOT = path.resolve(__dirname, '../..');
const OUT = path.join(ROOT, 'public/images/guides/brooklyn-roof-cost');
fs.mkdirSync(OUT, { recursive: true });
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


// 1. Cost by building type (Brooklyn flat roofs $6.50–$17 per sq ft; detached shingle homes at base $3–$10).
const types = [
  { t: 'Row house', d: 'Flat roof, about 600–800 sq ft', p: '$3,900–$13,600' },
  { t: 'Brownstone', d: 'Flat roof, about 1,000 sq ft', p: '$6,500–$17,000' },
  { t: 'Two- or three-family', d: 'Flat roof, about 1,200 sq ft', p: '$7,800–$20,400' },
  { t: 'Detached house', d: 'Shingle roof, about 1,500 sq ft', p: '$4,500–$15,000' },
];
const typeCard = `
<style>
.grid { margin: 40px 64px 0; display: grid; gap: 20px; }
.bt { background: #fff; border-radius: 24px; padding: 26px 32px; box-shadow: 0 6px 20px rgba(10,25,55,.08); display: flex; justify-content: space-between; align-items: center; gap: 20px; }
.bt h2 { font-size: 46px; font-weight: 900; font-stretch: 110%; }
.bt p { font-size: 31px; font-weight: 650; color: #6b7280; margin-top: 4px; }
.bt b { font-size: 46px; font-weight: 900; color: #10346f; font-stretch: 108%; white-space: nowrap; }
</style>
<div class="head"><span class="kick">Brooklyn roof replacement · 2026</span>
<h1>What a new roof costs in Brooklyn</h1>
<p class="sub">Full replacement with tear-off, by type of building. Average prices from our own Brooklyn jobs.</p></div>
<div class="grid">${types.map((x) => `<div class="bt"><div><h2>${x.t}</h2><p>${x.d}</p></div><b>${x.p}</b></div>`).join('')}</div>
<div class="note"><span><small>Most Brooklyn roof repairs</small><strong>$300–$1,200</strong></span><em>Free inspection<br>Written price in 24 hrs</em></div>`;

// 2. Brooklyn vs other boroughs (1,000 sq ft flat roof), Brooklyn highlighted.
const bor = [
  { n: 'Manhattan', lo: 8000, hi: 22000 },
  { n: 'Brooklyn', lo: 6500, hi: 17000, hl: true },
  { n: 'Bronx', lo: 6000, hi: 16000 },
  { n: 'Queens', lo: 5500, hi: 15000 },
  { n: 'Staten Island', lo: 5000, hi: 13000 },
];
const borCard = `
<style>.row.hl .t { color: #b8560c; } .row.hl .bar { background: linear-gradient(90deg, #f4ae2c, #d9520b); } .row.hl .t span { color: #b8560c; }</style>
<div class="head"><span class="kick">1,000 sq ft flat roof · 2026</span>
<h1>Brooklyn roof prices vs. the other boroughs</h1>
<p class="sub">Brooklyn runs about 30% above Staten Island: attached buildings, no driveways and street-only access add labor.</p></div>
<div class="rows" style="gap:30px">${bor.map((b) => `<div class="row${b.hl ? ' hl' : ''}"><div class="t">${b.n}<span>${$(b.lo)}–${$(b.hi)}${b.n === 'Manhattan' ? '+' : ''}</span></div>${bar(b.lo, b.hi, 24000)}</div>`).join('')}</div>
<div class="note"><span><small>Brooklyn, typical 1,000 sq ft flat roof</small><strong>$6,500–$17,000</strong></span><em>Average prices from<br>our own jobs</em></div>`;

// 3. What drives the price of a Brooklyn roof.
const drivers = [
  ['Old layers to tear off', 'Two or three old roofs on top of each other are common.'],
  ['Rotted deck boards', 'Replaced where water got in, priced per sheet.'],
  ['Drainage and insulation', 'Tapered insulation so water reaches the drain.'],
  ['Parapets and coping', 'Flashing and coping where the roof meets the walls.'],
  ["Neighbors' roofs", 'Party-wall flashing tied into the roofs next door.'],
  ['Access and hoisting', 'No driveway, so materials go up by hatch or hoist.'],
  ['Permits and approvals', 'DOB permit ($300–$1,000+) and board or landmark approval.'],
];
const drvCard = `
<style>
.dl { margin: 36px 64px 0; display: grid; gap: 16px; }
.dl div { display: grid; grid-template-columns: 64px 1fr; gap: 22px; align-items: start; background: #fff; border-radius: 20px; padding: 20px 26px; box-shadow: 0 6px 20px rgba(10,25,55,.08); }
.dl i { font-style: normal; width: 60px; height: 60px; margin-top: 4px; border-radius: 50%; background: #f4ae2c; display: grid; place-items: center; font-size: 30px; font-weight: 900; border: 3px solid #061530; }
.dl b { display: block; font-size: 44px; font-weight: 850; line-height: 1.15; }
.dl span { display: block; margin-top: 4px; font-size: 34px; line-height: 1.3; font-weight: 600; color: #4a5568; }
</style>
<div class="head"><span class="kick">Brooklyn roof replacement</span>
<h1>7 things that set the price of a Brooklyn roof</h1>
<p class="sub">Why two quotes for the same row house can be thousands apart.</p></div>
<div class="dl">${drivers.map(([t, s], i) => `<div><i>${i + 1}</i><p><b>${t}</b><span>${s}</span></p></div>`).join('')}</div>`;

(async () => {
  const b = await chromium.launch({ args: ['--allow-file-access-from-files'] });
  for (const [name, body, h] of [
    ['brooklyn-roof-replacement-cost-by-building-type', typeCard, 1480],
    ['brooklyn-roof-cost-vs-other-nyc-boroughs', borCard, 1330],
    ['what-drives-roof-replacement-cost-brooklyn', drvCard, 1720],
  ]) {
    const pg = await b.newPage({ viewport: { width: 1200, height: h } });
    const file = path.join(os.tmpdir(), name + '.html');
    fs.writeFileSync(file, page(body).replace('<div class="c">', `<div class="c" style="--h:${h}px">`));
    await pg.goto('file://' + file); await pg.evaluate(() => document.fonts.ready); await pg.waitForTimeout(150);
    await pg.screenshot({ path: path.join(OUT, name + '.jpg'), type: 'jpeg', quality: 84 });
    console.log('ok', name);
    await pg.close();
  }
  await b.close();
})();
