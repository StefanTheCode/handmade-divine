import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPosts } from '../data/blog';
import { site } from '../data/site';

export async function GET(context: APIContext) {
  const posts = await getPosts();
  return rss({
    title: `${site.name} blog`,
    description: 'Saveti za prilike, stil i negu torbica od perlica.',
    site: context.site ?? 'https://divinebags.rs',
    items: posts.map((p) => ({
      title: p.data.title,
      description: p.data.description,
      pubDate: p.data.date,
      link: `/blog/${p.id}/`,
    })),
    customData: '<language>sr-Latn</language>',
  });
}
