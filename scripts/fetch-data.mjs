// Build-time data fetch. Each source writes src/data/<name>.json.
// Missing token or failed call => { ok:false, error } so the page shows an empty state instead of breaking the build.
import { readFileSync } from 'node:fs';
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


// GitHub: public profile and public repos only. Set GH_USER to your login; GITHUB_TOKEN (optional) raises the rate limit.
async function github() {
  const user = process.env.GH_USER || 'matthummel-pa';
  // Repos whose names contain any of these words are left off the public page (client work).
  const HIDE = (process.env.HIDE_REPOS || 'bradley,dobbin').split(',').map((x) => x.trim().toLowerCase()).filter(Boolean);
  const headers = { Accept: 'application/vnd.github+json', ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}) };
  try {
    const [u, r] = await Promise.all([
      fetch(`https://api.github.com/users/${user}`, { headers }),
      fetch(`https://api.github.com/users/${user}/repos?per_page=100&sort=updated`, { headers }),
    ]);
    if (!u.ok || !r.ok) throw new Error(`HTTP ${u.ok ? r.status : u.status}`);
    const p = await u.json(); const repos = await r.json();
    out('github', { ok: true, profile: { login: p.login, name: p.name || p.login, bio: p.bio || '', location: p.location || '', blog: p.blog || '', avatar: p.avatar_url, followers: p.followers, following: p.following, repos: p.public_repos, since: p.created_at, url: p.html_url },
      repos: repos.filter((x) => !x.fork && !x.private && !HIDE.some((h) => x.name.toLowerCase().includes(h))).map((x) => ({ name: x.name, url: x.html_url, description: x.description || '', language: x.language || '', stars: x.stargazers_count, forks: x.forks_count, issues: x.open_issues_count, topics: x.topics || [], updated: x.pushed_at || x.updated_at })) });
  } catch (e) {
    // Keep the last good snapshot if GitHub can't be reached.
    try { if (JSON.parse(readFileSync(new URL('../src/data/github.json', import.meta.url), 'utf8')).ok) return; } catch { /* no snapshot */ }
    out('github', { ok: false, error: String(e.message || e), profile: null, repos: [] });
  }
}


// Journal: latest public posts from the WordPress REST API (no login). Keeps the last good snapshot if the site is unreachable.
async function journal() {
  const base = (process.env.WP_URL || 'https://matthummel.com').replace(/\/$/, '');
  try {
    const [p, c] = await Promise.all([
      fetch(`${base}/wp-json/wp/v2/posts?per_page=8&_fields=id,date,link,title,excerpt,categories`),
      fetch(`${base}/wp-json/wp/v2/categories?per_page=100&_fields=id,name`),
    ]);
    if (!p.ok || !c.ok) throw new Error(`HTTP ${p.ok ? c.status : p.status}`);
    const posts = await p.json(); const cats = Object.fromEntries((await c.json()).map((x) => [x.id, x.name]));
    const strip = (h) => String(h || '').replace(/<[^>]*>/g, '').replace(/&#8217;|&#039;/g, "'").replace(/&amp;|&#0?38;/g, '&').replace(/&#8211;|&#8212;/g, '-').replace(/&hellip;|\[&hellip;\]/g, '…').replace(/\s+/g, ' ').trim();
    out('journal', { ok: true, base, posts: posts.map((x) => ({ title: strip(x.title.rendered), url: x.link, date: x.date, excerpt: strip(x.excerpt.rendered), category: strip(cats[x.categories?.[0]]) })) });
  } catch (e) {
    try { if (JSON.parse(readFileSync(new URL('../src/data/journal.json', import.meta.url), 'utf8')).ok) return; } catch { /* no snapshot */ }
    out('journal', { ok: false, error: String(e.message || e), posts: [] });
  }
}

// Guides: the coding pages that used to live on matthummel.com, pulled from the public WordPress REST API at build time.
const GUIDE_IDS = [2288, 2289, 2290, 2291, 2292, 2017, 1482];
async function guides() {
  const base = (process.env.WP_URL || 'https://matthummel.com').replace(/\/$/, '');
  try {
    const r = await fetch(`${base}/wp-json/wp/v2/pages?include=${GUIDE_IDS.join(',')}&per_page=20&_fields=id,slug,link,title,modified,content`);
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    const pages = await r.json();
    const strip = (h) => String(h || '').replace(/&#8217;/g, "'").replace(/&amp;|&#0?38;/g, '&').replace(/&#8211;|&#8212;/g, '-');
    const order = Object.fromEntries(GUIDE_IDS.map((id, i) => [id, i]));
    out('guides', { ok: true, base, pages: pages.sort((a, b) => order[a.id] - order[b.id]).map((p) => ({ id: p.id, slug: p.slug, source: p.link, title: strip(p.title.rendered), modified: p.modified, html: p.content.rendered })) });
  } catch (e) {
    try { if (JSON.parse(readFileSync(new URL('../src/data/guides.json', import.meta.url), 'utf8')).ok) return; } catch { /* no snapshot */ }
    out('guides', { ok: false, error: String(e.message || e), pages: [] });
  }
}

// Shorten long text at a word, with an ellipsis.
const clip = (s, n) => { const t = String(s || '').replace(/\s+/g, ' ').trim(); return t.length <= n ? t : `${t.slice(0, n - 1).replace(/\s+\S*$/, '')}…`; };

// Growth and connections: public social data (Bluesky, dev.to) and approved comments on the main site. No logins needed.
const keepSnapshot = (file) => { try { return JSON.parse(readFileSync(new URL(`../src/data/${file}.json`, import.meta.url), 'utf8')).ok; } catch { return false; } };
async function social() {
  const did = process.env.BSKY_ACTOR || 'did:plc:ur2tikukk5onydtm6e3qtcc7';
  const devto = process.env.DEVTO_USER || 'matthummeldev';
  try {
    const [pr, fd, da] = await Promise.all([
      fetch(`https://public.api.bsky.app/xrpc/app.bsky.actor.getProfile?actor=${did}`),
      fetch(`https://public.api.bsky.app/xrpc/app.bsky.feed.getAuthorFeed?actor=${did}&limit=30&filter=posts_no_replies`),
      fetch(`https://dev.to/api/articles?username=${devto}&per_page=8`),
    ]);
    if (!pr.ok || !fd.ok) throw new Error(`Bluesky HTTP ${pr.ok ? fd.status : pr.status}`);
    const p = await pr.json(); const f = await fd.json();
    const articles = da.ok ? await da.json() : [];
    const posts = (f.feed || []).filter((x) => x.post.author.did === did && !x.reason).slice(0, 8).map((x) => ({
      text: clip(x.post.record.text, 220), url: `https://bsky.app/profile/${p.handle}/post/${x.post.uri.split('/').pop()}`,
      date: x.post.record.createdAt, likes: x.post.likeCount || 0, reposts: x.post.repostCount || 0, replies: x.post.replyCount || 0,
    }));
    out('social', { ok: true, bluesky: { handle: p.handle, url: `https://bsky.app/profile/${p.handle}`, followers: p.followersCount, following: p.followsCount, posts: p.postsCount }, blueskyPosts: posts,
      devto: { url: `https://dev.to/${devto}`, articles: articles.filter((a) => a.title !== '[Boost]').map((a) => ({ title: a.title, url: a.url, date: a.published_at, reactions: a.public_reactions_count, comments: a.comments_count })) } });
  } catch (e) { if (!keepSnapshot('social')) out('social', { ok: false, error: String(e.message || e), bluesky: null, blueskyPosts: [], devto: { articles: [] } }); }
}
async function comments() {
  const base = (process.env.WP_URL || 'https://matthummel.com').replace(/\/$/, '');
  try {
    const r = await fetch(`${base}/wp-json/wp/v2/comments?per_page=8&_fields=id,date,author_name,link,content`);
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    const strip = (h) => String(h || '').replace(/<[^>]*>/g, ' ').replace(/&#0?39;|&#8217;/g, "'").replace(/&quot;|&#8220;|&#8221;/g, '"').replace(/&amp;/g, '&').replace(/&#8211;|&#8212;/g, '-').replace(/\s+/g, ' ').trim();
    out('comments', { ok: true, items: (await r.json()).map((c) => ({ author: c.author_name, date: c.date, url: c.link, text: strip(c.content.rendered).slice(0, 220) })) });
  } catch (e) { if (!keepSnapshot('comments')) out('comments', { ok: false, error: String(e.message || e), items: [] }); }
}

await Promise.all([
  github(),
  social(),
  comments(),
  guides(),
  journal(),
  hostinger('vps', '/api/vps/v1/virtual-machines'),
  hostinger('sites', '/api/hosting/v1/websites'),
  ga4('ga_totals', { dateRanges: [{ startDate: '28daysAgo', endDate: 'today' }], metrics: [{ name: 'totalUsers' }, { name: 'sessions' }, { name: 'screenPageViews' }, { name: 'engagementRate' }] }),
  ga4('ga_daily', { dateRanges: [{ startDate: '28daysAgo', endDate: 'today' }], dimensions: [{ name: 'date' }], metrics: [{ name: 'totalUsers' }], orderBys: [{ dimension: { dimensionName: 'date' } }] }),
  ga4('ga_pages', { dateRanges: [{ startDate: '28daysAgo', endDate: 'today' }], dimensions: [{ name: 'pagePath' }], metrics: [{ name: 'screenPageViews' }], orderBys: [{ metric: { metricName: 'screenPageViews' }, desc: true }], limit: 10 }),
]);
console.log('data fetched');
