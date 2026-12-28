import Link from "next/link";
import { formatDzd } from "@/lib/format";
import type { Locale } from "@/lib/i18n";

export type ProductCardData = {
  id: string;
  slug: string;
  nameAr: string;
  nameFr: string;
  priceDzd: number;
  compareAtDzd: number | null;
  stock: number;
  isAvailable: boolean;
  isFeatured: boolean;
  isNewArrival: boolean;
  category: { nameAr: string; nameFr: string };
  images: { url: string; altText: string | null; isPrimary: boolean }[];
  colors: { hexCode: string; nameFr: string; nameAr: string }[];
};

export function ProductCard({
  product,
  locale,
}: {
  product: ProductCardData;
  locale: Locale;
}) {
  const name = locale === "ar" ? product.nameAr : product.nameFr;
  const catName =
    locale === "ar" ? product.category.nameAr : product.category.nameFr;
  const primaryImage =
    product.images.find((i) => i.isPrimary) || product.images[0];
  const available = product.isAvailable && product.stock > 0;
  const hasDiscount =
    product.compareAtDzd && product.compareAtDzd > product.priceDzd;

  return (
    <Link
      href={`/products/${product.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-ink-200/70 dark:border-ink-800/80 bg-white dark:bg-ink-900/60 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:border-brand-300 dark:hover:border-brand-700"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-ink-100 dark:bg-ink-800">
        {primaryImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={primaryImage.url}
            alt={primaryImage.altText || name}
            loading="lazy"
            className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-xs text-ink-400">
            {locale === "ar" ? "لا توجد صورة" : "Sans image"}
          </div>
        )}

        {/* Badges */}
        <div className="absolute top-3 start-3 flex flex-wrap gap-1.5">
          {!available ? (
            <span className="rounded-full bg-ink-900/85 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
              {locale === "ar" ? "غير متوفر" : "Indisponible"}
            </span>
          ) : (
            <>
              {product.isNewArrival && (
                <span className="rounded-full bg-white/95 dark:bg-ink-950/90 px-2.5 py-1 text-[11px] font-semibold text-ink-900 dark:text-white backdrop-blur-sm">
                  {locale === "ar" ? "جديد" : "Nouveau"}
                </span>
              )}
              {hasDiscount && (
                <span className="rounded-full bg-brand-600 px-2.5 py-1 text-[11px] font-semibold text-white">
                  {locale === "ar" ? "تخفيض" : "Promo"}
                </span>
              )}
            </>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <span className="text-[11px] font-medium uppercase tracking-wider text-ink-500 dark:text-ink-400">
          {catName}
        </span>
        <h3 className="mt-1 line-clamp-1 text-sm font-semibold text-ink-900 dark:text-white group-hover:text-brand-700 dark:group-hover:text-brand-400 transition-colors">
          {name}
        </h3>

        <div className="mt-auto pt-3 flex items-center justify-between gap-2">
          <div className="flex items-baseline gap-2">
            <span className="text-sm font-bold text-ink-900 dark:text-white">
              {formatDzd(product.priceDzd, locale)}
            </span>
            {hasDiscount && product.compareAtDzd && (
              <span className="text-xs text-ink-400 line-through">
                {formatDzd(product.compareAtDzd, locale)}
              </span>
            )}
          </div>

          {product.colors.length > 0 && (
            <div className="flex items-center -space-x-1 rtl:space-x-reverse">
              {product.colors.slice(0, 4).map((c, idx) => (
                <span
                  key={`${c.hexCode}-${idx}`}
                  title={locale === "ar" ? c.nameAr : c.nameFr}
                  style={{ backgroundColor: c.hexCode }}
                  className="h-3.5 w-3.5 rounded-full border border-white dark:border-ink-900 ring-1 ring-ink-200 dark:ring-ink-700"
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
