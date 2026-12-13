"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, Phone, Mail } from "lucide-react";

interface HeaderProps {
  settings: Record<string, string>;
}

export function Header({ settings }: HeaderProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const nav = [
    { href: "/", label: "Home" },
    { href: "/gallery", label: "Gallery" },
    { href: "/contact", label: "Contact Us" },
  ];

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50">
      {/* Top bar */}
      <div className="bg-primary-800 text-white text-sm py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2">
          <p className="text-xs md:text-sm opacity-90">
            {settings.address || "Near Musson Ground, Godinho Vaddo, Majorda, Salcete, South Goa"}
          </p>
          <div className="flex items-center gap-4 text-xs md:text-sm">
            <a href={`tel:${settings.phone1}`} className="flex items-center gap-1 hover:underline">
              <Phone size={14} /> {settings.phone1 || "+91 9922512134"}
            </a>
            <a href={`tel:${settings.phone2}`} className="hidden sm:flex items-center gap-1 hover:underline">
              <Phone size={14} /> {settings.phone2 || "+91 7773906826"}
            </a>
            <a href={`mailto:${settings.email}`} className="flex items-center gap-1 hover:underline">
              <Mail size={14} /> {settings.email || "theregalgoa@gmail.com"}
            </a>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <div className="bg-primary text-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16 md:h-20">
          <Link href="/" className="flex items-center">
            <Image
              src="/logo.png"
              alt="The Regal – Luxury Boutique Stays"
              width={200}
              height={56}
              className="h-10 md:h-14 w-auto"
              priority
            />
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium transition hover:opacity-80 ${
                  isActive(item.href) ? "border-b-2 border-white pb-0.5" : ""
                }`}
              >
                {item.label}
              </Link>
            ))}
            <a
              href={settings.booking_url || "#"}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-white px-5 py-2 text-sm font-medium hover:bg-white hover:text-primary-700 transition"
            >
              Book Now
            </a>
          </nav>

          <button
            className="md:hidden p-2"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="md:hidden bg-primary-700 border-t border-primary-500">
            <nav className="flex flex-col px-4 py-3 gap-2">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`py-2 text-sm ${isActive(item.href) ? "font-semibold" : ""}`}
                >
                  {item.label}
                </Link>
              ))}
              <a
                href={settings.booking_url || "#"}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 border border-white text-center py-2 text-sm"
              >
                Book Now
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
