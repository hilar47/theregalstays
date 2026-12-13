"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

interface RoomFormProps {
  initial?: any;
}

export function RoomForm({ initial }: RoomFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const form = e.currentTarget;
    const fd = new FormData(form);

    const amenitiesRaw = (fd.get("amenities") as string) || "";
    const amenities = amenitiesRaw.split("\n").map((s) => s.trim()).filter(Boolean);

    const data = {
      title: fd.get("title"),
      slug: fd.get("slug") || (fd.get("title") as string).toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, ""),
      description: fd.get("description"),
      shortDesc: fd.get("shortDesc"),
      amenities: JSON.stringify(amenities),
      price: fd.get("price") ? Number(fd.get("price")) : null,
      coverImage: fd.get("coverImage") || null,
      bookingUrl: fd.get("bookingUrl") || null,
      capacity: fd.get("capacity") ? Number(fd.get("capacity")) : null,
      isFeatured: fd.get("isFeatured") === "on",
      isPublished: fd.get("isPublished") === "on",
      metaTitle: fd.get("metaTitle") || null,
      metaDescription: fd.get("metaDescription") || null,
      metaKeywords: fd.get("metaKeywords") || null,
    };

    const url = initial ? `/api/admin/rooms/${initial.id}` : "/api/admin/rooms";
    const method = initial ? "PUT" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (!res.ok) {
      const j = await res.json();
      setError(j.error || "Failed to save");
      setLoading(false);
      return;
    }

    router.push("/admin/rooms");
    router.refresh();
  }

  const amenitiesStr = initial?.amenities
    ? (typeof initial.amenities === "string" ? JSON.parse(initial.amenities) : initial.amenities).join("\n")
    : "Free Wi-Fi\nAir-conditioning\nSmart TV\nPrivate Balcony";

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow-sm border max-w-2xl space-y-4">
      {error && <p className="text-red-600 text-sm">{error}</p>}
      <div className="grid grid-cols-2 gap-4">
        <div className="col-span-2">
          <label className="block text-sm font-medium mb-1">Title *</label>
          <input name="title" required defaultValue={initial?.title} className="w-full border px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Slug</label>
          <input name="slug" defaultValue={initial?.slug} placeholder="auto-generated" className="w-full border px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Price (INR)</label>
          <input name="price" type="number" defaultValue={initial?.price} className="w-full border px-3 py-2" />
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium mb-1">Short Description</label>
        <input name="shortDesc" defaultValue={initial?.shortDesc} className="w-full border px-3 py-2" />
      </div>
      <div>
        <label className="block text-sm font-medium mb-1">Full Description *</label>
        <textarea name="description" required rows={4} defaultValue={initial?.description} className="w-full border px-3 py-2" />
      </div>
      <div>
        <label className="block text-sm font-medium mb-1">Amenities (one per line)</label>
        <textarea name="amenities" rows={5} defaultValue={amenitiesStr} className="w-full border px-3 py-2" />
      </div>
      <div>
        <label className="block text-sm font-medium mb-1">Cover Image URL</label>
        <input name="coverImage" defaultValue={initial?.coverImage} placeholder="https://... or /uploads/..." className="w-full border px-3 py-2" />
      </div>
      <div>
        <label className="block text-sm font-medium mb-1">Booking URL</label>
        <input name="bookingUrl" defaultValue={initial?.bookingUrl} className="w-full border px-3 py-2" />
      </div>
      <div>
        <label className="block text-sm font-medium mb-1">Capacity</label>
        <input name="capacity" type="number" defaultValue={initial?.capacity || 2} className="w-full border px-3 py-2" />
      </div>

      <fieldset className="border p-4 rounded">
        <legend className="text-sm font-medium px-1">SEO</legend>
        <div className="space-y-3">
          <div>
            <label className="block text-sm mb-1">Meta Title</label>
            <input name="metaTitle" defaultValue={initial?.metaTitle} className="w-full border px-3 py-2" />
          </div>
          <div>
            <label className="block text-sm mb-1">Meta Description</label>
            <textarea name="metaDescription" rows={2} defaultValue={initial?.metaDescription} className="w-full border px-3 py-2" />
          </div>
          <div>
            <label className="block text-sm mb-1">Meta Keywords (comma separated)</label>
            <input name="metaKeywords" defaultValue={initial?.metaKeywords} className="w-full border px-3 py-2" />
          </div>
        </div>
      </fieldset>

      <div className="flex gap-6">
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" name="isPublished" defaultChecked={initial?.isPublished ?? true} />
          Published
        </label>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" name="isFeatured" defaultChecked={initial?.isFeatured ?? false} />
          Featured
        </label>
      </div>

      <div className="flex gap-3 pt-2">
        <button type="submit" disabled={loading} className="bg-primary-600 text-white px-6 py-2 text-sm hover:bg-primary-700 disabled:opacity-60">
          {loading ? "Saving..." : "Save Room"}
        </button>
        <button type="button" onClick={() => router.back()} className="border px-6 py-2 text-sm">
          Cancel
        </button>
      </div>
    </form>
  );
}
