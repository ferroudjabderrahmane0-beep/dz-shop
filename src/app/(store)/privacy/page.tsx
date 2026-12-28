import { getServerLocale } from "@/lib/locale-server";

export const dynamic = "force-dynamic";

export default async function PrivacyPage() {
  const locale = await getServerLocale();
  const isAr = locale === "ar";

  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8 space-y-6">
      <h1 className="font-serif text-3xl font-bold text-ink-950 dark:text-white sm:text-4xl">
        {isAr ? "سياسة الخصوصية" : "Politique de confidentialité"}
      </h1>
      <div className="space-y-4 text-sm leading-relaxed text-ink-700 dark:text-ink-300">
        <p>
          {isAr
            ? "هذا الموقع هو كتالوج عرض منتجات فقط. لا نجمع بيانات حسابات زبائن ولا نطلب التسجيل أو تخزين بيانات الدفع البنكي."
            : "Ce site est un catalogue de présentation en ligne. Nous ne créons aucun compte client et ne collectons aucune donnée bancaire."}
        </p>
        <p>
          {isAr
            ? "عند النقر على زر واتساب، يتم توجيهك إلى تطبيق واتساب للتواصل المباشر مع البائع وفق سياسة الخصوصية الخاصة بشركة WhatsApp."
            : "Lorsque vous cliquez sur le bouton WhatsApp, vous êtes redirigé vers l’application WhatsApp pour échanger directement avec le vendeur."}
        </p>
        <p>
          {isAr
            ? "نستخدم ملف تعريف ارتباط تقني بسيط لحفظ اللغة المختارة (العربية أو الفرنسية) وتفضيل المظهر (فاتح أو داكن)."
            : "Nous utilisons uniquement un cookie technique fonctionnel pour mémoriser votre langue (Français ou Arabe) ainsi que votre préférence de thème."}
        </p>
      </div>
    </div>
  );
}
