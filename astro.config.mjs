// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Domen sajta. Ako se promeni, promeni ga i u public/robots.txt.
// Koristi se za canonical linkove, sitemap, RSS i Open Graph slike.
export default defineConfig({
  site: 'https://divinebags.rs',
  integrations: [sitemap({ filter: (page) => !page.includes('/404') })],
});
