import Link from "next/link";
import { ArrowLeft, ArrowRight, MessageCircle, ShieldCheck, Sparkles, Truck } from "lucide-react";
import { prisma, getStoreSettings } from "@/lib/db";
import { getServerLocale } from "@/lib/locale-server";
import { dictionary } from "@/lib/i18n";
import { ProductCard } from "@/components/ProductCard";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [locale, settings, categories, featured, newArrivals, allProducts] =
    await Promise.all([
      getServerLocale(),
      getStoreSettings(),
      prisma.category.findMany({
        where: { isActive: true },
        orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
        include: { _count: { select: { products: { where: { isActive: true } } } } },
        take: 12,
      }),
      prisma.product.findMany({
        where: { isActive: true, isFeatured: true },
        orderBy: { createdAt: "desc" },
        include: {
          category: { select: { nameAr: true, nameFr: true } },
          images: { orderBy: [{ isPrimary: "desc" }, { sortOrder: "asc" }] },
          sizes: true,
          colors: true,
        },
        take: 8,
      }),
      prisma.product.findMany({
        where: { isActive: true, isNewArrival: true },
        orderBy: { createdAt: "desc" },
        include: {
          category: { select: { nameAr: true, nameFr: true } },
          images: { orderBy: [{ isPrimary: "desc" }, { sortOrder: "asc" }] },
          sizes: true,
          colors: true,
        },
        take: 8,
      }),
      prisma.product.findMany({
        where: { isActive: true },
        orderBy: { createdAt: "desc" },
        include: {
          category: { select: { nameAr: true, nameFr: true } },
          images: { orderBy: [{ isPrimary: "desc" }, { sortOrder: "asc" }] },
          sizes: true,
          colors: true,
        },
        take: 12,
      }),
    ]);

  const t = dictionary[locale];
  const isAr = locale === "ar";
  const Arrow = isAr ? ArrowLeft : ArrowRight;
  const storeName = isAr ? settings.storeNameAr : settings.storeNameFr;

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-ink-200/70 dark:border-ink-800 bg-gradient-to-br from-[#f3ede2] via-[#faf9f6] to-[#ebe2d3] dark:from-[#171512] dark:via-[#0f0f0e] dark:to-[#1d1914]">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-300 dark:border-brand-700/60 bg-white/80 dark:bg-ink-900/70 px-3.5 py-1 text-xs font-semibold text-brand-700 dark:text-brand-300">
              <Sparkles className="h-3.5 w-3.5" />
              {isAr ? "تشكيلة حصرية • الجزائر" : "Collection exclusive • Algérie"}
            </span>
            <h1 className="mt-6 font-serif text-4xl font-bold leading-tight tracking-tight text-ink-950 dark:text-white sm:text-5xl lg:text-6xl">
              {isAr
                ? `${storeName} — أناقة عصرية مختارة لك.`
                : `${storeName} — L’élégance moderne à portée de main.`}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-600 dark:text-ink-300 sm:text-lg">
              {isAr
                ? "تصفح تشكيلتنا الكاملة من الملابس، اختر المقاس واللون الذي يناسبك، وتواصل معنا مباشرة عبر واتساب لإتمام طلبك بكل سهولة."
                : "Parcourez notre catalogue de vêtements, sélectionnez votre taille et couleur préférées, puis contactez-nous directement sur WhatsApp."}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 rounded-full bg-ink-950 dark:bg-brand-500 px-6 py-3 text-sm font-semibold text-white transition-transform hover:scale-[1.02] hover:opacity-95"
              >
                {isAr ? "تصفح جميع المنتجات" : "Voir tout le catalogue"}
                <Arrow className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-ink-300 dark:border-ink-700 bg-white/80 dark:bg-ink-900 px-6 py-3 text-sm font-semibold text-ink-900 dark:text-white hover:border-brand-500 transition-colors"
              >
                <MessageCircle className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                {isAr ? "تواصل عبر واتساب" : "Contacter sur WhatsApp"}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights Strip */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="flex items-start gap-3.5 rounded-2xl border border-ink-200/70 dark:border-ink-800 bg-white dark:bg-ink-900/50 p-5">
            <MessageCircle className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <h3 className="text-sm font-semibold text-ink-900 dark:text-white">
                {isAr ? "تواصل مباشر عبر واتساب" : "Contact direct WhatsApp"}
              </h3>
              <p className="mt-1 text-xs text-ink-600 dark:text-ink-400 leading-relaxed">
                {isAr
                  ? "اضغط على زر واتساب في صفحة المنتج مع تفاصيل المقاس واللون والسعر."
                  : "Un clic envoie automatiquement la référence, la taille, la couleur et le prix."}
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3.5 rounded-2xl border border-ink-200/70 dark:border-ink-800 bg-white dark:bg-ink-900/50 p-5">
            <Truck className="h-5 w-5 text-brand-600 shrink-0 mt-0.5" />
            <div>
              <h3 className="text-sm font-semibold text-ink-900 dark:text-white">
                {isAr ? "توصيل متوفر في الجزائر" : "Livraison en Algérie"}
              </h3>
              <p className="mt-1 text-xs text-ink-600 dark:text-ink-400 leading-relaxed">
                {isAr
                  ? "ننسق معك تفاصيل التوصيل مباشرة عبر واتساب."
                  : "Les modalités de livraison sont confirmées directement avec vous sur WhatsApp."}
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3.5 rounded-2xl border border-ink-200/70 dark:border-ink-800 bg-white dark:bg-ink-900/50 p-5">
            <ShieldCheck className="h-5 w-5 text-brand-600 shrink-0 mt-0.5" />
            <div>
              <h3 className="text-sm font-semibold text-ink-900 dark:text-white">
                {isAr ? "الأسعار بالدينار الجزائري" : "Prix clairs en DZD"}
              </h3>
              <p className="mt-1 text-xs text-ink-600 dark:text-ink-400 leading-relaxed">
                {isAr
                  ? "بدون تسجيل حساب أو دفع إلكتروني — تصفح بحرية تامة."
                  : "Sans création de compte ni paiement en ligne. Parcourez librement."}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      {categories.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-4 mb-6">
            <div>
              <h2 className="text-2xl font-bold text-ink-900 dark:text-white">
                {t.home.categories}
              </h2>
              <p className="mt-1 text-sm text-ink-500 dark:text-ink-400">
                {t.home.categoriesSub}
              </p>
            </div>
            <Link
              href="/shop"
              className="inline-flex items-center gap-1 text-sm font-medium text-brand-700 dark:text-brand-400 hover:underline"
            >
              {t.home.viewAll}
              <Arrow className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={`/shop?category=${encodeURIComponent(cat.slug)}`}
                className="group relative flex flex-col justify-end overflow-hidden rounded-2xl border border-ink-200 dark:border-ink-800 bg-ink-100 dark:bg-ink-900 aspect-[4/3] p-5 transition-all hover:border-brand-500 hover:shadow-md"
              >
                {cat.imageUrl && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={cat.imageUrl}
                    alt={isAr ? cat.nameAr : cat.nameFr}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent" />
                <div className="relative">
                  <h3 className="text-base font-semibold text-white">
                    {isAr ? cat.nameAr : cat.nameFr}
                  </h3>
                  <p className="text-xs text-white/80">
                    {cat._count.products} {isAr ? "منتج" : "article(s)"}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Featured Products */}
      {featured.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-4 mb-6">
            <h2 className="text-2xl font-bold text-ink-900 dark:text-white">
              {t.home.featured}
            </h2>
            <Link
              href="/shop?featured=1"
              className="inline-flex items-center gap-1 text-sm font-medium text-brand-700 dark:text-brand-400 hover:underline"
            >
              {t.home.viewAll}
              <Arrow className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} locale={locale} />
            ))}
          </div>
        </section>
      )}

      {/* New Arrivals */}
      {newArrivals.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-4 mb-6">
            <h2 className="text-2xl font-bold text-ink-900 dark:text-white">
              {t.home.newArrivals}
            </h2>
            <Link
              href="/shop?new=1"
              className="inline-flex items-center gap-1 text-sm font-medium text-brand-700 dark:text-brand-400 hover:underline"
            >
              {t.home.viewAll}
              <Arrow className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} locale={locale} />
            ))}
          </div>
        </section>
      )}

      {/* All Products Preview */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4 mb-6">
          <h2 className="text-2xl font-bold text-ink-900 dark:text-white">
            {isAr ? "تشكيلة الكتالوج" : "Catalogue complet"}
          </h2>
          {allProducts.length > 0 && (
            <Link
              href="/shop"
              className="inline-flex items-center gap-1 text-sm font-medium text-brand-700 dark:text-brand-400 hover:underline"
            >
              {t.home.viewAll}
              <Arrow className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>

        {allProducts.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-ink-300 dark:border-ink-700 bg-white dark:bg-ink-900/40 p-12 text-center">
            <h3 className="text-lg font-semibold text-ink-900 dark:text-white">
              {t.home.emptyCatalogTitle}
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm text-ink-600 dark:text-ink-400">
              {t.home.emptyCatalogText}
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-emerald-600 hover:bg-emerald-700 px-6 py-2.5 text-sm font-semibold text-white transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              {isAr ? "تواصل معنا عبر واتساب" : "Nous contacter sur WhatsApp"}
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {allProducts.map((product) => (
              <ProductCard key={product.id} product={product} locale={locale} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
