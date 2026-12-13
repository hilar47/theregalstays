import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import { AdminNav } from "@/components/admin/AdminNav";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Note: login page is under /admin/login so we need to allow it
  // We'll handle protection in individual pages or middleware

  return (
    <div className="min-h-screen bg-gray-50">
      {children}
    </div>
  );
}
