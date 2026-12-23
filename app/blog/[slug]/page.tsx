import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getBlogPosts, getPostBySlug, getRelatedPosts } from "@/lib/posts";
import { MdxRenderer } from "@/components/mdx/MdxRenderer";
import { Breadcrumb } from "@/components/blog/Breadcrumb";
import { AuthorByline } from "@/components/blog/AuthorByline";
import { LightboxImage } from "@/components/blog/LightboxImage";
import { RelatedPosts } from "@/components/blog/RelatedPosts";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  blogPostingSchema,
  breadcrumbSchema,
  faqPageSchema,
  howToSchema,
} from "@/components/seo/schemas";
import { siteConfig } from "@/lib/site";
import { ConsultCtaInline } from "@/components/ui/ConsultCtaInline";

function absoluteImage(path?: string): string {
  const src = path ?? siteConfig.defaultOgImage;
  if (src.startsWith("http://") || src.startsWith("https://")) return src;
  return `${siteConfig.url}${src.startsWith("/") ? src : `/${src}`}`;
}

export function generateStaticParams() {
  return getBlogPosts().map((post) => ({ slug: post.slug }));
}

interface Params {
  params: { slug: string };
}

export function generateMetadata({ params }: Params): Metadata {
  const post = getPostBySlug(params.slug);
  if (!post) return {};

  const url = `${siteConfig.url}${post.permalink}`;

  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: post.permalink },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      url,
      publishedTime: post.date,
      modifiedTime: post.updated,
      tags: [...post.tags],
      images: [{ url: absoluteImage(post.cover) }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
    },
  };
}

export default function BlogPostPage({ params }: Params) {
  const post = getPostBySlug(params.slug);
  if (!post) notFound();

  const postUrl = `${siteConfig.url}${post.permalink}`;
  const isCase = post.category === "case-study";
  const collection = isCase
    ? { name: "납품 사례", url: "/portfolio" }
    : { name: "블로그", url: "/blog" };
  const faqs = post.faqs ?? [];

  return (
    <article className="max-w-3xl mx-auto px-6 md:px-8 py-16">
      <JsonLd
        data={[
          blogPostingSchema({
            title: post.title,
            description: post.description,
            slug: post.slug,
            datePublished: post.date,
            dateModified: post.updated,
            cover: post.cover,
            tags: post.tags,
            wordCount: post.metadata.wordCount,
            readingTimeMinutes: post.metadata.readingTime,
            articleSection: isCase ? "납품 사례" : post.tags[0],
            permalink: post.permalink,
            isCaseStudy: isCase,
          }),
          breadcrumbSchema([
            { name: "홈", url: "/" },
            collection,
            { name: post.title, url: post.permalink },
          ]),
          ...(faqs.length > 0 ? [faqPageSchema(faqs, postUrl)] : []),
          ...(post.howto
            ? [
                howToSchema({
                  name: post.howto.name,
                  description: post.howto.description,
                  steps: post.howto.steps,
                  pageUrl: postUrl,
                }),
              ]
            : []),
        ]}
      />
      <Breadcrumb
        items={[
          { name: "홈", url: "/" },
          collection,
          { name: post.title, url: post.permalink },
        ]}
      />

      <header className="mt-6 mb-10">
        <div className="flex flex-wrap gap-2 mb-4">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs font-bold text-eb-30 bg-eb-95 px-2.5 py-1 rounded-md"
            >
              #{tag}
            </span>
          ))}
        </div>
        <h1 className="text-3xl md:text-[46px] font-black text-ink leading-[1.2] tracking-[-0.02em] mb-5 break-keep">
          {post.title}
        </h1>
        <p className="text-lg text-muted leading-relaxed break-keep">{post.description}</p>
        <div className="mt-6 flex items-center gap-3 text-sm text-muted">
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
      </header>

      {post.cover && (
        <div className="mb-10">
          <LightboxImage
            src={post.cover}
            alt={post.title}
            priority
            aspectClassName="aspect-[4/3] md:aspect-[16/10]"
          />
          <p className="mt-2 text-xs text-muted text-center">이미지를 클릭하면 크게 볼 수 있습니다.</p>
        </div>
      )}

      <div className="prose prose-lg max-w-none">
        <AuthorByline reviewedDate={post.updated ?? post.date} />
        <MdxRenderer code={post.body} />
      </div>

      <ConsultCtaInline />

      <RelatedPosts posts={getRelatedPosts(post, 3)} />
    </article>
  );
}
