import { createAdminClient } from "@/lib/supabase/admin";

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  imageSrc: string;
  content: string;
}

function mapBlogPost(row: Record<string, unknown>): BlogPost {
  return {
    slug: row.slug as string,
    title: row.title as string,
    excerpt: row.excerpt as string,
    category: row.category as string,
    date: row.published_at
      ? (row.published_at as string).split("T")[0]
      : (row.created_at as string).split("T")[0],
    readTime: row.read_time as string,
    imageSrc: (row.image_url as string) || "",
    content: row.content as string,
  };
}

export async function getBlogPosts(): Promise<BlogPost[]> {
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("blog_posts")
    .select("*")
    .eq("is_published", true)
    .order("published_at", { ascending: false });

  if (error) throw new Error(error.message);
  return (data || []).map(mapBlogPost);
}

export async function getBlogPostBySlug(
  slug: string
): Promise<BlogPost | undefined> {
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("blog_posts")
    .select("*")
    .eq("slug", slug)
    .eq("is_published", true)
    .single();

  if (error || !data) return undefined;
  return mapBlogPost(data);
}

export async function getAllBlogSlugs(): Promise<string[]> {
  const supabase = createAdminClient();
  const { data } = await supabase
    .from("blog_posts")
    .select("slug")
    .eq("is_published", true);

  return (data || []).map((p) => p.slug);
}

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
