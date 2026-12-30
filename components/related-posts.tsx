import Link from '@/components/link';
import DateRenderer from '@/components/date';
import { getPostSlug, type PostData } from '@/utils/mdx-utils';

export default function RelatedPosts({ posts }: { posts: PostData[] }) {
  if (!posts.length) {
    return null;
  }

  return (
    <section
      className="mt-12 pt-8 border-t border-white/10"
      aria-labelledby="related-posts-heading"
    >
      <h2 id="related-posts-heading" className="headingLg">
        Related posts
      </h2>
      <ul className="list">
        {posts.map((post) => {
          const slug = getPostSlug(post.filePath);

          return (
            <li className="listItem" key={post.filePath}>
              <Link
                href={`/posts/${slug}`}
                className="break-words hover:text-purple-400"
              >
                {post.data.title || slug}
              </Link>
              <br />
              <small className="lightText">
                <DateRenderer dateString={post.data.date} />
              </small>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
