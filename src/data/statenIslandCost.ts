// Content for /roof-replacement-cost-staten-island/ (layout: borough-cost,
// BoroughCostView). Prices come from src/data/costs.ts: shingles $3–$10 per
// sq ft with a $5,500 minimum, and the Staten Island range for a typical
// 1,000 sq ft flat roof. Totals by size are calculated from those. Images are
// rendered by scripts/images/cost-guides.cjs, metadata by add-metadata.py.
const DIR = '/images/guides/staten-island-roof-cost';

export const siImages = {
  hero: { src: '/wp-content/uploads/2025/04/New-roof-replacement-in-Staten-Island.jpg', w: 1024, h: 1024, alt: 'New asphalt shingle roof on a Staten Island house' },
  types: { src: `${DIR}/staten-island-roof-replacement-cost-by-home-type.jpg`, w: 1200, h: 1600, alt: 'Chart of 2026 roof replacement costs on Staten Island by type of home: townhouse, semi-attached, detached, large detached and flat roof', caption: 'What a new roof costs on Staten Island, by type of home.' },
  boroughs: { src: `${DIR}/staten-island-roof-cost-vs-other-nyc-boroughs.jpg`, w: 1200, h: 1330, alt: 'Bar chart comparing the cost of a 1,000 sq ft flat roof on Staten Island with Queens, the Bronx, Brooklyn and Manhattan', caption: 'A 1,000 sq ft flat roof on Staten Island vs. the other boroughs.' },
  drivers: { src: `${DIR}/what-drives-roof-replacement-cost-staten-island.jpg`, w: 1200, h: 1660, alt: 'Infographic of the 7 things that set the price of a Staten Island roof replacement', caption: 'The 7 things that set the price of a Staten Island roof.' },
};

const quick = [
  { k: 'Shingle roof, 1,500 sq ft', v: '$5,500–$15,000' },
  { k: 'Shingle roof, 2,000 sq ft', v: '$6,000–$20,000' },
  { k: 'Shingles, per sq ft installed', v: '$3–$10' },
  { k: 'Typical 1,000 sq ft flat roof', v: '$5,000–$13,000' },
  { k: 'Most roof repairs', v: '$300–$1,200' },
  { k: 'DOB permit, when required', v: '$300–$1,000+' },
];

const types = [
  { t: 'Townhouse', size: 'Shingle roof, about 900 sq ft', p: '$5,500–$9,000', where: 'New Springville, Arden Heights, Rossville, Bulls Head', note: 'One unit in an attached row. The new roof is tied into the neighbors on both sides, and the HOA may set the shingle color.', link: { u: '/service-area/staten-island-ny/new-springville/', t: 'Roofing in New Springville' } },
  { t: 'Semi-attached house', size: 'Shingle roof, about 1,200 sq ft', p: '$5,500–$12,000', where: 'Great Kills, Eltingville, South Beach, Mariners Harbor', note: 'One shared line with the house next door, which needs its own flashing or a woven joint.', link: { u: '/service-area/staten-island-ny/great-kills/', t: 'Roofing in Great Kills' } },
  { t: 'Detached house', size: 'Shingle roof, about 1,800 sq ft', p: '$5,500–$18,000', where: 'Westerleigh, Huguenot, Annadale, New Dorp', note: 'Usually has a driveway for the truck and dumpster, which keeps labor down. Dormers and porches add flashing.', link: { u: '/residential-roofing/roof-replacement/', t: 'Roof replacement on Staten Island' } },
  { t: 'Large or complex roof', size: 'Shingle roof, about 3,000 sq ft', p: '$9,000–$30,000', where: 'Todt Hill, Emerson Hill, Lighthouse Hill, Tottenville', note: 'Steep slopes, many valleys and several chimneys. Plan on more than one day.', link: { u: '/service-area/staten-island-ny/todt-hill/', t: 'Roofing in Todt Hill' } },
  { t: 'Flat roof', size: 'About 1,000 sq ft', p: '$5,000–$13,000', where: 'St. George, Tompkinsville, Stapleton, Arrochar', note: 'Two- and three-family houses, mixed-use buildings and rear extensions. EPDM costs least; TPO and PVC cost more.', link: { u: '/flat-roofing/', t: 'Flat roofing on Staten Island' } },
];

const drivers = [
  ['Roof size', 'Not the size of the house. Slopes, overhangs and garages all count, so a 1,500 sq ft house can have 1,200 or 2,000 sq ft of roof.'],
  ['Layers to remove', 'One old layer is included. A second or third adds labor and disposal, and code doesn\'t allow a new roof over two.'],
  ['Pitch and height', 'Steep or tall roofs need more safety gear and go slower. A one-story ranch is the easiest roof to replace.'],
  ['Valleys, dormers and chimneys', 'Every joint needs its own flashing. A plain gable roof costs less per sq ft than one with four dormers.'],
  ['Soft decking', 'Rotted plywood or boards are replaced at the per-sheet price written in your estimate.'],
  ['Shingle or membrane', 'Architectural shingles are the best value. Designer shingles cost more. On flat roofs, EPDM costs least and PVC most.'],
  ['Extras worth doing now', 'Ridge vents, skylights and gutters are cheaper to replace while the roof is open. Ask for each as its own line.'],
];

export const siPage = {
  path: '/roof-replacement-cost-staten-island/',
  area: 'Staten Island',
  images: siImages, quick, types, drivers,
  calcStart: 'shingle' as 'flat' | 'shingle',
  permitFact: ['Permits checked for you', 'Filed only when your job needs one'],
  ticks: [
    'New shingle roofs from <strong>$5,500</strong>, priced in writing first',
    'Townhouses, semi-attached, detached and flat roofs',
    'Most homes finished in <strong>one day</strong> by our own crew',
  ],
  callLabel: 'Free Staten Island estimate · Call or text',
  wizardTitle: 'Get your free Staten Island roof estimate',
  costs: {
    kicker: '2026 Staten Island prices', h2: 'How much does a new roof cost on Staten Island?',
    lead: 'Asphalt shingle roofs cost <strong>$3–$10 per sq ft</strong> installed, with a <strong>$5,500</strong> minimum for a full roof. That makes a 1,500 sq ft roof about <strong>$5,500–$15,000</strong>. A typical 1,000 sq ft flat roof costs <strong>$5,000–$13,000</strong>.',
    glance: 'Staten Island roof prices at a glance', depends: 'layers, pitch, the deck and flashing', calc: 'Pick your home and see the price',
  },
  building: { kicker: 'Townhouses to Todt Hill', h2: 'Staten Island roof replacement cost by type of home', lead: 'Find the home closest to yours. Totals are estimates, calculated from our price per sq ft and a typical roof size.' },
  versus: {
    kicker: 'Staten Island vs. the other boroughs', h2: 'Why does a roof cost less on Staten Island?',
    lead: 'A typical 1,000 sq ft flat roof costs <strong>$5,000–$13,000</strong> on Staten Island, against <strong>$6,500–$17,000</strong> in Brooklyn and <strong>$8,000–$22,000+</strong> in Manhattan. The materials are the same. The difference is how easy the roof is to reach:',
    why: [
      ['Driveways.', 'The truck and dumpster park next to the house, so the crew spends its time on the roof.'],
      ['Lower buildings.', 'Most homes are one to three stories, so there is no crane or hoist to rent.'],
      ['Room to work.', 'Fewer shared walls and parapets means less flashing by hand.'],
      ['No bridge.', 'We are based on Staten Island, so travel and tolls are not in your price.'],
    ],
    after: 'Attached homes on the North Shore with no driveway can price closer to a Brooklyn row house. See our <a href="/roof-replacement-cost-in-brooklyn-ny/">Brooklyn roof cost guide</a> or the <a href="/roof-replacement-guide-nyc/">citywide guide</a>.',
  },
  factors: { h2: '7 things that set the price of a Staten Island roof', lead: 'Two houses on the same block can get very different quotes. These seven items explain most of the gap.', cta: 'Get an itemized quote' },
  repair: { kicker: 'Before you spend $5,500+', h2: 'Do you need a new roof, or just a repair?' },
  author: "is part of every job the company does on Staten Island and across the city. Per sq ft prices are the company's averages; totals by size are calculated from them.",
};
