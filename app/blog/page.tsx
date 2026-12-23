import type { Metadata } from "next";
import { getBlogPosts } from "@/lib/posts";
import { PostCard } from "@/components/blog/PostCard";
import { Breadcrumb } from "@/components/blog/Breadcrumb";
import { JsonLd } from "@/components/seo/JsonLd";
import { blogSchema, breadcrumbSchema } from "@/components/seo/schemas";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "블로그",
  description:
    "분전반·분전함 시공 노하우, 실제 납품 사례, KEC·KS 규정 해설을 정리합니다.",
  alternates: { canonical: "/blog" },
  openGraph: {
    title: "블로그 | SG기전",
    description:
      "분전반·분전함 시공 노하우, 실제 납품 사례, KEC·KS 규정 해설을 정리합니다.",
    url: `${siteConfig.url}/blog`,
  },
};

export default function BlogIndexPage() {
  const posts = getBlogPosts();

  return (
    <div>
      <div className="bg-gradient-to-b from-white to-cb-95 border-b border-cb-90">
      <div className="max-w-7xl mx-auto px-6 md:px-8 pt-10 pb-14 md:pt-14 md:pb-20">
      <JsonLd
        data={[
          blogSchema({
            posts: posts.map((p) => ({
              slug: p.slug,
              title: p.title,
              description: p.description,
              date: p.date,
              updated: p.updated,
            })),
          }),
          breadcrumbSchema([
            { name: "홈", url: "/" },
            { name: "블로그", url: "/blog" },
          ]),
        ]}
      />
      <Breadcrumb
        items={[
          { name: "홈", url: "/" },
          { name: "블로그", url: "/blog" },
        ]}
      />
      <header className="mt-8">
        <span className="block text-xs md:text-[13px] font-bold tracking-[0.12em] uppercase text-eb-50">Blog</span>
        <h1 className="mt-3 text-4xl md:text-[56px] font-black text-ink tracking-[-0.03em] mb-5">
          블로그
        </h1>
        <p className="text-base md:text-lg text-muted max-w-2xl leading-relaxed break-keep">
          분전반·분전함 시공 노하우, 실제 납품 사례, KEC·KS 규정 해설을 정리합니다.
        </p>
      </header>
      </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-16 md:py-20">

      {posts.length === 0 ? (
        <p className="text-sg-gray py-24 text-center">
          아직 발행된 글이 없습니다.
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      )}
      </div>
    </div>
  );
}
