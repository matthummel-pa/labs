# Deployment

## Flow
1. A push to `main`, the daily schedule or a manual run starts the workflow.
2. It runs `npm ci` and `npm run build` with the repository secrets.
3. It force-pushes `dist/` to the `deploy` branch.
4. Hostinger pulls the `deploy` branch into labs.matthummel.com.

## GitHub secrets
`HOSTINGER_API_TOKEN`, `GA4_PROPERTY_ID`, `GA4_SA_EMAIL`, `GA4_SA_KEY`.

## Hostinger
labs.matthummel.com is a static site on the Agency plan. Git deploys need GitHub connected once in hPanel. Each Hostinger deploy overwrites the site's files with the `deploy` branch.

## Rolling back
Re-run an older successful workflow run, or revert the commit on `main` and push.
