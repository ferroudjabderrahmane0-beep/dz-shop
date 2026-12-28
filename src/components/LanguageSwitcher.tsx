"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Globe } from "lucide-react";
import type { Locale } from "@/lib/i18n";

export function LanguageSwitcher({ locale }: { locale: Locale }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function switchLocale() {
    const nextLocale: Locale = locale === "ar" ? "fr" : "ar";
    setLoading(true);
    try {
      await fetch("/api/locale", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ locale: nextLocale }),
      });
      document.documentElement.lang = nextLocale;
      document.documentElement.dir = nextLocale === "ar" ? "rtl" : "ltr";
      router.refresh();
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      type="button"
      onClick={switchLocale}
      disabled={loading}
      aria-label="Switch language"
      className="inline-flex h-9 items-center gap-1.5 rounded-full border border-ink-200 dark:border-ink-800 bg-white dark:bg-ink-900 px-3 text-xs font-medium text-ink-800 dark:text-ink-100 hover:border-brand-500 transition-colors disabled:opacity-60"
    >
      <Globe className="h-3.5 w-3.5 text-brand-600 dark:text-brand-400" />
      <span>{locale === "ar" ? "FR" : "العربية"}</span>
    </button>
  );
}
