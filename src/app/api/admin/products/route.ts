import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { requireAdminApi } from "@/lib/auth";
import { productSchema } from "@/lib/validators";
import { getDbErrorStatus, slugify } from "@/lib/format";

export async function GET(req: Request) {
  const auth = await requireAdminApi();
  if (auth.error) return auth.error;

  const { searchParams } = new URL(req.url);
  const q = searchParams.get("q")?.trim() || "";
  const categoryId = searchParams.get("categoryId")?.trim() || "";

  const where: Record<string, unknown> = {};
  if (categoryId) where.categoryId = categoryId;
  if (q) {
    where.OR = [
      { nameFr: { contains: q } },
      { nameAr: { contains: q } },
      { sku: { contains: q } },
    ];
  }

  const products = await prisma.product.findMany({
    where,
    orderBy: { createdAt: "desc" },
    include: {
      category: { select: { id: true, nameFr: true, nameAr: true } },
      images: { orderBy: [{ isPrimary: "desc" }, { sortOrder: "asc" }] },
      sizes: true,
      colors: true,
    },
  });

  return NextResponse.json({ products });
}

export async function POST(req: Request) {
  const auth = await requireAdminApi();
  if (auth.error) return auth.error;

  try {
    const body = await req.json();
    const parsed = productSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid product data." },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const slug =
      slugify(d.slug || `${d.nameFr}-${d.sku}`) || `product-${Date.now()}`;

    const product = await prisma.product.create({
      data: {
        sku: d.sku,
        slug,
        nameAr: d.nameAr,
        nameFr: d.nameFr,
        descAr: d.descAr,
        descFr: d.descFr,
        priceDzd: d.priceDzd,
        compareAtDzd: d.compareAtDzd ?? null,
        stock: d.stock,
        isAvailable: d.isAvailable ?? true,
        lowStockThreshold: d.lowStockThreshold ?? 5,
        isActive: d.isActive ?? true,
        isFeatured: d.isFeatured ?? false,
        isNewArrival: d.isNewArrival ?? false,
        categoryId: d.categoryId,
        images: {
          create: d.images.map((img, idx) => ({
            url: img.url,
            altText: img.altText || d.nameFr,
            isPrimary: img.isPrimary || idx === 0,
            sortOrder: img.sortOrder ?? idx,
          })),
        },
        sizes: {
          create: d.sizes.map((s) => ({
            label: s.label,
            stock: s.stock,
          })),
        },
        colors: {
          create: d.colors.map((c) => ({
            nameAr: c.nameAr,
            nameFr: c.nameFr,
            hexCode: c.hexCode,
            stock: c.stock,
          })),
        },
      },
      include: {
        category: true,
        images: true,
        sizes: true,
        colors: true,
      },
    });

    return NextResponse.json({ product }, { status: 201 });
  } catch (err) {
    const { status, message } = getDbErrorStatus(err);
    return NextResponse.json({ error: message }, { status });
  }
}
