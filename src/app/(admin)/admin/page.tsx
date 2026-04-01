import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import { FiPackage, FiFileText, FiPlus } from "react-icons/fi";

export default async function AdminDashboardPage() {
  const supabase = await createClient();

  const [productsRes, blogRes] = await Promise.all([
    supabase.from("products").select("id, is_active", { count: "exact" }),
    supabase.from("blog_posts").select("id, is_published", { count: "exact" }),
  ]);

  const totalProducts = productsRes.count ?? 0;
  const activeProducts =
    productsRes.data?.filter((p) => p.is_active).length ?? 0;
  const totalPosts = blogRes.count ?? 0;
  const publishedPosts =
    blogRes.data?.filter((p) => p.is_published).length ?? 0;

  return (
    <div className="p-8 max-w-5xl">
      <h1 className="text-2xl font-bold text-gray-900 mb-8">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-green-50 rounded-lg">
              <FiPackage className="w-5 h-5 text-green-700" />
            </div>
            <h2 className="text-sm font-medium text-gray-500">Products</h2>
          </div>
          <p className="text-3xl font-bold text-gray-900">{totalProducts}</p>
          <p className="text-sm text-gray-500 mt-1">
            {activeProducts} active
          </p>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-blue-50 rounded-lg">
              <FiFileText className="w-5 h-5 text-blue-700" />
            </div>
            <h2 className="text-sm font-medium text-gray-500">Blog Posts</h2>
          </div>
          <p className="text-3xl font-bold text-gray-900">{totalPosts}</p>
          <p className="text-sm text-gray-500 mt-1">
            {publishedPosts} published
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <Link
          href="/admin/products/new"
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-green-700 text-white rounded-lg text-sm font-medium hover:bg-green-800 transition-colors"
        >
          <FiPlus className="w-4 h-4" />
          New Product
        </Link>
        <Link
          href="/admin/blog/new"
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
        >
          <FiPlus className="w-4 h-4" />
          New Blog Post
        </Link>
        <Link
          href="/admin/products"
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
        >
          Manage Products
        </Link>
        <Link
          href="/admin/blog"
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
        >
          Manage Blog
        </Link>
      </div>
    </div>
  );
}
