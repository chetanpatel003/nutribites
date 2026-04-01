-- NutriBites Admin Panel - Supabase Schema
-- Run this in your Supabase SQL Editor (supabase.com → your project → SQL Editor)

-- Enable UUID generation
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============ PRODUCTS ============
CREATE TABLE products (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name          TEXT NOT NULL,
  slug          TEXT UNIQUE NOT NULL,
  price         INTEGER NOT NULL,
  weight        TEXT NOT NULL,
  serving_size  TEXT NOT NULL,
  category      TEXT NOT NULL CHECK (category IN ('Seeds', 'Herbal', 'Superfoods', 'Dry Fruits')),
  tagline       TEXT NOT NULL,
  description   TEXT NOT NULL,
  ingredients   TEXT NOT NULL,
  benefits      TEXT[] NOT NULL DEFAULT '{}',
  nutrition     JSONB NOT NULL,
  is_active     BOOLEAN NOT NULL DEFAULT true,
  sort_order    INTEGER NOT NULL DEFAULT 0,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ============ PRODUCT MEDIA ============
CREATE TABLE product_media (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  product_id  UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  url         TEXT NOT NULL,
  type        TEXT NOT NULL CHECK (type IN ('image', 'video', 'infographic')),
  alt_text    TEXT,
  sort_order  INTEGER NOT NULL DEFAULT 0,
  is_primary  BOOLEAN NOT NULL DEFAULT false,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_product_media_product ON product_media(product_id);

-- ============ BLOG POSTS ============
CREATE TABLE blog_posts (
  id           UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug         TEXT UNIQUE NOT NULL,
  title        TEXT NOT NULL,
  excerpt      TEXT NOT NULL,
  category     TEXT NOT NULL,
  content      TEXT NOT NULL,
  image_url    TEXT,
  read_time    TEXT NOT NULL DEFAULT '5 min read',
  is_published BOOLEAN NOT NULL DEFAULT false,
  published_at TIMESTAMPTZ,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at   TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ============ AUTO-UPDATE updated_at ============
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER products_updated_at BEFORE UPDATE ON products
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER blog_posts_updated_at BEFORE UPDATE ON blog_posts
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- ============ ROW LEVEL SECURITY ============

-- Products: public can read active, admin can do everything
ALTER TABLE products ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can read active products"
  ON products FOR SELECT
  USING (is_active = true);

CREATE POLICY "Admin can insert products"
  ON products FOR INSERT
  WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Admin can update products"
  ON products FOR UPDATE
  USING (auth.uid() IS NOT NULL)
  WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Admin can delete products"
  ON products FOR DELETE
  USING (auth.uid() IS NOT NULL);

-- Product media: public can read, admin can do everything
ALTER TABLE product_media ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can read product media"
  ON product_media FOR SELECT
  USING (true);

CREATE POLICY "Admin can insert product media"
  ON product_media FOR INSERT
  WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Admin can update product media"
  ON product_media FOR UPDATE
  USING (auth.uid() IS NOT NULL)
  WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Admin can delete product media"
  ON product_media FOR DELETE
  USING (auth.uid() IS NOT NULL);

-- Blog posts: public can read published, admin can do everything
ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can read published blog posts"
  ON blog_posts FOR SELECT
  USING (is_published = true);

CREATE POLICY "Admin can insert blog posts"
  ON blog_posts FOR INSERT
  WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Admin can update blog posts"
  ON blog_posts FOR UPDATE
  USING (auth.uid() IS NOT NULL)
  WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Admin can delete blog posts"
  ON blog_posts FOR DELETE
  USING (auth.uid() IS NOT NULL);

-- ============ STORAGE BUCKETS ============
-- Create these manually in Supabase Dashboard → Storage:
-- 1. "product-images" (public bucket)
-- 2. "product-videos" (public bucket)
-- 3. "blog-images" (public bucket)
--
-- Or run these (Supabase storage SQL):
INSERT INTO storage.buckets (id, name, public) VALUES ('product-images', 'product-images', true);
INSERT INTO storage.buckets (id, name, public) VALUES ('product-videos', 'product-videos', true);
INSERT INTO storage.buckets (id, name, public) VALUES ('blog-images', 'blog-images', true);

-- Storage policies: anyone can read, admin can upload/delete
CREATE POLICY "Public read product images" ON storage.objects
  FOR SELECT USING (bucket_id = 'product-images');

CREATE POLICY "Admin upload product images" ON storage.objects
  FOR INSERT WITH CHECK (bucket_id = 'product-images' AND auth.uid() IS NOT NULL);

CREATE POLICY "Admin delete product images" ON storage.objects
  FOR DELETE USING (bucket_id = 'product-images' AND auth.uid() IS NOT NULL);

CREATE POLICY "Public read product videos" ON storage.objects
  FOR SELECT USING (bucket_id = 'product-videos');

CREATE POLICY "Admin upload product videos" ON storage.objects
  FOR INSERT WITH CHECK (bucket_id = 'product-videos' AND auth.uid() IS NOT NULL);

CREATE POLICY "Admin delete product videos" ON storage.objects
  FOR DELETE USING (bucket_id = 'product-videos' AND auth.uid() IS NOT NULL);

CREATE POLICY "Public read blog images" ON storage.objects
  FOR SELECT USING (bucket_id = 'blog-images');

CREATE POLICY "Admin upload blog images" ON storage.objects
  FOR INSERT WITH CHECK (bucket_id = 'blog-images' AND auth.uid() IS NOT NULL);

CREATE POLICY "Admin delete blog images" ON storage.objects
  FOR DELETE USING (bucket_id = 'blog-images' AND auth.uid() IS NOT NULL);

-- Storage update policies
CREATE POLICY "Admin update product images" ON storage.objects
  FOR UPDATE USING (bucket_id = 'product-images' AND auth.uid() IS NOT NULL);

CREATE POLICY "Admin update product videos" ON storage.objects
  FOR UPDATE USING (bucket_id = 'product-videos' AND auth.uid() IS NOT NULL);

CREATE POLICY "Admin update blog images" ON storage.objects
  FOR UPDATE USING (bucket_id = 'blog-images' AND auth.uid() IS NOT NULL);
