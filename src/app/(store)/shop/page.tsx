import Link from "next/link";
import { prisma } from "@/lib/db";
import { getServerLocale } from "@/lib/locale-server";
import { dictionary } from "@/lib/i18n";
import { ProductCard } from "@/components/ProductCard";
import { ShopFilters } from "@/components/ShopFilters";

export const dynamic = "force-dynamic";

type Props = {
  searchParams: Promise<{
    q?: string;
    category?: string;
    size?: string;
    color?: string;
    minPrice?: string;
    maxPrice?: string;
    sort?: string;
    featured?: string;
    new?: string;
  }>;
};

export default async function ShopPage({ searchParams }: Props) {
  const [locale, sp] = await Promise.all([getServerLocale(), searchParams]);
  const t = dictionary[locale];

  const q = sp.q?.trim() || "";
  const category = sp.category?.trim() || "";
  const size = sp.size?.trim() || "";
  const color = sp.color?.trim() || "";
  const minPrice = Number(sp.minPrice || 0);
  const maxPrice = Number(sp.maxPrice || 0);
  const sort = sp.sort || "newest";

  const where: Record<string, unknown> = { isActive: true };
  if (sp.featured === "1") where.isFeatured = true;
  if (sp.new === "1") where.isNewArrival = true;
  if (category) where.category = { slug: category, isActive: true };
  if (q) {
    where.OR = [
      { nameFr: { contains: q } },
      { nameAr: { contains: q } },
      { descFr: { contains: q } },
      { descAr: { contains: q } },
      { sku: { contains: q } },
    ];
  }
  if (minPrice > 0 || maxPrice > 0) {
    const pf: Record<string, number> = {};
    if (minPrice > 0 && Number.isFinite(minPrice)) pf.gte = Math.floor(minPrice);
    if (maxPrice > 0 && Number.isFinite(maxPrice)) pf.lte = Math.floor(maxPrice);
    where.priceDzd = pf;
  }
  if (size) where.sizes = { some: { label: size } };
  if (color) {
    where.colors = {
      some: { OR: [{ nameFr: color }, { nameAr: color }] },
    };
  }

  const orderBy =
    sort === "price_asc"
      ? { priceDzd: "asc" as const }
      : sort === "price_desc"
      ? { priceDzd: "desc" as const }
      : { createdAt: "desc" as const };

  const [products, categories, allSizes, allColors] = await Promise.all([
    prisma.product.findMany({
      where,
      orderBy,
      include: {
        category: { select: { nameAr: true, nameFr: true } },
        images: { orderBy: [{ isPrimary: "desc" }, { sortOrder: "asc" }] },
        sizes: true,
        colors: true,
      },
    }),
    prisma.category.findMany({
      where: { isActive: true },
      orderBy: [{ sortOrder: "asc" }, { nameFr: "asc" }],
      select: { slug: true, nameAr: true, nameFr: true },
    }),
    prisma.productSize.findMany({
      where: { product: { isActive: true } },
      select: { label: true },
      distinct: ["label"],
      orderBy: { label: "asc" },
    }),
    prisma.productColor.findMany({
      where: { product: { isActive: true } },
      select: { nameFr: true, nameAr: true, hexCode: true },
    }),
  ]);

  const uniqueColors = Array.from(
    new Map(allColors.map((c) => [c.nameFr, c])).values()
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="font-serif text-3xl font-bold text-ink-900 dark:text-white">
          {t.shop.title}
        </h1>
        <p className="mt-1 text-sm text-ink-600 dark:text-ink-400">
          {t.shop.subtitle}
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        <ShopFilters
          locale={locale}
          t={t}
          categories={categories}
          sizes={allSizes.map((s) => s.label)}
          colors={uniqueColors}
        />

        <div className="flex-1">
          <div className="mb-4 flex items-center justify-between text-xs text-ink-500 dark:text-ink-400">
            <span>
              {products.length} {t.shop.results}
            </span>
          </div>

          {products.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-ink-300 dark:border-ink-700 bg-white dark:bg-ink-900/40 p-12 text-center">
              <p className="text-sm text-ink-600 dark:text-ink-400">
                {t.shop.noResults}
              </p>
              <Link
                href="/shop"
                className="mt-4 inline-flex rounded-full border border-ink-300 dark:border-ink-700 px-5 py-2 text-xs font-semibold text-ink-800 dark:text-ink-200 hover:border-brand-500"
              >
                {t.shop.clearFilters}
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} locale={locale} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
