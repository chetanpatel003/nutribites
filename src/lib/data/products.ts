import { createAdminClient } from "@/lib/supabase/admin";

export interface NutritionInfo {
  calories: number;
  totalFat: number;
  saturatedFat: number;
  carbohydrates: number;
  fibre: number;
  sugars: number;
  protein: number;
  sodium: number;
}

export interface ProductMedia {
  id: string;
  url: string;
  type: "image" | "video" | "infographic";
  alt_text: string | null;
  sort_order: number;
  is_primary: boolean;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  weight: string;
  servingSize: string;
  category: "Seeds" | "Herbal" | "Superfoods" | "Dry Fruits";
  tagline: string;
  description: string;
  ingredients: string;
  benefits: string[];
  nutrition: NutritionInfo;
  imageSrc: string;
  infographicSrc?: string;
  media: ProductMedia[];
  isActive: boolean;
}

function mapProduct(row: Record<string, unknown>): Product {
  const media = ((row.product_media as Record<string, unknown>[]) || [])
    .sort(
      (a, b) => (a.sort_order as number) - (b.sort_order as number)
    )
    .map((m) => ({
      id: m.id as string,
      url: m.url as string,
      type: m.type as "image" | "video" | "infographic",
      alt_text: m.alt_text as string | null,
      sort_order: m.sort_order as number,
      is_primary: m.is_primary as boolean,
    }));

  const primaryImage = media.find((m) => m.is_primary && m.type === "image");
  const infographic = media.find((m) => m.type === "infographic");

  return {
    id: row.id as string,
    name: row.name as string,
    slug: row.slug as string,
    price: row.price as number,
    weight: row.weight as string,
    servingSize: row.serving_size as string,
    category: row.category as Product["category"],
    tagline: row.tagline as string,
    description: row.description as string,
    ingredients: row.ingredients as string,
    benefits: row.benefits as string[],
    nutrition: row.nutrition as NutritionInfo,
    imageSrc: primaryImage?.url || "",
    infographicSrc: infographic?.url,
    media,
    isActive: row.is_active as boolean,
  };
}

export async function getProducts(): Promise<Product[]> {
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("products")
    .select("*, product_media(*)")
    .eq("is_active", true)
    .order("sort_order", { ascending: true });

  if (error) throw new Error(error.message);
  return (data || []).map(mapProduct);
}

export async function getProductBySlug(
  slug: string
): Promise<Product | undefined> {
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("products")
    .select("*, product_media(*)")
    .eq("slug", slug)
    .eq("is_active", true)
    .single();

  if (error || !data) return undefined;
  return mapProduct(data);
}

export async function getRelatedProducts(
  product: Product,
  limit = 3
): Promise<Product[]> {
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("products")
    .select("*, product_media(*)")
    .eq("category", product.category)
    .eq("is_active", true)
    .neq("id", product.id)
    .order("sort_order", { ascending: true })
    .limit(limit);

  if (error) return [];
  return (data || []).map(mapProduct);
}

export async function getAllProductSlugs(): Promise<string[]> {
  const supabase = createAdminClient();
  const { data } = await supabase
    .from("products")
    .select("slug")
    .eq("is_active", true);

  return (data || []).map((p) => p.slug);
}
