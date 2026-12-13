"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";

const links = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/rooms", label: "Rooms" },
  { href: "/admin/gallery", label: "Gallery" },
  { href: "/admin/pages", label: "Pages" },
  { href: "/admin/settings", label: "Settings" },
];

export function AdminNav() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-gray-900 text-white min-h-screen p-4 flex flex-col">
      <div className="mb-8">
        <h2 className="font-serif text-xl">THE REGAL</h2>
        <p className="text-xs text-gray-400">Admin Panel</p>
      </div>
      <nav className="flex-1 space-y-1">
        {links.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className={`block px-3 py-2 rounded text-sm ${
              pathname === l.href || (l.href !== "/admin" && pathname.startsWith(l.href))
                ? "bg-primary-600 text-white"
                : "text-gray-300 hover:bg-gray-800"
            }`}
          >
            {l.label}
          </Link>
        ))}
      </nav>
      <div className="mt-auto pt-4 border-t border-gray-700 space-y-2">
        <Link href="/" className="block text-sm text-gray-400 hover:text-white">
          ← View Site
        </Link>
        <button
          onClick={() => signOut({ callbackUrl: "/admin/login" })}
          className="text-sm text-red-400 hover:text-red-300"
        >
          Sign Out
        </button>
      </div>
    </aside>
  );
}
