import Link from "next/link";
import { Instagram, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import type { Dictionary, Locale } from "@/lib/i18n";
import { sanitizeWhatsappNumber } from "@/lib/algeria";
import { safeExternalUrl } from "@/lib/format";

type Settings = {
  storeNameAr: string;
  storeNameFr: string;
  taglineAr: string;
  taglineFr: string;
  whatsappNumber: string;
  contactPhone: string;
  contactEmail: string;
  addressAr: string;
  addressFr: string;
  instagramUrl: string | null;
  facebookUrl: string | null;
  tiktokUrl: string | null;
};

export function StoreFooter({
  locale,
  t,
  settings,
}: {
  locale: Locale;
  t: Dictionary;
  settings: Settings;
}) {
  const storeName = locale === "ar" ? settings.storeNameAr : settings.storeNameFr;
  const tagline = locale === "ar" ? settings.taglineAr : settings.taglineFr;
  const address = locale === "ar" ? settings.addressAr : settings.addressFr;
  const waHref = `https://wa.me/${sanitizeWhatsappNumber(settings.whatsappNumber)}`;
  const ig = safeExternalUrl(settings.instagramUrl);
  const fb = safeExternalUrl(settings.facebookUrl);
  const tt = safeExternalUrl(settings.tiktokUrl);

  return (
    <footer className="mt-20 border-t border-ink-200 dark:border-ink-800 bg-white dark:bg-[#0b0b0a]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          <div className="md:col-span-1 space-y-3">
            <h3 className="text-lg font-semibold text-ink-900 dark:text-white">
              {storeName}
            </h3>
            <p className="text-sm text-ink-600 dark:text-ink-400 leading-relaxed">
              {tagline}
            </p>
            <div className="flex items-center gap-2 pt-2">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-ink-200 dark:border-ink-800 text-emerald-600 dark:text-emerald-400 hover:border-emerald-500 transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
              {ig && (
                <a
                  href={ig}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-ink-200 dark:border-ink-800 text-ink-700 dark:text-ink-300 hover:border-brand-500 transition-colors"
                >
                  <Instagram className="h-4 w-4" />
                </a>
              )}
              {fb && (
                <a
                  href={fb}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center justify-center rounded-full border border-ink-200 dark:border-ink-800 px-3 text-xs font-semibold text-ink-700 dark:text-ink-300 hover:border-brand-500 transition-colors"
                >
                  FB
                </a>
              )}
              {tt && (
                <a
                  href={tt}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center justify-center rounded-full border border-ink-200 dark:border-ink-800 px-3 text-xs font-semibold text-ink-700 dark:text-ink-300 hover:border-brand-500 transition-colors"
                >
                  TT
                </a>
              )}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-ink-900 dark:text-white mb-4">
              {t.footer.shop}
            </h4>
            <ul className="space-y-2.5 text-sm text-ink-600 dark:text-ink-400">
              <li>
                <Link href="/shop" className="hover:text-brand-600 transition-colors">
                  {t.nav.shop}
                </Link>
              </li>
              <li>
                <Link href="/shop?featured=1" className="hover:text-brand-600 transition-colors">
                  {t.home.featured}
                </Link>
              </li>
              <li>
                <Link href="/shop?new=1" className="hover:text-brand-600 transition-colors">
                  {t.home.newArrivals}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-ink-900 dark:text-white mb-4">
              {t.footer.info}
            </h4>
            <ul className="space-y-2.5 text-sm text-ink-600 dark:text-ink-400">
              <li>
                <Link href="/about" className="hover:text-brand-600 transition-colors">
                  {t.footer.about}
                </Link>
              </li>
              <li>
                <Link href="/delivery" className="hover:text-brand-600 transition-colors">
                  {t.footer.delivery}
                </Link>
              </li>
              <li>
                <Link href="/returns" className="hover:text-brand-600 transition-colors">
                  {t.footer.returns}
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-brand-600 transition-colors">
                  {t.footer.privacy}
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-brand-600 transition-colors">
                  {t.footer.terms}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-ink-900 dark:text-white mb-4">
              {t.footer.contact}
            </h4>
            <ul className="space-y-2.5 text-sm text-ink-600 dark:text-ink-400">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-brand-600 shrink-0" />
                <span dir="ltr">{settings.contactPhone}</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-brand-600 shrink-0" />
                <span>{settings.contactEmail}</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-brand-600 shrink-0 mt-0.5" />
                <span>{address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-ink-200 dark:border-ink-800 pt-6 text-xs text-ink-500">
          <p>
            © {new Date().getFullYear()} {storeName}. {t.footer.rights}
          </p>
          <p>
            {locale === "ar"
              ? "كتالوج عرض المنتجات • التواصل والطلب مباشرة عبر واتساب • العملة: دج (DZD)"
              : "Catalogue en ligne • Commande directe via WhatsApp • Devise : Dinar Algérien (DZD)"}
          </p>
        </div>
      </div>
    </footer>
  );
}
