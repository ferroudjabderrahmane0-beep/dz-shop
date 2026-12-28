import { getServerLocale } from "@/lib/locale-server";

export const dynamic = "force-dynamic";

export default async function DeliveryPage() {
  const locale = await getServerLocale();
  const isAr = locale === "ar";

  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8 space-y-6">
      <h1 className="font-serif text-3xl font-bold text-ink-950 dark:text-white sm:text-4xl">
        {isAr ? "معلومات التوصيل" : "Informations de livraison"}
      </h1>
      <div className="space-y-4 text-sm leading-relaxed text-ink-700 dark:text-ink-300">
        <p>
          {isAr
            ? "يتم تنسيق جميع الطلبات ومواعيد وتكاليف التوصيل مباشرة مع البائع عبر واتساب قبل إرسال الطرد."
            : "Toutes les modalités, délais et frais de livraison sont confirmés directement avec le vendeur sur WhatsApp avant l’expédition."}
        </p>
        <div className="rounded-2xl border border-ink-200 dark:border-ink-800 bg-white dark:bg-ink-900/60 p-6 space-y-3">
          <h2 className="text-base font-semibold text-ink-900 dark:text-white">
            {isAr ? "كيف تتم العملية؟" : "Comment ça fonctionne ?"}
          </h2>
          <ol className="list-decimal list-inside space-y-2">
            <li>
              {isAr
                ? "اختر المنتج، المقاس واللون من الكتالوج."
                : "Choisissez le produit, la taille et la couleur dans le catalogue."}
            </li>
            <li>
              {isAr
                ? "اضغط على زر واتساب لإرسال تفاصيل المنتج تلقائياً."
                : "Cliquez sur le bouton WhatsApp pour envoyer automatiquement les détails de l’article."}
            </li>
            <li>
              {isAr
                ? "نتأكد معك من التوفر، الولاية، البلدية وطريقة الاستلام المناسبة."
                : "Nous confirmons ensemble la disponibilité, la wilaya, la commune et le mode de livraison."}
            </li>
          </ol>
        </div>
      </div>
    </div>
  );
}
