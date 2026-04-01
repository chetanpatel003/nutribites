"use client";

import { useState, useRef } from "react";
import { FiUpload, FiX, FiFilm, FiImage } from "react-icons/fi";

interface MediaUploaderProps {
  productId: string;
  onUploaded: () => void;
}

export default function MediaUploader({
  productId,
  onUploaded,
}: MediaUploaderProps) {
  const [uploading, setUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  async function uploadFiles(files: FileList) {
    setUploading(true);
    try {
      for (const file of Array.from(files)) {
        const formData = new FormData();
        formData.append("file", file);

        const isVideo = file.type.startsWith("video/");
        formData.append("type", isVideo ? "video" : "image");
        formData.append("alt_text", file.name.replace(/\.[^/.]+$/, ""));

        const res = await fetch(`/api/admin/products/${productId}/media`, {
          method: "POST",
          body: formData,
        });

        if (!res.ok) {
          const err = await res.json();
          alert(`Upload failed: ${err.error}`);
        }
      }
      onUploaded();
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    setDragOver(false);
    if (e.dataTransfer.files.length > 0) {
      uploadFiles(e.dataTransfer.files);
    }
  }

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        setDragOver(true);
      }}
      onDragLeave={() => setDragOver(false)}
      onDrop={handleDrop}
      className={`border-2 border-dashed rounded-xl p-8 text-center transition-colors ${
        dragOver
          ? "border-green-500 bg-green-50"
          : "border-gray-300 hover:border-gray-400"
      }`}
    >
      <input
        ref={fileRef}
        type="file"
        multiple
        accept="image/*,video/*"
        onChange={(e) => e.target.files && uploadFiles(e.target.files)}
        className="hidden"
        id="media-upload"
      />

      {uploading ? (
        <div className="flex items-center justify-center gap-2 text-gray-500">
          <div className="w-5 h-5 border-2 border-green-600 border-t-transparent rounded-full animate-spin" />
          Uploading...
        </div>
      ) : (
        <label htmlFor="media-upload" className="cursor-pointer">
          <div className="flex flex-col items-center gap-2">
            <FiUpload className="w-8 h-8 text-gray-400" />
            <p className="text-sm text-gray-600">
              <span className="font-medium text-green-700">Click to upload</span>{" "}
              or drag and drop
            </p>
            <div className="flex items-center gap-3 text-xs text-gray-400">
              <span className="flex items-center gap-1">
                <FiImage className="w-3 h-3" /> Images
              </span>
              <span className="flex items-center gap-1">
                <FiFilm className="w-3 h-3" /> Videos
              </span>
            </div>
          </div>
        </label>
      )}
    </div>
  );
}
