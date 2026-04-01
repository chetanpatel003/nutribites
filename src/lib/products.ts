// Re-exports from database-backed data layer
// The static data has been migrated to Supabase

export type {
  NutritionInfo,
  Product,
  ProductMedia,
} from "./data/products";

export {
  getProducts,
  getProductBySlug,
  getRelatedProducts,
  getAllProductSlugs,
} from "./data/products";

export const categories = [
  "All",
  "Seeds",
  "Herbal",
  "Superfoods",
  "Dry Fruits",
] as const;

export function getWhatsAppLink(productName: string, weight: string): string {
  const waNumber = process.env.NEXT_PUBLIC_WA_NUMBER || "919XXXXXXXXX";
  const message = encodeURIComponent(
    `Hi! I'm interested in ordering ${productName} (${weight}) from Neemuch Nutribite. Please share availability and delivery details.`
  );
  return `https://wa.me/${waNumber}?text=${message}`;
}

export function getWhatsAppGeneralLink(): string {
  const waNumber = process.env.NEXT_PUBLIC_WA_NUMBER || "919XXXXXXXXX";
  const message = encodeURIComponent(
    "Hi! I'm interested in Neemuch Nutribite products. Please share details."
  );
  return `https://wa.me/${waNumber}?text=${message}`;
}
