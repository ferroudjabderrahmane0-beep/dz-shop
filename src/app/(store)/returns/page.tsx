import { getServerLocale } from "@/lib/locale-server";

export const dynamic = "force-dynamic";

export default async function ReturnsPage() {
  const locale = await getServerLocale();
  const isAr = locale === "ar";

  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8 space-y-6">
      <h1 className="font-serif text-3xl font-bold text-ink-950 dark:text-white sm:text-4xl">
        {isAr ? "سياسة الاستبدال والإرجاع" : "Politique de retours et échanges"}
      </h1>
      <div className="space-y-4 text-sm leading-relaxed text-ink-700 dark:text-ink-300">
        <p>
          {isAr
            ? "رضاكم أولويتنا. إذا كان هناك أي مشكل في المقاس أو عيب في التصنيع، تواصلوا معنا مباشرة عبر واتساب خلال 48 ساعة من استلام المنتج."
            : "Votre satisfaction est notre priorité. En cas d’erreur de taille ou de défaut constaté à la réception, contactez-nous sur WhatsApp dans un délai de 48 heures."}
        </p>
        <p>
          {isAr
            ? "يشترط للاستبدال أن يكون المنتج في حالته الأصلية، غير مستعمل، وببطاقته الأصلية."
            : "Tout article échangé doit être neuf, non porté et accompagné de son emballage et étiquette d’origine."}
        </p>
      </div>
    </div>
  );
}
