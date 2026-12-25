// Current promotions. They show on the site only until `ends` (New York time):
// an expired offer is dropped at the next build, and hidden in the browser even
// without one. To extend or change an offer, edit it here.
export interface Offer { big: string; title: string; text: string; terms: string; code: string; ends: string }
export const offers: Offer[] = [
  { big: '$500 off', title: 'any full roof replacement', text: 'Taken straight off your written estimate.', terms: 'Residential contracts signed Nov 1, 2026 – Mar 31, 2027, in the five boroughs.', code: 'ROOF500', ends: '2027-03-31' },
  { big: 'Free gutter guards', title: 'with your new roof', text: 'Installed on your existing gutters, so leaves and ice stay out.', terms: 'Existing gutters in good condition, with a full roof replacement signed Nov 1, 2026 – Mar 31, 2027. New gutters or repairs are quoted separately.', code: 'GUARDS', ends: '2027-03-31' },
  { big: '10% off', title: 'for seniors and veterans', text: 'On roof repairs and roof replacements.', terms: 'Homeowners 65+ or US military veterans, with ID or DD-214. Contracts signed Nov 1, 2026 – Mar 31, 2027.', code: 'THANKYOU10', ends: '2027-03-31' },
];
const today = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York' }).format(new Date());
export const liveOffers = () => offers.filter((o) => o.ends >= today());
