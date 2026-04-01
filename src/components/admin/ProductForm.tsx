"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { FiSave, FiPlus, FiX } from "react-icons/fi";
import MediaUploader from "./MediaUploader";
import ImageCarousel from "./ImageCarousel";

interface ProductMedia {
  id: string;
  url: string;
  type: string;
  alt_text: string | null;
  sort_order: number;
  is_primary: boolean;
}

interface ProductData {
  id?: string;
  name: string;
  slug: string;
  price: number;
  weight: string;
  serving_size: string;
  category: string;
  tagline: string;
  description: string;
  ingredients: string;
  benefits: string[];
  nutrition: {
    calories: number;
    totalFat: number;
    saturatedFat: number;
    carbohydrates: number;
    fibre: number;
    sugars: number;
    protein: number;
    sodium: number;
  };
  is_active: boolean;
  sort_order: number;
  product_media?: ProductMedia[];
}

interface ProductFormProps {
  product?: ProductData;
}

const categories = ["Seeds", "Herbal", "Superfoods", "Dry Fruits"];

export default function ProductForm({ product }: ProductFormProps) {
  const router = useRouter();
  const isEditing = !!product?.id;
  const [saving, setSaving] = useState(false);
  const [benefits, setBenefits] = useState<string[]>(
    product?.benefits || [""]
  );
  const [newBenefit, setNewBenefit] = useState("");
  const [media, setMedia] = useState<ProductMedia[]>(
    product?.product_media || []
  );
  const [mediaKey, setMediaKey] = useState(0);

  const { register, handleSubmit, setValue, watch } = useForm<ProductData>({
    defaultValues: {
      name: product?.name || "",
      slug: product?.slug || "",
      price: product?.price || 0,
      weight: product?.weight || "",
      serving_size: product?.serving_size || "",
      category: product?.category || "Seeds",
      tagline: product?.tagline || "",
      description: product?.description || "",
      ingredients: product?.ingredients || "",
      benefits: product?.benefits || [],
      nutrition: product?.nutrition || {
        calories: 0,
        totalFat: 0,
        saturatedFat: 0,
        carbohydrates: 0,
        fibre: 0,
        sugars: 0,
        protein: 0,
        sodium: 0,
      },
      is_active: product?.is_active ?? true,
      sort_order: product?.sort_order ?? 0,
    },
  });

  // Auto-generate slug from name
  const nameValue = watch("name");
  function generateSlug() {
    const slug = nameValue
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    setValue("slug", slug);
  }

  function addBenefit() {
    if (newBenefit.trim()) {
      const updated = [...benefits, newBenefit.trim()];
      setBenefits(updated);
      setValue("benefits", updated);
      setNewBenefit("");
    }
  }

  function removeBenefit(index: number) {
    const updated = benefits.filter((_, i) => i !== index);
    setBenefits(updated);
    setValue("benefits", updated);
  }

  async function onSubmit(data: ProductData) {
    setSaving(true);
    try {
      data.benefits = benefits.filter((b) => b.trim());

      const url = isEditing
        ? `/api/admin/products/${product!.id}`
        : "/api/admin/products";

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

      router.push("/admin/products");
      router.refresh();
    } finally {
      setSaving(false);
    }
  }

  async function refreshMedia() {
    if (!product?.id) return;
    const res = await fetch(`/api/admin/products/${product.id}`);
    if (res.ok) {
      const data = await res.json();
      setMedia(data.product_media || []);
      setMediaKey((k) => k + 1);
    }
  }

  const inputClass =
    "w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-green-600 focus:border-transparent outline-none text-gray-900";
  const labelClass = "block text-sm font-medium text-gray-700 mb-1";

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 max-w-3xl">
      {/* Basic Info */}
      <section className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
        <h2 className="text-lg font-semibold text-gray-900">Basic Information</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>Product Name</label>
            <input {...register("name")} className={inputClass} required />
          </div>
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
        </div>

        <div>
          <label className={labelClass}>Tagline</label>
          <input {...register("tagline")} className={inputClass} required />
        </div>

        <div>
          <label className={labelClass}>Description</label>
          <textarea
            {...register("description")}
            rows={3}
            className={inputClass}
            required
          />
        </div>

        <div>
          <label className={labelClass}>Ingredients</label>
          <textarea
            {...register("ingredients")}
            rows={2}
            className={inputClass}
            required
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className={labelClass}>Price (INR)</label>
            <input
              type="number"
              {...register("price", { valueAsNumber: true })}
              className={inputClass}
              required
            />
          </div>
          <div>
            <label className={labelClass}>Weight</label>
            <input
              {...register("weight")}
              className={inputClass}
              placeholder="e.g. 200g"
              required
            />
          </div>
          <div>
            <label className={labelClass}>Serving Size</label>
            <input
              {...register("serving_size")}
              className={inputClass}
              placeholder="e.g. 15g (1 tbsp)"
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className={labelClass}>Category</label>
            <select {...register("category")} className={inputClass} required>
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className={labelClass}>Sort Order</label>
            <input
              type="number"
              {...register("sort_order", { valueAsNumber: true })}
              className={inputClass}
            />
          </div>
          <div className="flex items-end">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                {...register("is_active")}
                className="w-4 h-4 rounded border-gray-300 text-green-600 focus:ring-green-500"
              />
              <span className="text-sm text-gray-700">Active (visible on site)</span>
            </label>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
        <h2 className="text-lg font-semibold text-gray-900">Benefits</h2>
        <div className="space-y-2">
          {benefits.map((benefit, i) => (
            <div key={i} className="flex items-center gap-2">
              <span className="flex-1 px-3 py-2 bg-gray-50 rounded-lg text-sm text-gray-800">
                {benefit}
              </span>
              <button
                type="button"
                onClick={() => removeBenefit(i)}
                className="p-1.5 text-gray-400 hover:text-red-600"
              >
                <FiX className="w-4 h-4" />
              </button>
            </div>
          ))}
          <div className="flex gap-2">
            <input
              value={newBenefit}
              onChange={(e) => setNewBenefit(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  addBenefit();
                }
              }}
              className={inputClass}
              placeholder="Add a benefit..."
            />
            <button
              type="button"
              onClick={addBenefit}
              className="px-3 py-2 bg-green-50 text-green-700 rounded-lg hover:bg-green-100"
            >
              <FiPlus className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Nutrition */}
      <section className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
        <h2 className="text-lg font-semibold text-gray-900">
          Nutrition (per serving)
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { key: "calories", label: "Calories" },
            { key: "totalFat", label: "Total Fat (g)" },
            { key: "saturatedFat", label: "Sat. Fat (g)" },
            { key: "carbohydrates", label: "Carbs (g)" },
            { key: "fibre", label: "Fibre (g)" },
            { key: "sugars", label: "Sugars (g)" },
            { key: "protein", label: "Protein (g)" },
            { key: "sodium", label: "Sodium (mg)" },
          ].map(({ key, label }) => (
            <div key={key}>
              <label className={labelClass}>{label}</label>
              <input
                type="number"
                step="0.1"
                {...register(
                  `nutrition.${key}` as `nutrition.${keyof ProductData["nutrition"]}`,
                  { valueAsNumber: true }
                )}
                className={inputClass}
              />
            </div>
          ))}
        </div>
      </section>

      {/* Media (only for editing existing products) */}
      {isEditing && (
        <section className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
          <h2 className="text-lg font-semibold text-gray-900">
            Media (Images & Videos)
          </h2>
          <MediaUploader productId={product!.id!} onUploaded={refreshMedia} />
          <ImageCarousel
            key={mediaKey}
            productId={product!.id!}
            media={media}
            onChanged={refreshMedia}
          />
        </section>
      )}

      {!isEditing && (
        <p className="text-sm text-gray-500 bg-yellow-50 border border-yellow-200 rounded-lg p-3">
          Save the product first, then you can upload images and videos on the edit page.
        </p>
      )}

      {/* Submit */}
      <div className="flex gap-3">
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 px-6 py-2.5 bg-green-700 text-white rounded-lg font-medium hover:bg-green-800 disabled:opacity-50 transition-colors"
        >
          <FiSave className="w-4 h-4" />
          {saving ? "Saving..." : isEditing ? "Update Product" : "Create Product"}
        </button>
        <button
          type="button"
          onClick={() => router.push("/admin/products")}
          className="px-6 py-2.5 bg-white border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
