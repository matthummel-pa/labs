// Search engines and AI crawlers are welcome. One rule covers them all.
export const GET = ({ site }) => new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL('/sitemap.xml', site).href}\n`);
