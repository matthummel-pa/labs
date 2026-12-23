# Changelog

Format follows [Keep a Changelog](https://keepachangelog.com). Versions follow [SemVer](https://semver.org).

## [Unreleased]

### Changed
- Higher text contrast, blue-green gradient boxes with hover shadows, roomier section breaks and scroll effects.

### Added
- Status badge (Published, Coming soon, Archived) on each "What I'm building" card.

### Removed
- Overview tiles (servers running, live sites) from the top of the dashboard. Infrastructure still shows both counts when VPS data is available.

## [1.0.0] - 2026-12-19

### Added
- `.env.example` listing every variable, for local runs and forks.
- `SITE_URL` and `PUBLIC_SITES` settings (env vars locally, repository variables in CI) so a fork can use its own domain and site allowlist.
- "Use it as your own" section in the README.

### Changed
- README and package description now say this is a public learning lab, built in the open.
- README no longer claims the VPS card shows IPs or hostnames. Only running/total counts are saved.
- Workflow name no longer hardcodes the original domain.

## [0.2.0] - 2026-12-19
- Light-mode dashboard layout: sidebar, KPI tiles, bar chart, profile.

## [0.1.0] - 2026-12-19

### Added
- Astro static site with the matthummel.com brand: navy dot-grid background, gradient headlines, lime accents.
- Traffic section: 28-day totals, daily-users sparkline and top pages from the GA4 Data API.
- VPS and Websites sections from the Hostinger API.
- Build-time data fetchers with per-source empty states.
- GitHub Actions workflow that builds on push and daily, then publishes `dist` to the `deploy` branch.
- Documentation and a GitHub Pages support site.
