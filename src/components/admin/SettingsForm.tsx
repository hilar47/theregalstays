"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function SettingsForm({ settings }: { settings: any[] }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  const byKey = Object.fromEntries(settings.map((s) => [s.key, s]));

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setMsg("");
    const fd = new FormData(e.currentTarget);
    const updates: { key: string; value: string }[] = [];
    fd.forEach((value, key) => {
      updates.push({ key, value: value.toString() });
    });

    const res = await fetch("/api/admin/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ updates }),
    });

    if (res.ok) {
      setMsg("Saved successfully");
      router.refresh();
    } else {
      setMsg("Failed to save");
    }
    setLoading(false);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8 max-w-2xl">
      <section className="bg-white p-6 rounded shadow-sm border">
        <h2 className="font-medium mb-4">Contact Information</h2>
        <div className="space-y-3">
          {["phone1", "phone2", "email", "address", "whatsapp"].map((key) => (
            <div key={key}>
              <label className="block text-sm mb-1 capitalize">{key.replace(/([0-9])/g, " $1")}</label>
              <input
                name={key}
                defaultValue={byKey[key]?.value || ""}
                className="w-full border px-3 py-2"
              />
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white p-6 rounded shadow-sm border">
        <h2 className="font-medium mb-4">General</h2>
        <div className="space-y-3">
          {["site_name", "tagline", "booking_url"].map((key) => (
            <div key={key}>
              <label className="block text-sm mb-1 capitalize">{key.replace(/_/g, " ")}</label>
              <input
                name={key}
                defaultValue={byKey[key]?.value || ""}
                className="w-full border px-3 py-2"
              />
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white p-6 rounded shadow-sm border">
        <h2 className="font-medium mb-4">Default SEO</h2>
        <div className="space-y-3">
          <div>
            <label className="block text-sm mb-1">Default Meta Title</label>
            <input name="meta_title_default" defaultValue={byKey.meta_title_default?.value || ""} className="w-full border px-3 py-2" />
          </div>
          <div>
            <label className="block text-sm mb-1">Default Meta Description</label>
            <textarea name="meta_description_default" rows={3} defaultValue={byKey.meta_description_default?.value || ""} className="w-full border px-3 py-2" />
          </div>
          <div>
            <label className="block text-sm mb-1">Default Meta Keywords</label>
            <input name="meta_keywords_default" defaultValue={byKey.meta_keywords_default?.value || ""} className="w-full border px-3 py-2" />
          </div>
        </div>
      </section>

      <button type="submit" disabled={loading} className="bg-primary-600 text-white px-6 py-2 text-sm hover:bg-primary-700 disabled:opacity-60">
        {loading ? "Saving..." : "Save Settings"}
      </button>
      {msg && <p className="text-sm text-green-600">{msg}</p>}
    </form>
  );
}
