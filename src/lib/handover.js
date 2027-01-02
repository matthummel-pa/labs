// The handover checklist. One function builds the list, and both the page and the browser script use it,
// so the version you see without JavaScript matches the one the tool draws.

export const PLATFORMS = {
  blocks: 'WordPress with the block editor',
  builder: 'WordPress with a page builder',
  static: 'Static or headless site (Astro, Next.js and similar)',
};
export const FEATURES = {
  forms: 'Contact or quote forms',
  hours: 'Opening hours or a menu',
  bookings: 'Bookings or appointments',
  shop: 'Online payments or a shop',
  blog: 'News, blog or events',
  tracking: 'Analytics, ads or cookies',
};
export const AFTERCARE = {
  agency: 'My agency, on a care plan',
  client: 'The client',
  other: 'Another developer',
};
export const DEFAULTS = { site: '', platform: 'blocks', features: ['forms'], aftercare: 'agency' };

const SITE_MAX = 80;
export function clean(raw = {}) {
  const features = Array.isArray(raw.features) ? raw.features : DEFAULTS.features;
  return {
    site: String(raw.site ?? '').replace(/\s+/g, ' ').trim().slice(0, SITE_MAX),
    platform: Object.hasOwn(PLATFORMS, raw.platform) ? raw.platform : DEFAULTS.platform,
    features: Object.keys(FEATURES).filter((f) => features.includes(f)),
    aftercare: Object.hasOwn(AFTERCARE, raw.aftercare) ? raw.aftercare : DEFAULTS.aftercare,
  };
}

// Tasks the client does alone, while you watch and say nothing. Always five.
function clientTasks(has, wp) {
  const fromFeatures = [
    has('hours') && ['task-hours', 'Change today’s hours or one menu price, then check it on a phone.'],
    has('bookings') && ['task-booking', 'Find the newest booking request, then confirm or decline it.'],
    has('shop') && ['task-order', 'Find a test order and refund it.'],
    has('forms') && ['task-form', 'Find the last message sent through the contact form.'],
    has('blog') && ['task-post', 'Publish a short post, then take it down again.'],
  ].filter(Boolean).slice(0, 2);
  return [
    ['task-edit', 'Change one sentence on the home page and publish it.'],
    ['task-undo', wp ? 'Undo that change using the page’s revisions.' : 'Undo that change, or ask for the rollback using the written steps.'],
    ...fromFeatures,
    ['task-photo', 'Swap a photo and write a short description of it for screen readers.'],
    ['task-help', 'Find who to contact when something breaks, without asking you.'],
    ['task-password', 'Reset their own password.'],
  ].slice(0, 5);
}

// Ticks to keep when the answers change. An item whose wording changed has to be checked again.
export function stillDone(done, before, after) {
  const words = (o) => new Map(buildChecklist(o).flatMap((s) => s.items.map((i) => [i.id, i.text])));
  const was = words(before);
  const now = words(after);
  return new Set([...done].filter((id) => !was.has(id) || !now.has(id) || was.get(id) === now.get(id)));
}

export function buildChecklist(raw) {
  const o = clean(raw);
  const has = (f) => o.features.includes(f);
  const wp = o.platform !== 'static';
  const section = (title, note, items) => ({ title, note, items: items.filter(Boolean).map(([id, text]) => ({ id, text })) });

  return [
    section('Who owns what', 'Each account should be in the client’s name, with their email and their card.', [
      ['own-domain', 'The domain is registered to the client, and they can sign in to the registrar.'],
      ['own-hosting', 'The hosting account belongs to the client, or a written agreement says who holds it and how they get it back.'],
      wp ? ['own-licenses', 'Theme and plugin licenses are in the client’s account, or listed as yours with the date they end.'] : ['own-repo', 'The code repository is in the client’s account, or they have an up-to-date copy.'],
      o.platform === 'builder' && ['own-builder', 'The page builder license is listed, along with what stops working if it lapses.'],
      !wp && ['own-deploy', 'The deploy service and any content system are in the client’s account.'],
      ['own-assets', 'The client has the logo files, fonts and photos, with a note on each license.'],
      has('tracking') && ['own-analytics', 'The client is an administrator of analytics, Search Console and any ad accounts.'],
      has('shop') && ['own-payments', 'The payment account is the client’s, and payouts go to their bank.'],
    ]),
    section('Access', 'Share passwords through a password manager. Never put them in this list, an email or a chat.', [
      ['access-admin', wp ? 'The client has their own administrator account and a separate editor account for daily work.' : 'The client has their own owner login for each service.'],
      ['access-2fa', 'Two-step sign-in is on for the domain, hosting and administrator accounts, and the client has the recovery codes.'],
      ['access-clean', 'Test users, old staff and temporary developer accounts are removed.'],
      ['access-you', 'You agreed which access you keep, why, and when it ends.'],
    ]),
    section('Check the live site', 'Do these on the real address, after launch.', [
      ['live-phone', 'Main pages checked on a real phone.'],
      ['live-keyboard', 'Menus, forms and pop-ups work with only a keyboard.'],
      ['live-links', 'No broken links, and old addresses redirect to the new ones.'],
      ['live-search', 'Search engines are allowed in, and the staging copy is blocked.'],
      has('forms') && ['live-forms', 'Each form was sent from the live site, and the message reached the client’s inbox.'],
      has('hours') && ['live-hours', 'Hours match the door, the phone message and the Google listing.'],
      has('bookings') && ['live-bookings', 'A test booking was made, confirmed and cancelled, and both sides got the emails.'],
      has('shop') && ['live-shop', 'A real order was paid and refunded, with tax and shipping checked.'],
      has('tracking') && ['live-tracking', 'Trackers were checked in the browser’s network panel before and after a visitor declines.'],
    ]),
    section('Backups and updates', 'A backup only counts once someone has restored it.', [
      ['care-backup', wp ? 'Files and the database are backed up on a schedule, with a copy kept away from the host.' : 'Code and content are backed up, with a copy kept away from the host.'],
      ['care-restore', 'You restored a backup to a test site and wrote down the date and how long it took.'],
      wp ? ['care-updates', 'It’s written down who updates WordPress, the theme and plugins, how often, and what gets checked after.'] : ['care-updates', 'It’s written down who updates the packages, how often, and how to build the site.'],
      wp && ['care-plugins', 'Every plugin is listed with its job, and unused ones are deleted.'],
      o.platform === 'builder' && ['care-builder', 'A page builder update was tested on a copy of the site first.'],
      !wp && ['care-rollback', 'Rolling back to an earlier deploy was tried once, and the steps are written down.'],
    ]),
    section('Five tasks the client does alone', 'Ask the client to share their screen. Stay quiet. Any task they can’t finish needs a clearer page or a better note.', clientTasks(has, wp)),
    section('After the handover', '', [
      o.aftercare === 'agency' && ['after-plan', 'The care plan says what is covered, what is not, how fast you reply, and how to cancel.'],
      o.aftercare === 'agency' && ['after-report', 'The client knows when the first monthly report will arrive.'],
      o.aftercare === 'client' && ['after-person', 'One named person at the client is responsible for updates and backups.'],
      o.aftercare === 'client' && ['after-price', 'The client knows what you charge for a one-off fix, and how long you usually take.'],
      o.aftercare === 'other' && ['after-dev', 'The next developer has signed in to everything and confirmed it in writing.'],
      o.aftercare === 'other' && ['after-cutoff', 'There is a date when your support ends and your access is removed.'],
      ['after-guide', 'The client has a short guide with screenshots from this site.'],
      ['after-check', 'A 30-day check is in both calendars.'],
      ['after-sign', 'Both sides agreed in writing that the handover is done.'],
    ]),
  ];
}

// Things that lapse if nobody pays. The blanks are filled in after printing or downloading.
export function renewals(raw) {
  const o = clean(raw);
  return [
    'Domain', 'Hosting',
    o.platform === 'static' ? 'Deploy service or content system' : 'Theme and plugin licenses',
    o.platform === 'builder' && 'Page builder license',
    'Email accounts',
    o.features.includes('bookings') && 'Booking service',
    o.features.includes('shop') && 'Payment and shop services',
  ].filter(Boolean);
}

export const titleFor = (o) => (o.site ? `Website handover: ${o.site}` : 'Website handover checklist');

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export function toHtml(raw, done = new Set()) {
  const o = clean(raw);
  const groups = buildChecklist(o).map((s) => `<section class="ck-group"><h3>${esc(s.title)}</h3>${s.note ? `<p class="muted">${esc(s.note)}</p>` : ''}<ul class="ck-list">${
    s.items.map((i) => `<li><label><input type="checkbox" data-id="${i.id}"${done.has(i.id) ? ' checked' : ''}><span>${esc(i.text)}</span></label></li>`).join('')}</ul></section>`).join('');
  const rows = renewals(o).map((r) => `<tr><th scope="row">${esc(r)}</th><td></td><td></td><td></td></tr>`).join('');
  return `<h2 class="ck-title">${esc(titleFor(o))}</h2>${groups}<section class="ck-group"><h3>What renews, and when</h3><p class="muted">Fill this in after you print or download it.</p><div class="scroll" tabindex="0" role="region" aria-label="Renewals table"><table class="ck-table"><thead><tr><th scope="col">Item</th><th scope="col">Account holder</th><th scope="col">Renews on</th><th scope="col">Yearly cost</th></tr></thead><tbody>${rows}</tbody></table></div></section>`;
}

// Markdown for Notion, GitHub, Google Docs or a plain text file.
export function toMarkdown(raw, done = new Set()) {
  const o = clean(raw);
  const text = (s) => s.replace(/([\\`*_[\]<>#|])/g, '\\$1'); // the site name is typed by a person
  const lines = [`# ${text(titleFor(o))}`, ''];
  for (const s of buildChecklist(o)) {
    lines.push(`## ${s.title}`, '');
    if (s.note) lines.push(s.note, '');
    for (const i of s.items) lines.push(`- [${done.has(i.id) ? 'x' : ' '}] ${i.text}`);
    lines.push('');
  }
  lines.push('## What renews, and when', '', '| Item | Account holder | Renews on | Yearly cost |', '| --- | --- | --- | --- |');
  for (const r of renewals(o)) lines.push(`| ${r} | | | |`);
  lines.push('', 'Made with the free checklist at https://labs.matthummel.com/handover-checklist/', '');
  return lines.join('\n');
}
