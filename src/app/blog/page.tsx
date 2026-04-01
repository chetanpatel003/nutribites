import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import AnimatedSection from "@/components/AnimatedSection";
import { getBlogPosts, formatDate } from "@/lib/blog";
import { HiArrowRight } from "react-icons/hi";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Blog — Health Tips & Wellness",
  description:
    "Read about nutrition, wellness, and healthy living from the Neemuch Nutribite team. Tips, recipes, and expert advice.",
  openGraph: {
    title: "Blog — Health Tips & Wellness | Neemuch Nutribite",
    description:
      "Read about nutrition, wellness, and healthy living from the Neemuch Nutribite team.",
  },
};

export default async function BlogPage() {
  const blogPosts = await getBlogPosts();

  return (
    <section className="pt-28 pb-16 bg-parchment">
      <div className="mx-auto max-w-7xl px-6">
        <AnimatedSection className="text-center mb-12">
          <p className="text-sm font-semibold uppercase tracking-widest text-terracotta">
            Blog
          </p>
          <h1 className="mt-4 font-display text-4xl font-bold text-text-primary md:text-5xl">
            Health Tips & Wellness
          </h1>
          <p className="mt-3 text-text-secondary">
            Nutrition advice, recipes, and wellness tips from Neemuch
          </p>
        </AnimatedSection>

        <div className="grid gap-8 md:grid-cols-2">
          {blogPosts.map((post, i) => (
            <AnimatedSection key={post.slug} delay={i * 0.1}>
              <Link href={`/blog/${post.slug}`} className="group block">
                <article className="overflow-hidden rounded-2xl bg-white border border-terracotta/10 shadow-sm transition-all group-hover:shadow-md group-hover:-translate-y-1">
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <Image
                      src={post.imageSrc}
                      alt={post.title}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    <span className="absolute top-3 left-3 rounded-full bg-green-brand px-3 py-1 text-xs font-medium text-white">
                      {post.category}
                    </span>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-3 text-xs text-text-secondary">
                      <time dateTime={post.date}>{formatDate(post.date)}</time>
                      <span>&middot;</span>
                      <span>{post.readTime}</span>
                    </div>
                    <h2 className="mt-2 font-display text-xl font-semibold text-text-primary group-hover:text-green-brand transition-colors">
                      {post.title}
                    </h2>
                    <p className="mt-2 text-sm text-text-secondary line-clamp-2">
                      {post.excerpt}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-green-brand">
                      Read more
                      <HiArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </article>
              </Link>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
