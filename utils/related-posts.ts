import {
  getPostSlug,
  getSortedPostsData,
  type PostData,
} from '@/utils/mdx-utils';

const RELATED_POST_LIMIT = 3;

function normalizeTag(tag: string): string {
  return tag.trim().toLowerCase();
}

function sharedTagCount(sourceTags: string[], candidateTags: string[]): number {
  if (!sourceTags.length || !candidateTags.length) {
    return 0;
  }

  const source = new Set(sourceTags.map(normalizeTag));
  let count = 0;

  for (const tag of candidateTags) {
    if (source.has(normalizeTag(tag))) {
      count += 1;
    }
  }

  return count;
}

export function getRelatedPosts(
  currentSlug: string,
  tags: string[] | undefined,
  limit = RELATED_POST_LIMIT,
): PostData[] {
  const posts = getSortedPostsData().filter(
    (post) => getPostSlug(post.filePath) !== currentSlug,
  );
  const sourceTags = tags ?? [];

  const ranked = posts
    .map((post) => ({
      post,
      score: sharedTagCount(sourceTags, post.data.tags ?? []),
    }))
    .sort((a, b) => {
      if (b.score !== a.score) {
        return b.score - a.score;
      }

      return (b.post.data.date || '').localeCompare(a.post.data.date || '');
    });

  const taggedMatches = ranked
    .filter((entry) => entry.score > 0)
    .map((entry) => entry.post);

  if (taggedMatches.length >= limit) {
    return taggedMatches.slice(0, limit);
  }

  const selected = new Set(taggedMatches.map((post) => post.filePath));
  const fallback = ranked
    .map((entry) => entry.post)
    .filter((post) => !selected.has(post.filePath));

  return [...taggedMatches, ...fallback].slice(0, limit);
}
