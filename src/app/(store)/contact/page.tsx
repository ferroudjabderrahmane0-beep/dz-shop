import { Instagram, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { getStoreSettings } from "@/lib/db";
import { getServerLocale } from "@/lib/locale-server";
import { sanitizeWhatsappNumber } from "@/lib/algeria";
import { safeExternalUrl } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function ContactPage() {
  const [locale, settings] = await Promise.all([
    getServerLocale(),
    getStoreSettings(),
  ]);
  const isAr = locale === "ar";
  const address = isAr ? settings.addressAr : settings.addressFr;
  const waHref = `https://wa.me/${sanitizeWhatsappNumber(settings.whatsappNumber)}`;
  const ig = safeExternalUrl(settings.instagramUrl);
  const fb = safeExternalUrl(settings.facebookUrl);
  const tt = safeExternalUrl(settings.tiktokUrl);

  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
      <h1 className="font-serif text-3xl font-bold text-ink-950 dark:text-white sm:text-4xl">
        {isAr ? "تواصل معنا" : "Contactez-nous"}
      </h1>
      <p className="mt-3 text-sm text-ink-600 dark:text-ink-400 leading-relaxed">
        {isAr
          ? "فريقنا متاح للرد على استفساراتكم حول المقاسات، الألوان، والتوفر عبر واتساب أو الهاتف."
          : "Notre équipe est disponible pour répondre à vos questions sur les tailles, couleurs et disponibilités via WhatsApp ou téléphone."}
      </p>

      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col gap-3 rounded-2xl border border-emerald-200 dark:border-emerald-900 bg-emerald-50/70 dark:bg-emerald-950/30 p-6 transition-all hover:shadow-md"
        >
          <MessageCircle className="h-7 w-7 text-emerald-600 dark:text-emerald-400" />
          <div>
            <h2 className="text-base font-semibold text-ink-900 dark:text-white">
              WhatsApp
            </h2>
            <p className="mt-1 text-sm text-ink-600 dark:text-ink-300" dir="ltr">
              +{sanitizeWhatsappNumber(settings.whatsappNumber)}
            </p>
            <p className="mt-2 text-xs font-medium text-emerald-700 dark:text-emerald-300">
              {isAr ? "افتح محادثة واتساب ←" : "Ouvrir WhatsApp →"}
            </p>
          </div>
        </a>

        <div className="flex flex-col gap-3 rounded-2xl border border-ink-200 dark:border-ink-800 bg-white dark:bg-ink-900/60 p-6">
          <Phone className="h-7 w-7 text-brand-600" />
          <div>
            <h2 className="text-base font-semibold text-ink-900 dark:text-white">
              {isAr ? "الهاتف" : "Téléphone"}
            </h2>
            <p className="mt-1 text-sm text-ink-600 dark:text-ink-300" dir="ltr">
              {settings.contactPhone}
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-3 rounded-2xl border border-ink-200 dark:border-ink-800 bg-white dark:bg-ink-900/60 p-6">
          <Mail className="h-7 w-7 text-brand-600" />
          <div>
            <h2 className="text-base font-semibold text-ink-900 dark:text-white">
              {isAr ? "البريد الإلكتروني" : "Email"}
            </h2>
            <p className="mt-1 text-sm text-ink-600 dark:text-ink-300">
              {settings.contactEmail}
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-3 rounded-2xl border border-ink-200 dark:border-ink-800 bg-white dark:bg-ink-900/60 p-6">
          <MapPin className="h-7 w-7 text-brand-600" />
          <div>
            <h2 className="text-base font-semibold text-ink-900 dark:text-white">
              {isAr ? "الموقع" : "Localisation"}
            </h2>
            <p className="mt-1 text-sm text-ink-600 dark:text-ink-300">
              {address}
            </p>
          </div>
        </div>
      </div>

      {(ig || fb || tt) && (
        <div className="mt-10 rounded-2xl border border-ink-200 dark:border-ink-800 bg-white dark:bg-ink-900/60 p-6">
          <h2 className="text-sm font-semibold text-ink-900 dark:text-white mb-4">
            {isAr ? "تابعنا على شبكات التواصل" : "Réseaux sociaux"}
          </h2>
          <div className="flex flex-wrap gap-3">
            {ig && (
              <a
                href={ig}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-ink-200 dark:border-ink-700 px-4 py-2 text-sm font-medium hover:border-brand-500"
              >
                <Instagram className="h-4 w-4" />
                Instagram
              </a>
            )}
            {fb && (
              <a
                href={fb}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-ink-200 dark:border-ink-700 px-4 py-2 text-sm font-medium hover:border-brand-500"
              >
                Facebook
              </a>
            )}
            {tt && (
              <a
                href={tt}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-ink-200 dark:border-ink-700 px-4 py-2 text-sm font-medium hover:border-brand-500"
              >
                TikTok
              </a>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
