import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import archive from '../data/archive.json';

const MM = 'https://www.meeplemountain.com';

export async function GET(context) {
  const posts = await getCollection('posts', ({ data }) => !data.draft);

  const items = [
    // Pieces written for this site.
    ...posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.date,
      link: new URL(`/writing/${post.id.replace(/\/index$/, '')}/`, context.site).href,
      description: post.data.description,
    })),
    // Board game writing, credited out to Meeple Mountain where it lives.
    ...archive.map((entry) => ({
      title: entry.title,
      pubDate: new Date(`${entry.date}T12:00:00Z`),
      link: `${MM}${entry.path}`,
      description:
        entry.authors > 1
          ? `Written with ${entry.authors - 1} other Meeple Mountain contributors.`
          : 'Published with Meeple Mountain.',
    })),
  ].sort((a, b) => b.pubDate.valueOf() - a.pubDate.valueOf());

  return rss({
    title: 'Will Hare',
    description:
      'Writing by Will Hare: pieces published here, and board game reviews and articles published with Meeple Mountain.',
    site: context.site,
    items,
    customData: '<language>en-us</language>',
  });
}
