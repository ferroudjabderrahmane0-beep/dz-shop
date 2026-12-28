import { NextResponse } from "next/server";
import { prisma, getStoreSettings } from "@/lib/db";
import { requireAdminApi } from "@/lib/auth";

export async function GET() {
  const auth = await requireAdminApi();
  if (auth.error) return auth.error;

  try {
    const settings = await getStoreSettings();
    const [
      totalProducts,
      availableProducts,
      unavailableProducts,
      totalCategories,
      allProducts,
    ] = await Promise.all([
      prisma.product.count(),
      prisma.product.count({ where: { isAvailable: true, isActive: true } }),
      prisma.product.count({
        where: { OR: [{ isAvailable: false }, { stock: 0 }] },
      }),
      prisma.category.count(),
      prisma.product.findMany({
        select: {
          id: true,
          sku: true,
          nameFr: true,
          nameAr: true,
          stock: true,
          lowStockThreshold: true,
          isAvailable: true,
          isActive: true,
          priceDzd: true,
        },
        orderBy: { stock: "asc" },
        take: 100,
      }),
    ]);

    const lowStockProducts = allProducts.filter(
      (p) => p.stock <= Math.max(p.lowStockThreshold, settings.lowStockThreshold)
    );

    return NextResponse.json({
      stats: {
        totalProducts,
        availableProducts,
        unavailableProducts,
        totalCategories,
        lowStockCount: lowStockProducts.length,
      },
      lowStockProducts: lowStockProducts.slice(0, 12),
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to load dashboard overview." },
      { status: 500 }
    );
  }
}
