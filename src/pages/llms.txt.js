// A plain-text map for AI agents, built from the same lists as the page so it can't go stale.
// Google Search ignores this file; some other assistants and tools read it.
import { STATUS, TOOLS, PRODUCTS, FEATURED, BEYOND, DOCS } from '../lib/projects.js';
import guides from '../data/guides.json';

const line = (title, url, text) => `- [${title}](${url}): ${text}`;
const section = (heading, lines) => `## ${heading}\n\n${lines.join('\n')}\n`;

export const GET = ({ site }) => new Response([
  `# Matt Hummel Labs\n\n> Free website and WordPress developer tools, themes, guides and public code by Matt Hummel, a web and software developer in Gettysburg, PA. Main site: https://matthummel.com/ This site: ${site.href}\n`,
  section('Free tools', TOOLS.map((t) => line(t.title, new URL(t.url, site).href, t.text))),
  section('Comparisons', [line('Cobble & Candle, Popmenu or a custom site', new URL('/cobble-candle-vs-popmenu/', site).href, 'Who should choose each, with three-year costs and dated sources.')]),
  section('Themes, plugins and developer kits', FEATURED.map((f) => line(f.title, f.page || f.docs, `${f.kind}. ${STATUS[f.status][0]}.`))),
  section('Apps', BEYOND.map((b) => line(b.title, b.url, b.text))),
  section('Guides', (guides.ok ? guides.pages : []).map((g) => `- [${g.title}](${g.source})`)),
  section('Documentation', DOCS.map(([t, u, d]) => line(t, u, `${d}.`))),
  section('Paid products, not on sale yet', PRODUCTS.map((p) => line(p.title, p.url, p.text))),
  section('Contact', ['- [Hire Matt](https://matthummel.com/hire/)']),
].join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
