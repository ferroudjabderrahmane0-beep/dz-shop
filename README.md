# Algerian Clothing Catalog & WhatsApp Store

A complete, production-ready **bilingual (Arabic RTL / French LTR)** clothing catalog website tailored for the Algerian market, featuring a **separate secured Admin Dashboard (`/admin`)**, **persistent product database**, **multi-image uploads**, **DZD pricing**, and **direct WhatsApp product inquiry links**.

> **Important design rule:** There are **no customer accounts**, **no shopping cart**, **no online payments**, and **no internal checkout system**. Customers browse freely and tap **Contact on WhatsApp**, which automatically opens WhatsApp with the product name, product ID/SKU, price (DZD), selected size, and selected color.

---

## Features

### Public Customer Catalog
- **Editorial Home Page** (`/`): Hero banner, categories grid, featured products, new arrivals, and full catalog preview.
- **Catalog / Shop Page** (`/shop`): Search by name/description/SKU, filter by category, size, color, min/max price (DZD), and sort by newest or price.
- **Product Detail Page** (`/products/[slug]`): Multi-image gallery, bilingual descriptions, availability status, size & color selectors, and a pre-filled **WhatsApp contact button**.
- **Info Pages**: `/contact`, `/about`, `/delivery`, `/returns`, `/privacy`, `/terms`.
- **Arabic (RTL) & French (LTR)** language switcher persisted via cookie (zero flash on SSR).
- **Light & Dark theme** toggle.
- **SEO ready**: Dynamic `generateMetadata`, `/robots.txt` (blocking `/admin` and `/api/`), and live `/sitemap.xml`.

### Separate Admin Dashboard (`/admin`)
- Completely separate layout, sidebar navigation, and security boundary.
- **No public registration** — only store admins created via CLI can sign in.
- **Secure Authentication**: `scrypt` password hashing with per-user random salt, timing-safe comparison, HTTP-only signed session cookies backed by a database `AdminSession` table (instant server-side revocation on logout), and rate-limited login endpoint.
- **Dashboard Overview** (`/admin`): Total products, available products, unavailable/0-stock products, total categories, and low-stock alerts table.
- **Product Library** (`/admin/products`): Add, edit, delete, search, quick-toggle publish/hide, available/unavailable, and featured status.
- **Multi-Image Upload** (`/api/admin/upload`): Validates MIME type **and file magic bytes** (JPEG/PNG/WebP, max 5 MB), renames files to UUIDs, saves locally in `./public/uploads/` or automatically uploads to **Supabase Storage** when configured.
- **Category Management** (`/admin/categories`): Create, edit, delete bilingual categories.
- **Store Settings** (`/admin/settings`): Store name (AR/FR), logo upload, configurable **WhatsApp business number**, phone, email, address, social links, and low-stock threshold.

---

## Free-Tier Stack Verification (Checked Dec 2026)

| Service | Free Tier Limits | Important Notes |
|---|---|---|
| **Supabase** (PostgreSQL + Storage) | **$0/mo** — 500 MB DB, 1 GB file storage (max 50 MB/file), 5 GB egress + 5 GB cached egress, 50K MAUs. | Commercial use allowed. Free projects pause after **7 days of inactivity** (restorable up to 1 year) and do not include automatic backups (run periodic `pg_dump`). |
| **Vercel Hobby** (Hosting) | **$0/mo** — 100 GB data transfer, 1M function invocations, 1M CDN requests. | **Non-commercial use only** on Hobby (Pro starts at $20/mo). For commercial hosting on a $0–low budget, consider Cloudflare, Render, Railway, or a self-hosted VPS with Docker. |

---

## 1. Local Installation & Development

Prerequisites: **Node.js 20+** (tested on Node 24).

1. **Install dependencies:**
   ```bash
   npm install
   ```
   *(On Windows PowerShell if scripts are blocked, run `npm.cmd install`.)*

2. **Create your `.env` file:**
   Rename `env.example.txt` to `.env` and fill in a strong `SESSION_SECRET`:
   ```bash
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   ```

3. **Initialize the local SQLite database & Prisma client:**
   ```bash
   npx prisma generate
   npx prisma db push
   ```

4. **Create your initial Admin account (no hardcoded passwords):**
   ```powershell
   # Windows PowerShell
   $env:ADMIN_EMAIL="admin@yourstore.dz"
   $env:ADMIN_PASSWORD="YourStrongPassword123!"
   $env:ADMIN_NAME="Store Owner"
   npm run admin:create
   ```

5. **Run the development server:**
   ```bash
   npm run dev
   ```
   - Public catalog: `http://localhost:3000`
   - Admin dashboard: `http://localhost:3000/admin`

---

## 2. WhatsApp Configuration

Log in to `/admin/settings` and set your **WhatsApp Business Number** (e.g., `213550123456` or `0550123456`). It is automatically sanitized to the `wa.me` format and immediately used on every product page and contact page.

---

## 3. Production Database (PostgreSQL / Supabase)

1. Create a free project on Supabase.
2. Run the SQL migration file `supabase/migrations/0001_init.sql` in the Supabase **SQL Editor**. It creates all tables, indexes, and **Row Level Security (RLS)** policies protecting admin tables.
3. Copy `prisma/schema.postgres.prisma` over `prisma/schema.prisma` (or pass `--schema=prisma/schema.postgres.prisma`).
4. Set `DATABASE_URL` and `DIRECT_URL` in your hosting environment variables to your Supabase PostgreSQL connection strings.
5. Run `npx prisma generate` and `npm run admin:create` against the production database.

---

## 4. Production Image Storage (Supabase Storage)

1. In Supabase Dashboard → **Storage**, create a **public bucket** named `product-images` (or match `SUPABASE_STORAGE_BUCKET`).
2. Add these **server-only** environment variables to your host (never prefix with `NEXT_PUBLIC_`):
   - `SUPABASE_URL`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `SUPABASE_STORAGE_BUCKET`
3. When both `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` are set, `/api/admin/upload` automatically uploads validated images directly to Supabase Storage instead of local disk.

---

## 5. Automated Testing

With the server running (`npm run dev` or `npm run start`):

```powershell
$env:TEST_ADMIN_EMAIL="admin@yourstore.dz"
$env:TEST_ADMIN_PASSWORD="YourStrongPassword123!"
npm run test:e2e
```

This verifies:
- All public pages & SEO routes (`/`, `/shop`, `/contact`, `/about`, `/delivery`, `/returns`, `/privacy`, `/terms`, `/robots.txt`, `/sitemap.xml`) return HTTP 200
- Unauthenticated `/api/admin/*` routes return HTTP 401
- Arabic RTL layout rendering (`dir="rtl"`)
- Admin login, category creation, product creation, public catalog search reflecting changes immediately, cleanup deletion, and server-side session revocation on logout.

---

## 6. Production Build & Verification

```bash
npm run build
npm run start
```
