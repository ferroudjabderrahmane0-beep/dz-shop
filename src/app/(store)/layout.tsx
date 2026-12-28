import { getStoreSettings } from "@/lib/db";
import { getServerLocale } from "@/lib/locale-server";
import { dictionary } from "@/lib/i18n";
import { StoreHeader } from "@/components/StoreHeader";
import { StoreFooter } from "@/components/StoreFooter";

export const dynamic = "force-dynamic";

export default async function StoreLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [locale, settings] = await Promise.all([
    getServerLocale(),
    getStoreSettings(),
  ]);
  const t = dictionary[locale];
  const storeName = locale === "ar" ? settings.storeNameAr : settings.storeNameFr;

  return (
    <div className="flex min-h-screen flex-col">
      <StoreHeader
        locale={locale}
        t={t}
        storeName={storeName}
        logoUrl={settings.logoUrl}
      />
      <main className="flex-1">{children}</main>
      <StoreFooter locale={locale} t={t} settings={settings} />
    </div>
  );
}
