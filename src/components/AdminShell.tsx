"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ExternalLink,
  FolderTree,
  LayoutDashboard,
  LogOut,
  Package,
  Settings,
} from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { LanguageSwitcher } from "./LanguageSwitcher";
import type { Locale } from "@/lib/i18n";
import { adminDictionary } from "@/lib/admin-i18n";

type Props = {
  locale: Locale;
  adminName: string;
  adminEmail: string;
  children: React.ReactNode;
};

export function AdminShell({ locale, adminName, adminEmail, children }: Props) {
  const pathname = usePathname();
  const router = useRouter();
  const t = adminDictionary[locale];
  const isAr = locale === "ar";

  const navItems = [
    { href: "/admin", label: t.nav.overview, icon: LayoutDashboard, exact: true },
    { href: "/admin/products", label: t.nav.products, icon: Package, exact: false },
    { href: "/admin/categories", label: t.nav.categories, icon: FolderTree, exact: false },
    { href: "/admin/settings", label: t.nav.settings, icon: Settings, exact: false },
  ];

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <div
      dir={isAr ? "rtl" : "ltr"}
      className={`flex min-h-screen bg-ink-50 dark:bg-[#0c0c0b] text-ink-900 dark:text-ink-100 ${
        isAr ? "font-rtl" : "font-ltr"
      }`}
    >
      {/* Sidebar */}
      <aside className="hidden md:flex w-64 flex-col border-e border-ink-200 dark:border-ink-800 bg-white dark:bg-[#131312]">
        <div className="flex h-16 items-center gap-2.5 border-b border-ink-200 dark:border-ink-800 px-6">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand-600 text-xs font-bold text-white">
            DZ
          </span>
          <div>
            <p className="text-sm font-bold leading-tight">{t.brand}</p>
            <p className="text-[11px] text-ink-500">{t.brandSub}</p>
          </div>
        </div>

        <nav className="flex-1 space-y-1 p-4" aria-label="Admin navigation">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = item.exact
              ? pathname === item.href
              : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                  active
                    ? "bg-ink-900 text-white dark:bg-brand-600"
                    : "text-ink-600 dark:text-ink-300 hover:bg-ink-100 dark:hover:bg-ink-800"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-ink-200 dark:border-ink-800 p-4 space-y-3">
          <Link
            href="/"
            target="_blank"
            className="flex items-center justify-center gap-2 rounded-xl border border-ink-200 dark:border-ink-700 px-3 py-2 text-xs font-medium text-ink-700 dark:text-ink-200 hover:border-brand-500"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            {t.viewLive}
          </Link>
          <div className="rounded-xl bg-ink-100/70 dark:bg-ink-900 px-3 py-2.5">
            <p className="text-xs font-semibold truncate">{adminName}</p>
            <p className="text-[11px] text-ink-500 truncate">{adminEmail}</p>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-rose-50 dark:bg-rose-950/40 px-3 py-2 text-xs font-semibold text-rose-700 dark:text-rose-300 hover:bg-rose-100 dark:hover:bg-rose-950/70 transition-colors"
          >
            <LogOut className="h-3.5 w-3.5" />
            {t.signOut}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex flex-1 flex-col min-w-0">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-ink-200 dark:border-ink-800 bg-white/90 dark:bg-[#131312]/90 px-4 sm:px-6 backdrop-blur-md">
          <div className="flex items-center gap-2 md:hidden overflow-x-auto">
            {navItems.map((item) => {
              const active = item.exact
                ? pathname === item.href
                : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`whitespace-nowrap rounded-lg px-2.5 py-1.5 text-xs font-medium ${
                    active
                      ? "bg-ink-900 text-white dark:bg-brand-600"
                      : "text-ink-600 dark:text-ink-300"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
          <div className="hidden md:block text-sm font-medium text-ink-500">
            {t.headerTitle}
          </div>
          <div className="flex items-center gap-2">
            <LanguageSwitcher locale={locale} />
            <ThemeToggle />
            <button
              type="button"
              onClick={handleLogout}
              className="md:hidden inline-flex items-center rounded-lg border border-ink-200 dark:border-ink-700 px-2.5 py-1.5 text-xs font-medium text-rose-600"
            >
              {t.logoutShort}
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
