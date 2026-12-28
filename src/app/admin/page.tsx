import Link from "next/link";
import { redirect } from "next/navigation";
import { AlertTriangle, CheckCircle2, FolderTree, Package, Plus, XCircle } from "lucide-react";
import { getAdminSession } from "@/lib/auth";
import { prisma, getStoreSettings } from "@/lib/db";
import { getServerLocale } from "@/lib/locale-server";
import { adminDictionary } from "@/lib/admin-i18n";
import { AdminShell } from "@/components/AdminShell";
import { formatDzd } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function AdminOverviewPage() {
  const admin = await getAdminSession();
  if (!admin) redirect("/admin/login");

  const [locale, settings] = await Promise.all([
    getServerLocale(),
    getStoreSettings(),
  ]);
  const t = adminDictionary[locale].overview;

  const [
    totalProducts,
    availableProducts,
    unavailableProducts,
    totalCategories,
    allProducts,
  ] = await Promise.all([
    prisma.product.count(),
    prisma.product.count({ where: { isAvailable: true, isActive: true } }),
    prisma.product.count({ where: { OR: [{ isAvailable: false }, { stock: 0 }] } }),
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
        priceDzd: true,
      },
      orderBy: { stock: "asc" },
      take: 100,
    }),
  ]);

  const lowStock = allProducts.filter(
    (p) => p.stock <= Math.max(p.lowStockThreshold, settings.lowStockThreshold)
  );

  const cards = [
    { label: t.totalProducts, value: totalProducts, icon: Package, color: "text-ink-900 dark:text-white" },
    { label: t.available, value: availableProducts, icon: CheckCircle2, color: "text-emerald-600 dark:text-emerald-400" },
    { label: t.unavailable, value: unavailableProducts, icon: XCircle, color: "text-rose-600 dark:text-rose-400" },
    { label: t.categories, value: totalCategories, icon: FolderTree, color: "text-brand-600 dark:text-brand-400" },
    { label: t.lowStockAlerts, value: lowStock.length, icon: AlertTriangle, color: "text-amber-600 dark:text-amber-400" },
  ];

  return (
    <AdminShell locale={locale} adminName={admin.name} adminEmail={admin.email}>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-ink-950 dark:text-white">
            {t.title}
          </h1>
          <p className="text-sm text-ink-500 mt-0.5">{t.subtitle}</p>
        </div>
        <Link
          href="/admin/products/new"
          className="inline-flex items-center gap-2 rounded-xl bg-ink-900 dark:bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white hover:opacity-90"
        >
          <Plus className="h-4 w-4" />
          {t.addProduct}
        </Link>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-5 mb-10">
        {cards.map((c) => {
          const Icon = c.icon;
          return (
            <div
              key={c.label}
              className="rounded-2xl border border-ink-200 dark:border-ink-800 bg-white dark:bg-[#141413] p-5"
            >
              <div className="flex items-center justify-between mb-3">
                <Icon className={`h-5 w-5 ${c.color}`} />
              </div>
              <p className="text-2xl font-bold text-ink-950 dark:text-white">
                {c.value}
              </p>
              <p className="mt-1 text-xs text-ink-500">{c.label}</p>
            </div>
          );
        })}
      </div>

      {/* Low Stock Table */}
      <div className="rounded-2xl border border-ink-200 dark:border-ink-800 bg-white dark:bg-[#141413] overflow-hidden">
        <div className="flex items-center justify-between border-b border-ink-200 dark:border-ink-800 px-6 py-4">
          <h2 className="text-base font-semibold">{t.lowStockTitle}</h2>
          <Link
            href="/admin/products"
            className="text-xs font-medium text-brand-600 hover:underline"
          >
            {t.manageAll}
          </Link>
        </div>

        {lowStock.length === 0 ? (
          <div className="p-8 text-center text-sm text-ink-500">
            {t.allHealthy}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-start text-sm">
              <thead className="bg-ink-50 dark:bg-ink-900/60 text-xs uppercase text-ink-500">
                <tr>
                  <th className="px-6 py-3">{t.sku}</th>
                  <th className="px-6 py-3">{t.product}</th>
                  <th className="px-6 py-3">{t.price}</th>
                  <th className="px-6 py-3">{t.stock}</th>
                  <th className="px-6 py-3 text-end">{t.action}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink-200 dark:divide-ink-800">
                {lowStock.slice(0, 12).map((p) => (
                  <tr key={p.id}>
                    <td className="px-6 py-3 font-mono text-xs text-ink-500">
                      {p.sku}
                    </td>
                    <td className="px-6 py-3 font-medium">
                      {locale === "ar" ? p.nameAr : p.nameFr}
                    </td>
                    <td className="px-6 py-3">{formatDzd(p.priceDzd, locale)}</td>
                    <td className="px-6 py-3">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                          p.stock === 0
                            ? "bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300"
                            : "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300"
                        }`}
                      >
                        {p.stock}
                      </span>
                    </td>
                    <td className="px-6 py-3 text-end">
                      <Link
                        href={`/admin/products/${p.id}`}
                        className="text-xs font-semibold text-brand-600 hover:underline"
                      >
                        {t.edit}
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </AdminShell>
  );
}
