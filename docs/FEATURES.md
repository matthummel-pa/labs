# Features

## Profile
Cover image, photo, short bio, public repo, star and follower counts, social links and tool pills. The photo and cover are files in `public/`.

## Projects
Cards for WordPress themes, plugins and other apps. Each has a status (`published`, `soon` or `archived`) set by hand in `src/pages/index.astro`.

## Activity
- **Working on now** and **GitHub:** public repos from the GitHub API. Names matching `HIDE_REPOS` are left out.
- **Growth and connections:** Bluesky and dev.to public APIs, plus comments from matthummel.com.
- **Code notes** and **Guides:** the matthummel.com WordPress REST API.

## Reference
Documentation links, changelog (last three releases), build info, starter commands, skills, rules and training links.

## Data and empty states
`scripts/fetch-data.mjs` writes one JSON file per source to `src/data/`. A failed source never fails the build. The script also still fetches Hostinger and GA4 data, which the page does not display.

## Design
Tokens and components live in `src/styles/global.css`: a light theme with a green-to-blue gradient, Inter and IBM Plex Mono. Scroll effects are CSS only.

## Accessibility
Skip link, a single `h1`, labelled sections, visible focus and reduced-motion support. Target: WCAG 2.2 AA.

## Free tools and paid products

Two card groups at the top of Projects. Edit the `TOOLS` and `PRODUCTS` lists in `src/pages/index.astro`.
