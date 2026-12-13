import { prisma } from "@/lib/prisma";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const page = await prisma.page.findUnique({ where: { slug: "gallery" } });
  return {
    title: page?.metaTitle || "Gallery",
    description: page?.metaDescription || undefined,
    keywords: page?.metaKeywords?.split(","),
  };
}

export default async function GalleryPage() {
  const page = await prisma.page.findUnique({ where: { slug: "gallery" } });
  const images = await prisma.galleryImage.findMany({
    where: { isPublished: true },
    orderBy: { sortOrder: "asc" },
  });

  let content: any = {};
  try {
    content = page?.content ? JSON.parse(page.content) : {};
  } catch {}

  return (
    <>
      <section className="relative h-[40vh] min-h-[280px] flex items-center justify-center text-white">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('/images/the-regal-property-majorda-goa.jpg')",
          }}
          role="img"
          aria-label="The Regal property in Majorda, South Goa"
        />
        <div className="absolute inset-0 hero-overlay" />
        <div className="relative z-10 text-center px-4">
          <h1 className="font-serif text-4xl md:text-5xl mb-2">{page?.heroTitle || "Gallery"}</h1>
          <p className="text-lg opacity-90">{page?.heroSubtitle || "Spend your holiday luxuriously"}</p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          {(content.sectionTitle || content.sectionText) && (
            <div className="max-w-3xl mx-auto text-center mb-12">
              {content.sectionTitle && (
                <h2 className="font-serif text-3xl mb-4">{content.sectionTitle}</h2>
              )}
              {content.sectionText && (
                <p className="text-gray-600 leading-relaxed">{content.sectionText}</p>
              )}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {images.map((img) => (
              <div key={img.id} className="aspect-[4/3] bg-gray-100 overflow-hidden relative group">
                <div
                  className="absolute inset-0 bg-cover bg-center transition group-hover:scale-105"
                  style={{ backgroundImage: `url('${img.imageUrl}')` }}
                />
                {img.title && (
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                    <p className="text-white text-sm">{img.title}</p>
                  </div>
                )}
              </div>
            ))}
            {images.length === 0 && (
              <>
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="aspect-[4/3] bg-gray-200 flex items-center justify-center text-gray-400 text-sm">
                    Gallery image {i}
                    <br />
                    (Add via Admin)
                  </div>
                ))}
              </>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
