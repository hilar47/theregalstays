import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { Providers } from "@/components/Providers";
import { prisma } from "@/lib/prisma";

export async function generateMetadata(): Promise<Metadata> {
  try {
    const settings = await prisma.setting.findMany({
      where: { group: "seo" },
    });
    const map = Object.fromEntries(settings.map((s) => [s.key, s.value]));

    return {
      title: {
        default: map.meta_title_default || "The Regal | Luxury Boutique Stays",
        template: "%s | The Regal",
      },
      description: map.meta_description_default || "Luxury boutique stays in Majorda, South Goa",
      keywords: map.meta_keywords_default?.split(","),
    };
  } catch {
    return {
      title: "The Regal | Luxury Boutique Stays",
      description: "Luxury boutique stays in Majorda, South Goa",
    };
  }
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  let settingsMap: Record<string, string> = {};
  try {
    const settings = await prisma.setting.findMany();
    settingsMap = Object.fromEntries(settings.map((s) => [s.key, s.value]));
  } catch {
    // DB not ready yet
  }

  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-white text-gray-900 antialiased">
        <Providers>
          <Header settings={settingsMap} />
          <main className="flex-1">{children}</main>
          <Footer settings={settingsMap} />
          <WhatsAppButton number={settingsMap.whatsapp || "919922512134"} />
        </Providers>
      </body>
    </html>
  );
}
