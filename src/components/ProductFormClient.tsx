"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Plus, Star, Trash2, Upload } from "lucide-react";
import { adminDictionary } from "@/lib/admin-i18n";
import type { Locale } from "@/lib/i18n";

type CategoryOption = { id: string; nameFr: string; nameAr: string };

export type InitialProduct = {
  id: string;
  sku: string;
  slug: string;
  nameAr: string;
  nameFr: string;
  descAr: string;
  descFr: string;
  priceDzd: number;
  compareAtDzd: number | null;
  stock: number;
  isAvailable: boolean;
  lowStockThreshold: number;
  isActive: boolean;
  isFeatured: boolean;
  isNewArrival: boolean;
  categoryId: string;
  images: { url: string; altText: string | null; isPrimary: boolean; sortOrder: number }[];
  sizes: { label: string; stock: number }[];
  colors: { nameAr: string; nameFr: string; hexCode: string; stock: number }[];
};

export function ProductFormClient({
  locale,
  categories,
  initialProduct,
}: {
  locale: Locale;
  categories: CategoryOption[];
  initialProduct?: InitialProduct;
}) {
  const router = useRouter();
  const isEdit = Boolean(initialProduct);
  const t = adminDictionary[locale].productForm;
  const catNavLabel = adminDictionary[locale].nav.categories;

  const [sku, setSku] = useState(initialProduct?.sku || "");
  const [nameFr, setNameFr] = useState(initialProduct?.nameFr || "");
  const [nameAr, setNameAr] = useState(initialProduct?.nameAr || "");
  const [descFr, setDescFr] = useState(initialProduct?.descFr || "");
  const [descAr, setDescAr] = useState(initialProduct?.descAr || "");
  const [priceDzd, setPriceDzd] = useState(initialProduct?.priceDzd || 3500);
  const [compareAtDzd, setCompareAtDzd] = useState<string>(
    initialProduct?.compareAtDzd ? String(initialProduct.compareAtDzd) : ""
  );
  const [stock, setStock] = useState(initialProduct?.stock ?? 10);
  const [lowStockThreshold, setLowStockThreshold] = useState(
    initialProduct?.lowStockThreshold ?? 5
  );
  const [categoryId, setCategoryId] = useState(
    initialProduct?.categoryId || categories[0]?.id || ""
  );
  const [isAvailable, setIsAvailable] = useState(initialProduct?.isAvailable ?? true);
  const [isActive, setIsActive] = useState(initialProduct?.isActive ?? true);
  const [isFeatured, setIsFeatured] = useState(initialProduct?.isFeatured ?? false);
  const [isNewArrival, setIsNewArrival] = useState(
    initialProduct?.isNewArrival ?? true
  );

  const [images, setImages] = useState(
    initialProduct?.images.length
      ? initialProduct.images.map((img, i) => ({
          url: img.url,
          altText: img.altText || "",
          isPrimary: img.isPrimary || i === 0,
          sortOrder: i,
        }))
      : []
  );

  const [sizes, setSizes] = useState(
    initialProduct?.sizes.length
      ? initialProduct.sizes
      : [
          { label: "S", stock: 3 },
          { label: "M", stock: 4 },
          { label: "L", stock: 3 },
        ]
  );

  const [colors, setColors] = useState(
    initialProduct?.colors.length
      ? initialProduct.colors
      : [{ nameFr: "Noir", nameAr: "أسود", hexCode: "#1c1c1a", stock: 10 }]
  );

  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleFileUpload(files: FileList | null) {
    if (!files || files.length === 0) return;
    setUploading(true);
    setError(null);
    try {
      const formData = new FormData();
      Array.from(files).forEach((f) => formData.append("files", f));
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || t.uploadError);
        return;
      }
      const newUrls: string[] = data.urls || [];
      setImages((prev) => [
        ...prev,
        ...newUrls.map((url, idx) => ({
          url,
          altText: nameFr || nameAr || "Product image",
          isPrimary: prev.length === 0 && idx === 0,
          sortOrder: prev.length + idx,
        })),
      ]);
    } catch {
      setError(t.uploadError);
    } finally {
      setUploading(false);
    }
  }

  function setPrimaryImage(index: number) {
    setImages((prev) =>
      prev.map((img, i) => ({ ...img, isPrimary: i === index }))
    );
  }

  function removeImage(index: number) {
    setImages((prev) => {
      const next = prev.filter((_, i) => i !== index);
      if (next.length > 0 && !next.some((i) => i.isPrimary)) {
        next[0] = { ...next[0], isPrimary: true };
      }
      return next;
    });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      const payload = {
        sku: sku.trim(),
        nameFr: nameFr.trim(),
        nameAr: nameAr.trim(),
        descFr: descFr.trim(),
        descAr: descAr.trim(),
        priceDzd: Number(priceDzd),
        compareAtDzd: compareAtDzd ? Number(compareAtDzd) : null,
        stock: Number(stock),
        lowStockThreshold: Number(lowStockThreshold),
        categoryId,
        isAvailable,
        isActive,
        isFeatured,
        isNewArrival,
        images: images.map((img, idx) => ({
          ...img,
          sortOrder: idx,
        })),
        sizes: sizes.filter((s) => s.label.trim().length > 0),
        colors: colors.filter((c) => c.nameFr.trim().length > 0 && c.nameAr.trim().length > 0),
      };

      const url = isEdit
        ? `/api/admin/products/${initialProduct!.id}`
        : "/api/admin/products";
      const method = isEdit ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || t.saveError);
        return;
      }
      router.push("/admin/products");
      router.refresh();
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 dark:bg-rose-950/40 px-4 py-3 text-sm text-rose-700 dark:text-rose-300">
          {error}
        </div>
      )}

      {categories.length === 0 && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 dark:bg-amber-950/40 px-4 py-3 text-sm text-amber-800 dark:text-amber-200">
          {t.needCategory}{" "}
          <Link href="/admin/categories" className="underline font-semibold">
            {catNavLabel}
          </Link>
          .
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <div className="rounded-2xl border border-ink-200 dark:border-ink-800 bg-white dark:bg-[#141413] p-6 space-y-4">
            <h2 className="text-base font-bold">{t.basicInfo}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold mb-1">{t.nameFr}</label>
                <input
                  required
                  dir="ltr"
                  value={nameFr}
                  onChange={(e) => setNameFr(e.target.value)}
                  placeholder="Robe en lin beige"
                  className="w-full rounded-xl border border-ink-200 dark:border-ink-700 bg-ink-50 dark:bg-ink-900 px-3.5 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">{t.nameAr}</label>
                <input
                  required
                  dir="rtl"
                  value={nameAr}
                  onChange={(e) => setNameAr(e.target.value)}
                  placeholder="فستان كتان بيج"
                  className="w-full rounded-xl border border-ink-200 dark:border-ink-700 bg-ink-50 dark:bg-ink-900 px-3.5 py-2 text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold mb-1">{t.sku}</label>
                <input
                  required
                  dir="ltr"
                  value={sku}
                  onChange={(e) => setSku(e.target.value)}
                  placeholder="DZ-RB-001"
                  className="w-full rounded-xl border border-ink-200 dark:border-ink-700 bg-ink-50 dark:bg-ink-900 px-3.5 py-2 text-sm font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">{t.category}</label>
                <select
                  required
                  value={categoryId}
                  onChange={(e) => setCategoryId(e.target.value)}
                  className="w-full rounded-xl border border-ink-200 dark:border-ink-700 bg-ink-50 dark:bg-ink-900 px-3.5 py-2 text-sm"
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {locale === "ar" ? `${c.nameAr} / ${c.nameFr}` : `${c.nameFr} / ${c.nameAr}`}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">{t.descFr}</label>
              <textarea
                required
                dir="ltr"
                rows={4}
                value={descFr}
                onChange={(e) => setDescFr(e.target.value)}
                className="w-full rounded-xl border border-ink-200 dark:border-ink-700 bg-ink-50 dark:bg-ink-900 px-3.5 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">{t.descAr}</label>
              <textarea
                required
                rows={4}
                dir="rtl"
                value={descAr}
                onChange={(e) => setDescAr(e.target.value)}
                className="w-full rounded-xl border border-ink-200 dark:border-ink-700 bg-ink-50 dark:bg-ink-900 px-3.5 py-2 text-sm"
              />
            </div>
          </div>

          <div className="rounded-2xl border border-ink-200 dark:border-ink-800 bg-white dark:bg-[#141413] p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold">{t.imagesTitle}</h2>
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-ink-900 dark:bg-brand-600 px-3.5 py-2 text-xs font-semibold text-white hover:opacity-90">
                <Upload className="h-3.5 w-3.5" />
                {uploading ? t.uploading : t.uploadImages}
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  multiple
                  className="hidden"
                  onChange={(e) => handleFileUpload(e.target.files)}
                />
              </label>
            </div>
            <p className="text-xs text-ink-500">{t.imagesHint}</p>

            {images.length > 0 && (
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                {images.map((img, idx) => (
                  <div
                    key={`${img.url}-${idx}`}
                    className={`relative aspect-square overflow-hidden rounded-xl border-2 ${
                      img.isPrimary
                        ? "border-brand-600"
                        : "border-ink-200 dark:border-ink-700"
                    }`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={img.url}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute top-1.5 end-1.5 flex gap-1">
                      <button
                        type="button"
                        onClick={() => setPrimaryImage(idx)}
                        className={`rounded-full p-1 backdrop-blur-sm ${
                          img.isPrimary
                            ? "bg-brand-600 text-white"
                            : "bg-black/60 text-white/80"
                        }`}
                      >
                        <Star className="h-3 w-3" />
                      </button>
                      <button
                        type="button"
                        onClick={() => removeImage(idx)}
                        className="rounded-full bg-rose-600 p-1 text-white"
                      >
                        <Trash2 className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-ink-200 dark:border-ink-800 bg-white dark:bg-[#141413] p-6 space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold">{t.sizes}</h2>
                <button
                  type="button"
                  onClick={() => setSizes((p) => [...p, { label: "", stock: 1 }])}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-brand-600"
                >
                  <Plus className="h-3.5 w-3.5" /> {t.add}
                </button>
              </div>
              {sizes.map((s, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <input
                    value={s.label}
                    onChange={(e) =>
                      setSizes((p) =>
                        p.map((x, i) => (i === idx ? { ...x, label: e.target.value } : x))
                      )
                    }
                    placeholder="M, L, 40..."
                    className="flex-1 rounded-lg border border-ink-200 dark:border-ink-700 bg-ink-50 dark:bg-ink-900 px-2.5 py-1.5 text-xs"
                  />
                  <input
                    type="number"
                    min={0}
                    value={s.stock}
                    onChange={(e) =>
                      setSizes((p) =>
                        p.map((x, i) =>
                          i === idx ? { ...x, stock: Number(e.target.value) } : x
                        )
                      )
                    }
                    className="w-20 rounded-lg border border-ink-200 dark:border-ink-700 bg-ink-50 dark:bg-ink-900 px-2.5 py-1.5 text-xs"
                  />
                  <button
                    type="button"
                    onClick={() => setSizes((p) => p.filter((_, i) => i !== idx))}
                    className="text-rose-500 p-1"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>

            <div className="rounded-2xl border border-ink-200 dark:border-ink-800 bg-white dark:bg-[#141413] p-6 space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold">{t.colors}</h2>
                <button
                  type="button"
                  onClick={() =>
                    setColors((p) => [
                      ...p,
                      { nameFr: "", nameAr: "", hexCode: "#1c1c1a", stock: 1 },
                    ])
                  }
                  className="inline-flex items-center gap-1 text-xs font-semibold text-brand-600"
                >
                  <Plus className="h-3.5 w-3.5" /> {t.add}
                </button>
              </div>
              {colors.map((c, idx) => (
                <div key={idx} className="space-y-1.5 rounded-xl border border-ink-200 dark:border-ink-800 p-2.5">
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={c.hexCode}
                      onChange={(e) =>
                        setColors((p) =>
                          p.map((x, i) => (i === idx ? { ...x, hexCode: e.target.value } : x))
                        )
                      }
                      className="h-7 w-9 rounded border border-ink-300 cursor-pointer"
                    />
                    <input
                      dir="ltr"
                      value={c.nameFr}
                      onChange={(e) =>
                        setColors((p) =>
                          p.map((x, i) => (i === idx ? { ...x, nameFr: e.target.value } : x))
                        )
                      }
                      placeholder="Noir"
                      className="flex-1 rounded-lg border border-ink-200 dark:border-ink-700 bg-ink-50 dark:bg-ink-900 px-2 py-1 text-xs"
                    />
                    <button
                      type="button"
                      onClick={() => setColors((p) => p.filter((_, i) => i !== idx))}
                      className="text-rose-500 p-1"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <input
                    dir="rtl"
                    value={c.nameAr}
                    onChange={(e) =>
                      setColors((p) =>
                        p.map((x, i) => (i === idx ? { ...x, nameAr: e.target.value } : x))
                      )
                    }
                    placeholder="أسود"
                    className="w-full rounded-lg border border-ink-200 dark:border-ink-700 bg-ink-50 dark:bg-ink-900 px-2 py-1 text-xs"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-2xl border border-ink-200 dark:border-ink-800 bg-white dark:bg-[#141413] p-6 space-y-4">
            <h2 className="text-base font-bold">{t.pricingTitle}</h2>
            <div>
              <label className="block text-xs font-semibold mb-1">{t.price}</label>
              <input
                type="number"
                required
                min={50}
                value={priceDzd}
                onChange={(e) => setPriceDzd(Number(e.target.value))}
                className="w-full rounded-xl border border-ink-200 dark:border-ink-700 bg-ink-50 dark:bg-ink-900 px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">{t.compareAt}</label>
              <input
                type="number"
                min={50}
                value={compareAtDzd}
                onChange={(e) => setCompareAtDzd(e.target.value)}
                placeholder="4500"
                className="w-full rounded-xl border border-ink-200 dark:border-ink-700 bg-ink-50 dark:bg-ink-900 px-3.5 py-2 text-sm"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold mb-1">{t.quantity}</label>
                <input
                  type="number"
                  min={0}
                  value={stock}
                  onChange={(e) => setStock(Number(e.target.value))}
                  className="w-full rounded-xl border border-ink-200 dark:border-ink-700 bg-ink-50 dark:bg-ink-900 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">{t.lowAlert}</label>
                <input
                  type="number"
                  min={0}
                  value={lowStockThreshold}
                  onChange={(e) => setLowStockThreshold(Number(e.target.value))}
                  className="w-full rounded-xl border border-ink-200 dark:border-ink-700 bg-ink-50 dark:bg-ink-900 px-3 py-2 text-sm"
                />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-ink-200 dark:border-ink-800 bg-white dark:bg-[#141413] p-6 space-y-3">
            <h2 className="text-base font-bold">{t.visibilityTitle}</h2>
            <label className="flex items-center gap-2.5 text-sm">
              <input
                type="checkbox"
                checked={isActive}
                onChange={(e) => setIsActive(e.target.checked)}
              />
              {t.published}
            </label>
            <label className="flex items-center gap-2.5 text-sm">
              <input
                type="checkbox"
                checked={isAvailable}
                onChange={(e) => setIsAvailable(e.target.checked)}
              />
              {t.availableForWa}
            </label>
            <label className="flex items-center gap-2.5 text-sm">
              <input
                type="checkbox"
                checked={isFeatured}
                onChange={(e) => setIsFeatured(e.target.checked)}
              />
              {t.featured}
            </label>
            <label className="flex items-center gap-2.5 text-sm">
              <input
                type="checkbox"
                checked={isNewArrival}
                onChange={(e) => setIsNewArrival(e.target.checked)}
              />
              {t.newArrival}
            </label>
          </div>

          <div className="flex gap-3">
            <button
              type="submit"
              disabled={saving || categories.length === 0}
              className="flex-1 rounded-xl bg-ink-900 dark:bg-brand-600 px-5 py-3 text-sm font-semibold text-white hover:opacity-90 disabled:opacity-50"
            >
              {saving ? t.saving : isEdit ? t.saveChanges : t.saveCreate}
            </button>
            <Link
              href="/admin/products"
              className="rounded-xl border border-ink-200 dark:border-ink-700 px-5 py-3 text-sm font-medium"
            >
              {t.cancel}
            </Link>
          </div>
        </div>
      </div>
    </form>
  );
}
