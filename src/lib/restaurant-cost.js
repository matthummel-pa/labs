// Prices and arithmetic for the restaurant website cost calculator and the comparison page.
// Both pages read from here, so a price is changed (and dated) in one place.
// Every price was read on the seller's own page on CHECKED. Recheck them before you move the date.
export const CHECKED = '2027-01-01';
export const CHECKED_LABEL = new Date(`${CHECKED}T12:00:00Z`).toLocaleDateString('en-US', { dateStyle: 'long', timeZone: 'UTC' });
export const MONTHS = 36;

export const LINKS = {
  demo: 'https://cobbleandcandle.matthummel.com/',
  product: 'https://matthummel.com/wordpress/restaurants/cobble-candle/',
  setup: 'https://matthummel.com/contact/',
};

export const POPMENU = {
  starter: { name: 'Starter', annual: 159, monthly: 179 },
  essentials: { name: 'Essentials', annual: 269, monthly: 299 },
  premier: { name: 'Premier', annual: 449, monthly: 499 },
};
export const SQUARESPACE_CORE = 29; // per month, billed yearly
export const CANDLE_YEAR = 59.99; // one site, per year

// The setup range is a planned test price. Confirm it with Matt before this goes live.
export const SETUP = { low: 950, high: 1950 };

export const SOURCES = [
  { id: 'popmenu', name: 'Popmenu pricing', url: 'https://get.popmenu.com/pricing', text: 'Starter $159, Essentials $269 and Premier $449 a month when prepaid yearly. $179, $299 and $499 billed monthly. Online ordering is an add-on with no published price, plus $1.00 per order. Each location is charged, with unpublished savings for more than one.' },
  { id: 'squarespace', name: 'Squarespace pricing', url: 'https://www.squarespace.com/pricing', text: 'Core is $29 a month when paid yearly.' },
  { id: 'candle', name: 'Cobble & Candle plans', url: `${LINKS.product}#pricing`, text: 'One site is $59.99 a year.' },
  { id: 'hosting', name: 'Hostinger managed WordPress hosting', url: 'https://www.hostinger.com/wordpress-hosting', text: 'The Unlimited plan renews at $16.99 a month. I used the renewal price, because the first-term price of $2.99 needs 48 months paid up front.' },
  { id: 'upkeep', name: 'Wesolvers, 372 WordPress care plans compared', url: 'https://wesolvers.com/insights/wordpress-maintenance-cost', text: 'The median plan is about $87 a month. Plans from US and Canadian companies have a median of about $180. Wesolvers sells care plans.' },
  { id: 'custom', name: 'Owner.com, restaurant website costs', url: 'https://www.owner.com/blog/how-much-does-a-restaurant-website-cost', text: 'Freelancers charge $1,000 to $15,000 and agencies $8,000 to $20,000 or more. Owner.com sells a competing platform. These are its estimates.' },
];

// Number inputs: default, limits and step. Anything typed or read from a link is forced into these.
export const FIELDS = {
  locations: { value: 1, min: 1, max: 20, step: 1 },
  addons: { value: 0, min: 0, max: 5000, step: 1 },
  ordering: { value: 0, min: 0, max: 5000, step: 1 },
  hosting: { value: 16.99, min: 0, max: 1000, step: 0.01 },
  upkeep: { value: 87, min: 0, max: 5000, step: 1 },
  setup: { value: 1450, min: 0, max: 50000, step: 50 },
  custom: { value: 5000, min: 0, max: 200000, step: 100 },
};
export const DEFAULTS = { plan: 'starter', billing: 'annual', ...Object.fromEntries(Object.entries(FIELDS).map(([k, f]) => [k, f.value])) };

// Turn form values or link parameters into safe numbers. Blank or unreadable values fall back to the default.
export function clean(raw = {}) {
  const out = {
    plan: Object.hasOwn(POPMENU, raw.plan) ? raw.plan : DEFAULTS.plan,
    billing: raw.billing === 'monthly' ? 'monthly' : 'annual',
  };
  for (const [key, f] of Object.entries(FIELDS)) {
    const given = raw[key];
    const n = given === undefined || given === null || String(given).trim() === '' ? NaN : Number(given);
    const safe = Number.isFinite(n) ? Math.min(f.max, Math.max(f.min, n)) : f.value;
    out[key] = key === 'locations' ? Math.round(safe) : safe;
  }
  return out;
}

export const money = (n) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n);

// One row per option: what you pay to start, per month after that, in year one and over three years.
export function compare(raw) {
  const v = clean(raw);
  const own = v.hosting + v.upkeep + v.ordering; // running costs of a WordPress site you own
  const row = (id, name, start, month) => ({ id, name, start, month, yearOne: start + month * 12, total: start + month * MONTHS });
  return [
    row('popmenu', `Popmenu ${POPMENU[v.plan].name}`, 0, (POPMENU[v.plan][v.billing] + v.addons) * v.locations),
    row('squarespace', 'Squarespace Core, built by you', 0, SQUARESPACE_CORE + v.ordering),
    row('candle', 'Cobble & Candle, set up by you', 0, CANDLE_YEAR / 12 + own),
    row('candle-setup', 'Cobble & Candle, set up for you', v.setup, CANDLE_YEAR / 12 + own),
    row('custom', 'Custom WordPress site', v.custom, own),
  ];
}

// Plain-words result. It names the cheapest option even when that isn't the one I sell.
export function summary(rows) {
  const get = (id) => rows.find((r) => r.id === id);
  const low = rows.reduce((a, b) => (b.total < a.total ? b : a));
  const pop = get('popmenu');
  const mine = get('candle-setup');
  const gap = Math.round(pop.total) - Math.round(mine.total);
  const versus = gap === 0
    ? `${mine.name} and ${pop.name} cost the same over three years.`
    : `${mine.name} costs ${money(Math.abs(gap))} ${gap > 0 ? 'less' : 'more'} than ${pop.name} over three years.`;
  const saving = pop.month - mine.month;
  let payback = '';
  if (mine.start > 0 && saving > 0) {
    const months = Math.ceil(mine.start / saving);
    payback = months <= MONTHS
      ? ` The setup fee pays for itself in month ${months}.`
      : ` The setup fee takes ${months} months to pay for itself, which is longer than three years.`;
  }
  return { low: `${low.name} has the lowest three-year total here: ${money(low.total)}.`, versus: versus + payback };
}
