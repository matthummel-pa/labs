# Hummel dev hub

A learning lab for [Astro](https://astro.build) and other frameworks, built with Claude Code to expand my skillset. The first project is a public dashboard for [matthummel.com](https://matthummel.com), live at [labs.matthummel.com](https://labs.matthummel.com). It shows my Hostinger sites and subsites next to GA4 traffic on one page, in the matthummel.com look: navy, gradient headlines and lime accents.

It's built in the open so followers can see what I'm working on and how it's doing. Fork it, learn from it, and make it your own.

Every number is fetched at build time and baked into the static page, so there is no server, database or browser-side API call.

## Features

- **Traffic, last 28 days.** Users, sessions, page views and engagement rate, a daily-users sparkline and the top 10 pages (GA4 Data API).
- **Sites and subsites.** Each site on the Hostinger plan that you put on the allowlist, with its domain and active state.
- **Hostinger general stats.** Account-level counts from the Hostinger API. A VPS count is included, and it shows an empty state if you don't use one.
- **Public-safe by design.** Only allowlisted domains and plain counts are written to disk. IPs, hostnames and tokens never reach the page or the repo.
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

## Use it as your own

1. **Fork or clone** the repo.
2. **Copy the env file:** `cp .env.example .env` and fill in what you have. Every variable is optional, and a missing one just shows an empty state in that section.
3. **Choose which sites to show.** Set `PUBLIC_SITES` to a comma-separated list of your domains. Only those are ever saved or displayed.
4. **Build locally:**
   ```bash
   set -a && source .env && set +a
   npm install
   npm run build     # fetches data, then builds to ./dist
   npm run preview   # serve the built site
   ```
5. **Make it yours.** Brand colors and type live in `src/styles/global.css`. The page shell (header, footer, title) is in `src/layouts/Base.astro`, and the dashboard is `src/pages/index.astro`.
6. **Set your URL.** Put your domain in `SITE_URL`. It defaults to `https://labs.matthummel.com`.
7. **Deploy.** In your fork, add the secrets below under Settings > Secrets and variables > Actions, and add `SITE_URL` and `PUBLIC_SITES` as repository variables. The workflow builds on every push and daily, then publishes `dist` to the `deploy` branch. Point any static host at that branch, or upload `dist/` yourself.

No Hostinger account? Leave `HOSTINGER_API_TOKEN` empty and those sections show an empty state. The GA4 traffic section works on its own.

## Setup

Requires Node 22+.

```bash
npm install
npm run build      # fetch data, then build to ./dist
npm run dev        # local dev server (uses whatever is in src/data)
npm run data       # refresh src/data/*.json only
```

### Environment variables

Copy [.env.example](.env.example) to `.env` for local runs. In CI, the first four are repository secrets and the last two are repository variables. Any that are missing produce an empty state or the default, not an error.

| Variable | Used for |
|---|---|
| `HOSTINGER_API_TOKEN` | Hostinger API: sites and general stats |
| `GA4_PROPERTY_ID` | Numeric GA4 property ID |
| `GA4_SA_EMAIL` | Google service account email (add it as a Viewer on the GA4 property) |
| `GA4_SA_KEY` | The service account's private key (PEM, `\n` escapes allowed) |
| `PUBLIC_SITES` | Optional. Comma-separated domains allowed on the page. Defaults to the original three |
| `SITE_URL` | Optional. Your deployed URL. Defaults to `https://labs.matthummel.com` |

Never commit secrets. `.env` is git-ignored.

## Project layout

```
scripts/fetch-data.mjs   build-time fetchers, one JSON file per source
src/data/                fetched data (regenerated every build)
src/layouts/Base.astro   page shell, skip link, header and footer
src/pages/index.astro    the dashboard
src/styles/global.css    brand tokens and components
docs/                    documentation and the GitHub Pages support page
.github/workflows/       build and publish workflow
.env.example             every variable, with comments
```

## Deploying

Pushing to `main` runs the workflow, which builds with your secrets and force-pushes `dist` to the `deploy` branch. Hostinger serves that branch for labs.matthummel.com. See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

## Support

[matthummel-pa.github.io/labs](https://matthummel-pa.github.io/labs/) has setup help and troubleshooting. Bugs and ideas go in [Issues](https://github.com/matthummel-pa/labs/issues).

## Versioning

[Semantic Versioning](https://semver.org). Changes are in [CHANGELOG.md](CHANGELOG.md).
