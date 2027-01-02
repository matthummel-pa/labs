// Only pages whose canonical URL is on this site belong here. The guides point to matthummel.com, so they are left out.
// No lastmod: the build time is not when the content changed, and Google distrusts dates that always move.
const PAGES = ['/', '/handover-checklist/', '/restaurant-website-cost/', '/cobble-candle-vs-popmenu/'];
export const GET = ({ site }) => new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${PAGES.map((p) => `  <url><loc>${new URL(p, site).href}</loc></url>`).join('\n')}
</urlset>
`, { headers: { 'Content-Type': 'application/xml' } });
