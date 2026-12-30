import type { MetadataRoute } from 'next';
import {
  getPostModifiedDate,
  getPostSlug,
  getSortedPostsData,
} from '@/utils/mdx-utils';
import { siteConfig } from 'data/config';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.siteUrl;
  const posts = getSortedPostsData();

  const postEntries: MetadataRoute.Sitemap = posts.map((post) => {
    const slug = getPostSlug(post.filePath);
    const lastModified = getPostModifiedDate(post.data);
    return {
      url: `${baseUrl}/posts/${slug}`,
      lastModified: lastModified ? new Date(lastModified) : new Date(),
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
