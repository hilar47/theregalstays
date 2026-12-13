import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { AdminNav } from "@/components/admin/AdminNav";
import Link from "next/link";
import { RoomActions } from "@/components/admin/RoomActions";

export default async function AdminRoomsPage() {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/admin/login");

  const rooms = await prisma.room.findMany({ orderBy: { sortOrder: "asc" } });

  return (
    <div className="flex min-h-screen">
      <AdminNav />
      <main className="flex-1 p-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-semibold">Rooms</h1>
          <Link
            href="/admin/rooms/new"
            className="bg-primary-600 text-white px-4 py-2 text-sm rounded hover:bg-primary-700"
          >
            + Add Room
          </Link>
        </div>
        <div className="bg-white rounded shadow-sm border overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="text-left p-3">Title</th>
                <th className="text-left p-3">Price</th>
                <th className="text-left p-3">Status</th>
                <th className="text-left p-3">Featured</th>
                <th className="text-left p-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {rooms.map((room) => (
                <tr key={room.id} className="border-b last:border-0">
                  <td className="p-3 font-medium">{room.title}</td>
                  <td className="p-3">{room.price ? `₹${room.price}` : "—"}</td>
                  <td className="p-3">
                    <span className={`px-2 py-0.5 rounded text-xs ${room.isPublished ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-600"}`}>
                      {room.isPublished ? "Published" : "Draft"}
                    </span>
                  </td>
                  <td className="p-3">{room.isFeatured ? "Yes" : "No"}</td>
                  <td className="p-3">
                    <RoomActions id={room.id} slug={room.slug} />
                  </td>
                </tr>
              ))}
              {rooms.length === 0 && (
                <tr>
                  <td colSpan={5} className="p-6 text-center text-gray-500">
                    No rooms yet. Click “Add Room” to create one.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
