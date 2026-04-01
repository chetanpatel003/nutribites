"use client";

import { useRouter } from "next/navigation";
import { FiTrash2 } from "react-icons/fi";

export default function DeleteProductButton({
  productId,
  productName,
}: {
  productId: string;
  productName: string;
}) {
  const router = useRouter();

  async function handleDelete() {
    if (!confirm(`Delete "${productName}"? This cannot be undone.`)) return;

    const res = await fetch(`/api/admin/products/${productId}`, {
      method: "DELETE",
    });

    if (res.ok) {
      router.refresh();
    } else {
      const err = await res.json();
      alert(`Error: ${err.error}`);
    }
  }

  return (
    <button
      onClick={handleDelete}
      className="p-1.5 text-gray-400 hover:text-red-600 transition-colors"
      title="Delete"
    >
      <FiTrash2 className="w-4 h-4" />
    </button>
  );
}
