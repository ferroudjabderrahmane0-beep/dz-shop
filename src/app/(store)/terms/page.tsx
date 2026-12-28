import { getServerLocale } from "@/lib/locale-server";

export const dynamic = "force-dynamic";

export default async function TermsPage() {
  const locale = await getServerLocale();
  const isAr = locale === "ar";

  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8 space-y-6">
      <h1 className="font-serif text-3xl font-bold text-ink-950 dark:text-white sm:text-4xl">
        {isAr ? "الشروط والأحكام" : "Conditions générales d’utilisation"}
      </h1>
      <div className="space-y-4 text-sm leading-relaxed text-ink-700 dark:text-ink-300">
        <p>
          {isAr
            ? "تُعرض الأسعار بالدينار الجزائري (DZD) وهي قابلة للتحديث في أي وقت دون إشعار مسبق."
            : "Les prix affichés sur ce catalogue sont exprimés en Dinars Algériens (DZD) et peuvent être mis à jour à tout moment."}
        </p>
        <p>
          {isAr
            ? "الضغط على زر واتساب لا يُعد تأكيداً نهائياً للطلب؛ يتم التأكيد النهائي للمخزون والسعر والتوصيل عبر المحادثة المباشرة مع البائع."
            : "Le clic sur le bouton WhatsApp ne vaut pas confirmation automatique de commande. La disponibilité, le prix et la livraison sont validés directement avec le vendeur."}
        </p>
      </div>
    </div>
  );
}
