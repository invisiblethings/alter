// Renders the infographics for /roof-replacement-cost-staten-island/ and
// /tpo-roofing-guide/. Prices come from src/data/costs.ts (kept in sync by hand).
//   PW=$(npm root -g)/playwright node scripts/images/cost-guides.cjs
// then python3 scripts/images/add-metadata.py and npm run images.
const { $, bar, render } = require('./lib/card.cjs');
const SI = 'staten-island-roof-cost';
const TPO = 'tpo-roofing';
const grid = `<style>
.grid { margin: 40px 64px 0; display: grid; gap: 20px; }
.bt { background: #fff; border-radius: 24px; padding: 26px 32px; box-shadow: 0 6px 20px rgba(10,25,55,.08); display: flex; justify-content: space-between; align-items: center; gap: 20px; }
.bt h2 { font-size: 46px; font-weight: 900; font-stretch: 110%; }
.bt p { font-size: 31px; font-weight: 650; color: #6b7280; margin-top: 4px; }
.bt b { font-size: 46px; font-weight: 900; color: #10346f; font-stretch: 108%; white-space: nowrap; }
</style>`;
const dl = `<style>
.dl { margin: 36px 64px 0; display: grid; gap: 16px; }
.dl div { display: grid; grid-template-columns: 64px 1fr; gap: 22px; align-items: start; background: #fff; border-radius: 20px; padding: 20px 26px; box-shadow: 0 6px 20px rgba(10,25,55,.08); }
.dl i { font-style: normal; width: 60px; height: 60px; margin-top: 4px; border-radius: 50%; background: #f4ae2c; display: grid; place-items: center; font-size: 30px; font-weight: 900; border: 3px solid #061530; }
.dl b { display: block; font-size: 44px; font-weight: 850; line-height: 1.15; }
.dl span { display: block; margin-top: 4px; font-size: 34px; line-height: 1.3; font-weight: 600; color: #4a5568; }
</style>`;
const head = (kick, h1, sub) => `<div class="head"><span class="kick">${kick}</span><h1>${h1}</h1><p class="sub">${sub}</p></div>`;
const note = (small, strong, em) => `<div class="note"><span><small>${small}</small><strong>${strong}</strong></span><em>${em}</em></div>`;
const cards = (rows) => `<div class="grid">${rows.map(([t, d, p]) => `<div class="bt"><div><h2>${t}</h2><p>${d}</p></div><b>${p}</b></div>`).join('')}</div>`;
const list = (rows) => `<div class="dl">${rows.map(([t, s], i) => `<div><i>${i + 1}</i><p><b>${t}</b><span>${s}</span></p></div>`).join('')}</div>`;

const siTypes = grid + head('Staten Island roofs · 2026', 'What a new roof costs on Staten Island', 'Installed, with tear-off. Estimates by roof size at $3–$10 per sq ft for shingles, $5,500 minimum.') + cards([
  ['Townhouse', 'Shingles, about 900 sq ft', '$5,500–$9,000'],
  ['Semi-attached', 'Shingles, about 1,200 sq ft', '$5,500–$12,000'],
  ['Detached house', 'Shingles, about 1,800 sq ft', '$5,500–$18,000'],
  ['Large or complex', 'Shingles, about 3,000 sq ft', '$9,000–$30,000'],
  ['Flat roof', 'Typical job, about 1,000 sq ft', '$5,000–$13,000'],
]) + note('Most roof repairs', '$300–$1,200', 'Free inspection<br>Written price in 24 hrs');

const bor = [['Staten Island', 5000, 13000], ['Queens', 5500, 15000], ['Bronx', 6000, 16000], ['Brooklyn', 6500, 17000], ['Manhattan', 8000, 22000]];
const hot = '<style>.row.hl .t, .row.hl .t span { color: #b8560c; } .row.hl .bar { background: linear-gradient(90deg, #f4ae2c, #d9520b); }</style>';
const rows = (r, max, hl) => `<div class="rows" style="gap:30px">${r.map(([n, lo, hi, x]) => `<div class="row${n === hl ? ' hl' : ''}"><div class="t">${n}<span>${$(lo)}–${$(hi)}${x || ''}</span></div>${bar(lo, hi, max)}</div>`).join('')}</div>`;
const siBor = hot + head('1,000 sq ft flat roof · 2026', 'A new flat roof costs least on Staten Island', 'Driveways and lower buildings make roofs easier to reach. The Bronx range is our estimate.')
  + rows(bor.map((b) => (b[0] === 'Manhattan' ? [...b, '+'] : b)), 24000, 'Staten Island') + note('Staten Island, 1,000 sq ft flat roof', '$5,000–$13,000', 'Free inspection<br>Written price in 24 hrs');

const siDrv = dl + head('Staten Island roof replacement', '7 things that set the price of your roof', 'Why two houses on the same block get different quotes.') + list([
  ['Roof size', 'Slopes, overhangs and the garage all count.'],
  ['Layers to remove', 'Every extra layer adds labor and disposal.'],
  ['Pitch and height', 'Steep or tall roofs need more safety gear and time.'],
  ['Valleys, dormers, chimneys', 'Each joint gets its own new flashing.'],
  ['Soft decking', 'Replaced where needed, priced per sheet in writing.'],
  ['Shingle or membrane', 'Architectural shingles and EPDM cost the least.'],
  ['Extras worth doing now', 'Vents, skylights and gutters while the roof is open.'],
]);

const tpoSize = grid + head('TPO roofing · NYC 2026', 'What a TPO roof costs by size', 'Installed, with tear-off, at our base price of $9–$14 per sq ft. Brooklyn and Manhattan run higher.') + cards([
  ['500 sq ft', 'Garage or extension', '$4,500–$7,000'],
  ['1,000 sq ft', 'Row house', '$9,000–$14,000'],
  ['1,500 sq ft', 'Two- or three-family', '$13,500–$21,000'],
  ['2,000 sq ft', 'Small mixed-use building', '$18,000–$28,000'],
  ['5,000 sq ft', 'Commercial building', '$45,000–$70,000'],
]) + note('TPO leak repair', '$400–$1,200', 'Free inspection<br>Written price in 24 hrs');

const tpoVs = `<style>
.tb { margin: 38px 64px 0; border-radius: 24px; overflow: hidden; background: #fff; box-shadow: 0 6px 20px rgba(10,25,55,.08); }
.tb div { display: grid; grid-template-columns: 1.05fr 1fr 1fr 1fr; align-items: center; }
.tb div + div { border-top: 2px solid #e8e2d5; }
.tb span { padding: 24px 18px; font-size: 32px; font-weight: 700; line-height: 1.2; }
.tb span:first-child { padding-left: 30px; color: #4a5568; font-size: 30px; }
.tb .hd { background: #10346f; color: #fff; } .tb .hd span { font-size: 40px; font-weight: 900; color: #fff; }
.tb span:nth-child(2) { background: #fdf1d6; } .tb .hd span:nth-child(2) { background: #f4ae2c; color: #0a1322; }
</style>` + head('Flat roof systems · 2026', 'TPO vs. EPDM vs. PVC', 'Installed prices per sq ft in NYC, with tear-off.') + `<div class="tb">${[
  ['', 'TPO', 'EPDM', 'PVC'], ['Price', '$9–$14', '$5–$12', '$10–$16'], ['Lifespan', '20–30 yrs', '20–30 yrs', '25–35 yrs'], ['Seams', 'Heat-welded', 'Glued or taped', 'Heat-welded'],
  ['Usual color', 'White', 'Black', 'White'], ['Weak point', 'Bad welds', 'Old seams', 'Price'], ['Best for', 'Hot top floors, larger roofs', 'Row houses on a budget', 'Restaurants, grease'],
].map((r, i) => `<div class="${i ? '' : 'hd'}">${r.map((c) => `<span>${c}</span>`).join('')}</div>`).join('')}</div>` + note('Lowest price', 'EPDM', 'Coolest roof:<br>white TPO or PVC');

render([
  [SI, 'staten-island-roof-replacement-cost-by-home-type', siTypes, 1600],
  [SI, 'staten-island-roof-cost-vs-other-nyc-boroughs', siBor, 1330],
  [SI, 'what-drives-roof-replacement-cost-staten-island', siDrv, 1660],
  [TPO, 'tpo-roof-cost-by-size-nyc', tpoSize, 1600],
  [TPO, 'tpo-vs-epdm-vs-pvc-roofing', tpoVs, 1420],
]);
