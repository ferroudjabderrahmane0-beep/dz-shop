import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().trim().email("Valid email is required").max(160),
  password: z.string().min(6, "Password is required").max(128),
});

export const categorySchema = z.object({
  nameAr: z.string().trim().min(2).max(120),
  nameFr: z.string().trim().min(2).max(120),
  slug: z.string().trim().min(2).max(120).optional(),
  descAr: z.string().trim().max(500).optional().nullable(),
  descFr: z.string().trim().max(500).optional().nullable(),
  imageUrl: z.string().trim().max(500).optional().nullable(),
  isActive: z.boolean().optional().default(true),
  sortOrder: z.number().int().min(0).max(9999).optional().default(0),
});

export const productSizeSchema = z.object({
  label: z.string().trim().min(1).max(30),
  stock: z.number().int().min(0).max(100000).default(0),
});

export const productColorSchema = z.object({
  nameAr: z.string().trim().min(1).max(60),
  nameFr: z.string().trim().min(1).max(60),
  hexCode: z
    .string()
    .trim()
    .regex(/^#[0-9a-fA-F]{6}$/, "Valid hex color required")
    .default("#1c1c1a"),
  stock: z.number().int().min(0).max(100000).default(0),
});

export const productImageSchema = z.object({
  url: z
    .string()
    .trim()
    .min(1)
    .max(500)
    .refine(
      (val) =>
        val.startsWith("/uploads/") ||
        val.startsWith("https://") ||
        val.startsWith("http://"),
      "Image URL must be a valid local upload or http(s) URL"
    ),
  altText: z.string().trim().max(200).optional().nullable(),
  isPrimary: z.boolean().optional().default(false),
  sortOrder: z.number().int().min(0).max(100).optional().default(0),
});

export const productSchema = z.object({
  sku: z.string().trim().min(2).max(64),
  slug: z.string().trim().min(2).max(160).optional(),
  nameAr: z.string().trim().min(2).max(200),
  nameFr: z.string().trim().min(2).max(200),
  descAr: z.string().trim().min(5).max(5000),
  descFr: z.string().trim().min(5).max(5000),
  priceDzd: z.number().int().min(50).max(5000000),
  compareAtDzd: z.number().int().min(50).max(5000000).optional().nullable(),
  stock: z.number().int().min(0).max(100000).default(0),
  isAvailable: z.boolean().optional().default(true),
  lowStockThreshold: z.number().int().min(0).max(1000).default(5),
  isActive: z.boolean().optional().default(true),
  isFeatured: z.boolean().optional().default(false),
  isNewArrival: z.boolean().optional().default(false),
  categoryId: z.string().trim().min(1),
  sizes: z.array(productSizeSchema).max(30).default([]),
  colors: z.array(productColorSchema).max(30).default([]),
  images: z.array(productImageSchema).max(15).default([]),
});

export const storeSettingsSchema = z.object({
  storeNameAr: z.string().trim().min(2).max(120),
  storeNameFr: z.string().trim().min(2).max(120),
  taglineAr: z.string().trim().max(240).optional().default(""),
  taglineFr: z.string().trim().max(240).optional().default(""),
  logoUrl: z.string().trim().max(500).optional().nullable(),
  whatsappNumber: z.string().trim().min(8).max(20),
  contactPhone: z.string().trim().min(6).max(30),
  contactEmail: z.string().trim().email().max(160),
  addressAr: z.string().trim().max(300).default(""),
  addressFr: z.string().trim().max(300).default(""),
  instagramUrl: z.string().trim().max(300).optional().nullable(),
  facebookUrl: z.string().trim().max(300).optional().nullable(),
  tiktokUrl: z.string().trim().max(300).optional().nullable(),
  lowStockThreshold: z.number().int().min(0).max(500),
});
