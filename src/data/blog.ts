import { getCollection, type CollectionEntry } from 'astro:content';
import { getTorbica } from './torbice';

export const rubrike = {
  prilike: 'Prilike',
  stil: 'Stil',
  'iza-kulisa': 'Iza kulisa',
  nega: 'Nega',
} as const;

export type Post = CollectionEntry<'blog'>;

/** Objavljeni članci, najnoviji prvi. */
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  for (const p of posts) {
    for (const slug of p.data.modeli) {
      if (!getTorbica(slug)) throw new Error(`Članak "${p.id}" navodi nepostojeći model "${slug}".`);
    }
  }
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

/** Procena vremena čitanja (oko 200 reči u minuti). */
export function readingMinutes(body: string | undefined) {
  const words = (body ?? '').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

const dateFmt = new Intl.DateTimeFormat('sr-Latn-RS', { day: 'numeric', month: 'long', year: 'numeric' });
export const formatDate = (d: Date) => dateFmt.format(d);
