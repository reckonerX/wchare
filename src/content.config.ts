import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Long-form posts written for this site. One folder per post, with the
// post as index.md and its images beside it, so Astro optimizes them.
// Board game writing does not go here: it lives on Meeple Mountain and
// is credited through src/data/archive.json.
const posts = defineCollection({
  loader: glob({ pattern: '*/index.md', base: './src/content/posts' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date(),
      description: z.string(),
      image: image().optional(),
      imageAlt: z.string().optional(),
      draft: z.boolean().default(false),
    }),
});

export const collections = { posts };
