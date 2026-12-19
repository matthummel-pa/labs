# Features

## Traffic
Source: GA4 Data API (service account). Shows users, sessions, page views and engagement rate for the last 28 days, a daily-users sparkline and the 10 most viewed pages. The sparkline has a text label with the peak value for screen readers.

## VPS
Source: Hostinger API `GET /api/vps/v1/virtual-machines`. One card per machine: hostname, plan, running state, first IPv4 address, vCPUs and memory.

## Websites
Source: Hostinger API `GET /api/hosting/v1/websites`. A table of domains and whether each is active.

## Empty states
Each source writes `{ ok, error, data }` to `src/data/`. When `ok` is false the section shows a "No data" card with the reason. A bad token or a closed API never fails the build.

## Design
Tokens live in `src/styles/global.css` as CSS custom properties: navy `#081527`, line `#1c3358`, blue `#3b82f6`, cyan `#22d3ee`, lime `#a3e635`. Headlines use Inter 800/900, body uses IBM Plex Sans, data uses IBM Plex Mono. Layout is fluid and works down to 320px.

## Accessibility
Skip link, a single `h1`, sequential headings, labelled sections, visible focus rings and reduced-motion support. Target: WCAG 2.1 AA.

## Not included yet
Hostinger Reach signups, VPS usage over time, and the other sources from the original Claude dashboard.
