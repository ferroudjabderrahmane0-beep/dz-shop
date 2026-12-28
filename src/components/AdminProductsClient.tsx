"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Eye, EyeOff, Pencil, Plus, Search, Star, Trash2 } from "lucide-react";
import { formatDzd } from "@/lib/format";
import { adminDictionary } from "@/lib/admin-i18n";
import type { Locale } from "@/lib/i18n";

type ProductRow = {
  id: string;
  sku: string;
  slug: string;
  nameFr: string;
  nameAr: string;
  priceDzd: number;
  stock: number;
  isAvailable: boolean;
  isActive: boolean;
  isFeatured: boolean;
  category: { nameFr: string; nameAr: string };
  images: { url: string; isPrimary: boolean }[];
};

export function AdminProductsClient({ locale }: { locale: Locale }) {
  const t = adminDictionary[locale].products;
  const isAr = locale === "ar";

  const [products, setProducts] = useState<ProductRow[]>([]);
  const [q, setQ] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function load(search = "") {
    setLoading(true);
    try {
      const res = await fetch(
        `/api/admin/products${search ? `?q=${encodeURIComponent(search)}` : ""}`
      );
      const data = await res.json();
      setProducts(data.products || []);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function toggleField(
    id: string,
    field: "isActive" | "isAvailable" | "isFeatured",
    current: boolean
  ) {
    setError(null);
    const res = await fetch(`/api/admin/products/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ [field]: !current }),
    });
    if (!res.ok) {
      setError(t.updateError);
      return;
    }
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, [field]: !current } : p))
    );
  }

  async function handleDelete(id: string) {
    if (!confirm(t.confirmDelete)) return;
    setError(null);
    const res = await fetch(`/api/admin/products/${id}`, { method: "DELETE" });
    if (!res.ok) {
      setError(t.deleteError);
      return;
    }
    setProducts((prev) => prev.filter((p) => p.id !== id));
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            load(q);
          }}
          className="flex items-center gap-2 flex-1 max-w-md"
        >
          <div className="relative flex-1">
            <Search className="h-4 w-4 text-ink-400 absolute start-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={t.searchPlaceholder}
              className="w-full rounded-xl border border-ink-200 dark:border-ink-700 bg-white dark:bg-[#141413] ps-9 pe-3 py-2 text-sm"
            />
          </div>
          <button
            type="submit"
            className="rounded-xl border border-ink-200 dark:border-ink-700 bg-white dark:bg-[#141413] px-4 py-2 text-sm font-medium hover:border-brand-500"
          >
            {t.search}
          </button>
        </form>

        <Link
          href="/admin/products/new"
          className="inline-flex items-center gap-2 rounded-xl bg-ink-900 dark:bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white hover:opacity-90"
        >
          <Plus className="h-4 w-4" />
          {t.addProduct}
        </Link>
      </div>

      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 dark:bg-rose-950/40 px-4 py-2.5 text-xs text-rose-700 dark:text-rose-300">
          {error}
        </div>
      )}

      <div className="rounded-2xl border border-ink-200 dark:border-ink-800 bg-white dark:bg-[#141413] overflow-hidden">
        {loading ? (
          <div className="p-10 text-center text-sm text-ink-500">{t.loading}</div>
        ) : products.length === 0 ? (
          <div className="p-12 text-center">
            <p className="text-sm text-ink-500 mb-4">{t.empty}</p>
            <Link
              href="/admin/products/new"
              className="inline-flex items-center gap-2 rounded-xl bg-ink-900 dark:bg-brand-600 px-4 py-2 text-sm font-semibold text-white"
            >
              <Plus className="h-4 w-4" />
              {t.createFirst}
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-start text-sm">
              <thead className="bg-ink-50 dark:bg-ink-900/60 text-xs uppercase text-ink-500">
                <tr>
                  <th className="px-5 py-3">{t.colProduct}</th>
                  <th className="px-5 py-3">{t.colCategory}</th>
                  <th className="px-5 py-3">{t.colPrice}</th>
                  <th className="px-5 py-3">{t.colStock}</th>
                  <th className="px-5 py-3">{t.colAvailability}</th>
                  <th className="px-5 py-3">{t.colStatus}</th>
                  <th className="px-5 py-3 text-end">{t.colActions}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink-200 dark:divide-ink-800">
                {products.map((p) => {
                  const thumb =
                    p.images.find((i) => i.isPrimary)?.url || p.images[0]?.url;
                  return (
                    <tr key={p.id}>
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-3">
                          {thumb ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={thumb}
                              alt={isAr ? p.nameAr : p.nameFr}
                              className="h-11 w-11 rounded-lg object-cover border border-ink-200 dark:border-ink-700"
                            />
                          ) : (
                            <div className="h-11 w-11 rounded-lg bg-ink-100 dark:bg-ink-800" />
                          )}
                          <div>
                            <p className="font-semibold text-ink-900 dark:text-white">
                              {isAr ? p.nameAr : p.nameFr}
                            </p>
                            <p className="text-[11px] font-mono text-ink-500">
                              {p.sku}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-3 text-ink-600 dark:text-ink-300">
                        {isAr ? p.category.nameAr : p.category.nameFr}
                      </td>
                      <td className="px-5 py-3 font-medium">
                        {formatDzd(p.priceDzd, locale)}
                      </td>
                      <td className="px-5 py-3">{p.stock}</td>
                      <td className="px-5 py-3">
                        <button
                          type="button"
                          onClick={() =>
                            toggleField(p.id, "isAvailable", p.isAvailable)
                          }
                          className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                            p.isAvailable
                              ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
                              : "bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300"
                          }`}
                        >
                          {p.isAvailable ? t.available : t.unavailable}
                        </button>
                      </td>
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() =>
                              toggleField(p.id, "isActive", p.isActive)
                            }
                            className={`rounded-lg border p-1.5 ${
                              p.isActive
                                ? "border-emerald-300 text-emerald-600"
                                : "border-ink-200 dark:border-ink-700 text-ink-400"
                            }`}
                          >
                            {p.isActive ? (
                              <Eye className="h-3.5 w-3.5" />
                            ) : (
                              <EyeOff className="h-3.5 w-3.5" />
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              toggleField(p.id, "isFeatured", p.isFeatured)
                            }
                            className={`rounded-lg border p-1.5 ${
                              p.isFeatured
                                ? "border-amber-300 text-amber-500"
                                : "border-ink-200 dark:border-ink-700 text-ink-400"
                            }`}
                          >
                            <Star className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                      <td className="px-5 py-3 text-end">
                        <div className="inline-flex items-center gap-2">
                          <Link
                            href={`/admin/products/${p.id}`}
                            className="rounded-lg border border-ink-200 dark:border-ink-700 p-1.5 hover:border-brand-500"
                          >
                            <Pencil className="h-3.5 w-3.5" />
                          </Link>
                          <button
                            type="button"
                            onClick={() => handleDelete(p.id)}
                            className="rounded-lg border border-ink-200 dark:border-ink-700 p-1.5 text-rose-600 hover:border-rose-500"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
