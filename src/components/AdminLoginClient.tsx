"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Lock } from "lucide-react";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { adminDictionary } from "@/lib/admin-i18n";
import type { Locale } from "@/lib/i18n";

export function AdminLoginClient({ locale }: { locale: Locale }) {
  const router = useRouter();
  const t = adminDictionary[locale].login;
  const isAr = locale === "ar";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || t.errorInvalid);
        return;
      }
      router.push("/admin");
      router.refresh();
    } catch {
      setError(t.errorNetwork);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      dir={isAr ? "rtl" : "ltr"}
      className={`flex min-h-screen items-center justify-center bg-ink-50 dark:bg-[#0c0c0b] px-4 ${
        isAr ? "font-rtl" : "font-ltr"
      }`}
    >
      <div className="w-full max-w-md rounded-3xl border border-ink-200 dark:border-ink-800 bg-white dark:bg-[#141413] p-8 shadow-sm">
        <div className="mb-4 flex justify-end">
          <LanguageSwitcher locale={locale} />
        </div>

        <div className="mb-6 flex flex-col items-center text-center">
          <div className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-ink-900 dark:bg-brand-600 text-white">
            <Lock className="h-5 w-5" />
          </div>
          <h1 className="text-xl font-bold text-ink-950 dark:text-white">
            {t.title}
          </h1>
          <p className="mt-1 text-xs text-ink-500">{t.subtitle}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="rounded-xl border border-rose-200 dark:border-rose-900 bg-rose-50 dark:bg-rose-950/40 px-4 py-2.5 text-xs font-medium text-rose-700 dark:text-rose-300">
              {error}
            </div>
          )}

          <div>
            <label
              htmlFor="email"
              className="block text-xs font-semibold text-ink-700 dark:text-ink-300 mb-1.5"
            >
              {t.email}
            </label>
            <input
              id="email"
              type="email"
              dir="ltr"
              required
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@yourstore.dz"
              className="w-full rounded-xl border border-ink-200 dark:border-ink-700 bg-ink-50 dark:bg-ink-900 px-4 py-2.5 text-sm text-ink-900 dark:text-white focus:border-brand-500 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-xs font-semibold text-ink-700 dark:text-ink-300 mb-1.5"
            >
              {t.password}
            </label>
            <input
              id="password"
              type="password"
              dir="ltr"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className="w-full rounded-xl border border-ink-200 dark:border-ink-700 bg-ink-50 dark:bg-ink-900 px-4 py-2.5 text-sm text-ink-900 dark:text-white focus:border-brand-500 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-ink-900 dark:bg-brand-600 px-4 py-3 text-sm font-semibold text-white hover:opacity-95 disabled:opacity-60 transition-opacity"
          >
            {loading ? t.submitting : t.submit}
          </button>
        </form>

        <div className="mt-6 text-center">
          <Link
            href="/"
            className="text-xs text-ink-500 hover:text-brand-600 transition-colors"
          >
            {t.backToStore}
          </Link>
        </div>
      </div>
    </div>
  );
}
