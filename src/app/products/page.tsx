import type { Metadata } from "next";
import { getProducts } from "@/lib/products";
import ProductsGrid from "./ProductsGrid";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Shop Natural Seeds & Superfoods",
  description:
    "Browse our range of premium seeds, superfoods, herbal powders, and dry fruits. 100% natural, sourced from Neemuch, MP.",
  openGraph: {
    title: "Shop Natural Seeds & Superfoods | Neemuch Nutribite",
    description:
      "Browse our range of premium seeds, superfoods, herbal powders, and dry fruits.",
  },
};

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <section className="pt-28 pb-16 bg-parchment">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-10 text-center">
          <h1 className="font-display text-4xl font-bold text-text-primary md:text-5xl">
            Our Products
          </h1>
          <p className="mt-3 text-text-secondary">
            Pure, natural, farm-sourced — just the way nature intended
          </p>
        </div>

        <ProductsGrid products={products} />
      </div>
    </section>
  );
}
