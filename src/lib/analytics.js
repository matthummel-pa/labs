// GA4 loader, consent banner and event tracking. No personal data is ever sent.
const banner = document.getElementById('consent');
const { ga: GA_ID, host: HOST } = banner.dataset;
const KEY = 'analytics-consent';

window.dataLayer = window.dataLayer || [];
function gtag() { window.dataLayer.push(arguments); }

// Consent Mode v2: everything starts denied.
gtag('consent', 'default', { analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });

const read = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
const save = (v) => { try { localStorage.setItem(KEY, v); } catch { /* storage blocked: ask again next visit */ } };

let granted = false;
let loaded = false;

// Send a custom event, only after consent. Text is trimmed to GA4's 100 character limit.
function track(name, params = {}) {
  if (!granted) return;
  const clean = {};
  for (const [k, v] of Object.entries(params)) if (v) clean[k] = String(v).replace(/\s+/g, ' ').trim().slice(0, 100);
  gtag('event', name, clean);
}
window.mhTrack = track; // used by the "Copy command" buttons

function grant() {
  granted = true;
  window[`ga-disable-${GA_ID}`] = false;
  gtag('consent', 'update', { analytics_storage: 'granted' });
  if (loaded || location.hostname !== HOST) return;
  loaded = true;
  gtag('js', new Date());
  gtag('config', GA_ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`;
  document.head.append(s);
}

function deny() {
  granted = false;
  window[`ga-disable-${GA_ID}`] = true;
  gtag('consent', 'update', { analytics_storage: 'denied' });
  // Remove cookies left from an earlier "Accept".
  const domains = ['', `; domain=${location.hostname}`, `; domain=.${location.hostname.split('.').slice(-2).join('.')}`];
  for (const c of document.cookie.split(';')) {
    const name = c.split('=')[0].trim();
    if (name === '_ga' || name === `_ga_${GA_ID.slice(2)}`) for (const d of domains) document.cookie = `${name}=; Max-Age=0; path=/${d}`;
  }
}

// Banner. A Global Privacy Control signal counts as "Decline".
const stored = read();
if (stored === 'granted' && !navigator.globalPrivacyControl) grant();
else if (!stored && !navigator.globalPrivacyControl) banner.hidden = false;

banner.addEventListener('click', (e) => {
  const choice = e.target.closest('[data-consent]')?.dataset.consent;
  if (!choice) return;
  save(choice);
  banner.hidden = true;
  if (choice === 'granted') { grant(); seen.clear(); watch(); } else deny();
});

// Footer button to change the choice later.
document.querySelectorAll('[data-consent-open]').forEach((b) => {
  b.hidden = false;
  b.addEventListener('click', () => { banner.hidden = false; banner.querySelector('button').focus(); });
});

// --- Click events -----------------------------------------------------------
// The link text, or the title of the card it sits in ("Live demo" alone says nothing).
function label(a) {
  if (a.closest('[data-track-anon]')) return ''; // commenter names are never sent
  const title = a.closest('article, .tile-link')?.querySelector('h3')?.textContent;
  return title || a.getAttribute('aria-label') || a.textContent;
}

function onClick(e) {
  const a = e.target.closest('a[href]');
  if (!a) return;
  const href = a.getAttribute('href');
  const section = a.closest('section[id]')?.id || (a.closest('.side') ? 'menu' : a.closest('.topbar') ? 'topbar' : 'page');
  const kind = a.closest('[data-kind]')?.dataset.kind;

  // Email and phone: send the method only, never the address or number.
  if (href.startsWith('mailto:')) return track('contact_click', { method: 'email', section });
  if (href.startsWith('tel:')) return track('contact_click', { method: 'phone', section });
  if (a.matches('.brandline, .icon')) return track('social_click', { item_name: a.title || a.textContent.replace('(opens in a new tab)', ''), section });
  if (href.startsWith('#') || href.startsWith('/#')) return track('nav_click', { item_name: href.split('#')[1], section });

  const url = new URL(a.href);
  const params = { item_name: label(a), section, link_url: url.origin + url.pathname };
  if (kind === 'tools') return track('tool_click', params);
  if (kind === 'products') return track('product_preview_click', params);
  if (section === 'projects') return track('project_click', { ...params, link_type: a.textContent.replace(/ for .*$/, '') });
  if (url.hostname === 'matthummel.com') return track('marketing_site_click', params);
  return track('content_click', params);
}
addEventListener('click', onClick, { capture: true });
addEventListener('auxclick', (e) => { if (e.button === 1) onClick(e); }, { capture: true });

// --- Section views: how far down the hub people actually get -----------------
const seen = new Set();
let observer;
function watch() {
  observer?.disconnect();
  // A section counts once it reaches the middle of the screen, however tall it is.
  observer = new IntersectionObserver((entries) => {
    for (const { isIntersecting, target } of entries) {
      if (!isIntersecting || seen.has(target.id) || !granted) continue;
      seen.add(target.id);
      track('section_view', { section: target.id });
    }
  }, { rootMargin: '-45% 0px -45% 0px' });
  document.querySelectorAll('main section[id]').forEach((s) => observer.observe(s));
}
watch();
