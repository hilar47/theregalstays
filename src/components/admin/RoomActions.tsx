"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

export function RoomActions({ id, slug }: { id: string; slug: string }) {
  const router = useRouter();

  async function handleDelete() {
    if (!confirm("Delete this room?")) return;
    await fetch(`/api/admin/rooms/${id}`, { method: "DELETE" });
    router.refresh();
  }

  return (
    <div className="flex gap-2">
      <Link href={`/admin/rooms/${id}`} className="text-primary-600 hover:underline">
        Edit
      </Link>
      <Link href={`/rooms/${slug}`} target="_blank" className="text-gray-500 hover:underline">
        View
      </Link>
      <button onClick={handleDelete} className="text-red-600 hover:underline">
        Delete
      </button>
    </div>
  );
}
