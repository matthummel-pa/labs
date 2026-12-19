import { defineConfig } from 'astro/config';

// Set SITE_URL to your own domain when you fork this. An empty or missing value falls back to the original.
const site = process.env.SITE_URL || 'https://labs.matthummel.com';

export default defineConfig({ site, output: 'static' });
