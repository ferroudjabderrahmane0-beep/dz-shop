"use client";

import { useState } from "react";
import { Check, Upload } from "lucide-react";
import { adminDictionary } from "@/lib/admin-i18n";
import type { Locale } from "@/lib/i18n";

type Settings = {
  storeNameAr: string;
  storeNameFr: string;
  taglineAr: string;
  taglineFr: string;
  logoUrl: string | null;
  whatsappNumber: string;
  contactPhone: string;
  contactEmail: string;
  addressAr: string;
  addressFr: string;
  instagramUrl: string | null;
  facebookUrl: string | null;
  tiktokUrl: string | null;
  lowStockThreshold: number;
};

export function SettingsClient({
  locale,
  initial,
}: {
  locale: Locale;
  initial: Settings;
}) {
  const t = adminDictionary[locale].settings;

  const [form, setForm] = useState(initial);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function setField<K extends keyof Settings>(key: K, value: Settings[K]) {
    setForm((p) => ({ ...p, [key]: value }));
    setSaved(false);
  }

  async function handleLogoUpload(files: FileList | null) {
    if (!files || files.length === 0) return;
    setUploading(true);
    setError(null);
    try {
      const fd = new FormData();
      fd.append("files", files[0]);
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok || !data.urls?.[0]) {
        setError(data.error || t.saveError);
        return;
      }
      setField("logoUrl", data.urls[0]);
    } finally {
      setUploading(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    setSaved(false);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          lowStockThreshold: Number(form.lowStockThreshold) || 5,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || t.saveError);
        return;
      }
      setForm(data.settings);
      setSaved(true);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-3xl space-y-6">
      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 dark:bg-rose-950/40 px-4 py-3 text-sm text-rose-700 dark:text-rose-300">
          {error}
        </div>
      )}
      {saved && (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 dark:bg-emerald-950/40 px-4 py-3 text-sm text-emerald-700 dark:text-emerald-300">
          <Check className="h-4 w-4" /> {t.savedMsg}
        </div>
      )}

      <div className="rounded-2xl border border-ink-200 dark:border-ink-800 bg-white dark:bg-[#141413] p-6 space-y-4">
        <h2 className="text-base font-bold">{t.identityTitle}</h2>
        <div className="flex items-center gap-4">
          {form.logoUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={form.logoUrl}
              alt="Store logo"
              className="h-16 w-16 rounded-full object-cover border border-ink-200 dark:border-ink-700"
            />
          ) : (
            <div className="h-16 w-16 rounded-full bg-ink-100 dark:bg-ink-800 flex items-center justify-center text-xs text-ink-400">
              Logo
            </div>
          )}
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-ink-200 dark:border-ink-700 px-4 py-2 text-xs font-semibold hover:border-brand-500">
            <Upload className="h-3.5 w-3.5" />
            {uploading ? t.uploading : t.uploadLogo}
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="hidden"
              onChange={(e) => handleLogoUpload(e.target.files)}
            />
          </label>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold mb-1">{t.nameFr}</label>
            <input
              required
              dir="ltr"
              value={form.storeNameFr}
              onChange={(e) => setField("storeNameFr", e.target.value)}
              className="w-full rounded-xl border border-ink-200 dark:border-ink-700 bg-ink-50 dark:bg-ink-900 px-3.5 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">{t.nameAr}</label>
            <input
              required
              dir="rtl"
              value={form.storeNameAr}
              onChange={(e) => setField("storeNameAr", e.target.value)}
              className="w-full rounded-xl border border-ink-200 dark:border-ink-700 bg-ink-50 dark:bg-ink-900 px-3.5 py-2 text-sm"
            />
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-ink-200 dark:border-ink-800 bg-white dark:bg-[#141413] p-6 space-y-4">
        <h2 className="text-base font-bold">{t.contactTitle}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold mb-1">{t.whatsapp}</label>
            <input
              required
              dir="ltr"
              value={form.whatsappNumber}
              onChange={(e) => setField("whatsappNumber", e.target.value)}
              placeholder="213550123456"
              className="w-full rounded-xl border border-ink-200 dark:border-ink-700 bg-ink-50 dark:bg-ink-900 px-3.5 py-2 text-sm font-mono"
            />
            <p className="mt-1 text-[11px] text-ink-500">{t.whatsappHint}</p>
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">{t.phone}</label>
            <input
              required
              dir="ltr"
              value={form.contactPhone}
              onChange={(e) => setField("contactPhone", e.target.value)}
              className="w-full rounded-xl border border-ink-200 dark:border-ink-700 bg-ink-50 dark:bg-ink-900 px-3.5 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">{t.email}</label>
            <input
              required
              dir="ltr"
              type="email"
              value={form.contactEmail}
              onChange={(e) => setField("contactEmail", e.target.value)}
              className="w-full rounded-xl border border-ink-200 dark:border-ink-700 bg-ink-50 dark:bg-ink-900 px-3.5 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">{t.lowThreshold}</label>
            <input
              type="number"
              min={0}
              value={form.lowStockThreshold}
              onChange={(e) => setField("lowStockThreshold", Number(e.target.value))}
              className="w-full rounded-xl border border-ink-200 dark:border-ink-700 bg-ink-50 dark:bg-ink-900 px-3.5 py-2 text-sm"
            />
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold mb-1">{t.addressFr}</label>
            <input
              dir="ltr"
              value={form.addressFr}
              onChange={(e) => setField("addressFr", e.target.value)}
              className="w-full rounded-xl border border-ink-200 dark:border-ink-700 bg-ink-50 dark:bg-ink-900 px-3.5 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">{t.addressAr}</label>
            <input
              dir="rtl"
              value={form.addressAr}
              onChange={(e) => setField("addressAr", e.target.value)}
              className="w-full rounded-xl border border-ink-200 dark:border-ink-700 bg-ink-50 dark:bg-ink-900 px-3.5 py-2 text-sm"
            />
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-ink-200 dark:border-ink-800 bg-white dark:bg-[#141413] p-6 space-y-4">
        <h2 className="text-base font-bold">{t.socialTitle}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold mb-1">Instagram URL</label>
            <input
              dir="ltr"
              value={form.instagramUrl || ""}
              onChange={(e) => setField("instagramUrl", e.target.value)}
              placeholder="https://instagram.com/..."
              className="w-full rounded-xl border border-ink-200 dark:border-ink-700 bg-ink-50 dark:bg-ink-900 px-3.5 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Facebook URL</label>
            <input
              dir="ltr"
              value={form.facebookUrl || ""}
              onChange={(e) => setField("facebookUrl", e.target.value)}
              placeholder="https://facebook.com/..."
              className="w-full rounded-xl border border-ink-200 dark:border-ink-700 bg-ink-50 dark:bg-ink-900 px-3.5 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">TikTok URL</label>
            <input
              dir="ltr"
              value={form.tiktokUrl || ""}
              onChange={(e) => setField("tiktokUrl", e.target.value)}
              placeholder="https://tiktok.com/@..."
              className="w-full rounded-xl border border-ink-200 dark:border-ink-700 bg-ink-50 dark:bg-ink-900 px-3.5 py-2 text-sm"
            />
          </div>
        </div>
      </div>

      <button
        type="submit"
        disabled={saving}
        className="rounded-xl bg-ink-900 dark:bg-brand-600 px-6 py-3 text-sm font-semibold text-white hover:opacity-90 disabled:opacity-60"
      >
        {saving ? t.saving : t.save}
      </button>
    </form>
  );
}
