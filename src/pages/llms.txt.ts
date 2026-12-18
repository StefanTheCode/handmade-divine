// /llms.txt: kratak opis sajta za AI pretraživače (ChatGPT, Perplexity, Claude).
// Pravi se sam iz podataka sajta, pa novi modeli i tekstovi ulaze automatski.
import type { APIRoute } from 'astro';
import { site, instagramUrl } from '../data/site';
import { torbice } from '../data/torbice';
import { prilikeStrane } from '../data/prilike';
import { getPosts } from '../data/blog';

export const GET: APIRoute = async ({ site: base }) => {
  const url = (path: string) => new URL(path, base).href;
  const posts = await getPosts();

  const lines = [
    `# ${site.name}`,
    '',
    `> ${site.description}`,
    '',
    `${site.name} (Divine Bags) je mali brend iz Srbije koji ručno izrađuje torbice od perlica. Svaka torbica se niže ručno i nosi pločicu Divine Bags. Cene nisu objavljene, nego se šalju na upit preko Instagrama (${instagramUrl}). Personalizovana torbica u boji po želji izrađuje se ${site.productionDays.replace('\u2060', '')} dana.`,
    '',
    '## Glavne stranice',
    '',
    `- [Kolekcija](${url('/kolekcija/')}): svi modeli torbica od perlica`,
    `- [Napravi svoju](${url('/napravi-svoju/')}): sastavljanje torbice po želji (oblik, perle, ručka, postava)`,
    ...prilikeStrane.map((p) => `- [${p.title}](${url(`/${p.slug}/`)})`),
    `- [Blog](${url('/blog/')}): saveti za izbor, poklone i negu torbica od perlica`,
    '',
    '## Modeli',
    '',
    ...torbice.map((t) => `- [${t.name}](${url(`/kolekcija/${t.slug}/`)}): ${t.colorName}. ${t.description}`),
    '',
    '## Blog',
    '',
    ...posts.map((p) => `- [${p.data.title}](${url(`/blog/${p.id}/`)}): ${p.data.description}`),
    '',
  ];

  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
