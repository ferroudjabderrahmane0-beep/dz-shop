import { getStoreSettings } from "@/lib/db";
import { getServerLocale } from "@/lib/locale-server";

export const dynamic = "force-dynamic";

export default async function AboutPage() {
  const [locale, settings] = await Promise.all([
    getServerLocale(),
    getStoreSettings(),
  ]);
  const isAr = locale === "ar";
  const name = isAr ? settings.storeNameAr : settings.storeNameFr;

  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8 space-y-6">
      <h1 className="font-serif text-3xl font-bold text-ink-950 dark:text-white sm:text-4xl">
        {isAr ? `من نحن — ${name}` : `À propos de ${name}`}
      </h1>
      <p className="text-base leading-relaxed text-ink-700 dark:text-ink-300">
        {isAr
          ? `${name} هو متجر وكتالوج أزياء عصري موجه للسوق الجزائري. نحرص على تقديم قطع أنيقة ذات جودة عالية بأسعار واضحة بالدينار الجزائري (DZD).`
          : `${name} est un catalogue de mode contemporaine dédié au marché algérien. Nous sélectionnons des pièces élégantes et soignées avec des prix transparents en Dinars Algériens (DZD).`}
      </p>
      <p className="text-base leading-relaxed text-ink-700 dark:text-ink-300">
        {isAr
          ? "لتجربة تسوق بسيطة وسريعة وبدون تعقيدات، لا نطلب إنشاء حساب ولا نستخدم الدفع الإلكتروني. يمكنك تصفح الكتالوج بحرية والتواصل معنا مباشرة عبر واتساب لتأكيد المقاس واللون والتوفر."
          : "Pour une expérience simple et directe, aucun compte client ni paiement en ligne n’est requis. Parcourez librement le catalogue et contactez-nous directement sur WhatsApp pour confirmer la taille, la couleur et la disponibilité."}
      </p>
    </div>
  );
}
