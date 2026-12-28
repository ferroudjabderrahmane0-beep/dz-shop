import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { getStoreSettings } from "@/lib/db";
import { getServerLocale } from "@/lib/locale-server";
import { adminDictionary } from "@/lib/admin-i18n";
import { AdminShell } from "@/components/AdminShell";
import { SettingsClient } from "@/components/SettingsClient";

export const dynamic = "force-dynamic";

export default async function AdminSettingsPage() {
  const admin = await getAdminSession();
  if (!admin) redirect("/admin/login");
  const [locale, settings] = await Promise.all([
    getServerLocale(),
    getStoreSettings(),
  ]);
  const t = adminDictionary[locale].settings;

  return (
    <AdminShell locale={locale} adminName={admin.name} adminEmail={admin.email}>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-ink-950 dark:text-white">
          {t.pageTitle}
        </h1>
        <p className="text-sm text-ink-500 mt-0.5">{t.pageSubtitle}</p>
      </div>
      <SettingsClient locale={locale} initial={settings} />
    </AdminShell>
  );
}
