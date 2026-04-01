import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getBlogPostBySlug, getAllBlogSlugs, formatDate } from "@/lib/blog";
import { renderMarkdown } from "@/lib/markdown";
import { HiArrowLeft } from "react-icons/hi";

export const revalidate = 60;

export async function generateStaticParams() {
  const slugs = await getAllBlogSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: `${post.title} | Neemuch Nutribite`,
      description: post.excerpt,
      images: [post.imageSrc],
      type: "article",
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) notFound();

  return (
    <article className="pt-28 pb-16 bg-parchment">
      <div className="mx-auto max-w-3xl px-6">
        {/* Back link */}
        <Link
          href="/blog"
          className="mb-8 inline-flex items-center gap-2 text-sm text-text-secondary hover:text-green-brand transition-colors"
        >
          <HiArrowLeft className="h-4 w-4" />
          Back to Blog
        </Link>

        {/* Header */}
        <header>
          <span className="rounded-full bg-green-brand/10 px-3 py-1 text-xs font-medium text-green-brand">
            {post.category}
          </span>
          <h1 className="mt-4 font-display text-3xl font-bold text-text-primary md:text-4xl leading-tight">
            {post.title}
          </h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-text-secondary">
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span>&middot;</span>
            <span>{post.readTime}</span>
          </div>
        </header>

        {/* Hero image */}
        <div className="mt-8 relative aspect-[16/9] overflow-hidden rounded-2xl">
          <Image
            src={post.imageSrc}
            alt={post.title}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 768px) 100vw, 768px"
          />
        </div>

        {/* Content */}
        <div className="mt-10">{renderMarkdown(post.content)}</div>

        {/* Footer CTA */}
        <div className="mt-12 rounded-2xl bg-green-brand/5 border border-green-brand/10 p-8 text-center">
          <p className="font-display text-xl font-semibold text-text-primary">
            Try our products
          </p>
          <p className="mt-2 text-sm text-text-secondary">
            Pure, natural superfoods sourced from Neemuch, MP
          </p>
          <Link
            href="/products"
            className="mt-4 inline-block rounded-lg bg-green-brand px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-green-brand/90"
          >
            Shop Now
          </Link>
        </div>
      </div>
    </article>
  );
}
