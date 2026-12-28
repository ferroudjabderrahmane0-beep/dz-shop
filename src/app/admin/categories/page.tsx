import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { getServerLocale } from "@/lib/locale-server";
import { adminDictionary } from "@/lib/admin-i18n";
import { AdminShell } from "@/components/AdminShell";
import { CategoriesClient } from "@/components/CategoriesClient";

export const dynamic = "force-dynamic";

export default async function AdminCategoriesPage() {
  const admin = await getAdminSession();
  if (!admin) redirect("/admin/login");
  const locale = await getServerLocale();
  const t = adminDictionary[locale].categories;

  return (
    <AdminShell locale={locale} adminName={admin.name} adminEmail={admin.email}>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-ink-950 dark:text-white">
          {t.pageTitle}
        </h1>
        <p className="text-sm text-ink-500 mt-0.5">{t.pageSubtitle}</p>
      </div>
      <CategoriesClient locale={locale} />
    </AdminShell>
  );
}
