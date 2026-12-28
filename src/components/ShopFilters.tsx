"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import type { Dictionary, Locale } from "@/lib/i18n";

type Props = {
  locale: Locale;
  t: Dictionary;
  categories: { slug: string; nameAr: string; nameFr: string }[];
  sizes: string[];
  colors: { nameFr: string; nameAr: string; hexCode: string }[];
};

export function ShopFilters({ locale, t, categories, sizes, colors }: Props) {
  const router = useRouter();
  const params = useSearchParams();
  const [openMobile, setOpenMobile] = useState(false);

  const [q, setQ] = useState(params.get("q") || "");
  const [category, setCategory] = useState(params.get("category") || "");
  const [size, setSize] = useState(params.get("size") || "");
  const [color, setColor] = useState(params.get("color") || "");
  const [minPrice, setMinPrice] = useState(params.get("minPrice") || "");
  const [maxPrice, setMaxPrice] = useState(params.get("maxPrice") || "");
  const [sort, setSort] = useState(params.get("sort") || "newest");

  function applyFilters(e?: React.FormEvent) {
    if (e) e.preventDefault();
    const next = new URLSearchParams();
    if (q.trim()) next.set("q", q.trim());
    if (category) next.set("category", category);
    if (size) next.set("size", size);
    if (color) next.set("color", color);
    if (minPrice) next.set("minPrice", minPrice);
    if (maxPrice) next.set("maxPrice", maxPrice);
    if (sort && sort !== "newest") next.set("sort", sort);
    router.push(`/shop${next.toString() ? `?${next.toString()}` : ""}`);
    setOpenMobile(false);
  }

  function resetAll() {
    setQ("");
    setCategory("");
    setSize("");
    setColor("");
    setMinPrice("");
    setMaxPrice("");
    setSort("newest");
    router.push("/shop");
    setOpenMobile(false);
  }

  const filterForm = (
    <form onSubmit={applyFilters} className="space-y-5">
      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-ink-500 mb-2">
          {t.nav.search}
        </label>
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={t.nav.searchPlaceholder}
          className="w-full rounded-xl border border-ink-200 dark:border-ink-700 bg-[#faf9f6] dark:bg-ink-900 px-3.5 py-2 text-sm text-ink-900 dark:text-white focus:border-brand-500 focus:outline-none"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-ink-500 mb-2">
          {t.shop.category}
        </label>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full rounded-xl border border-ink-200 dark:border-ink-700 bg-[#faf9f6] dark:bg-ink-900 px-3.5 py-2 text-sm text-ink-900 dark:text-white focus:border-brand-500 focus:outline-none"
        >
          <option value="">{t.shop.allCategories}</option>
          {categories.map((c) => (
            <option key={c.slug} value={c.slug}>
              {locale === "ar" ? c.nameAr : c.nameFr}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-ink-500 mb-2">
          {t.shop.priceRange}
        </label>
        <div className="grid grid-cols-2 gap-2">
          <input
            type="number"
            min={0}
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            placeholder={t.shop.minPrice}
            className="w-full rounded-xl border border-ink-200 dark:border-ink-700 bg-[#faf9f6] dark:bg-ink-900 px-3 py-2 text-sm text-ink-900 dark:text-white focus:border-brand-500 focus:outline-none"
          />
          <input
            type="number"
            min={0}
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            placeholder={t.shop.maxPrice}
            className="w-full rounded-xl border border-ink-200 dark:border-ink-700 bg-[#faf9f6] dark:bg-ink-900 px-3 py-2 text-sm text-ink-900 dark:text-white focus:border-brand-500 focus:outline-none"
          />
        </div>
      </div>

      {sizes.length > 0 && (
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-ink-500 mb-2">
            {t.shop.size}
          </label>
          <div className="flex flex-wrap gap-1.5">
            {sizes.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSize(size === s ? "" : s)}
                className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors ${
                  size === s
                    ? "border-ink-900 bg-ink-900 text-white dark:border-brand-500 dark:bg-brand-500"
                    : "border-ink-200 dark:border-ink-700 text-ink-700 dark:text-ink-300 hover:border-brand-500"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      )}

      {colors.length > 0 && (
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-ink-500 mb-2">
            {t.shop.color}
          </label>
          <div className="flex flex-wrap gap-2">
            {colors.map((c) => {
              const label = locale === "ar" ? c.nameAr : c.nameFr;
              const selected = color === c.nameFr;
              return (
                <button
                  key={c.nameFr}
                  type="button"
                  onClick={() => setColor(selected ? "" : c.nameFr)}
                  title={label}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs transition-colors ${
                    selected
                      ? "border-brand-600 bg-brand-50 dark:bg-brand-950 text-ink-900 dark:text-white"
                      : "border-ink-200 dark:border-ink-700 text-ink-700 dark:text-ink-300"
                  }`}
                >
                  <span
                    className="h-3 w-3 rounded-full border border-ink-300"
                    style={{ backgroundColor: c.hexCode }}
                  />
                  {label}
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-ink-500 mb-2">
          {t.shop.sort}
        </label>
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="w-full rounded-xl border border-ink-200 dark:border-ink-700 bg-[#faf9f6] dark:bg-ink-900 px-3.5 py-2 text-sm text-ink-900 dark:text-white focus:border-brand-500 focus:outline-none"
        >
          <option value="newest">{t.shop.sortNewest}</option>
          <option value="price_asc">{t.shop.sortPriceAsc}</option>
          <option value="price_desc">{t.shop.sortPriceDesc}</option>
        </select>
      </div>

      <div className="flex gap-2 pt-2">
        <button
          type="submit"
          className="flex-1 rounded-full bg-ink-900 dark:bg-brand-500 px-4 py-2.5 text-sm font-semibold text-white hover:opacity-90"
        >
          {t.shop.apply}
        </button>
        <button
          type="button"
          onClick={resetAll}
          className="rounded-full border border-ink-200 dark:border-ink-700 px-4 py-2.5 text-sm font-medium text-ink-700 dark:text-ink-300 hover:bg-ink-100 dark:hover:bg-ink-800"
        >
          {t.shop.clearFilters}
        </button>
      </div>
    </form>
  );

  return (
    <>
      <div className="lg:hidden mb-4">
        <button
          type="button"
          onClick={() => setOpenMobile((v) => !v)}
          className="inline-flex items-center gap-2 rounded-full border border-ink-200 dark:border-ink-700 bg-white dark:bg-ink-900 px-4 py-2 text-sm font-medium text-ink-800 dark:text-ink-100"
        >
          {openMobile ? (
            <X className="h-4 w-4" />
          ) : (
            <SlidersHorizontal className="h-4 w-4" />
          )}
          {t.shop.filters}
        </button>
      </div>

      {openMobile && (
        <div className="lg:hidden mb-6 rounded-2xl border border-ink-200 dark:border-ink-800 bg-white dark:bg-ink-900/70 p-5">
          {filterForm}
        </div>
      )}

      <aside className="hidden lg:block w-72 shrink-0">
        <div className="sticky top-24 rounded-2xl border border-ink-200/80 dark:border-ink-800 bg-white dark:bg-ink-900/60 p-5">
          <h2 className="mb-4 text-sm font-bold text-ink-900 dark:text-white flex items-center gap-2">
            <SlidersHorizontal className="h-4 w-4 text-brand-600" />
            {t.shop.filters}
          </h2>
          {filterForm}
        </div>
      </aside>
    </>
  );
}
