import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { requireAdminApi } from "@/lib/auth";
import { categorySchema } from "@/lib/validators";
import { getDbErrorStatus, slugify } from "@/lib/format";

export async function GET() {
  const auth = await requireAdminApi();
  if (auth.error) return auth.error;

  const categories = await prisma.category.findMany({
    orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
    include: { _count: { select: { products: true } } },
  });

  return NextResponse.json({ categories });
}

export async function POST(req: Request) {
  const auth = await requireAdminApi();
  if (auth.error) return auth.error;

  try {
    const body = await req.json();
    const parsed = categorySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid category data." },
        { status: 400 }
      );
    }

    const baseSlug = slugify(parsed.data.slug || parsed.data.nameFr) || `cat-${Date.now()}`;
    const category = await prisma.category.create({
      data: {
        slug: baseSlug,
        nameAr: parsed.data.nameAr,
        nameFr: parsed.data.nameFr,
        descAr: parsed.data.descAr || null,
        descFr: parsed.data.descFr || null,
        imageUrl: parsed.data.imageUrl || null,
        isActive: parsed.data.isActive ?? true,
        sortOrder: parsed.data.sortOrder ?? 0,
      },
    });

    return NextResponse.json({ category }, { status: 201 });
  } catch (err) {
    const { status, message } = getDbErrorStatus(err);
    return NextResponse.json({ error: message }, { status });
  }
}
