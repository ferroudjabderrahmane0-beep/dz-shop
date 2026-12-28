import { notFound, redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { getServerLocale } from "@/lib/locale-server";
import { adminDictionary } from "@/lib/admin-i18n";
import { AdminShell } from "@/components/AdminShell";
import { ProductFormClient } from "@/components/ProductFormClient";

export const dynamic = "force-dynamic";

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const admin = await getAdminSession();
  if (!admin) redirect("/admin/login");
  const locale = await getServerLocale();
  const t = adminDictionary[locale].productForm;

  const { id } = await params;
  const [product, categories] = await Promise.all([
    prisma.product.findUnique({
      where: { id },
      include: {
        images: { orderBy: [{ isPrimary: "desc" }, { sortOrder: "asc" }] },
        sizes: { orderBy: { label: "asc" } },
        colors: true,
      },
    }),
    prisma.category.findMany({
      orderBy: [{ sortOrder: "asc" }, { nameFr: "asc" }],
      select: { id: true, nameFr: true, nameAr: true },
    }),
  ]);

  if (!product) notFound();

  return (
    <AdminShell locale={locale} adminName={admin.name} adminEmail={admin.email}>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-ink-950 dark:text-white">
          {t.editTitle}: {locale === "ar" ? product.nameAr : product.nameFr}
        </h1>
        <p className="text-sm text-ink-500 mt-0.5">SKU: {product.sku}</p>
      </div>
      <ProductFormClient locale={locale} categories={categories} initialProduct={product} />
    </AdminShell>
  );
}
