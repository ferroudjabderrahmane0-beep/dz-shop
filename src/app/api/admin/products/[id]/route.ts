import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { requireAdminApi } from "@/lib/auth";
import { productSchema } from "@/lib/validators";
import { getDbErrorStatus, slugify } from "@/lib/format";

export async function GET(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi();
  if (auth.error) return auth.error;

  const { id } = await context.params;
  const product = await prisma.product.findUnique({
    where: { id },
    include: {
      category: true,
      images: { orderBy: [{ isPrimary: "desc" }, { sortOrder: "asc" }] },
      sizes: { orderBy: { label: "asc" } },
      colors: true,
    },
  });

  if (!product) {
    return NextResponse.json({ error: "Product not found." }, { status: 404 });
  }
  return NextResponse.json({ product });
}

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi();
  if (auth.error) return auth.error;

  try {
    const { id } = await context.params;
    const body = await req.json();

    // Quick toggle support (publish/hide, availability, featured, stock)
    if (
      typeof body === "object" &&
      body !== null &&
      !("nameFr" in body) &&
      !("sku" in body)
    ) {
      const quickData: Record<string, unknown> = {};
      if (typeof body.isActive === "boolean") quickData.isActive = body.isActive;
      if (typeof body.isAvailable === "boolean")
        quickData.isAvailable = body.isAvailable;
      if (typeof body.isFeatured === "boolean")
        quickData.isFeatured = body.isFeatured;
      if (typeof body.isNewArrival === "boolean")
        quickData.isNewArrival = body.isNewArrival;
      if (typeof body.stock === "number" && body.stock >= 0) {
        quickData.stock = Math.floor(body.stock);
      }

      if (Object.keys(quickData).length === 0) {
        return NextResponse.json(
          { error: "No valid update fields provided." },
          { status: 400 }
        );
      }

      const product = await prisma.product.update({
        where: { id },
        data: quickData,
      });
      return NextResponse.json({ product });
    }

    const parsed = productSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid product data." },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const slug = slugify(d.slug || `${d.nameFr}-${d.sku}`);

    const product = await prisma.$transaction(async (tx) => {
      await tx.productImage.deleteMany({ where: { productId: id } });
      await tx.productSize.deleteMany({ where: { productId: id } });
      await tx.productColor.deleteMany({ where: { productId: id } });

      return tx.product.update({
        where: { id },
        data: {
          sku: d.sku,
          slug: slug || undefined,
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
            create: d.sizes.map((s) => ({ label: s.label, stock: s.stock })),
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
    });

    return NextResponse.json({ product });
  } catch (err) {
    const { status, message } = getDbErrorStatus(err);
    return NextResponse.json({ error: message }, { status });
  }
}

export async function DELETE(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi();
  if (auth.error) return auth.error;

  try {
    const { id } = await context.params;
    await prisma.product.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch (err) {
    const { status, message } = getDbErrorStatus(err);
    return NextResponse.json({ error: message }, { status });
  }
}
