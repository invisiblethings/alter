"""Writes SEO/ownership metadata (EXIF, IPTC and XMP) into the guide images.

Run from the repository root after rendering the images:
    python3 scripts/images/add-metadata.py
Needs pyexiv2 (pip install pyexiv2). Each entry: file -> title, description, keywords.
"""
import pathlib
import pyexiv2
from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parents[2]
SITE = 'https://alterphaseroofing.com'
BRAND = 'Alter Phase Roofing Contracting'
COPY = '© 2026 Alter Phase Roofing Contracting. All rights reserved.'
# Each guide: image folder, page URL, base keywords and images
# (file -> title, description, extra keywords).
LEAK = {
    'roof-leak-repair-nyc-flashing-repair.jpg': (
        'Roof leak repair in NYC: sealing roof flashing',
        'An Alter Phase Roofing Contracting roofer sealing new flashing on a flat roof to stop a roof leak in New York City.',
        ['flashing repair', 'flat roof leak repair', 'roofer at work'],
    ),
    'roof-leak-repair-cost-nyc-price-chart.jpg': (
        'Roof leak repair cost in NYC (2026) price chart',
        'Chart of 2026 roof leak repair prices in NYC: pipe boot $150-$400, small leak patch $300-$650, shingle repair $350-$800, flashing $450-$900, flat roof leak $400-$1,200, skylight $500-$1,200, valley $400-$1,500, storm damage $1,500-$3,500. Average prices from hundreds of Alter Phase Roofing Contracting jobs.',
        ['roof repair prices', 'cost to fix a leaking roof', '2026 prices', 'infographic'],
    ),
    'where-roofs-leak-diagram-repair-costs.jpg': (
        'Where roofs leak: 7 leak points and repair costs',
        'Diagram of the 7 places NYC roofs leak, with repair costs: chimney flashing, pipe boot, valley, skylight, missing shingles, flat roof seams and gutters/drip edge.',
        ['where roofs leak', 'leak sources', 'chimney leak', 'skylight leak', 'diagram'],
    ),
    'roof-leaking-what-to-do-first.jpg': (
        'Roof leaking right now? 5 things to do first',
        'Checklist for a leaking roof: catch the water, stay away from wet electrics, relieve a bulging ceiling, take photos for insurance, stay off the roof and call a roofer.',
        ['what to do if your roof is leaking', 'emergency roof leak', 'checklist'],
    ),
    'roof-leak-repair-or-replace-guide.jpg': (
        'Roof leak: repair or replace the roof?',
        'Guide to deciding whether to repair a leaking roof or replace it, based on roof age, number of leaks, shingle condition and the roof deck.',
        ['repair or replace roof', 'roof replacement', 'infographic'],
    ),
}

REPLACE = {
    'roof-replacement-cost-nyc-by-roof-size.jpg': (
        'Roof replacement cost in NYC by roof size (2026)',
        'Roof replacement cost in NYC by roof size, 2026: 1,000 sq ft asphalt shingle roof $3,000-$10,000 and flat roof $5,000-$14,000; 1,500 sq ft $4,500-$15,000 and $7,500-$21,000; 2,000 sq ft $6,000-$20,000 and $10,000-$28,000; 3,000 sq ft $9,000-$30,000 and $15,000-$42,000. Estimates calculated from Alter Phase Roofing Contracting average price per square foot.',
        ['roof replacement cost by size', '2,000 sq ft roof cost', 'new roof cost', 'infographic'],
    ),
    'roof-replacement-cost-per-square-foot-by-material.jpg': (
        'Roof replacement cost per square foot by material, NYC 2026',
        'Installed roof replacement cost per square foot in NYC, 2026: asphalt shingles $3-$10, EPDM $5-$12, modified bitumen $9-$13, TPO $9-$14, PVC $10-$16, metal $12-$18, tile $15-$25, slate $20-$40, with lifespans.',
        ['roof cost per square foot', 'roofing materials cost', 'shingle roof cost', 'flat roof cost', 'infographic'],
    ),
    'flat-roof-replacement-cost-by-nyc-borough.jpg': (
        'Flat roof replacement cost by NYC borough (2026)',
        'Typical cost to replace a 1,000 sq ft flat roof in 2026: Manhattan $8,000-$22,000+, Brooklyn $6,500-$17,000, Queens $5,500-$15,000, Bronx $6,000-$16,000, Staten Island $5,000-$13,000.',
        ['flat roof replacement cost', 'Manhattan roof cost', 'Brooklyn roof cost', 'Queens roof cost', 'Bronx roof cost', 'infographic'],
    ),
}

TOWNHOUSE = {
    'townhouse-roof-replacement-cost-brooklyn.jpg': (
        'Townhouse roof replacement cost in Brooklyn (2026)',
        'Townhouse roof replacement cost in Brooklyn, 2026: 600 sq ft row house roof $3,900-$10,200, 800 sq ft $5,200-$13,600, 1,000 sq ft brownstone $6,500-$17,000, 1,200 sq ft $7,800-$20,400. Most townhouse roof repairs $400-$1,200. Estimates calculated from Alter Phase Roofing Contracting average Brooklyn price.',
        ['townhouse roof replacement cost', 'brownstone roof replacement', 'row house roof cost', 'infographic'],
    ),
    'townhouse-roof-anatomy-brooklyn-row-house.jpg': (
        'Anatomy of a Brooklyn townhouse roof',
        'Diagram of a Brooklyn townhouse flat roof: parapet wall and coping, base and counter flashing, party-wall flashing, roof membrane, tapered insulation, roof deck, roof hatch or skylight, and drain.',
        ['townhouse roof', 'row house roof', 'brownstone roof', 'flat roof parts', 'diagram'],
    ),
}

BROOKLYN = {
    'brooklyn-roof-replacement-cost-by-building-type.jpg': (
        'Roof replacement cost in Brooklyn by building type (2026)',
        'What a new roof costs in Brooklyn in 2026, with tear-off: row house flat roof (600-800 sq ft) $3,900-$13,600, brownstone (1,000 sq ft) $6,500-$17,000, two- or three-family (1,200 sq ft) $7,800-$20,400, detached house shingle roof (1,500 sq ft) $4,500-$15,000. Most roof repairs $300-$1,200. Estimates calculated from Alter Phase Roofing Contracting average Brooklyn price.',
        ['brownstone roof replacement cost', 'row house roof cost', 'flat roof replacement cost Brooklyn', 'infographic'],
    ),
    'brooklyn-roof-cost-vs-other-nyc-boroughs.jpg': (
        'Brooklyn roof replacement cost vs. other NYC boroughs (2026)',
        'Cost to replace a 1,000 sq ft flat roof in 2026: Manhattan $8,000-$22,000+, Brooklyn $6,500-$17,000, Bronx $6,000-$16,000, Queens $5,500-$15,000, Staten Island $5,000-$13,000. Brooklyn runs about 30% above Staten Island.',
        ['NYC roof cost by borough', 'Brooklyn vs Manhattan roof cost', 'chart'],
    ),
    'what-drives-roof-replacement-cost-brooklyn.jpg': (
        '7 things that set the price of a Brooklyn roof',
        'What drives roof replacement cost in Brooklyn: old layers to tear off, rotted deck boards, drainage and tapered insulation, parapets and coping, party-wall flashing, access and hoisting, and permits and approvals.',
        ['roof cost factors', 'parapet flashing', 'party wall', 'infographic'],
    ),
}

STATEN = {
    'staten-island-roof-replacement-cost-by-home-type.jpg': (
        'Roof replacement cost on Staten Island by type of home',
        'Staten Island roof replacement cost in 2026: townhouse $2,700-$9,000; semi-attached house $3,600-$12,000; detached house $5,400-$18,000; large or complex roof $9,000-$30,000; typical 1,000 sq ft flat roof $5,000-$13,000. Installed with tear-off.',
        ['townhouse roof', 'detached house roof', 'price chart'],
    ),
    'staten-island-roof-cost-vs-other-nyc-boroughs.jpg': (
        'Staten Island roof cost vs. other NYC boroughs',
        'Cost to replace a typical 1,000 sq ft flat roof in 2026: Staten Island $5,000-$13,000, Queens $5,500-$15,000, Bronx $6,000-$16,000, Brooklyn $6,500-$17,000, Manhattan $8,000-$22,000 or more.',
        ['flat roof cost', 'NYC boroughs', 'price comparison'],
    ),
    'what-drives-roof-replacement-cost-staten-island.jpg': (
        '7 things that set the price of a Staten Island roof',
        'What drives roof replacement cost on Staten Island: roof size, layers to remove, pitch and height, valleys, dormers and chimneys, soft decking, the shingle or membrane, and extras such as vents, skylights and gutters.',
        ['roof cost factors', 'infographic'],
    ),
}
TPO = {
    'tpo-roof-cost-by-size-nyc.jpg': (
        'TPO roof cost by size in NYC',
        'Installed TPO roof cost in 2026 at $9-$14 per sq ft with tear-off: 500 sq ft $4,500-$7,000; 1,000 sq ft $9,000-$14,000; 1,500 sq ft $13,500-$21,000; 2,000 sq ft $18,000-$28,000; 5,000 sq ft $45,000-$70,000.',
        ['TPO roof cost', 'cost per square foot', 'price chart'],
    ),
    'tpo-vs-epdm-vs-pvc-roofing.jpg': (
        'TPO vs. EPDM vs. PVC roofing',
        'Comparison of flat roof systems: TPO $9-$14 per sq ft, 20-30 years, heat-welded; EPDM $5-$12 per sq ft, 20-30 years, glued or taped seams; PVC $10-$16 per sq ft, 25-35 years, heat-welded.',
        ['TPO vs EPDM', 'TPO vs PVC', 'comparison'],
    ),
}

GUIDES = [
    ('public/images/guides/roof-leak-repair-cost', '/cost-to-repair-roof-leak/',
     ['roof leak repair', 'roof leak repair cost', 'NYC roofing', 'Staten Island roofer', BRAND], LEAK),
    ('public/images/guides/roof-replacement-cost-nyc', '/roof-replacement-guide-nyc/',
     ['roof replacement cost NYC', 'roof replacement NYC', 'new roof cost', 'NYC roofing', BRAND], REPLACE),
    ('public/images/guides/brooklyn-townhouse-roof', '/service-area/brooklyn-ny/townhouse-roof-replacement/',
     ['townhouse roof replacement', 'townhouse roof repair Brooklyn', 'Brooklyn roofer', BRAND], TOWNHOUSE),
    ('public/images/guides/brooklyn-roof-cost', '/roof-replacement-cost-in-brooklyn-ny/',
     ['roof replacement cost Brooklyn', 'new roof cost Brooklyn', 'Brooklyn roofer', BRAND], BROOKLYN),
    ('public/images/guides/staten-island-roof-cost', '/roof-replacement-cost-staten-island/',
     ['roof replacement cost Staten Island', 'new roof cost Staten Island', 'Staten Island roofer', BRAND], STATEN),
    ('public/images/guides/tpo-roofing', '/tpo-roofing-guide/',
     ['TPO roofing', 'TPO roof', 'flat roof NYC', BRAND], TPO),
]

for folder, page, base_kw, images in GUIDES:
  PAGE = SITE + page
  city = 'Brooklyn' if 'brooklyn' in folder else 'Staten Island'
  for name, (title, desc, kw) in images.items():
    path = ROOT / folder / name
    keywords = base_kw + kw
    with pyexiv2.Image(str(path)) as img:
        img.modify_exif({
            'Exif.Image.ImageDescription': desc,
            'Exif.Image.Artist': BRAND,
            'Exif.Image.Copyright': COPY,
            'Exif.Image.Software': 'alterphaseroofing.com',
        })
        img.modify_iptc({
            'Iptc.Application2.ObjectName': title[:64],
            'Iptc.Application2.Headline': title,
            'Iptc.Application2.Caption': desc,
            'Iptc.Application2.Keywords': keywords,
            'Iptc.Application2.Byline': BRAND,
            'Iptc.Application2.Credit': BRAND,
            'Iptc.Application2.Source': SITE,
            'Iptc.Application2.Copyright': COPY,
            'Iptc.Application2.City': city,
            'Iptc.Application2.ProvinceState': 'NY',
            'Iptc.Application2.CountryName': 'United States',
        })
        img.modify_xmp({
            'Xmp.dc.title': {'lang="x-default"': title},
            'Xmp.dc.description': {'lang="x-default"': desc},
            'Xmp.dc.subject': keywords,
            'Xmp.dc.creator': [BRAND],
            'Xmp.dc.rights': {'lang="x-default"': COPY},
            'Xmp.photoshop.Headline': title,
            'Xmp.photoshop.Credit': BRAND,
            'Xmp.photoshop.City': city,
            'Xmp.photoshop.State': 'NY',
            'Xmp.photoshop.Country': 'United States',
            'Xmp.xmpRights.Marked': 'True',
            'Xmp.xmpRights.WebStatement': PAGE,
        })
    w, h = Image.open(path).size
    print(f'{name}: {w}x{h}, {path.stat().st_size // 1024} KB, metadata written')
