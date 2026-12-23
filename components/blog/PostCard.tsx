import Link from "next/link";
import Image from "next/image";
import type { Post } from "@/lib/posts";

export function PostCard({ post }: { post: Post }) {
  return (
    <Link
      href={post.permalink}
      className="group block bg-white rounded-[20px] overflow-hidden border-[1.5px] border-cb-90 hover:border-eb-50 hover:shadow-container hover:-translate-y-[3px] transition"
    >
      {post.cover && (
        <div className="relative w-full aspect-[16/9] bg-cb-95">
          <Image
            src={post.cover}
            alt={post.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
      )}
      <div className="p-6">
        <div className="flex flex-wrap gap-2 mb-3">
          {post.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="text-xs font-bold text-eb-30 bg-eb-95 px-2.5 py-1 rounded-md"
            >
              #{tag}
            </span>
          ))}
        </div>
        <h3 className="text-xl font-black text-ink group-hover:text-eb-50 transition mb-2 break-keep">
          {post.title}
        </h3>
        <p className="text-sm text-muted line-clamp-2">{post.description}</p>
        <div className="mt-4 flex items-center gap-3 text-xs text-muted">
          <time dateTime={post.date}>
            {new Date(post.date).toLocaleDateString("ko-KR", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </time>
          <span aria-hidden>·</span>
          <span>{post.metadata.readingTime}분 읽기</span>
        </div>
      </div>
    </Link>
  );
}
