import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { AdminNav } from "@/components/admin/AdminNav";
import Link from "next/link";

export default async function AdminPagesPage() {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/admin/login");

  const pages = await prisma.page.findMany();

  return (
    <div className="flex min-h-screen">
      <AdminNav />
      <main className="flex-1 p-8">
        <h1 className="text-2xl font-semibold mb-6">Pages</h1>
        <p className="text-sm text-gray-600 mb-6">
          Edit page SEO fields and hero content. For full content editing of Home sections, use Settings or extend the Page model content JSON.
        </p>
        <div className="bg-white rounded border shadow-sm overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="text-left p-3">Title</th>
                <th className="text-left p-3">Slug</th>
                <th className="text-left p-3">Meta Title</th>
                <th className="text-left p-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {pages.map((p) => (
                <tr key={p.id} className="border-b">
                  <td className="p-3">{p.title}</td>
                  <td className="p-3">/{p.slug === "home" ? "" : p.slug}</td>
                  <td className="p-3 truncate max-w-xs">{p.metaTitle || "—"}</td>
                  <td className="p-3">
                    <Link href={`/admin/pages/${p.id}`} className="text-primary-600 hover:underline">Edit SEO</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
