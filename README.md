# Hummel dev hub

A learning lab for [Astro](https://astro.build) and other frameworks, built with Claude Code to expand my skillset. The first project is a public dev hub for [matthummel.com](https://matthummel.com), live at [labs.matthummel.com](https://labs.matthummel.com). It shows my profile, what I'm building, guides, social activity and the playbook I work from, in the matthummel.com navy and lime design.

It's built in the open so followers can see what I'm working on and how it's doing. Fork it, learn from it, and make it your own.

Data is fetched at build time and baked into static pages, so there is no server, database or browser-side API call.

## Features

- **Profile header** with photo, GitHub stats and social links.
- **What I'm building,** with an On sale, Free, Published, Coming soon or Archived status on each project.
- **Activity:** recent repos, Bluesky posts, dev.to articles, site comments and journal posts.
- **Reference:** documentation, guides, changelog, starter commands, skills, rules and training links.
- **Honest empty states.** If a source fails, its section says so and the rest of the page still builds.
- **Accessibility.** Skip link, one `h1`, labelled sections, visible focus and reduced-motion support.
- **Ready for search.** Page titles, canonical links, structured data, sitemap, `robots.txt` and `llms.txt`, all built from the same project lists. See [docs/SEO.md](docs/SEO.md).
- **Fresh daily.** A GitHub Actions workflow runs on every push to `main` and once a day.

See [docs/FEATURES.md](docs/FEATURES.md) for details.

## How it works

```
Netlify ─ npm run build ─┬─ scripts/fetch-data.mjs  → src/data/*.json
                        └─ astro build             → dist/  → labs.matthummel.com
```

`main` holds the source. Netlify builds and serves it on every push, and builds a preview for each pull request. A GitHub Actions workflow also publishes the built site to a `deploy` branch for other static hosts.

## Use it as your own

1. **Fork or clone** the repo.
2. **Copy the env file:** `cp .env.example .env` and fill in what you have. Every variable is optional, and a missing one just shows an empty state in that section.
3. **Make the content yours.** Projects, tools and questions are the lists in `src/lib/projects.js`. Social links are in `src/lib/socials.js`, and the photo is in `public/`.
4. **Build locally:**
   ```bash
   set -a && source .env && set +a
   npm install
   npm run build     # fetches data, then builds to ./dist
   npm run preview   # serve the built site
   ```
5. **Make it yours.** Brand colors and type live in `src/styles/global.css`. The page shell (header, footer, title) is in `src/layouts/Base.astro`, and the dashboard is `src/pages/index.astro`.
6. **Set your URL and search details.** Change the name, job title and main site in `src/lib/seo.js`, and replace `public/og.png` and the icons. If you use IndexNow, make your own key file and change the URL, key and repo name in `.github/workflows/deploy.yml`. Otherwise delete the `indexnow` job.
7. **Set your domain.** Put your domain in `SITE_URL`. It defaults to `https://labs.matthummel.com`.
8. **Deploy.** Connect the repo to Netlify (`netlify.toml` is included), or point any static host at the `deploy` branch.

## Setup

Requires Node 22+.

```bash
npm install
npm run build      # fetch data, then build to ./dist
npm run dev        # local dev server (uses whatever is in src/data)
npm run data       # refresh src/data/*.json only
```

### Environment variables

Copy [.env.example](.env.example) to `.env` for local runs. The page needs none of them. The Hostinger and GA4 values are still read by the fetch script, but the page no longer displays that data.

| Variable | Used for |
|---|---|
| `HOSTINGER_API_TOKEN` | Hostinger API (fetched, not displayed) |
| `GA4_PROPERTY_ID` | Numeric GA4 property ID (fetched, not displayed) |
| `GA4_SA_EMAIL` | Google service account email (add it as a Viewer on the GA4 property) |
| `GA4_SA_KEY` | The service account's private key (PEM, `\n` escapes allowed) |
| `PUBLIC_SITES` | Optional. Domains the Hostinger fetch is allowed to save |
| `PUBLIC_GA_ID` | Optional. GA4 measurement ID. Turns on the consent banner and event tracking |
| `SITE_URL` | Optional. Your deployed URL. Defaults to `https://labs.matthummel.com` |
| `PERPLEXITY_API_KEY` | Optional. For `npm run ask` on your own machine. Do not add it to Netlify or GitHub |

Never commit secrets. `.env` is git-ignored.

### Ask the web a question

`npm run ask` sends one question to the [Perplexity Agent API](https://docs.perplexity.ai/docs/agent-api/quickstart) and prints the answer with its sources. Every call is billed to your key.

```bash
npm run ask -- "What changed in the latest Astro release?"
npm run ask -- "..." --effort medium   # fast, low (default), medium, high, xhigh, ultra
```

## Project layout

```
scripts/fetch-data.mjs   build-time fetchers, one JSON file per source
scripts/ask.mjs          local web-grounded answers through Perplexity
src/data/                fetched data (regenerated every build)
src/layouts/Base.astro   page shell, skip link, header and footer
src/pages/index.astro    the hub page
src/components/          date tile and icons
src/lib/projects.js      projects, tools, docs and questions
src/lib/seo.js           structured data and description helpers
src/lib/socials.js       social links and tool pills
public/                  photo, share image, icons and IndexNow key
src/styles/global.css    brand tokens and components
docs/                    documentation and the GitHub Pages support page
.github/workflows/       build and publish workflow
.env.example             every variable, with comments
```

## Deploying

Pushing to `main` deploys through Netlify. See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

## Support

[matthummel-pa.github.io/labs](https://matthummel-pa.github.io/labs/) has setup help and troubleshooting. Bugs and ideas go in [Issues](https://github.com/matthummel-pa/labs/issues).

## Versioning

[Semantic Versioning](https://semver.org). Changes are in [CHANGELOG.md](CHANGELOG.md).
