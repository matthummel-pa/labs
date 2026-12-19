// Build-time data fetch. Each source writes src/data/<name>.json.
// Missing token or failed call => { ok:false, error } so the page shows an empty state instead of breaking the build.
import { writeFileSync } from 'node:fs';
import { createSign } from 'node:crypto';

const out = (name, payload) =>
  writeFileSync(new URL(`../src/data/${name}.json`, import.meta.url), JSON.stringify({ fetchedAt: new Date().toISOString(), ...payload }, null, 2));

const HOSTINGER = 'https://developers.hostinger.com';
// PUBLIC-SAFE: only these sites are ever written to disk or shown.
// Set PUBLIC_SITES to a comma-separated list of your own domains. An empty or missing value uses the original three.
const DEFAULT_SITES = ['cobbleandcandle.matthummel.com', 'walkridge.matthummel.com', 'acreline.matthummel.com'];
const fromEnv = (process.env.PUBLIC_SITES || '').split(',').map((s) => s.trim()).filter(Boolean);
const PUBLIC_SITES = fromEnv.length ? fromEnv : DEFAULT_SITES;
// Reduce raw API data to public-safe fields before it is saved. IPs and hostnames never leave this function.
const sanitize = {
  vps: (list) => [{ total: list.length, running: list.filter((v) => v.state === 'running').length }],
  sites: (list) => list.map((s) => ({ domain: s.domains?.[0]?.fqdn ?? s.details?.domains?.[0]?.fqdn ?? s.domain, active: (s.state ?? s.details?.state) === 'active' })).filter((s) => PUBLIC_SITES.includes(s.domain)),
};
async function hostinger(name, path) {
  const token = process.env.HOSTINGER_API_TOKEN;
  if (!token) return out(name, { ok: false, error: 'HOSTINGER_API_TOKEN not set', data: [] });
  try {
    const r = await fetch(HOSTINGER + path, { headers: { Authorization: `Bearer ${token}`, Accept: 'application/json' } });
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    const j = await r.json();
    const raw = Array.isArray(j) ? j : (j.data ?? j);
    out(name, { ok: true, data: sanitize[name](Array.isArray(raw) ? raw : []) });
  } catch (e) { out(name, { ok: false, error: String(e.message || e), data: [] }); }
}

// GA4 Data API with a service account (add its email as a Viewer on the GA4 property).
async function ga4(name, body) {
  const { GA4_PROPERTY_ID: prop, GA4_SA_EMAIL: email, GA4_SA_KEY: key } = process.env;
  if (!prop || !email || !key) return out(name, { ok: false, error: 'GA4_PROPERTY_ID / GA4_SA_EMAIL / GA4_SA_KEY not set', rows: [] });
  try {
    const b64 = (o) => Buffer.from(JSON.stringify(o)).toString('base64url');
    const now = Math.floor(Date.now() / 1000);
    const unsigned = b64({ alg: 'RS256', typ: 'JWT' }) + '.' + b64({ iss: email, scope: 'https://www.googleapis.com/auth/analytics.readonly', aud: 'https://oauth2.googleapis.com/token', iat: now, exp: now + 3600 });
    const sig = createSign('RSA-SHA256').update(unsigned).sign(key.replace(/\\n/g, '\n'), 'base64url');
    const t = await fetch('https://oauth2.googleapis.com/token', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: `${unsigned}.${sig}` }) });
    const { access_token } = await t.json();
    if (!access_token) throw new Error('token exchange failed');
    const r = await fetch(`https://analyticsdata.googleapis.com/v1beta/properties/${prop}:runReport`, { method: 'POST', headers: { Authorization: `Bearer ${access_token}`, 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    const j = await r.json();
    const rows = (j.rows || []).map((x) => [...x.dimensionValues.map((d) => d.value), ...x.metricValues.map((m) => m.value)]);
    out(name, { ok: true, rows });
  } catch (e) { out(name, { ok: false, error: String(e.message || e), rows: [] }); }
}

await Promise.all([
  hostinger('vps', '/api/vps/v1/virtual-machines'),
  hostinger('sites', '/api/hosting/v1/websites'),
  ga4('ga_totals', { dateRanges: [{ startDate: '28daysAgo', endDate: 'today' }], metrics: [{ name: 'totalUsers' }, { name: 'sessions' }, { name: 'screenPageViews' }, { name: 'engagementRate' }] }),
  ga4('ga_daily', { dateRanges: [{ startDate: '28daysAgo', endDate: 'today' }], dimensions: [{ name: 'date' }], metrics: [{ name: 'totalUsers' }], orderBys: [{ dimension: { dimensionName: 'date' } }] }),
  ga4('ga_pages', { dateRanges: [{ startDate: '28daysAgo', endDate: 'today' }], dimensions: [{ name: 'pagePath' }], metrics: [{ name: 'screenPageViews' }], orderBys: [{ metric: { metricName: 'screenPageViews' }, desc: true }], limit: 10 }),
]);
console.log('data fetched');
