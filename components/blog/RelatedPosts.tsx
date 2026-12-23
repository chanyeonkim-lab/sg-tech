import Link from "next/link";
import type { Post } from "@/lib/posts";

export function RelatedPosts({ posts }: { posts: Post[] }) {
  if (posts.length === 0) return null;

  return (
    <aside
      aria-labelledby="related-posts-heading"
      className="not-prose mt-16 pt-10 border-t border-cb-90"
    >
      <h2
        id="related-posts-heading"
        className="text-2xl md:text-3xl font-black text-ink tracking-[-0.02em] mb-6"
      >
        함께 읽으면 좋은 글
      </h2>
      <ul className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {posts.map((post) => (
          <li key={post.slug}>
            <Link
              href={post.permalink}
              className="group flex flex-col h-full p-6 rounded-[20px] bg-white border-[1.5px] border-cb-90 hover:border-eb-50 hover:shadow-container transition"
            >
              <div className="flex flex-wrap gap-1.5 mb-2">
                {post.tags.slice(0, 2).map((tag) => (
                  <span
                    key={tag}
                    className="text-[11px] font-bold text-eb-30 bg-eb-95 px-2 py-0.5 rounded-md"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
              <h3 className="font-bold text-ink group-hover:text-eb-50 transition line-clamp-2">
                {post.title}
              </h3>
              <p className="mt-2 text-sm text-muted line-clamp-2">
                {post.description}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}
