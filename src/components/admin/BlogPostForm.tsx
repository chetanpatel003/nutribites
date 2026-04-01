"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { FiSave, FiEye, FiEdit3, FiUpload } from "react-icons/fi";
import { createClient } from "@/lib/supabase/client";
import { renderMarkdown } from "@/lib/markdown";

interface BlogPostData {
  id?: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  content: string;
  image_url: string | null;
  read_time: string;
  is_published: boolean;
  published_at?: string | null;
}

interface BlogPostFormProps {
  post?: BlogPostData;
}

const blogCategories = ["Nutrition", "Wellness", "Tips", "Recipes", "Health"];

export default function BlogPostForm({ post }: BlogPostFormProps) {
  const router = useRouter();
  const isEditing = !!post?.id;
  const [saving, setSaving] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [heroImage, setHeroImage] = useState(post?.image_url || "");

  const { register, handleSubmit, setValue, watch } = useForm<BlogPostData>({
    defaultValues: {
      slug: post?.slug || "",
      title: post?.title || "",
      excerpt: post?.excerpt || "",
      category: post?.category || "Nutrition",
      content: post?.content || "",
      image_url: post?.image_url || null,
      read_time: post?.read_time || "5 min read",
      is_published: post?.is_published ?? false,
      published_at: post?.published_at || null,
    },
  });

  const contentValue = watch("content");
  const titleValue = watch("title");

  function generateSlug() {
    const slug = titleValue
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    setValue("slug", slug);
  }

  async function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingImage(true);
    try {
      const supabase = createClient();
      const ext = file.name.split(".").pop();
      const fileName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;

      const { error } = await supabase.storage
        .from("blog-images")
        .upload(fileName, file, { contentType: file.type });

      if (error) {
        alert(`Upload failed: ${error.message}`);
        return;
      }

      const {
        data: { publicUrl },
      } = supabase.storage.from("blog-images").getPublicUrl(fileName);

      setHeroImage(publicUrl);
      setValue("image_url", publicUrl);
    } finally {
      setUploadingImage(false);
    }
  }

  async function onSubmit(data: BlogPostData) {
    setSaving(true);
    try {
      data.image_url = heroImage || null;

      const url = isEditing
        ? `/api/admin/blog/${post!.id}`
        : "/api/admin/blog";

      const res = await fetch(url, {
        method: isEditing ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const err = await res.json();
        alert(`Error: ${err.error}`);
        return;
      }

      router.push("/admin/blog");
      router.refresh();
    } finally {
      setSaving(false);
    }
  }

  const inputClass =
    "w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none text-gray-900";
  const labelClass = "block text-sm font-medium text-gray-700 mb-1";

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 max-w-5xl">
      {/* Basic Info */}
      <section className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
        <h2 className="text-lg font-semibold text-gray-900">Post Details</h2>

        <div>
          <label className={labelClass}>Title</label>
          <input {...register("title")} className={inputClass} required />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>Slug</label>
            <div className="flex gap-2">
              <input {...register("slug")} className={inputClass} required />
              <button
                type="button"
                onClick={generateSlug}
                className="px-3 py-2 text-xs bg-gray-100 rounded-lg hover:bg-gray-200 whitespace-nowrap text-gray-700"
              >
                Auto
              </button>
            </div>
          </div>
          <div>
            <label className={labelClass}>Category</label>
            <select {...register("category")} className={inputClass} required>
              {blogCategories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className={labelClass}>Excerpt</label>
          <textarea
            {...register("excerpt")}
            rows={2}
            className={inputClass}
            required
            placeholder="Short summary for listing pages..."
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>Read Time</label>
            <input
              {...register("read_time")}
              className={inputClass}
              placeholder="e.g. 5 min read"
            />
          </div>
          <div className="flex items-end">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                {...register("is_published")}
                className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <span className="text-sm text-gray-700">Published</span>
            </label>
          </div>
        </div>
      </section>

      {/* Hero Image */}
      <section className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
        <h2 className="text-lg font-semibold text-gray-900">Hero Image</h2>
        {heroImage ? (
          <div className="relative">
            <img
              src={heroImage}
              alt="Hero"
              className="w-full max-h-64 object-cover rounded-lg"
            />
            <button
              type="button"
              onClick={() => {
                setHeroImage("");
                setValue("image_url", null);
              }}
              className="absolute top-2 right-2 px-3 py-1 bg-red-600 text-white text-xs rounded-lg hover:bg-red-700"
            >
              Remove
            </button>
          </div>
        ) : (
          <label className="flex flex-col items-center gap-2 p-8 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer hover:border-gray-400 transition-colors">
            <FiUpload className="w-6 h-6 text-gray-400" />
            <span className="text-sm text-gray-600">
              {uploadingImage ? "Uploading..." : "Click to upload hero image"}
            </span>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
              disabled={uploadingImage}
            />
          </label>
        )}
      </section>

      {/* Content Editor */}
      <section className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">Content (Markdown)</h2>
          <button
            type="button"
            onClick={() => setShowPreview(!showPreview)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm bg-gray-100 rounded-lg hover:bg-gray-200 text-gray-700"
          >
            {showPreview ? (
              <>
                <FiEdit3 className="w-3.5 h-3.5" /> Editor
              </>
            ) : (
              <>
                <FiEye className="w-3.5 h-3.5" /> Preview
              </>
            )}
          </button>
        </div>

        {showPreview ? (
          <div className="min-h-[400px] p-6 bg-gray-50 rounded-lg prose prose-sm max-w-none">
            {contentValue ? (
              renderMarkdown(contentValue)
            ) : (
              <p className="text-gray-400 italic">Nothing to preview</p>
            )}
          </div>
        ) : (
          <textarea
            {...register("content")}
            rows={20}
            className={`${inputClass} font-mono text-sm`}
            required
            placeholder="Write your blog post in markdown..."
          />
        )}

        <p className="text-xs text-gray-400">
          Supports: ## Heading, ### Subheading, - list items, **bold**, *italic*, ---
          horizontal rule
        </p>
      </section>

      {/* Submit */}
      <div className="flex gap-3">
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 px-6 py-2.5 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 disabled:opacity-50 transition-colors"
        >
          <FiSave className="w-4 h-4" />
          {saving ? "Saving..." : isEditing ? "Update Post" : "Create Post"}
        </button>
        <button
          type="button"
          onClick={() => router.push("/admin/blog")}
          className="px-6 py-2.5 bg-white border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
