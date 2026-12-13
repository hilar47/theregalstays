import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { HeroSlider } from "@/components/HeroSlider";
import {
  Wifi,
  Snowflake,
  ShowerHead,
  Coffee,
  Tv,
  User,
  Droplets,
  Sun,
  ParkingCircle,
  Wind,
  Shirt,
  Eye,
  Check,
} from "lucide-react";

export default async function HomePage() {
  const page = await prisma.page.findUnique({ where: { slug: "home" } });
  const rooms = await prisma.room.findMany({
    where: { isPublished: true },
    orderBy: { sortOrder: "asc" },
  });
  const settings = await prisma.setting.findMany();
  const settingsMap = Object.fromEntries(settings.map((s) => [s.key, s.value]));

  let content: any = {};
  try {
    content = page?.content ? JSON.parse(page.content) : {};
  } catch {}

  const amenities = [
    { icon: Wifi, label: "Free Wi-Fi" },
    { icon: Snowflake, label: "Air-conditioning" },
    { icon: ShowerHead, label: "Bathroom Amenities" },
    { icon: Coffee, label: "Coffee/Tea facilities with kettle" },
    { icon: Tv, label: "Smart TV" },
    { icon: User, label: "Private Balcony in most rooms" },
    { icon: Droplets, label: "Bottled Water" },
    { icon: Sun, label: "Solar Hot water" },
    { icon: ParkingCircle, label: "Parking available" },
    { icon: Wind, label: "Hair-dryer on request" },
    { icon: Shirt, label: "Iron & Ironing Board on request" },
    { icon: Eye, label: "CCTV monitored" },
  ];

  const heroSlides = [
    {
      src: "/images/the-regal-boutique-stays-exterior-majorda-goa.jpg",
      alt: "The Regal Luxury Boutique Stays exterior in Majorda, South Goa",
    },
    {
      src: "/images/the-regal-property-majorda-goa.jpg",
      alt: "The Regal property surrounded by palm trees in Majorda, Goa",
    },
    {
      src: "/images/the-regal-balcony-palm-view-majorda-goa.jpg",
      alt: "Balcony view with palm trees at The Regal Majorda Goa",
    },
  ];

  return (
    <>
      {/* Hero slider with Ken Burns zoom animation */}
      <HeroSlider slides={heroSlides}>
        <p className="text-sm tracking-[0.3em] uppercase mb-3 opacity-90">
          Welcome to Regal
        </p>
        <h1 className="font-serif text-4xl md:text-6xl font-medium mb-4">
          {page?.heroTitle || "Luxury Boutique Stays"}
        </h1>
        <p className="text-lg md:text-xl opacity-90 mb-8">
          {page?.heroSubtitle ||
            "Get the comfort of South Goa through our Luxury Boutique Stays"}
        </p>
        <a
          href={settingsMap.booking_url || "#"}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-primary hover:bg-primary-600 text-white px-8 py-3 text-sm font-medium transition"
        >
          Book Now →
        </a>
      </HeroSlider>

      {/* Who We Are */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-10 items-center">
          <div className="relative aspect-[4/3] bg-gray-100 overflow-hidden rounded-lg shadow-md">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage:
                  "url('/images/the-regal-reception-lobby-majorda-goa.jpg')",
              }}
              role="img"
              aria-label="The Regal reception lobby in Majorda, South Goa"
            />
          </div>
          <div className="bg-white p-8 md:p-10 shadow-lg border-l-4 border-primary">
            <p className="text-primary text-sm font-medium tracking-wider uppercase mb-2">
              Who we are
            </p>
            <h2 className="font-serif text-3xl md:text-4xl mb-5 text-gray-900">
              {content.whoWeAreTitle || "Sunrise and sunset right from your bed."}
            </h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              {content.whoWeAreText ||
                'Nestled amidst beautiful serenity in a peaceful village of Majorda in South Goa...'}
            </p>
            <ul className="space-y-2">
              {[
                "Free Wi-Fi",
                "Air-conditioning",
                "Private Balcony in most rooms",
                "Smart TV",
                "Parking available",
                "CCTV monitored",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm text-gray-700">
                  <Check className="text-primary w-4 h-4 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Amenities */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="font-serif text-3xl md:text-4xl mb-3">Hotel & Room Amenities</h2>
          <div className="w-12 h-0.5 bg-primary mx-auto mb-4" />
          <p className="text-gray-600 mb-12 max-w-2xl mx-auto">
            {content.amenitiesIntro ||
              "We provide the best and most attractive amenities out there to offer:"}
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-8 gap-y-10">
            {amenities.map(({ icon: Icon, label }) => (
              <div key={label} className="flex flex-col items-center text-center">
                <Icon className="w-10 h-10 text-primary mb-3 stroke-[1.5]" />
                <p className="text-sm text-gray-700 leading-snug">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Rooms */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-primary text-sm font-medium tracking-wider uppercase mb-2">
              Our Rooms
            </p>
            <h2 className="font-serif text-3xl md:text-4xl">Luxury Boutique Rooms</h2>
            <div className="w-12 h-0.5 bg-primary mx-auto mt-4" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {rooms.map((room) => {
              let amenities: string[] = [];
              try {
                amenities =
                  typeof room.amenities === "string"
                    ? JSON.parse(room.amenities)
                    : room.amenities || [];
              } catch {}

              return (
                <article
                  key={room.id}
                  className="group bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100/80 flex flex-col"
                >
                  {/* Image */}
                  <div className="aspect-[16/10] bg-gray-200 relative overflow-hidden">
                    <div
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                      style={{
                        backgroundImage: `url('${
                          room.coverImage ||
                          "/images/the-regal-deluxe-room-majorda-goa.jpg"
                        }')`,
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                    {room.capacity && (
                      <div className="absolute bottom-3 left-3 flex items-center gap-1.5 bg-white/95 backdrop-blur-sm text-gray-800 text-xs font-medium px-3 py-1.5 rounded-full shadow-sm">
                        <User className="w-3.5 h-3.5 text-primary" />
                        Max {room.capacity} Adults · 1 Child
                      </div>
                    )}
                  </div>

                  {/* Body */}
                  <div className="p-6 md:p-7 flex flex-col flex-1">
                    <h3 className="font-serif text-2xl text-gray-900 mb-2 group-hover:text-primary transition-colors">
                      {room.title}
                    </h3>
                    <p className="text-sm text-gray-500 leading-relaxed mb-4 line-clamp-2">
                      {room.shortDesc || room.description}
                    </p>

                    {/* Amenity chips */}
                    {amenities.length > 0 && (
                      <div className="flex flex-wrap gap-2 mb-5">
                        {amenities.slice(0, 5).map((a) => (
                          <span
                            key={a}
                            className="inline-flex items-center text-[11px] tracking-wide uppercase text-gray-600 bg-gray-50 border border-gray-100 px-2.5 py-1 rounded-md"
                          >
                            {a}
                          </span>
                        ))}
                        {amenities.length > 5 && (
                          <span className="inline-flex items-center text-[11px] text-gray-400 px-1">
                            +{amenities.length - 5} more
                          </span>
                        )}
                      </div>
                    )}

                    {/* Pricing */}
                    {room.price && (
                      <div className="mt-auto pt-5 border-t border-gray-100">
                        <div className="flex items-baseline gap-2 mb-3">
                          <span className="text-2xl font-semibold text-primary tracking-tight">
                            ₹{room.price.toLocaleString("en-IN")}
                          </span>
                          <span className="text-sm text-gray-400">/ night</span>
                        </div>
                        <div className="grid grid-cols-2 gap-2 mb-5">
                          <div className="bg-gray-50 rounded-lg px-3 py-2.5 text-center">
                            <p className="text-[10px] uppercase tracking-wider text-gray-400 mb-0.5">
                              Room Only
                            </p>
                            <p className="text-sm font-semibold text-gray-800">
                              ₹{room.price.toLocaleString("en-IN")}
                            </p>
                          </div>
                          <div className="bg-primary-50 rounded-lg px-3 py-2.5 text-center">
                            <p className="text-[10px] uppercase tracking-wider text-primary/70 mb-0.5">
                              With Breakfast
                            </p>
                            <p className="text-sm font-semibold text-primary-700">
                              ₹{(room.price + 500).toLocaleString("en-IN")}
                            </p>
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="flex gap-3">
                          <Link
                            href={`/rooms/${room.slug}`}
                            className="flex-1 text-center text-sm font-medium text-primary border border-primary/30 hover:border-primary hover:bg-primary-50 px-4 py-2.5 rounded-lg transition"
                          >
                            View Details
                          </Link>
                          {room.bookingUrl && (
                            <a
                              href={room.bookingUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex-1 text-center text-sm font-medium bg-primary text-white hover:bg-primary-600 px-4 py-2.5 rounded-lg transition shadow-sm"
                            >
                              Book Now
                            </a>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
            {rooms.length === 0 && (
              <p className="col-span-full text-center text-gray-500">
                No rooms added yet. Add them from the admin panel.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-primary-50">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-primary text-sm font-medium tracking-wider uppercase mb-2">
            Why Choose Us
          </p>
          <h2 className="font-serif text-3xl md:text-4xl mb-12">
            {content.whyChooseTitle || "Because vacations are for relaxation."}
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Parking Available",
                text: "We have ample parking available for all your cars and vehicles.",
              },
              {
                title: "CCTV Monitored",
                text: "Our Luxury Boutique Stays are fully secured with CCTVs to give you that peace of mind.",
              },
              {
                title: "Private Balcony",
                text: "Enjoy the view of South Goa from our luxurious rooms.",
              },
            ].map((item) => (
              <div key={item.title} className="bg-white p-8 shadow-sm">
                <h3 className="font-serif text-xl mb-3">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}


