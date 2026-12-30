import { siteConfig } from 'data/config';
import {
  getPostModifiedDate,
  getPostPublishedDate,
  getPostSlug,
  getSortedPostsData,
} from '@/utils/mdx-utils';

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function toRfc822(value?: string): string | undefined {
  if (!value) {
    return undefined;
  }

  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) {
    return undefined;
  }

  return parsed.toUTCString();
}

export function buildRssXml(): string {
  const posts = getSortedPostsData();
  const feedUrl = `${siteConfig.siteUrl}/rss.xml`;
  const latestDate = toRfc822(
    posts[0] ? getPostModifiedDate(posts[0].data) : undefined,
  );

  const items = posts
    .map((post) => {
      const slug = getPostSlug(post.filePath);
      const url = `${siteConfig.siteUrl}/posts/${slug}`;
      const title = escapeXml(post.data.title || slug);
      const description = escapeXml(post.data.description || post.data.title || slug);
      const pubDate = toRfc822(getPostPublishedDate(post.data));
      const categories = (post.data.tags ?? [])
        .map((tag) => `      <category>${escapeXml(tag)}</category>`)
        .join('\n');

      return `    <item>
      <title>${title}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      ${pubDate ? `<pubDate>${pubDate}</pubDate>` : ''}
      <description>${description}</description>
${categories}
    </item>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(siteConfig.title)}</title>
    <link>${siteConfig.siteUrl}</link>
    <description>${escapeXml(siteConfig.description)}</description>
    <language>en</language>
    ${latestDate ? `<lastBuildDate>${latestDate}</lastBuildDate>` : ''}
    <atom:link href="${feedUrl}" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;
}
