import rss from '@astrojs/rss';
import archive from '../data/archive.json';

const MM = 'https://www.meeplemountain.com';

export async function GET(context) {
  return rss({
    title: 'Will Hare',
    description:
      'Board game reviews and articles by Will Hare, published with Meeple Mountain. Each entry links to the original.',
    site: context.site,
    items: archive.map((entry) => ({
      title: entry.title,
      pubDate: new Date(`${entry.date}T12:00:00Z`),
      link: `${MM}${entry.path}`,
      description:
        entry.authors > 1
          ? `Written with ${entry.authors - 1} other Meeple Mountain contributors.`
          : 'Published with Meeple Mountain.',
    })),
    customData: '<language>en-us</language>',
  });
}
