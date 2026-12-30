import { siteConfig } from 'data/config';
import { profileData } from 'data/profile';
import {
  getPostModifiedDate,
  getPostPublishedDate,
  getPostSlug,
  toIsoDate,
  type PostData,
} from '@/utils/mdx-utils';

export const AUTHOR_SAME_AS = [
  'https://github.com/SadmanYasar',
  'https://www.linkedin.com/in/Sadman-Yasar-Sayem/',
  'https://x.com/sadmanyasar_',
  'https://www.upwork.com/freelancers/~01cfd344d945d1f282?viewMode=1',
] as const;

export function absoluteUrl(pathOrUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) {
    return pathOrUrl;
  }

  const path = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`;
  return `${siteConfig.siteUrl}${path}`;
}

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

export function buildHomeJsonLd() {
  const personId = `${siteConfig.siteUrl}/#person`;
  const websiteId = `${siteConfig.siteUrl}/#website`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': personId,
        name: profileData.name,
        url: siteConfig.siteUrl,
        image: profileData.profile,
        jobTitle: profileData.title,
        description: siteConfig.description,
        sameAs: [...AUTHOR_SAME_AS],
      },
      {
        '@type': 'WebSite',
        '@id': websiteId,
        name: siteConfig.title,
        url: siteConfig.siteUrl,
        description: siteConfig.description,
        inLanguage: 'en',
        publisher: { '@id': personId },
        author: { '@id': personId },
      },
    ],
  };
}

export function buildBlogPostingJsonLd(post: PostData) {
  const slug = getPostSlug(post.filePath);
  const canonicalUrl = `${siteConfig.siteUrl}/posts/${slug}`;
  const published = toIsoDate(getPostPublishedDate(post.data));
  const modified = toIsoDate(getPostModifiedDate(post.data));
  const image = post.data.image
    ? absoluteUrl(post.data.image)
    : profileData.profile;

  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.data.title || slug,
    description: post.data.description || post.data.title || slug,
    datePublished: published,
    dateModified: modified,
    author: {
      '@type': 'Person',
      name: profileData.name,
      url: siteConfig.siteUrl,
    },
    image,
    url: canonicalUrl,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': canonicalUrl,
    },
    publisher: {
      '@type': 'Person',
      name: profileData.name,
      url: siteConfig.siteUrl,
    },
  };
}
