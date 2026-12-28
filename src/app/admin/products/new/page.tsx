import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { getServerLocale } from "@/lib/locale-server";
import { adminDictionary } from "@/lib/admin-i18n";
import { AdminShell } from "@/components/AdminShell";
import { ProductFormClient } from "@/components/ProductFormClient";

export const dynamic = "force-dynamic";

export default async function NewProductPage() {
  const admin = await getAdminSession();
  if (!admin) redirect("/admin/login");
  const locale = await getServerLocale();
  const t = adminDictionary[locale].productForm;

  const categories = await prisma.category.findMany({
    orderBy: [{ sortOrder: "asc" }, { nameFr: "asc" }],
    select: { id: true, nameFr: true, nameAr: true },
  });

  return (
    <AdminShell locale={locale} adminName={admin.name} adminEmail={admin.email}>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-ink-950 dark:text-white">
          {t.newTitle}
        </h1>
        <p className="text-sm text-ink-500 mt-0.5">{t.newSubtitle}</p>
      </div>
      <ProductFormClient locale={locale} categories={categories} />
    </AdminShell>
  );
}
