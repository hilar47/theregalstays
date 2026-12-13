import Link from "next/link";
import Image from "next/image";

interface FooterProps {
  settings: Record<string, string>;
}

export function Footer({ settings }: FooterProps) {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <Image
            src="/logo.png"
            alt="The Regal"
            width={160}
            height={45}
            className="h-10 w-auto mb-4 opacity-90"
          />
          <p className="text-sm leading-relaxed">
            Luxury Boutique Stays in Majorda, South Goa. Experience serenity, comfort and the beauty of South Goa.
          </p>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-3">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/" className="hover:text-primary-400">Home</Link></li>
            <li><Link href="/gallery" className="hover:text-primary-400">Gallery</Link></li>
            <li><Link href="/contact" className="hover:text-primary-400">Contact Us</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-3">Contact</h4>
          <ul className="space-y-2 text-sm">
            <li>{settings.address}</li>
            <li>
              <a href={`tel:${settings.phone1}`} className="hover:text-primary-400">
                {settings.phone1}
              </a>
            </li>
            <li>
              <a href={`mailto:${settings.email}`} className="hover:text-primary-400">
                {settings.email}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-gray-800 py-4 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} The Regal Luxury Boutique Stays. All rights reserved.
      </div>
    </footer>
  );
}
