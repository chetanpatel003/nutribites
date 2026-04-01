import HeroSection from "@/components/HeroSection";
import FeatureStrip from "@/components/FeatureStrip";
import ProductCard from "@/components/ProductCard";
import InstagramGrid from "@/components/InstagramGrid";
import NewsletterSection from "@/components/NewsletterSection";
import AnimatedSection from "@/components/AnimatedSection";
import Link from "next/link";
import { getProducts } from "@/lib/products";
import { HiArrowRight } from "react-icons/hi";

export const revalidate = 60;

const featuredSlugs = ["chia-seeds", "dry-fruits-mix", "ashwagandha-powder"];

export default async function HomePage() {
  const products = await getProducts();
  const featured = products.filter((p) => featuredSlugs.includes(p.slug));

  return (
    <>
      <HeroSection />
      <FeatureStrip />

      {/* Featured Products */}
      <section className="py-20 bg-parchment">
        <div className="mx-auto max-w-7xl px-6">
          <AnimatedSection className="mb-12 text-center">
            <h2 className="font-display text-3xl font-bold text-text-primary md:text-4xl">
              Our Bestsellers
            </h2>
            <p className="mt-2 text-text-secondary">
              Handpicked favourites loved by thousands
            </p>
          </AnimatedSection>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>

          <AnimatedSection className="mt-10 text-center">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 rounded-lg border-2 border-green-brand px-6 py-3 text-sm font-semibold text-green-brand transition-all hover:bg-green-brand hover:text-white"
            >
              View All Products
              <HiArrowRight className="h-4 w-4" />
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* Our Story Teaser */}
      <section className="grain-overlay bg-green-brand py-20 text-parchment">
        <div className="mx-auto max-w-4xl px-6">
          <AnimatedSection className="text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-saffron">
              Our Story
            </p>
            <h2 className="mt-4 font-display text-3xl font-bold md:text-4xl">
              From the heart of Madhya Pradesh
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-parchment/80">
              Neemuch, nestled in the heart of Madhya Pradesh, is India&apos;s
              agricultural heartland — the spice and seed trading capital of
              central India. For generations, farmers here have cultivated the
              finest seeds, herbs, and natural ingredients. We bring this legacy
              of purity directly to your kitchen.
            </p>
            <p className="mt-6 font-display text-xl italic text-saffron">
              &ldquo;Jo zameen se aata hai, wahi sachcha poshan hai.&rdquo;
            </p>
            <Link
              href="/about"
              className="mt-8 inline-flex items-center gap-2 rounded-lg border-2 border-parchment/30 px-6 py-3 text-sm font-semibold text-parchment transition-all hover:bg-parchment hover:text-green-brand"
            >
              Read Our Story
              <HiArrowRight className="h-4 w-4" />
            </Link>
          </AnimatedSection>
        </div>
      </section>

      <InstagramGrid />
      <NewsletterSection />
    </>
  );
}
