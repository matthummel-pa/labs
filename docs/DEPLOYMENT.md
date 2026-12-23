# Deployment

## Live site
labs.matthummel.com is served by Netlify, which builds from `main` using `netlify.toml` and creates a preview for each pull request.

## GitHub Actions
A push to `main`, the daily schedule or a manual run builds the site and force-pushes `dist/` to the `deploy` branch, for hosts that deploy from a branch.

## GitHub secrets
`HOSTINGER_API_TOKEN`, `GA4_PROPERTY_ID`, `GA4_SA_EMAIL`, `GA4_SA_KEY`.

## Rolling back
Publish an earlier deploy in Netlify, or revert the commit on `main` and push.
