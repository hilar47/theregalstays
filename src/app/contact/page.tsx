import { prisma } from "@/lib/prisma";
import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";

export async function generateMetadata(): Promise<Metadata> {
  const page = await prisma.page.findUnique({ where: { slug: "contact" } });
  return {
    title: page?.metaTitle || "Contact Us",
    description: page?.metaDescription || undefined,
    keywords: page?.metaKeywords?.split(","),
  };
}

export default async function ContactPage() {
  const page = await prisma.page.findUnique({ where: { slug: "contact" } });
  const settings = await prisma.setting.findMany({ where: { group: "contact" } });
  const settingsMap = Object.fromEntries(settings.map((s) => [s.key, s.value]));

  return (
    <>
      <section className="relative h-[40vh] min-h-[280px] flex items-center justify-center text-white">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('/images/the-regal-balcony-palm-view-majorda-goa.jpg')",
          }}
          role="img"
          aria-label="Balcony palm view at The Regal Majorda Goa"
        />
        <div className="absolute inset-0 hero-overlay" />
        <div className="relative z-10 text-center px-4">
          <h1 className="font-serif text-4xl md:text-5xl mb-2">{page?.heroTitle || "Contact Us"}</h1>
          <p className="text-lg opacity-90">{page?.heroSubtitle || "We would love to hear from you"}</p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-5xl mx-auto px-4 grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="font-serif text-2xl mb-6">Get in Touch</h2>
            <div className="space-y-4 text-gray-700">
              <p>
                <strong className="block text-gray-900">Address</strong>
                {settingsMap.address || "Near Musson Ground, Godinho Vaddo, Majorda, Salcete, South Goa"}
              </p>
              <p>
                <strong className="block text-gray-900">Phone</strong>
                <a href={`tel:${settingsMap.phone1}`} className="text-primary-700 hover:underline">
                  {settingsMap.phone1}
                </a>
                {settingsMap.phone2 && (
                  <>
                    <br />
                    <a href={`tel:${settingsMap.phone2}`} className="text-primary-700 hover:underline">
                      {settingsMap.phone2}
                    </a>
                  </>
                )}
              </p>
              <p>
                <strong className="block text-gray-900">Email</strong>
                <a href={`mailto:${settingsMap.email}`} className="text-primary-700 hover:underline">
                  {settingsMap.email}
                </a>
              </p>
            </div>
          </div>
          <div>
            <h2 className="font-serif text-2xl mb-6">Send a Message</h2>
            <ContactForm />
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="pb-16">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="font-serif text-2xl mb-6 text-center">Find Us</h2>
          <div className="w-full overflow-hidden rounded-xl shadow-md border border-gray-100 aspect-[16/9] md:aspect-[21/9]">
            <iframe
              title="The Regal Luxury Boutique Stays – Majorda, South Goa"
              src="https://www.google.com/maps/embed?pb=!1m16!1m12!1m3!1d1924.0499056601268!2d73.90926587416332!3d15.316809988352245!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!2m1!1sNear%20Musson%20Ground%2C%20Godinho%20Vaddo%2C%20Majorda%2C%20Salcete%2C%20South%20Goa!5e0!3m2!1sen!2sae!4v1705898961689!5m2!1sen!2sae"
              className="w-full h-full border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
}
