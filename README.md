# The Regal – Luxury Boutique Stays

Modern Next.js recreation of https://theregalstays.com with a full admin panel for content management.

## Tech Stack

- **Next.js 15** (App Router) + React 19 + TypeScript
- **Tailwind CSS** (teal primary color matching the live site)
- **Prisma** + **SQLite** (zero-config local development)
- **NextAuth.js** (credentials auth for `/admin`)
- **Nodemailer** (optional contact form emails)

> To switch to **PostgreSQL** later, change `provider` in `prisma/schema.prisma` to `postgresql` and set `DATABASE_URL` accordingly.

## Features

### Public Site
- Home, Gallery, Contact pages matching the teal luxury design
- Rooms listing + individual room pages
- SEO metadata (title, description, keywords) per page and room
- Contact form (saves to DB + optional email)
- WhatsApp floating button
- Responsive layout

### Admin Panel (`/admin`)
- Login with email/password
- Dashboard overview
- **Rooms** CRUD (title, description, amenities, price, images, booking URL, SEO fields)
- **Gallery** – add/remove images by URL
- **Pages** – edit hero text + SEO for Home / Gallery / Contact
- **Settings** – contact info, booking URL, default SEO

## Quick Start (Local)

### 1. Prerequisites
- Node.js 18+ (recommended 20+)
- npm

### 2. Install & Setup

```bash
cd regal-stays
npm install
```

### 3. Environment

Copy the example env (already present as `.env` for convenience):

```bash
# Already created – review/edit if needed
cat .env
```

Default admin credentials:
- **Email:** `admin@theregalstays.com`
- **Password:** `admin123`

### 4. Database

```bash
npx prisma db push
npm run db:seed
```

### 5. Run

```bash
npm run dev
```

Open:
- Public site: http://localhost:3000
- Admin: http://localhost:3000/admin/login

## Useful Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run db:push` | Sync Prisma schema to DB |
| `npm run db:seed` | Seed admin user + sample content |
| `npm run db:studio` | Open Prisma Studio (DB GUI) |

## Switching to PostgreSQL

1. Install Postgres locally or use Neon / Supabase / Railway.
2. Update `prisma/schema.prisma`:

```prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}
```

3. Set in `.env`:

```
DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/DATABASE?sslmode=require"
```

4. Run:

```bash
npx prisma db push
npm run db:seed
```

## Contact Form Email (Optional)

Add SMTP credentials to `.env`:

```
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your@gmail.com
SMTP_PASS=your-app-password
SMTP_FROM=noreply@theregalstays.com
CONTACT_TO=theregalgoa@gmail.com
```

If SMTP is not configured, messages are still saved in the database (viewable via Prisma Studio or future admin UI).

## Project Structure

```
regal-stays/
├── prisma/
│   ├── schema.prisma
│   └── seed.ts
├── src/
│   ├── app/
│   │   ├── page.tsx              # Home
│   │   ├── gallery/
│   │   ├── contact/
│   │   ├── rooms/[slug]/
│   │   ├── admin/                # Admin panel
│   │   └── api/
│   ├── components/
│   │   ├── layout/
│   │   ├── admin/
│   │   └── ...
│   └── lib/
│       ├── prisma.ts
│       ├── auth.ts
│       └── utils.ts
├── public/
├── .env
└── README.md
```

## Notes

- Images currently use Unsplash placeholders or URLs you provide in admin. You can later add file upload (to `/public/uploads` or S3/Cloudinary).
- The original WordPress theme ZIP provided was an older generic theme; the public design follows the live teal header & layout from theregalstays.com screenshots.
- Change `NEXTAUTH_SECRET` and admin password before deploying to production.

## Support

After running locally, explore the admin panel to update content. All public pages pull from the database, so changes appear immediately.
