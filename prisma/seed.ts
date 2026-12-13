import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const hashed = await bcrypt.hash(process.env.ADMIN_PASSWORD || "admin123", 10);

  // Admin user
  await prisma.user.upsert({
    where: { email: process.env.ADMIN_EMAIL || "admin@theregalstays.com" },
    update: {
      password: hashed,
      name: "Admin",
    },
    create: {
      email: process.env.ADMIN_EMAIL || "admin@theregalstays.com",
      password: hashed,
      name: "Admin",
    },
  });

  // ========== SETTINGS ==========
  const settings = [
    { key: "site_name", value: "The Regal", label: "Site Name", group: "general" },
    { key: "tagline", value: "Luxury Boutique Stays", label: "Tagline", group: "general" },
    { key: "phone1", value: "+91 9922512134", label: "Phone 1", group: "contact" },
    { key: "phone2", value: "+91 7773906826", label: "Phone 2", group: "contact" },
    { key: "email", value: "theregalgoa@gmail.com", label: "Email", group: "contact" },
    { key: "address", value: "Near Musson Ground, Godinho Vaddo, Majorda, Salcete, South Goa", label: "Address", group: "contact" },
    { key: "booking_url", value: "https://asiatech.in/booking_engine/index3?token=NzYwOQ==", label: "Booking URL", group: "general" },
    { key: "whatsapp", value: "919922512134", label: "WhatsApp Number", group: "contact" },
    { key: "meta_title_default", value: "Luxury Boutique Stay in Majorda, South Goa | The Regal", label: "Default Meta Title", group: "seo" },
    { key: "meta_description_default", value: "Nestled in peaceful Majorda, South Goa. Luxury boutique stays with private balconies, free WiFi, and proximity to Majorda & Utorda beaches.", label: "Default Meta Description", group: "seo" },
    { key: "meta_keywords_default", value: "luxury stay goa, boutique hotel majorda, south goa accommodation, the regal goa", label: "Default Meta Keywords", group: "seo" },
  ];

  for (const s of settings) {
    await prisma.setting.upsert({
      where: { key: s.key },
      update: {
        value: s.value,
        label: s.label,
        group: s.group,
      },
      create: s,
    });
  }

  // ========== HOME PAGE ==========
  await prisma.page.upsert({
    where: { slug: "home" },
    update: {
      title: "Home",
      heroTitle: "Luxury Boutique Stays",
      heroSubtitle: "Get the comfort of South Goa through our Luxury Boutique Stays",
      content: JSON.stringify({
        whoWeAreTitle: "Sunrise and sunset right from your bed.",
        whoWeAreText:
          'Nestled amidst beautiful serenity in a peaceful village of Majorda in South Goa, just a leisurely walk away from the white sands of the iconic Majorda beach as well as Utorda beach, lies "The Regal" luxury Boutique Stays specially crafted for the travellers to unwind and enjoy a delightful vacation in Goa.',
        amenitiesIntro: "We provide the best and most attractive amenities out there to offer:",
        whyChooseTitle: "Because vacations are for relaxation.",
      }),
      metaTitle: "Luxury Boutique Stay in Majorda, South Goa | The Regal",
      metaDescription:
        "Experience luxury boutique stays in Majorda, South Goa. Private balconies, free WiFi, AC, Smart TV. Close to Majorda & Utorda beaches.",
      metaKeywords: "the regal goa, luxury boutique stay majorda, south goa hotel, boutique rooms goa",
      isPublished: true,
    },
    create: {
      slug: "home",
      title: "Home",
      heroTitle: "Luxury Boutique Stays",
      heroSubtitle: "Get the comfort of South Goa through our Luxury Boutique Stays",
      content: JSON.stringify({
        whoWeAreTitle: "Sunrise and sunset right from your bed.",
        whoWeAreText:
          'Nestled amidst beautiful serenity in a peaceful village of Majorda in South Goa, just a leisurely walk away from the white sands of the iconic Majorda beach as well as Utorda beach, lies "The Regal" luxury Boutique Stays specially crafted for the travellers to unwind and enjoy a delightful vacation in Goa.',
        amenitiesIntro: "We provide the best and most attractive amenities out there to offer:",
        whyChooseTitle: "Because vacations are for relaxation.",
      }),
      metaTitle: "Luxury Boutique Stay in Majorda, South Goa | The Regal",
      metaDescription:
        "Experience luxury boutique stays in Majorda, South Goa. Private balconies, free WiFi, AC, Smart TV. Close to Majorda & Utorda beaches.",
      metaKeywords: "the regal goa, luxury boutique stay majorda, south goa hotel, boutique rooms goa",
      isPublished: true,
    },
  });

  // ========== GALLERY PAGE ==========
  await prisma.page.upsert({
    where: { slug: "gallery" },
    update: {
      title: "Gallery",
      heroTitle: "Gallery",
      heroSubtitle: "Spend your holiday luxuriously",
      content: JSON.stringify({
        sectionTitle: "Serenity and Calmness",
        sectionText:
          "The comfort and the luxurious room ambience provided by the spacious and cosy self-contained boutique rooms along with the verdant greenery shrouding and birds chirping in the vicinity is truly incomparable. Conveniently located, we are only a 30-minute drive from the Goa International Airport and a quick 5-minute ride from Majorda Railway Station.",
      }),
      metaTitle: "Gallery | The Regal Luxury Boutique Stays",
      metaDescription: "Explore photos of our luxury boutique rooms and property in Majorda, South Goa.",
      isPublished: true,
    },
    create: {
      slug: "gallery",
      title: "Gallery",
      heroTitle: "Gallery",
      heroSubtitle: "Spend your holiday luxuriously",
      content: JSON.stringify({
        sectionTitle: "Serenity and Calmness",
        sectionText:
          "The comfort and the luxurious room ambience provided by the spacious and cosy self-contained boutique rooms along with the verdant greenery shrouding and birds chirping in the vicinity is truly incomparable. Conveniently located, we are only a 30-minute drive from the Goa International Airport and a quick 5-minute ride from Majorda Railway Station.",
      }),
      metaTitle: "Gallery | The Regal Luxury Boutique Stays",
      metaDescription: "Explore photos of our luxury boutique rooms and property in Majorda, South Goa.",
      isPublished: true,
    },
  });

  // ========== CONTACT PAGE ==========
  await prisma.page.upsert({
    where: { slug: "contact" },
    update: {
      title: "Contact Us",
      heroTitle: "Contact Us",
      heroSubtitle: "We would love to hear from you",
      content: "{}",
      metaTitle: "Contact Us | The Regal Luxury Boutique Stays",
      metaDescription: "Get in touch with The Regal in Majorda, South Goa. Call or email us for bookings and inquiries.",
      isPublished: true,
    },
    create: {
      slug: "contact",
      title: "Contact Us",
      heroTitle: "Contact Us",
      heroSubtitle: "We would love to hear from you",
      content: "{}",
      metaTitle: "Contact Us | The Regal Luxury Boutique Stays",
      metaDescription: "Get in touch with The Regal in Majorda, South Goa. Call or email us for bookings and inquiries.",
      isPublished: true,
    },
  });

  // ========== ROOMS ==========
  const roomAmenities = [
    "Air Conditioner",
    "TV",
    "Table-Chair",
    "Mineral water bottle",
    "Tea/Coffee maker",
    "Private Bathroom",
    "Free Toiletries",
  ];

  await prisma.room.upsert({
    where: { slug: "executive-room-without-balcony" },
    update: {
      title: "Executive Room without Balcony",
      shortDesc: "Comfortable executive room with modern amenities (without balcony)",
      description:
        "Executive Room without Balcony. Ideal for a comfortable stay with air conditioning, TV, tea/coffee maker, private bathroom and free toiletries. Max Adults – 4 | Max Child – 1.",
      amenities: JSON.stringify(roomAmenities),
      price: 4500,
      currency: "INR",
      images: JSON.stringify([]),
      coverImage: "/images/the-regal-deluxe-room-majorda-goa.jpg",
      bookingUrl: "https://asiatech.in/booking_engine/index3?token=NzYwOQ==",
      capacity: 4,
      isFeatured: true,
      isPublished: true,
      sortOrder: 1,
      metaTitle: "Executive Room without Balcony | The Regal Majorda",
      metaDescription:
        "Book our Executive Room without Balcony at The Regal Luxury Boutique Stays in Majorda, South Goa. From ₹4500/night. Max 4 adults.",
    },
    create: {
      slug: "executive-room-without-balcony",
      title: "Executive Room without Balcony",
      shortDesc: "Comfortable executive room with modern amenities (without balcony)",
      description:
        "Executive Room without Balcony. Ideal for a comfortable stay with air conditioning, TV, tea/coffee maker, private bathroom and free toiletries. Max Adults – 4 | Max Child – 1.",
      amenities: JSON.stringify(roomAmenities),
      price: 4500,
      currency: "INR",
      images: JSON.stringify([]),
      coverImage: "/images/the-regal-deluxe-room-majorda-goa.jpg",
      bookingUrl: "https://asiatech.in/booking_engine/index3?token=NzYwOQ==",
      capacity: 4,
      isFeatured: true,
      isPublished: true,
      sortOrder: 1,
      metaTitle: "Executive Room without Balcony | The Regal Majorda",
      metaDescription:
        "Book our Executive Room without Balcony at The Regal Luxury Boutique Stays in Majorda, South Goa. From ₹4500/night. Max 4 adults.",
    },
  });

  await prisma.room.upsert({
    where: { slug: "deluxe-room-with-balcony" },
    update: {
      title: "Deluxe Room with Balcony",
      shortDesc: "Spacious deluxe room with private balcony and modern amenities",
      description:
        "Deluxe Room with Balcony. Enjoy a private balcony along with air conditioning, TV, tea/coffee maker, private bathroom and free toiletries. Max Adults – 4 | Max Child – 1.",
      amenities: JSON.stringify(roomAmenities),
      price: 5000,
      currency: "INR",
      images: JSON.stringify([]),
      coverImage: "/images/the-regal-deluxe-room-majorda-goa.jpg",
      bookingUrl: "https://asiatech.in/booking_engine/index3?token=NzYwOQ==",
      capacity: 4,
      isFeatured: true,
      isPublished: true,
      sortOrder: 2,
      metaTitle: "Deluxe Room with Balcony | The Regal Majorda",
      metaDescription:
        "Book our Deluxe Room with Balcony at The Regal Luxury Boutique Stays in Majorda, South Goa. From ₹5000/night. Max 4 adults.",
    },
    create: {
      slug: "deluxe-room-with-balcony",
      title: "Deluxe Room with Balcony",
      shortDesc: "Spacious deluxe room with private balcony and modern amenities",
      description:
        "Deluxe Room with Balcony. Enjoy a private balcony along with air conditioning, TV, tea/coffee maker, private bathroom and free toiletries. Max Adults – 4 | Max Child – 1.",
      amenities: JSON.stringify(roomAmenities),
      price: 5000,
      currency: "INR",
      images: JSON.stringify([]),
      coverImage: "/images/the-regal-deluxe-room-majorda-goa.jpg",
      bookingUrl: "https://asiatech.in/booking_engine/index3?token=NzYwOQ==",
      capacity: 4,
      isFeatured: true,
      isPublished: true,
      sortOrder: 2,
      metaTitle: "Deluxe Room with Balcony | The Regal Majorda",
      metaDescription:
        "Book our Deluxe Room with Balcony at The Regal Luxury Boutique Stays in Majorda, South Goa. From ₹5000/night. Max 4 adults.",
    },
  });

  // Unpublish any older sample rooms that are no longer needed
  await prisma.room.updateMany({
    where: {
      slug: { notIn: ["executive-room-without-balcony", "deluxe-room-with-balcony"] },
    },
    data: { isPublished: false },
  });

  // ========== GALLERY IMAGES ==========
  const galleryImages = [
    {
      title: "Property Exterior",
      alt: "The Regal boutique stays exterior with parking in Majorda, South Goa",
      imageUrl: "/images/the-regal-boutique-stays-exterior-majorda-goa.jpg",
      category: "exterior",
      sortOrder: 1,
    },
    {
      title: "The Property",
      alt: "The Regal luxury boutique stays property among palm trees in Majorda",
      imageUrl: "/images/the-regal-property-majorda-goa.jpg",
      category: "exterior",
      sortOrder: 2,
    },
    {
      title: "Reception Lobby",
      alt: "The Regal reception lobby and welcome desk in Majorda, Goa",
      imageUrl: "/images/the-regal-reception-lobby-majorda-goa.jpg",
      category: "interior",
      sortOrder: 3,
    },
    {
      title: "Deluxe Room",
      alt: "Spacious deluxe room with blue headboard at The Regal Majorda Goa",
      imageUrl: "/images/the-regal-deluxe-room-majorda-goa.jpg",
      category: "rooms",
      sortOrder: 4,
    },
    {
      title: "Balcony Palm View",
      alt: "View of palm trees and greenery from The Regal balcony in Majorda",
      imageUrl: "/images/the-regal-balcony-palm-view-majorda-goa.jpg",
      category: "views",
      sortOrder: 5,
    },
  ];

  // Clear existing gallery images then insert fresh set (idempotent seed)
  await prisma.galleryImage.deleteMany({});
  await prisma.galleryImage.createMany({
    data: galleryImages.map((img) => ({
      ...img,
      isPublished: true,
    })),
  });

  console.log("✅ Seed completed successfully – all data updated");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
