# Features

## Profile
Headline, photo, short bio, public repo, star and follower counts, social links and tools. The photo is in `public/`.

## Projects
Cards for WordPress themes, plugins and other apps. Each has a status (`sale`, `free`, `published`, `soon` or `archived`) set by hand in `src/lib/projects.js`.

## Activity
- **Working on now** and **GitHub:** public repos from the GitHub API. Names matching `HIDE_REPOS` are left out.
- **Growth and connections:** Bluesky and dev.to public APIs, plus comments from matthummel.com.
- **Code notes** and **Guides:** the matthummel.com WordPress REST API.

## Reference
Documentation links, changelog (last three releases), build info, starter commands, skills, rules and training links.

## Data and empty states
`scripts/fetch-data.mjs` writes one JSON file per source to `src/data/`. A failed source never fails the build. The script also still fetches Hostinger and GA4 data, which the page does not display.

## Design
Tokens and components live in `src/styles/global.css`: navy on white, hairline rules, square corners, and lime for signals only. Type is Inter, IBM Plex Sans and IBM Plex Mono. It follows the matthummel.com design; see `resources/css/swiss.css` in matthummel-theme.

## Accessibility
Skip link, a single `h1`, labelled sections, visible focus and reduced-motion support. Target: WCAG 2.2 AA.

## Free tools and paid products

Two card groups at the top of Projects. Edit the `TOOLS` and `PRODUCTS` lists in `src/lib/projects.js`.

## Tools on this site

- **Website handover checklist** (`/handover-checklist/`). The list is built in `src/lib/handover.js`. Answers and ticks are saved in the visitor's browser only.
- **Restaurant website cost calculator** (`/restaurant-website-cost/`) and the **comparison page** (`/cobble-candle-vs-popmenu/`). Both read prices, sources and the checked date from `src/lib/restaurant-cost.js`. Recheck every source before you change `CHECKED`.

Run `npm test` after changing either file.
