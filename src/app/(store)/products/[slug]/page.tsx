import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma, getStoreSettings } from "@/lib/db";
import { getServerLocale } from "@/lib/locale-server";
import { ProductDetailClient } from "@/components/ProductDetailClient";
import { ProductCard } from "@/components/ProductCard";

export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = await prisma.product.findFirst({
    where: { slug, isActive: true },
    include: { images: { orderBy: [{ isPrimary: "desc" }, { sortOrder: "asc" }] } },
  });

  if (!product) return { title: "Produit introuvable" };

  return {
    title: product.nameFr,
    description: product.descFr.slice(0, 160),
    openGraph: {
      title: `${product.nameFr} — ${product.priceDzd} DZD`,
      description: product.descFr.slice(0, 160),
      images: product.images[0] ? [{ url: product.images[0].url }] : [],
    },
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const [{ slug }, locale, settings] = await Promise.all([
    params,
    getServerLocale(),
    getStoreSettings(),
  ]);

  const product = await prisma.product.findFirst({
    where: { slug, isActive: true },
    include: {
      category: true,
      images: { orderBy: [{ isPrimary: "desc" }, { sortOrder: "asc" }] },
      sizes: { orderBy: { label: "asc" } },
      colors: true,
    },
  });

  if (!product) notFound();

  const related = await prisma.product.findMany({
    where: {
      isActive: true,
      categoryId: product.categoryId,
      id: { not: product.id },
    },
    include: {
      category: { select: { nameAr: true, nameFr: true } },
      images: { orderBy: [{ isPrimary: "desc" }, { sortOrder: "asc" }] },
      sizes: true,
      colors: true,
    },
    take: 4,
  });

  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const productUrl = `${baseUrl}/products/${product.slug}`;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <nav className="mb-6 flex items-center gap-2 text-xs text-ink-500">
        <Link href="/" className="hover:text-brand-600">
          {locale === "ar" ? "الرئيسية" : "Accueil"}
        </Link>
        <span>/</span>
        <Link href="/shop" className="hover:text-brand-600">
          {locale === "ar" ? "المتجر" : "Boutique"}
        </Link>
        <span>/</span>
        <span className="text-ink-900 dark:text-white line-clamp-1">
          {locale === "ar" ? product.nameAr : product.nameFr}
        </span>
      </nav>

      <ProductDetailClient
        locale={locale}
        whatsappNumber={settings.whatsappNumber}
        productUrl={productUrl}
        product={product}
      />

      {related.length > 0 && (
        <section className="mt-20">
          <h2 className="mb-6 text-2xl font-bold text-ink-900 dark:text-white">
            {locale === "ar" ? "منتجات مشابهة" : "Vous aimerez aussi"}
          </h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} locale={locale} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
