"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Menu, Search, X } from "lucide-react";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { ThemeToggle } from "./ThemeToggle";
import type { Dictionary, Locale } from "@/lib/i18n";

type Props = {
  locale: Locale;
  t: Dictionary;
  storeName: string;
  logoUrl?: string | null;
};

export function StoreHeader({ locale, t, storeName, logoUrl }: Props) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const router = useRouter();

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = query.trim();
    router.push(trimmed ? `/shop?q=${encodeURIComponent(trimmed)}` : "/shop");
    setSearchOpen(false);
    setMenuOpen(false);
  }

  const navLinks = [
    { href: "/", label: t.nav.home },
    { href: "/shop", label: t.nav.shop },
    { href: "/shop?new=1", label: locale === "ar" ? "وصل حديثاً" : "Nouveautés" },
    { href: "/about", label: t.nav.about },
    { href: "/delivery", label: t.nav.delivery },
    { href: "/contact", label: t.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-ink-200/70 dark:border-ink-800/80 bg-[#faf9f6]/90 dark:bg-[#0f0f0e]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          {logoUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={logoUrl}
              alt={storeName}
              className="h-9 w-9 rounded-full object-cover border border-ink-200 dark:border-ink-700"
            />
          ) : (
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-ink-900 dark:bg-brand-500 text-white font-serif text-sm font-semibold">
              {storeName.slice(0, 1).toUpperCase()}
            </span>
          )}
          <span className="text-base font-semibold tracking-tight text-ink-900 dark:text-white">
            {storeName}
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-ink-600 dark:text-ink-300 hover:text-ink-950 dark:hover:text-white transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSearchOpen((v) => !v)}
            aria-label={t.nav.search}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-ink-200 dark:border-ink-800 bg-white dark:bg-ink-900 text-ink-700 dark:text-ink-200 hover:border-brand-500 transition-colors"
          >
            <Search className="h-4 w-4" />
          </button>
          <LanguageSwitcher locale={locale} />
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
            className="inline-flex lg:hidden h-9 w-9 items-center justify-center rounded-full border border-ink-200 dark:border-ink-800 bg-white dark:bg-ink-900 text-ink-700 dark:text-ink-200"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Expandable Search Bar */}
      {searchOpen && (
        <div className="border-t border-ink-200/70 dark:border-ink-800 bg-white dark:bg-ink-950 px-4 py-3">
          <form
            onSubmit={handleSearch}
            className="mx-auto flex max-w-2xl items-center gap-2"
          >
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.nav.searchPlaceholder}
              autoFocus
              className="flex-1 rounded-full border border-ink-200 dark:border-ink-700 bg-[#faf9f6] dark:bg-ink-900 px-4 py-2 text-sm text-ink-900 dark:text-white placeholder:text-ink-400 focus:border-brand-500 focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-full bg-ink-900 dark:bg-brand-500 px-5 py-2 text-sm font-medium text-white hover:opacity-90 transition-opacity"
            >
              {t.nav.search}
            </button>
          </form>
        </div>
      )}

      {/* Mobile Drawer */}
      {menuOpen && (
        <nav
          className="lg:hidden border-t border-ink-200/70 dark:border-ink-800 bg-white dark:bg-ink-950 px-4 py-4 space-y-1"
          aria-label="Mobile navigation"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block rounded-lg px-3 py-2.5 text-sm font-medium text-ink-800 dark:text-ink-100 hover:bg-ink-100 dark:hover:bg-ink-900"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
