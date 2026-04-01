// Re-exports from database-backed data layer
// The static data has been migrated to Supabase

export type { BlogPost } from "./data/blog";

export {
  getBlogPosts,
  getBlogPostBySlug,
  getAllBlogSlugs,
  formatDate,
} from "./data/blog";
