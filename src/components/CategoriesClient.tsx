"use client";

import { useEffect, useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { adminDictionary } from "@/lib/admin-i18n";
import type { Locale } from "@/lib/i18n";

type Category = {
  id: string;
  slug: string;
  nameAr: string;
  nameFr: string;
  descAr: string | null;
  descFr: string | null;
  imageUrl: string | null;
  isActive: boolean;
  sortOrder: number;
  _count?: { products: number };
};

export function CategoriesClient({ locale }: { locale: Locale }) {
  const t = adminDictionary[locale].categories;

  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [nameFr, setNameFr] = useState("");
  const [nameAr, setNameAr] = useState("");
  const [slug, setSlug] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [sortOrder, setSortOrder] = useState(0);
  const [isActive, setIsActive] = useState(true);
  const [saving, setSaving] = useState(false);

  async function load() {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/categories");
      const data = await res.json();
      setCategories(data.categories || []);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  function startEdit(c: Category) {
    setEditingId(c.id);
    setNameFr(c.nameFr);
    setNameAr(c.nameAr);
    setSlug(c.slug);
    setImageUrl(c.imageUrl || "");
    setSortOrder(c.sortOrder);
    setIsActive(c.isActive);
    setError(null);
  }

  function resetForm() {
    setEditingId(null);
    setNameFr("");
    setNameAr("");
    setSlug("");
    setImageUrl("");
    setSortOrder(0);
    setIsActive(true);
    setError(null);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      const url = editingId
        ? `/api/admin/categories/${editingId}`
        : "/api/admin/categories";
      const method = editingId ? "PATCH" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nameFr,
          nameAr,
          slug: slug || undefined,
          imageUrl: imageUrl || null,
          sortOrder: Number(sortOrder) || 0,
          isActive,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || t.saveError);
        return;
      }
      resetForm();
      await load();
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm(t.confirmDelete)) return;
    setError(null);
    const res = await fetch(`/api/admin/categories/${id}`, { method: "DELETE" });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error || t.deleteError);
      return;
    }
    await load();
  }

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-ink-200 dark:border-ink-800 bg-white dark:bg-[#141413] p-6 space-y-4 h-fit"
      >
        <h2 className="text-base font-bold">
          {editingId ? t.editTitle : t.newTitle}
        </h2>

        {error && (
          <div className="rounded-xl border border-rose-200 bg-rose-50 dark:bg-rose-950/40 px-3 py-2 text-xs text-rose-700 dark:text-rose-300">
            {error}
          </div>
        )}

        <div>
          <label className="block text-xs font-semibold mb-1">{t.nameFr}</label>
          <input
            required
            dir="ltr"
            value={nameFr}
            onChange={(e) => setNameFr(e.target.value)}
            placeholder="Robes, Vestes, Pantalons..."
            className="w-full rounded-xl border border-ink-200 dark:border-ink-700 bg-ink-50 dark:bg-ink-900 px-3 py-2 text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold mb-1">{t.nameAr}</label>
          <input
            required
            dir="rtl"
            value={nameAr}
            onChange={(e) => setNameAr(e.target.value)}
            placeholder="فساتين، سترات، سراويل..."
            className="w-full rounded-xl border border-ink-200 dark:border-ink-700 bg-ink-50 dark:bg-ink-900 px-3 py-2 text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold mb-1">{t.slug}</label>
          <input
            dir="ltr"
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            placeholder="robes"
            className="w-full rounded-xl border border-ink-200 dark:border-ink-700 bg-ink-50 dark:bg-ink-900 px-3 py-2 text-sm font-mono"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold mb-1">{t.imageUrl}</label>
          <input
            dir="ltr"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            placeholder="/uploads/... or https://..."
            className="w-full rounded-xl border border-ink-200 dark:border-ink-700 bg-ink-50 dark:bg-ink-900 px-3 py-2 text-sm"
          />
        </div>

        <div className="flex items-center justify-between gap-4">
          <div className="flex-1">
            <label className="block text-xs font-semibold mb-1">{t.sortOrder}</label>
            <input
              type="number"
              min={0}
              value={sortOrder}
              onChange={(e) => setSortOrder(Number(e.target.value))}
              className="w-full rounded-xl border border-ink-200 dark:border-ink-700 bg-ink-50 dark:bg-ink-900 px-3 py-2 text-sm"
            />
          </div>
          <label className="flex items-center gap-2 text-xs font-medium mt-5">
            <input
              type="checkbox"
              checked={isActive}
              onChange={(e) => setIsActive(e.target.checked)}
            />
            {t.active}
          </label>
        </div>

        <div className="flex gap-2 pt-2">
          <button
            type="submit"
            disabled={saving}
            className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-ink-900 dark:bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white hover:opacity-90 disabled:opacity-60"
          >
            <Plus className="h-4 w-4" />
            {editingId ? t.update : t.create}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="rounded-xl border border-ink-200 dark:border-ink-700 px-4 py-2.5 text-sm"
            >
              {t.cancel}
            </button>
          )}
        </div>
      </form>

      <div className="lg:col-span-2 rounded-2xl border border-ink-200 dark:border-ink-800 bg-white dark:bg-[#141413] overflow-hidden">
        <div className="border-b border-ink-200 dark:border-ink-800 px-6 py-4">
          <h2 className="text-base font-bold">
            {t.allTitle} ({categories.length})
          </h2>
        </div>

        {loading ? (
          <div className="p-8 text-center text-sm text-ink-500">{t.loading}</div>
        ) : categories.length === 0 ? (
          <div className="p-8 text-center text-sm text-ink-500">{t.empty}</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-start text-sm">
              <thead className="bg-ink-50 dark:bg-ink-900/60 text-xs uppercase text-ink-500">
                <tr>
                  <th className="px-6 py-3">{t.colFr}</th>
                  <th className="px-6 py-3">{t.colAr}</th>
                  <th className="px-6 py-3">{t.colProducts}</th>
                  <th className="px-6 py-3">{t.colStatus}</th>
                  <th className="px-6 py-3 text-end">{t.colActions}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink-200 dark:divide-ink-800">
                {categories.map((c) => (
                  <tr key={c.id}>
                    <td className="px-6 py-3 font-medium" dir="ltr">
                      {c.nameFr}
                    </td>
                    <td className="px-6 py-3" dir="rtl">
                      {c.nameAr}
                    </td>
                    <td className="px-6 py-3">{c._count?.products ?? 0}</td>
                    <td className="px-6 py-3">
                      <span
                        className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                          c.isActive
                            ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
                            : "bg-ink-200 text-ink-600 dark:bg-ink-800 dark:text-ink-400"
                        }`}
                      >
                        {c.isActive ? t.active : t.hidden}
                      </span>
                    </td>
                    <td className="px-6 py-3 text-end">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => startEdit(c)}
                          className="rounded-lg border border-ink-200 dark:border-ink-700 p-1.5 hover:border-brand-500"
                          title={t.editTitle}
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(c.id)}
                          className="rounded-lg border border-ink-200 dark:border-ink-700 p-1.5 text-rose-600 hover:border-rose-500"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
