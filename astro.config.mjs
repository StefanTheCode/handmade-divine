// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readdirSync, readFileSync } from 'node:fs';

// Datum poslednje izmene blog tekstova (updated, a ako ga nema date) za sitemap.
const BLOG = './src/content/blog';
const blogDates = Object.fromEntries(
  readdirSync(BLOG)
    .filter((f) => f.endsWith('.md'))
    .map((f) => {
      const src = readFileSync(`${BLOG}/${f}`, 'utf8');
      const d = (src.match(/^updated:\s*['"]?([\d-]+)/m) || src.match(/^date:\s*['"]?([\d-]+)/m) || [])[1];
      return [f.replace(/\.md$/, ''), d];
    }),
);

// Domen sajta. Ako se promeni, promeni ga i u public/robots.txt.
// Koristi se za canonical linkove, sitemap, RSS i Open Graph slike.
export default defineConfig({
  site: 'https://divinebags.rs',
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
      serialize(item) {
        const slug = item.url.match(/\/blog\/([^/]+)\/$/)?.[1];
        if (slug && blogDates[slug]) item.lastmod = new Date(blogDates[slug]).toISOString();
        return item;
      },
    }),
  ],
});
