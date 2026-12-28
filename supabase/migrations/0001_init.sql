-- =============================================================================
-- Algerian Clothing Catalog Website — Production PostgreSQL / Supabase SQL
-- Migration: 0001_init.sql
-- No customer accounts, cart, or checkout tables.
-- Includes Row Level Security (RLS) policies protecting admin tables.
-- =============================================================================

CREATE TYPE "AdminRole" AS ENUM ('SUPER_ADMIN', 'ADMIN');

CREATE TABLE "User" (
  "id" TEXT PRIMARY KEY,
  "email" TEXT NOT NULL UNIQUE,
  "name" TEXT NOT NULL,
  "passwordHash" TEXT NOT NULL,
  "role" "AdminRole" NOT NULL DEFAULT 'ADMIN',
  "isActive" BOOLEAN NOT NULL DEFAULT TRUE,
  "createdAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE "AdminSession" (
  "id" TEXT PRIMARY KEY,
  "tokenHash" TEXT NOT NULL UNIQUE,
  "userId" TEXT NOT NULL REFERENCES "User"("id") ON DELETE CASCADE,
  "expiresAt" TIMESTAMPTZ NOT NULL,
  "ipAddress" TEXT,
  "userAgent" TEXT,
  "createdAt" TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX "AdminSession_userId_idx" ON "AdminSession"("userId");
CREATE INDEX "AdminSession_expiresAt_idx" ON "AdminSession"("expiresAt");

CREATE TABLE "Category" (
  "id" TEXT PRIMARY KEY,
  "slug" TEXT NOT NULL UNIQUE,
  "nameAr" TEXT NOT NULL,
  "nameFr" TEXT NOT NULL,
  "descAr" TEXT,
  "descFr" TEXT,
  "imageUrl" TEXT,
  "isActive" BOOLEAN NOT NULL DEFAULT TRUE,
  "sortOrder" INTEGER NOT NULL DEFAULT 0,
  "createdAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX "Category_active_sort_idx" ON "Category"("isActive", "sortOrder");

CREATE TABLE "Product" (
  "id" TEXT PRIMARY KEY,
  "sku" TEXT NOT NULL UNIQUE,
  "slug" TEXT NOT NULL UNIQUE,
  "nameAr" TEXT NOT NULL,
  "nameFr" TEXT NOT NULL,
  "descAr" TEXT NOT NULL,
  "descFr" TEXT NOT NULL,
  "priceDzd" INTEGER NOT NULL CHECK ("priceDzd" >= 0),
  "compareAtDzd" INTEGER CHECK ("compareAtDzd" IS NULL OR "compareAtDzd" >= 0),
  "stock" INTEGER NOT NULL DEFAULT 0 CHECK ("stock" >= 0),
  "isAvailable" BOOLEAN NOT NULL DEFAULT TRUE,
  "lowStockThreshold" INTEGER NOT NULL DEFAULT 5,
  "isActive" BOOLEAN NOT NULL DEFAULT TRUE,
  "isFeatured" BOOLEAN NOT NULL DEFAULT FALSE,
  "isNewArrival" BOOLEAN NOT NULL DEFAULT TRUE,
  "categoryId" TEXT NOT NULL REFERENCES "Category"("id"),
  "createdAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX "Product_categoryId_idx" ON "Product"("categoryId");
CREATE INDEX "Product_active_created_idx" ON "Product"("isActive", "createdAt" DESC);
CREATE INDEX "Product_featured_idx" ON "Product"("isFeatured");
CREATE INDEX "Product_new_idx" ON "Product"("isNewArrival");
CREATE INDEX "Product_available_idx" ON "Product"("isAvailable");

CREATE TABLE "ProductImage" (
  "id" TEXT PRIMARY KEY,
  "productId" TEXT NOT NULL REFERENCES "Product"("id") ON DELETE CASCADE,
  "url" TEXT NOT NULL,
  "altText" TEXT,
  "isPrimary" BOOLEAN NOT NULL DEFAULT FALSE,
  "sortOrder" INTEGER NOT NULL DEFAULT 0,
  "createdAt" TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX "ProductImage_product_sort_idx" ON "ProductImage"("productId", "sortOrder");

CREATE TABLE "ProductSize" (
  "id" TEXT PRIMARY KEY,
  "productId" TEXT NOT NULL REFERENCES "Product"("id") ON DELETE CASCADE,
  "label" TEXT NOT NULL,
  "stock" INTEGER NOT NULL DEFAULT 0 CHECK ("stock" >= 0),
  UNIQUE ("productId", "label")
);

CREATE TABLE "ProductColor" (
  "id" TEXT PRIMARY KEY,
  "productId" TEXT NOT NULL REFERENCES "Product"("id") ON DELETE CASCADE,
  "nameAr" TEXT NOT NULL,
  "nameFr" TEXT NOT NULL,
  "hexCode" TEXT NOT NULL DEFAULT '#1c1c1a',
  "stock" INTEGER NOT NULL DEFAULT 0 CHECK ("stock" >= 0)
);

CREATE TABLE "StoreSettings" (
  "id" INTEGER PRIMARY KEY DEFAULT 1 CHECK ("id" = 1),
  "storeNameAr" TEXT NOT NULL DEFAULT 'دار الأناقة الجزائرية',
  "storeNameFr" TEXT NOT NULL DEFAULT 'Maison Élégance DZ',
  "taglineAr" TEXT NOT NULL DEFAULT 'تشكيلة ملابس عصرية في الجزائر — اطلب مباشرة عبر واتساب',
  "taglineFr" TEXT NOT NULL DEFAULT 'Collection mode contemporaine en Algérie — Commandez via WhatsApp',
  "logoUrl" TEXT,
  "whatsappNumber" TEXT NOT NULL DEFAULT '213550000000',
  "contactPhone" TEXT NOT NULL DEFAULT '+213 550 00 00 00',
  "contactEmail" TEXT NOT NULL DEFAULT 'contact@example.dz',
  "addressAr" TEXT NOT NULL DEFAULT 'الجزائر العاصمة، الجزائر',
  "addressFr" TEXT NOT NULL DEFAULT 'Alger, Algérie',
  "instagramUrl" TEXT,
  "facebookUrl" TEXT,
  "tiktokUrl" TEXT,
  "lowStockThreshold" INTEGER NOT NULL DEFAULT 5,
  "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- =============================================================================
-- Row Level Security (RLS)
-- =============================================================================
ALTER TABLE "User" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "AdminSession" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Category" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Product" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "ProductImage" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "ProductSize" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "ProductColor" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "StoreSettings" ENABLE ROW LEVEL SECURITY;

-- Public read-only catalog access
CREATE POLICY "Public can view active categories" ON "Category" FOR SELECT USING ("isActive" = TRUE);
CREATE POLICY "Public can view published products" ON "Product" FOR SELECT USING ("isActive" = TRUE);
CREATE POLICY "Public can view product images" ON "ProductImage" FOR SELECT USING (TRUE);
CREATE POLICY "Public can view product sizes" ON "ProductSize" FOR SELECT USING (TRUE);
CREATE POLICY "Public can view product colors" ON "ProductColor" FOR SELECT USING (TRUE);
CREATE POLICY "Public can view store settings" ON "StoreSettings" FOR SELECT USING (TRUE);
