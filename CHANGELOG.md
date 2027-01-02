# Changelog

Format follows [Keep a Changelog](https://keepachangelog.com). Versions follow [SemVer](https://semver.org).

## [Unreleased]

## [1.4.0] - 2027-01-01

### Added
- Website handover checklist: four questions, then a list you can tick, print, copy or download.
- Restaurant website cost calculator: three-year totals with dated sources and a link that keeps your numbers.
- Comparison page: Cobble & Candle, Popmenu, a custom site or Squarespace, and who should choose each.
- Tests for the calculator math and the checklist. Run them with `npm test`.

## [1.3.0] - 2026-12-30

### Added
- Labs can now appear in Google, Bing and AI search. The old `noindex` tag and header are gone.
- Structured data for the site, its author and the four free tools.
- A sitemap, `robots.txt`, `llms.txt`, share image, site icon and "Page not found" page.
- A Questions section with short answers about the tools.
- Bing and other IndexNow search engines get a ping after each push.

### Changed
- New headline, page title and intro that say what is here: free web and WordPress tools.
- Guides credit the original page on matthummel.com as the main copy.
- Fonts load sooner and only the needed files ship, so the stylesheet is about 40% smaller.
- Project, tool and document lists moved to `src/lib/projects.js`.

### Fixed
- Guide pages had two main headings. They now have one.

## [1.2.0] - 2026-12-30

### Changed
- New design to match matthummel.com: navy on white, hairline rules, square corners and numbered sections, with lime for signals only.
- A text headline replaces the cover image, and a navy bar shows when the page last updated.
- Cobble & Candle and Acreline show as On sale and link to their product pages. WalkRidge shows as Coming soon. TOCguide links to WordPress.org.
- The retired blog-content skill is gone from Skills.
- The stylesheet is rewritten and about half the size.

### Added
- A "Start here" group in Skills that links to the public matthummel-pa/skills repo, plus a project card for it.
- Google Analytics 4 with a consent banner and custom events. See `docs/ANALYTICS.md`.

### Fixed
- Build info no longer says Netlify is being connected.
- Guide titles show "&" instead of its HTML code, and long Bluesky posts end at a whole word.

## [1.1.0] - 2026-12-26

### Added
- Four free tools, each live: Bot-Reality Auditor, Contrast and Readability Checker, Blade to Block Playground and Customer Friction Receipt.
- Preview pages for four paid products, marked Coming soon.

### Changed
- A Menu button opens and closes navigation: a collapsible sidebar on desktop and a drawer on mobile.
- Better phone layout, and README and docs updated to match the current page and Netlify hosting.
- All buttons share one primary and one secondary style, each with hover and focus states.
- The same color, icon and date treatment for Build info, Changelog, Start, Skills, Rules, Training and GitHub.
- Higher-contrast table, calendar-style dates, and icons and color for Documentation, Guides, Growth and Code notes.
- Social links and tool pills use official brand colors; project card links are larger buttons with icons.
- Profile header shows GitHub stats and labelled social links; the sidebar highlights the current section; card links are easier to tap.
- Profile moved to the top as a header with a cover image and overlapping photo.
- Higher text contrast, blue-green gradient boxes with hover shadows, roomier section breaks and scroll effects.

### Added
- Status badge (Published, Coming soon, Archived) on each "What I'm building" card.

### Removed
- Overview tiles (servers running, live sites) from the top of the dashboard.
- Infrastructure section and the Hostinger sites list, with their nav links.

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
