# Hummel dev hub

A private dashboard for [matthummel.com](https://matthummel.com), live at [labs.matthummel.com](https://labs.matthummel.com). It shows my Hostinger VPS and websites next to GA4 traffic on one page, in the matthummel.com look: navy, gradient headlines and lime accents.

Built with [Astro](https://astro.build) as a static site. Every number is fetched at build time and baked into the page, so there is no server, database or browser-side API call.

## Features

- **Traffic, last 28 days.** Users, sessions, page views and engagement rate, a daily-users sparkline and the top 10 pages (GA4 Data API).
- **VPS.** Each Hostinger virtual machine with plan, state, IP, vCPUs and memory.
- **Websites.** Every site on the Hostinger plan with its domain and state.
- **Honest empty states.** If a source fails or a token is missing, its section says why and the rest of the page still builds.
- **Brand and accessibility.** Inter and IBM Plex fonts, skip link, one `h1`, labelled sections, `prefers-reduced-motion` respected, `noindex`.
- **Fresh daily.** A GitHub Actions workflow rebuilds on every push and once a day.

See [docs/FEATURES.md](docs/FEATURES.md) for details.

## How it works

```
GitHub Actions ─ npm run build ─┬─ scripts/fetch-data.mjs  → src/data/*.json
                                └─ astro build             → dist/
                 dist/ ─ push ─→ `deploy` branch ─→ Hostinger (labs.matthummel.com)
```

`main` holds the source. The `deploy` branch holds only the built site and is overwritten on every run. Never edit it by hand.

## Setup

Requires Node 22+.

```bash
npm install
npm run build      # fetch data, then build to ./dist
npm run dev        # local dev server (uses whatever is in src/data)
npm run data       # refresh src/data/*.json only
```

### Environment variables

Set these as GitHub repository secrets for CI, or in your shell for local runs. Any that are missing produce an empty state, not an error.

| Variable | Used for |
|---|---|
| `HOSTINGER_API_TOKEN` | Hostinger API: VPS and websites lists |
| `GA4_PROPERTY_ID` | Numeric GA4 property ID |
| `GA4_SA_EMAIL` | Google service account email (add it as a Viewer on the GA4 property) |
| `GA4_SA_KEY` | The service account's private key (PEM, `\n` escapes allowed) |

Never commit these. `.env` is git-ignored.

## Project layout

```
scripts/fetch-data.mjs   build-time fetchers, one JSON file per source
src/data/                fetched data (regenerated every build)
src/layouts/Base.astro   page shell, skip link, header and footer
src/pages/index.astro    the dashboard
src/styles/global.css    brand tokens and components
docs/                    documentation and the GitHub Pages support page
.github/workflows/       build and publish workflow
```

## Deploying

Pushing to `main` runs the workflow, which builds with your secrets and force-pushes `dist` to the `deploy` branch. Hostinger serves that branch for labs.matthummel.com. See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

## Support

[matthummel-pa.github.io/labs](https://matthummel-pa.github.io/labs/) has setup help and troubleshooting. Bugs and ideas go in [Issues](https://github.com/matthummel-pa/labs/issues).

## Versioning

[Semantic Versioning](https://semver.org). Changes are in [CHANGELOG.md](CHANGELOG.md).
