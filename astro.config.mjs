// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// The canonical production URL. Used for sitemap.xml, robots.txt and
// absolute Open Graph / canonical URLs. Change this if the domain changes.
// (The same value lives in src/config.ts as SITE_URL — keep them in sync.)
const SITE_URL = 'https://smplmktg.com';

// https://astro.build/config
export default defineConfig({
  site: SITE_URL,
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
