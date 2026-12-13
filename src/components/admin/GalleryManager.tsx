"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function GalleryManager({ images }: { images: any[] }) {
  const router = useRouter();
  const [url, setUrl] = useState("");
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);

  async function addImage(e: React.FormEvent) {
    e.preventDefault();
    if (!url) return;
    setLoading(true);
    await fetch("/api/admin/gallery", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ imageUrl: url, title }),
    });
    setUrl("");
    setTitle("");
    setLoading(false);
    router.refresh();
  }

  async function remove(id: string) {
    if (!confirm("Delete image?")) return;
    await fetch(`/api/admin/gallery/${id}`, { method: "DELETE" });
    router.refresh();
  }

  return (
    <div className="space-y-6">
      <form onSubmit={addImage} className="bg-white p-4 rounded border flex flex-wrap gap-3 items-end">
        <div className="flex-1 min-w-[200px]">
          <label className="block text-sm mb-1">Image URL</label>
          <input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://... or /uploads/..." className="w-full border px-3 py-2" required />
        </div>
        <div className="flex-1 min-w-[150px]">
          <label className="block text-sm mb-1">Title (optional)</label>
          <input value={title} onChange={(e) => setTitle(e.target.value)} className="w-full border px-3 py-2" />
        </div>
        <button type="submit" disabled={loading} className="bg-primary-600 text-white px-4 py-2 text-sm hover:bg-primary-700">
          {loading ? "Adding..." : "Add Image"}
        </button>
      </form>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {images.map((img) => (
          <div key={img.id} className="bg-white border rounded overflow-hidden">
            <div className="aspect-video bg-cover bg-center" style={{ backgroundImage: `url('${img.imageUrl}')` }} />
            <div className="p-2 flex justify-between items-center text-sm">
              <span className="truncate">{img.title || "Untitled"}</span>
              <button onClick={() => remove(img.id)} className="text-red-600 text-xs">Delete</button>
            </div>
          </div>
        ))}
      </div>
      {images.length === 0 && <p className="text-gray-500 text-sm">No images yet. Paste an image URL above to add.</p>}
    </div>
  );
}
