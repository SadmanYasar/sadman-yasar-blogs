import type { MetadataRoute } from 'next';
import { getPostSlug, getSortedPostsData } from '@/utils/mdx-utils';
import { siteConfig } from 'data/config';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.siteUrl;
  const posts = getSortedPostsData();

  const postEntries: MetadataRoute.Sitemap = posts.map((post) => {
    const slug = getPostSlug(post.filePath);
    return {
      url: `${baseUrl}/posts/${slug}`,
      lastModified: post.data.date ? new Date(post.data.date) : new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    };
  });

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    ...postEntries,
  ];
}
