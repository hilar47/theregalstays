import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const room = await prisma.room.findUnique({ where: { slug } });
  if (!room) return {};
  return {
    title: room.metaTitle || room.title,
    description: room.metaDescription || room.shortDesc || undefined,
    keywords: room.metaKeywords?.split(","),
  };
}

export default async function RoomPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const room = await prisma.room.findUnique({ where: { slug, isPublished: true } });
  if (!room) notFound();

  let amenities: string[] = [];
  try {
    amenities = typeof room.amenities === "string" ? JSON.parse(room.amenities) : room.amenities || [];
  } catch {}

  return (
    <>
      <section className="relative h-[45vh] min-h-[300px] flex items-end text-white">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('${room.coverImage || "/images/the-regal-deluxe-room-majorda-goa.jpg"}')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-black/20" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 pb-10 w-full">
          <h1 className="font-serif text-4xl md:text-5xl mb-2">{room.title}</h1>
          {room.price && (
            <p className="text-xl">From ₹{room.price.toLocaleString("en-IN")} / night</p>
          )}
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-4xl mx-auto px-4">
          <p className="text-gray-700 leading-relaxed mb-8">{room.description}</p>
          {amenities.length > 0 && (
            <div className="mb-8">
              <h2 className="font-serif text-2xl mb-4">Amenities</h2>
              <ul className="grid sm:grid-cols-2 gap-2">
                {amenities.map((a) => (
                  <li key={a} className="flex items-center gap-2 text-sm">
                    <Check className="w-4 h-4 text-primary-600" /> {a}
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div className="flex gap-4">
            {room.bookingUrl && (
              <a
                href={room.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-primary-600 text-white px-8 py-3 text-sm font-medium hover:bg-primary-700"
              >
                Book Now
              </a>
            )}
            <Link href="/contact" className="border border-primary-600 text-primary-700 px-8 py-3 text-sm font-medium hover:bg-primary-50">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
