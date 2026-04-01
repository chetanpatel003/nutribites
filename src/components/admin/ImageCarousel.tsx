"use client";

import { useState } from "react";
import Image from "next/image";
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  useSortable,
  horizontalListSortingStrategy,
  arrayMove,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { FiTrash2, FiStar, FiFilm, FiMove } from "react-icons/fi";

interface MediaItem {
  id: string;
  url: string;
  type: string;
  alt_text: string | null;
  sort_order: number;
  is_primary: boolean;
}

interface ImageCarouselProps {
  productId: string;
  media: MediaItem[];
  onChanged: () => void;
}

function SortableMediaItem({
  item,
  onDelete,
  onSetPrimary,
}: {
  item: MediaItem;
  onDelete: (id: string) => void;
  onSetPrimary: (id: string) => void;
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: item.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`relative group flex-shrink-0 w-36 h-36 rounded-lg overflow-hidden border-2 ${
        item.is_primary ? "border-green-500" : "border-gray-200"
      }`}
    >
      {/* Drag handle */}
      <button
        {...attributes}
        {...listeners}
        className="absolute top-1 left-1 z-10 p-1 bg-white/80 rounded text-gray-500 cursor-grab active:cursor-grabbing"
      >
        <FiMove className="w-4 h-4" />
      </button>

      {item.type === "video" ? (
        <div className="w-full h-full bg-gray-900 flex items-center justify-center">
          <FiFilm className="w-8 h-8 text-white" />
          <video src={item.url} className="absolute inset-0 w-full h-full object-cover opacity-50" />
        </div>
      ) : (
        <Image
          src={item.url}
          alt={item.alt_text || "Product media"}
          fill
          className="object-cover"
          sizes="144px"
        />
      )}

      {item.is_primary && (
        <span className="absolute top-1 right-1 bg-green-600 text-white text-[10px] px-1.5 py-0.5 rounded font-medium">
          Primary
        </span>
      )}

      {/* Overlay actions */}
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-end justify-center gap-1 p-2 opacity-0 group-hover:opacity-100">
        {!item.is_primary && (
          <button
            onClick={() => onSetPrimary(item.id)}
            className="p-1.5 bg-white rounded-md text-gray-700 hover:text-green-600"
            title="Set as primary"
          >
            <FiStar className="w-3.5 h-3.5" />
          </button>
        )}
        <button
          onClick={() => onDelete(item.id)}
          className="p-1.5 bg-white rounded-md text-gray-700 hover:text-red-600"
          title="Delete"
        >
          <FiTrash2 className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}

export default function ImageCarousel({
  productId,
  media,
  onChanged,
}: ImageCarouselProps) {
  const [items, setItems] = useState<MediaItem[]>(
    [...media].sort((a, b) => a.sort_order - b.sort_order)
  );

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } })
  );

  async function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const oldIndex = items.findIndex((i) => i.id === active.id);
    const newIndex = items.findIndex((i) => i.id === over.id);
    const newItems = arrayMove(items, oldIndex, newIndex);
    setItems(newItems);

    await fetch(`/api/admin/products/${productId}/media/reorder`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ orderedIds: newItems.map((i) => i.id) }),
    });

    onChanged();
  }

  async function handleDelete(mediaId: string) {
    if (!confirm("Delete this media item?")) return;

    const res = await fetch(`/api/admin/products/${productId}/media`, {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ mediaId }),
    });

    if (res.ok) {
      setItems((prev) => prev.filter((i) => i.id !== mediaId));
      onChanged();
    }
  }

  async function handleSetPrimary(mediaId: string) {
    // Update locally
    setItems((prev) =>
      prev.map((i) => ({ ...i, is_primary: i.id === mediaId }))
    );

    // Update in DB: unset all, then set the new one
    // We do this via a simple fetch to update the product media
    await fetch(`/api/admin/products/${productId}/media/reorder`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        orderedIds: items.map((i) => i.id),
        primaryId: mediaId,
      }),
    });

    onChanged();
  }

  if (items.length === 0) {
    return (
      <p className="text-sm text-gray-400 py-4">
        No media yet. Upload images or videos above.
      </p>
    );
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
    >
      <SortableContext items={items} strategy={horizontalListSortingStrategy}>
        <div className="flex gap-3 overflow-x-auto py-2">
          {items.map((item) => (
            <SortableMediaItem
              key={item.id}
              item={item}
              onDelete={handleDelete}
              onSetPrimary={handleSetPrimary}
            />
          ))}
        </div>
      </SortableContext>
    </DndContext>
  );
}
