// Content for /roof-replacement-cost-in-brooklyn-ny/ (layout: borough-cost, BoroughCostView).
// Brooklyn prices come from src/data/costs.ts: the 1,000 sq ft flat roof range
// ($6,500–$17,000, about 30% above Staten Island) scaled by roof size; detached
// shingle homes use the base shingle price ($3–$10 per sq ft). Images are rendered
// by scripts/images/brooklyn-roof-cost.cjs, metadata by scripts/images/add-metadata.py.
const DIR = '/images/guides/brooklyn-roof-cost';

export const bkImages = {
  hero: { src: '/wp-content/uploads/2024/04/Brooklyn-AlterPhaseRoofing.webp', w: 1036, h: 691, alt: 'Brooklyn row houses and flat rooftops' },
  types: { src: `${DIR}/brooklyn-roof-replacement-cost-by-building-type.jpg`, w: 1200, h: 1480, alt: 'Chart of 2026 roof replacement costs in Brooklyn by building type: row house, brownstone, two- or three-family and detached house', caption: 'What a new roof costs in Brooklyn, by type of building.' },
  boroughs: { src: `${DIR}/brooklyn-roof-cost-vs-other-nyc-boroughs.jpg`, w: 1200, h: 1330, alt: 'Bar chart comparing the cost of a 1,000 sq ft flat roof in Brooklyn with Manhattan, the Bronx, Queens and Staten Island', caption: 'A 1,000 sq ft flat roof in Brooklyn vs. the other boroughs.' },
  drivers: { src: `${DIR}/what-drives-roof-replacement-cost-brooklyn.jpg`, w: 1200, h: 1720, alt: 'Infographic of the 7 things that set the price of a Brooklyn roof replacement', caption: 'The 7 things that set the price of a Brooklyn roof.' },
};

export const bkQuick = [
  { k: 'Typical 1,000 sq ft flat roof', v: '$6,500–$17,000' },
  { k: 'Flat roof, per sq ft installed', v: '$6.50–$17' },
  { k: '2,000 sq ft flat roof', v: '$13,000–$34,000' },
  { k: 'Detached shingle roof, per sq ft', v: '$3–$10' },
  { k: 'Most roof repairs', v: '$300–$1,200' },
  { k: 'DOB permit, when required', v: '$300–$1,000+' },
];

export const bkTypes = [
  { t: 'Row house', size: 'Flat roof, about 600–800 sq ft', p: '$3,900–$13,600', where: 'Bushwick, Bed-Stuy, Sunset Park, Greenpoint, Crown Heights', note: 'Narrow attached houses with parapets and party walls on both sides. Most of the price is tear-off, flashing and access.', link: { u: '/service-area/brooklyn-ny/townhouse-roof-replacement/', t: 'Townhouse roof replacement' } },
  { t: 'Brownstone', size: 'Flat roof, about 1,000 sq ft', p: '$6,500–$17,000', where: 'Park Slope, Fort Greene, Clinton Hill, Brooklyn Heights, Prospect Heights', note: 'Plank decks, tall parapets and cornices, and visible details that can fall under landmark rules.', link: { u: '/service-area/brooklyn-ny/townhouse-roof-replacement/', t: 'Brownstone and townhouse roofs' } },
  { t: 'Two- or three-family', size: 'Flat roof, about 1,200 sq ft', p: '$7,800–$20,400', where: 'Bay Ridge, Bensonhurst, Gravesend, Kensington, Flatbush', note: 'Often a flat main roof with a small pitched front section. We price and replace both in one job.', link: { u: '/service-area/brooklyn-ny/flat-roofing/', t: 'Flat roofing in Brooklyn' } },
  { t: 'Detached house', size: 'Shingle roof, about 1,500 sq ft', p: '$5,500–$15,000', where: 'Marine Park, Mill Basin, Bergen Beach, Dyker Heights, Manhattan Beach', note: 'Pitched asphalt shingle roofs with driveways for staging, so prices sit closer to our base rates.', link: { u: '/service-area/brooklyn-ny/roof-replacement/', t: 'Roof replacement in Brooklyn' } },
];

export const bkDrivers = [
  ['Old layers to tear off', 'Many Brooklyn roofs carry two or three old roofs on top of each other. Every layer adds tear-off and disposal, and codes don\'t allow a new roof over two or more.'],
  ['Rotted deck boards', 'Years of small leaks soften the planks or plywood under the roof. We replace what\'s rotted at a per-sheet price written into the estimate.'],
  ['Drainage and insulation', 'Water that sits on a flat roof shortens its life. Tapered insulation, crickets and new drains or scuppers fix ponding for good.'],
  ['Parapets and coping', 'New flashing up every parapet, and coping repairs where stones or caps have loosened.'],
  ["Neighbors' roofs", 'On attached houses, the new roof has to be flashed into the roofs next door so water can\'t run between buildings.'],
  ['Access and hoisting', 'No driveway or alley means materials go up through the roof hatch or by hoist from the street, and debris comes down the same way.'],
  ['Permits and approvals', 'A DOB permit when the job needs one ($300–$1,000+), plus co-op or condo board paperwork and Landmarks approval when visible work in a historic district needs it.'],
];

// Page wording for BoroughCostView. The Staten Island guide has the same shape.
export const bkPage = {
  path: '/roof-replacement-cost-in-brooklyn-ny/',
  area: 'Brooklyn',
  images: bkImages, quick: bkQuick, types: bkTypes, drivers: bkDrivers,
  calcStart: 'flat' as 'flat' | 'shingle',
  permitFact: ['Permits and board paperwork', 'DOB, co-op, condo and landmark filings handled'],
  ticks: [
    'Typical 1,000 sq ft flat roof: <strong>$6,500–$17,000</strong>, priced in writing first',
    'Brownstones, row houses, two-families and detached homes',
    'Party walls, parapets, permits and board paperwork <strong>handled for you</strong>',
  ],
  callLabel: 'Free Brooklyn estimate · Call or text',
  wizardTitle: 'Get your free Brooklyn roof estimate',
  costs: {
    kicker: '2026 Brooklyn prices', h2: 'How much does a new roof cost in Brooklyn?',
    lead: "A typical 1,000 sq ft flat roof in Brooklyn costs <strong>$6,500–$17,000</strong> to replace, including tear-off. That is Alter Phase Roofing Contracting's average for Brooklyn; the other sizes and building types here are estimates calculated from it.",
    glance: 'Brooklyn roof prices at a glance', depends: 'layers, the deck, parapets and access', calc: 'Build your Brooklyn roof and see the price',
  },
  building: { kicker: 'Row houses to detached homes', h2: 'Brooklyn roof replacement cost by type of building', lead: "The building sets the size of the roof and how hard it is to reach, which is most of the price. Here's an estimate for each kind of Brooklyn home, calculated from our average Brooklyn price." },
  versus: {
    kicker: 'Brooklyn vs. the other boroughs', h2: 'Why does a roof cost more in Brooklyn?',
    lead: 'The same 1,000 sq ft flat roof costs about <strong>$6,500–$17,000</strong> in Brooklyn, against <strong>$5,000–$13,000</strong> on Staten Island and <strong>$8,000–$22,000+</strong> in Manhattan. Brooklyn runs about 30% above Staten Island for reasons that have nothing to do with the roofing materials:',
    why: [
      ['Attached buildings.', "Parapets and party walls on both sides need careful flashing into the neighbors' roofs."],
      ['No driveway.', 'Materials go up through the roof hatch or by hoist from the street, and debris comes down the same way.'],
      ['Older roofs.', 'Two or three old layers and decades of patches have to come off first.'],
      ['Paperwork.', 'Co-op and condo boards, landmark rules for visible work and any DOB permit add time before work starts.'],
    ],
    after: 'Detached homes with driveways in southern Brooklyn, like Marine Park and Mill Basin, price closer to our base shingle rate of <strong>$3–$10 per sq ft</strong>.',
  },
  factors: { h2: '7 things that set the price of a Brooklyn roof', lead: 'Two quotes for the same row house can be thousands of dollars apart. These are the items that explain the difference, so make sure every quote covers them.', cta: 'Get an itemized Brooklyn quote' },
  repair: { kicker: 'Before you spend $6,500+', h2: 'Does your Brooklyn roof need replacing, or just a repair?' },
  author: "is part of every job the company does across Brooklyn, Staten Island, Queens, Manhattan and the Bronx, including hundreds of Brooklyn brownstone, row house and townhouse roofs. Prices start from the company's average Brooklyn price; totals by size and building type are calculated from it.",
};
