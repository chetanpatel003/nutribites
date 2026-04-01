import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  getProductBySlug,
  getRelatedProducts,
  getWhatsAppLink,
  getAllProductSlugs,
} from "@/lib/products";
import BenefitsList from "@/components/BenefitsList";
import NutritionTable from "@/components/NutritionTable";
import ProductCard from "@/components/ProductCard";
import { FaWhatsapp } from "react-icons/fa";

export const revalidate = 60;

export async function generateStaticParams() {
  const slugs = await getAllProductSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return {};

  return {
    title: `${product.name} ${product.weight} | Neemuch Nutribite`,
    description: product.description,
    openGraph: {
      title: `${product.name} ${product.weight} | Neemuch Nutribite`,
      description: product.tagline,
      images: [product.imageSrc],
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const related = await getRelatedProducts(product);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: product.imageSrc,
    brand: { "@type": "Brand", name: "Neemuch Nutribite" },
    offers: {
      "@type": "Offer",
      price: product.price,
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
    },
  };

  // All images for carousel display
  const images = product.media.filter((m) => m.type === "image");

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="pt-28 pb-16 bg-parchment">
        <div className="mx-auto max-w-7xl px-6">
          {/* Breadcrumb */}
          <nav className="mb-8 text-sm text-text-secondary">
            <Link
              href="/products"
              className="hover:text-green-brand transition-colors"
            >
              Products
            </Link>
            <span className="mx-2">/</span>
            <span className="text-text-primary">{product.name}</span>
          </nav>

          <div className="grid gap-10 lg:grid-cols-2">
            {/* Image(s) */}
            <div className="space-y-3">
              <div className="product-zoom relative aspect-square overflow-hidden rounded-2xl bg-white shadow-sm">
                <Image
                  src={product.imageSrc}
                  alt={product.name}
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              {/* Thumbnail strip for multiple images */}
              {images.length > 1 && (
                <div className="flex gap-2 overflow-x-auto">
                  {images.map((img) => (
                    <div
                      key={img.id}
                      className="relative w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden border-2 border-terracotta/10"
                    >
                      <Image
                        src={img.url}
                        alt={img.alt_text || product.name}
                        fill
                        className="object-cover"
                        sizes="80px"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Details */}
            <div>
              <span className="inline-block rounded-full bg-green-brand/10 px-3 py-1 text-xs font-medium text-green-brand">
                {product.category}
              </span>
              <h1 className="mt-3 font-display text-4xl font-bold text-text-primary">
                {product.name}
              </h1>
              <p className="mt-2 font-display text-lg italic text-terracotta">
                {product.tagline}
              </p>

              <div className="mt-4 flex items-baseline gap-3">
                <span className="text-3xl font-bold text-green-brand">
                  &#8377;{product.price}
                </span>
                <span className="text-text-secondary">{product.weight}</span>
              </div>

              <p className="mt-6 text-text-secondary leading-relaxed">
                {product.description}
              </p>

              {/* Benefits */}
              <div className="mt-6">
                <h3 className="mb-3 font-display text-lg font-semibold text-text-primary">
                  Benefits
                </h3>
                <BenefitsList benefits={product.benefits} />
              </div>

              {/* Ingredients */}
              <div className="mt-6">
                <h3 className="mb-2 font-display text-lg font-semibold text-text-primary">
                  Ingredients
                </h3>
                <p className="text-sm text-text-secondary">
                  {product.ingredients}
                </p>
              </div>

              {/* WhatsApp CTA */}
              <a
                href={getWhatsAppLink(product.name, product.weight)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2 rounded-lg bg-whatsapp px-8 py-3.5 text-base font-semibold text-white transition-all hover:bg-whatsapp/90 hover:shadow-lg"
              >
                <FaWhatsapp className="h-5 w-5" />
                Order on WhatsApp
              </a>
            </div>
          </div>

          {/* Nutrition Table */}
          <div className="mt-12 max-w-md">
            <NutritionTable
              nutrition={product.nutrition}
              servingSize={product.servingSize}
            />
          </div>

          {/* Infographic */}
          {product.infographicSrc && (
            <div className="mt-12">
              <div className="relative aspect-video max-w-2xl mx-auto overflow-hidden rounded-2xl shadow-sm">
                <Image
                  src={product.infographicSrc}
                  alt={`${product.name} benefits`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 672px"
                />
              </div>
            </div>
          )}

          {/* Related Products */}
          {related.length > 0 && (
            <div className="mt-16">
              <h2 className="mb-6 font-display text-2xl font-bold text-text-primary">
                You might also like
              </h2>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((p, i) => (
                  <ProductCard key={p.id} product={p} index={i} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
