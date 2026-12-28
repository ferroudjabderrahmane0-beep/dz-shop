import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const q = searchParams.get("q")?.trim() || "";
    const category = searchParams.get("category")?.trim() || "";
    const size = searchParams.get("size")?.trim() || "";
    const color = searchParams.get("color")?.trim() || "";
    const minPrice = Number(searchParams.get("minPrice") || 0);
    const maxPrice = Number(searchParams.get("maxPrice") || 0);
    const sort = searchParams.get("sort") || "newest";
    const featured = searchParams.get("featured") === "1";
    const newArrival = searchParams.get("new") === "1";

    const where: Record<string, unknown> = {
      isActive: true,
    };

    if (featured) where.isFeatured = true;
    if (newArrival) where.isNewArrival = true;

    if (category) {
      where.category = { slug: category, isActive: true };
    }

    if (q) {
      where.OR = [
        { nameFr: { contains: q } },
        { nameAr: { contains: q } },
        { descFr: { contains: q } },
        { descAr: { contains: q } },
        { sku: { contains: q } },
      ];
    }

    if (minPrice > 0 || maxPrice > 0) {
      const priceFilter: Record<string, number> = {};
      if (minPrice > 0 && Number.isFinite(minPrice)) priceFilter.gte = Math.floor(minPrice);
      if (maxPrice > 0 && Number.isFinite(maxPrice)) priceFilter.lte = Math.floor(maxPrice);
      where.priceDzd = priceFilter;
    }

    if (size) {
      where.sizes = { some: { label: size } };
    }

    if (color) {
      where.colors = {
        some: {
          OR: [{ nameFr: color }, { nameAr: color }, { hexCode: color }],
        },
      };
    }

    const orderBy =
      sort === "price_asc"
        ? { priceDzd: "asc" as const }
        : sort === "price_desc"
        ? { priceDzd: "desc" as const }
        : { createdAt: "desc" as const };

    const products = await prisma.product.findMany({
      where,
      orderBy,
      include: {
        category: { select: { id: true, slug: true, nameAr: true, nameFr: true } },
        images: { orderBy: [{ isPrimary: "desc" }, { sortOrder: "asc" }] },
        sizes: { orderBy: { label: "asc" } },
        colors: true,
      },
    });

    return NextResponse.json({ products });
  } catch {
    return NextResponse.json(
      { error: "Failed to load catalog products." },
      { status: 500 }
    );
  }
}
