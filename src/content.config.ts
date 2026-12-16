import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Blog: svaki članak je Markdown fajl u src/content/blog/.
// Polja u zaglavlju (frontmatter) su opisana u README.md.
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string().max(170),
      /** Glavna ključna reč teksta (za proveru u scripts/proveri-tekstove.mjs). */
      kljucnaRec: z.string().optional(),
      date: z.coerce.date(),
      updated: z.coerce.date().optional(),
      rubrika: z.enum(['prilike', 'stil', 'iza-kulisa', 'nega']),
      cover: image(),
      coverAlt: z.string(),
      /** Modeli koji se prikazuju kao kartice ispod teksta (slug iz torbice.ts). */
      modeli: z.array(z.string()).default([]),
      faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
      /** Istaknut članak na vrhu bloga (ako ih je više, uzima se najnoviji). */
      istaknut: z.boolean().default(false),
      draft: z.boolean().default(false),
    }),
});

export const collections = { blog };
