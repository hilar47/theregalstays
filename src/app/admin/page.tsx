import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { AdminNav } from "@/components/admin/AdminNav";
import Link from "next/link";

export default async function AdminDashboard() {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/admin/login");

  const [roomsCount, galleryCount, contactsCount, unread] = await Promise.all([
    prisma.room.count(),
    prisma.galleryImage.count(),
    prisma.contactSubmission.count(),
    prisma.contactSubmission.count({ where: { isRead: false } }),
  ]);

  return (
    <div className="flex min-h-screen">
      <AdminNav />
      <main className="flex-1 p-8">
        <h1 className="text-2xl font-semibold mb-6">Dashboard</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          <div className="bg-white p-6 rounded shadow-sm border">
            <p className="text-sm text-gray-500">Rooms</p>
            <p className="text-3xl font-bold text-primary-700">{roomsCount}</p>
            <Link href="/admin/rooms" className="text-sm text-primary-600 hover:underline">Manage →</Link>
          </div>
          <div className="bg-white p-6 rounded shadow-sm border">
            <p className="text-sm text-gray-500">Gallery Images</p>
            <p className="text-3xl font-bold text-primary-700">{galleryCount}</p>
            <Link href="/admin/gallery" className="text-sm text-primary-600 hover:underline">Manage →</Link>
          </div>
          <div className="bg-white p-6 rounded shadow-sm border">
            <p className="text-sm text-gray-500">Contact Messages</p>
            <p className="text-3xl font-bold text-primary-700">{contactsCount}</p>
            {unread > 0 && <p className="text-sm text-orange-600">{unread} unread</p>}
          </div>
          <div className="bg-white p-6 rounded shadow-sm border">
            <p className="text-sm text-gray-500">Quick Links</p>
            <div className="mt-2 space-y-1">
              <Link href="/admin/settings" className="block text-sm text-primary-600 hover:underline">Settings & SEO</Link>
              <Link href="/admin/pages" className="block text-sm text-primary-600 hover:underline">Edit Pages</Link>
            </div>
          </div>
        </div>
        <p className="text-gray-600 text-sm">
          Welcome, {session.user?.email}. Changes you make here will appear on the public website immediately.
        </p>
      </main>
    </div>
  );
}
