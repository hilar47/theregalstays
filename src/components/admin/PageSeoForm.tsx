"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function PageSeoForm({ page }: { page: any }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const fd = new FormData(e.currentTarget);
    await fetch(`/api/admin/pages/${page.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        heroTitle: fd.get("heroTitle"),
        heroSubtitle: fd.get("heroSubtitle"),
        metaTitle: fd.get("metaTitle"),
        metaDescription: fd.get("metaDescription"),
        metaKeywords: fd.get("metaKeywords"),
      }),
    });
    setLoading(false);
    router.push("/admin/pages");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded border max-w-xl space-y-4">
      <div>
        <label className="block text-sm mb-1">Hero Title</label>
        <input name="heroTitle" defaultValue={page.heroTitle || ""} className="w-full border px-3 py-2" />
      </div>
      <div>
        <label className="block text-sm mb-1">Hero Subtitle</label>
        <input name="heroSubtitle" defaultValue={page.heroSubtitle || ""} className="w-full border px-3 py-2" />
      </div>
      <div>
        <label className="block text-sm mb-1">Meta Title</label>
        <input name="metaTitle" defaultValue={page.metaTitle || ""} className="w-full border px-3 py-2" />
      </div>
      <div>
        <label className="block text-sm mb-1">Meta Description</label>
        <textarea name="metaDescription" rows={3} defaultValue={page.metaDescription || ""} className="w-full border px-3 py-2" />
      </div>
      <div>
        <label className="block text-sm mb-1">Meta Keywords</label>
        <input name="metaKeywords" defaultValue={page.metaKeywords || ""} className="w-full border px-3 py-2" />
      </div>
      <button type="submit" disabled={loading} className="bg-primary-600 text-white px-6 py-2 text-sm">
        {loading ? "Saving..." : "Save"}
      </button>
    </form>
  );
}
