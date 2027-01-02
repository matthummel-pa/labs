// Search metadata helpers: structured data for the hub, plus small text utilities.
import { TOOLS } from './projects.js';
import { socials } from './socials.js';

const MAIN = 'https://matthummel.com/';

export const textOf = (html) => String(html || '').replace(/<[^>]*>/g, '')
  .replace(/&#8217;|&#0?39;/g, '’').replace(/&#8220;|&#8221;|&quot;/g, '"').replace(/&#8211;|&#8212;/g, '-').replace(/&nbsp;/g, ' ').replace(/&amp;|&#0?38;/g, '&')
  .replace(/\s+/g, ' ').trim();

// Cut at a word so descriptions stay under 160 characters.
export const clip = (s, n = 155) => (s.length <= n ? s : `${s.slice(0, n - 1).replace(/\s+\S*$/, '')}…`);

// "<" is escaped so no text can close the script tag early.
export const jsonLd = (graph) => JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');

// The Person @id matches the one matthummel.com publishes, so both sites describe the same person.
export function hubGraph(site, description) {
  const url = new URL('/', site).href;
  const person = { '@id': `${MAIN}#person` };
  return [
    { '@type': 'WebSite', '@id': `${url}#website`, url, name: 'Matt Hummel Labs', description, inLanguage: 'en-US', publisher: person },
    { '@type': 'CollectionPage', '@id': `${url}#webpage`, url, name: 'Free Web & WordPress Developer Tools', description, inLanguage: 'en-US', isPartOf: { '@id': `${url}#website` }, about: person, primaryImageOfPage: new URL('/og.png', site).href, mainEntity: { '@id': `${url}#tools` } },
    { '@type': 'Person', '@id': person['@id'], name: 'Matt Hummel', url: MAIN, image: new URL('/matt-hummel.jpg', site).href, jobTitle: 'Web and software developer', address: { '@type': 'PostalAddress', addressLocality: 'Gettysburg', addressRegion: 'PA', addressCountry: 'US' }, sameAs: socials.filter(([name]) => name !== 'RSS feed').map(([, href]) => href) },
    { '@type': 'ItemList', '@id': `${url}#tools`, name: 'Free tools', numberOfItems: TOOLS.length, itemListElement: TOOLS.map((t, i) => ({ '@type': 'ListItem', position: i + 1, item: { '@type': 'WebApplication', name: t.title, url: new URL(t.url, site).href, description: t.text, applicationCategory: t.category || 'DeveloperApplication', operatingSystem: 'Any', isAccessibleForFree: true, offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, author: person } })) },
  ];
}

// Structured data for a free tool that lives on its own page here.
export function toolGraph(site, path, name, description) {
  const url = new URL(path, site).href;
  return [{ '@type': 'WebApplication', '@id': `${url}#app`, url, name, description, inLanguage: 'en-US', applicationCategory: 'BusinessApplication', operatingSystem: 'Any', isAccessibleForFree: true, offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, author: { '@type': 'Person', '@id': `${MAIN}#person`, name: 'Matt Hummel', url: MAIN } }];
}
