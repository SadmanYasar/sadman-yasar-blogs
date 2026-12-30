import { siteConfig } from 'data/config';
import {
  getPostModifiedDate,
  getPostSlug,
  getSortedPostsData,
} from '@/utils/mdx-utils';

function formatTopics(tags?: string[]): string {
  if (!tags?.length) {
    return '';
  }

  return tags.map((tag) => tag.toLowerCase()).join(', ');
}

export function buildLlmsTxt(): string {
  const posts = getSortedPostsData();
  const articleLines = posts.map((post) => {
    const slug = getPostSlug(post.filePath);
    const title = post.data.title || slug;
    const description = post.data.description || title;
    return `- [${title}](${siteConfig.siteUrl}/posts/${slug}): ${description}`;
  });

  return `# Sadman Yasar Sayem - Engineering Blog & Portfolio

> Personal website and engineering blog of Sadman Yasar Sayem, a Software Engineer and Computer Science graduate writing about full-stack web development, 3D on the web with Three.js, AI agents, AI video with ComfyUI, and Kubernetes/DevOps.

## Author & Profile

- [Portfolio / Home](${siteConfig.siteUrl}/): Overview of engineering work, experience, and articles.
- [GitHub](https://github.com/SadmanYasar): Open source projects and code repositories.
- [LinkedIn](https://www.linkedin.com/in/Sadman-Yasar-Sayem/): Professional background and career history.
- [Upwork](https://www.upwork.com/freelancers/~01cfd344d945d1f282?viewMode=1): Freelance software engineering services.
- [X / Twitter](https://x.com/sadmanyasar_): Technical thoughts and updates.

## Articles & Blog Posts

${articleLines.join('\n')}

## Technical Skills & Focus

- **Languages & Frameworks**: TypeScript, JavaScript, React, Next.js, Node.js, Tailwind CSS, Svelte.
- **Backend & Databases**: PostgreSQL, Directus, MongoDB, Firebase, GraphQL, REST APIs.
- **3D on the web**: Three.js.
- **AI**: AI agents, AI video with ComfyUI, ChatGPT.
- **Tools & DevOps**: Git, Docker, AWS, Bun, Linux, Kubernetes, GitOps, Terraform.
`;
}

export function buildSitemapMarkdown(): string {
  const posts = getSortedPostsData();
  const latestPostDate = posts[0] ? getPostModifiedDate(posts[0].data) || '' : '';
  const postLines = posts.map((post) => {
    const slug = getPostSlug(post.filePath);
    const title = post.data.title || slug;
    const lastmod = getPostModifiedDate(post.data) || latestPostDate;
    const summary = post.data.description || title;
    const topics = formatTopics(post.data.tags);
    const topicsSuffix = topics ? ` | Topics: ${topics}` : '';
    return `  - [${title}](${siteConfig.siteUrl}/posts/${slug}) | Type: Article | Lastmod: ${lastmod} | Summary: ${summary}${topicsSuffix}`;
  });

  return `# Sadman Yasar Sayem - Sitemap

## Purpose

This file is a high-level semantic index of the website.
It is intended for:

- LLM-assisted navigation (ChatGPT, Claude, Gemini, coding agents)
- Quick orientation for developers, recruiters, and visitors
- Identifying relevant engineering articles, projects, and career background

---

- [Home / Portfolio](${siteConfig.siteUrl}/) | Type: Profile | Lastmod: ${latestPostDate} | Summary: Personal portfolio and engineering blog of Sadman Yasar Sayem covering full-stack web development, Three.js, AI, and Kubernetes/DevOps. | Topics: portfolio, profile, software engineer, full-stack, three.js, ai, kubernetes
${postLines.join('\n')}
- [LLMs Index](${siteConfig.siteUrl}/llms.txt) | Type: Machine Index | Lastmod: ${latestPostDate} | Summary: Plaintext markdown index of site resources formatted for LLM consumption per the llms.txt standard. | Topics: llms, metadata, index
- [RSS Feed](${siteConfig.siteUrl}/rss.xml) | Type: Feed | Lastmod: ${latestPostDate} | Summary: RSS feed of published engineering blog posts. | Topics: rss, feed, blog
`;
}
