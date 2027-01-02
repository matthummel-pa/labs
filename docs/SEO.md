# Search and AI discovery

| Piece | Where | Notes |
|---|---|---|
| Title, description, canonical, share tags | `src/layouts/Base.astro` | Pass `title` and `description` from each page. `index={false}` keeps a page out of search. |
| Structured data | `src/lib/seo.js` | WebSite, CollectionPage, Person and the free tools. `toolGraph` covers a tool on its own page. The Person ID matches matthummel.com. |
| Sitemap | `src/pages/sitemap.xml.js` | Add a path to `PAGES` when a new page's canonical URL is on this site. |
| Crawler rules | `src/pages/robots.txt.js` | Everyone is allowed, AI crawlers included. |
| AI text map | `src/pages/llms.txt.js` | Google ignores it. Some other AI tools read it. Tools, projects and questions come from the project lists. The Comparisons link is typed by hand, so update it if that address changes. |
| Questions | `QUESTIONS` in `src/lib/projects.js` | Plain answers on the page. No FAQPage markup, because Google stopped showing FAQ results in 2026. |
| IndexNow | `public/c42d2c10b528c8caa4bd267c36010c1f.txt` and `.github/workflows/deploy.yml` | The key is public by design. |

## Guides

Guides are copies of pages on matthummel.com. Each one's canonical link points to the original, so the two sites don't compete. That is why guides are not in the sitemap.

## Previews

Netlify adds `noindex` to deploy previews, but not to the latest deploy of a named branch, and it can't promise a preview is never listed. Canonical links always point to the live site as a backstop.
