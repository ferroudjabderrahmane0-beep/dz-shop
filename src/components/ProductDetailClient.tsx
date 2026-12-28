"use client";

import { useState } from "react";
import { CheckCircle2, MessageCircle, XCircle } from "lucide-react";
import { formatDzd } from "@/lib/format";
import { buildWhatsappProductMessage, buildWhatsappUrl } from "@/lib/whatsapp";
import type { Locale } from "@/lib/i18n";

type Props = {
  locale: Locale;
  whatsappNumber: string;
  productUrl: string;
  product: {
    id: string;
    sku: string;
    nameAr: string;
    nameFr: string;
    descAr: string;
    descFr: string;
    priceDzd: number;
    compareAtDzd: number | null;
    stock: number;
    isAvailable: boolean;
    category: { nameAr: string; nameFr: string };
    images: { id: string; url: string; altText: string | null; isPrimary: boolean }[];
    sizes: { id: string; label: string; stock: number }[];
    colors: { id: string; nameAr: string; nameFr: string; hexCode: string; stock: number }[];
  };
};

export function ProductDetailClient({
  locale,
  whatsappNumber,
  productUrl,
  product,
}: Props) {
  const isAr = locale === "ar";
  const name = isAr ? product.nameAr : product.nameFr;
  const description = isAr ? product.descAr : product.descFr;
  const catName = isAr ? product.category.nameAr : product.category.nameFr;

  const sortedImages = [...product.images].sort(
    (a, b) => Number(b.isPrimary) - Number(a.isPrimary)
  );
  const [activeImage, setActiveImage] = useState(sortedImages[0]?.url || "");
  const [selectedSize, setSelectedSize] = useState(
    product.sizes[0]?.label || (isAr ? "قياسي" : "Standard")
  );
  const [selectedColor, setSelectedColor] = useState(
    product.colors[0]
      ? isAr
        ? product.colors[0].nameAr
        : product.colors[0].nameFr
      : isAr
      ? "الافتراضي"
      : "Standard"
  );

  const available = product.isAvailable && product.stock > 0;
  const hasDiscount =
    product.compareAtDzd && product.compareAtDzd > product.priceDzd;

  const whatsappMessage = buildWhatsappProductMessage({
    productName: name,
    productId: product.sku || product.id,
    priceDzd: product.priceDzd,
    size: selectedSize,
    color: selectedColor,
    locale,
    productUrl,
  });

  const whatsappHref = buildWhatsappUrl(whatsappNumber, whatsappMessage);

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
      {/* Gallery */}
      <div className="space-y-4">
        <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-ink-200 dark:border-ink-800 bg-ink-100 dark:bg-ink-900">
          {activeImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={activeImage}
              alt={name}
              className="h-full w-full object-cover object-center"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-sm text-ink-400">
              {isAr ? "لا توجد صورة" : "Aucune image"}
            </div>
          )}
        </div>

        {sortedImages.length > 1 && (
          <div className="grid grid-cols-4 sm:grid-cols-5 gap-3">
            {sortedImages.map((img) => (
              <button
                key={img.id}
                type="button"
                onClick={() => setActiveImage(img.url)}
                className={`aspect-square overflow-hidden rounded-xl border-2 transition-all ${
                  activeImage === img.url
                    ? "border-brand-600 ring-2 ring-brand-500/20"
                    : "border-ink-200 dark:border-ink-800 opacity-75 hover:opacity-100"
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={img.url}
                  alt={img.altText || name}
                  className="h-full w-full object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Product Details */}
      <div className="flex flex-col">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span className="rounded-full bg-brand-100 dark:bg-brand-950 px-3 py-1 text-xs font-semibold text-brand-800 dark:text-brand-300">
            {catName}
          </span>
          {available ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 px-3 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
              <CheckCircle2 className="h-3.5 w-3.5" />
              {isAr ? `متوفر (${product.stock})` : `Disponible (${product.stock})`}
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 dark:bg-rose-950/60 px-3 py-1 text-xs font-semibold text-rose-700 dark:text-rose-300">
              <XCircle className="h-3.5 w-3.5" />
              {isAr ? "غير متوفر حالياً" : "Actuellement indisponible"}
            </span>
          )}
        </div>

        <h1 className="font-serif text-3xl font-bold text-ink-950 dark:text-white sm:text-4xl">
          {name}
        </h1>

        <p className="mt-2 text-xs text-ink-500 dark:text-ink-400">
          ID: <span className="font-mono">{product.sku}</span>
        </p>

        <div className="mt-5 flex items-baseline gap-3">
          <span className="text-3xl font-bold text-ink-950 dark:text-white">
            {formatDzd(product.priceDzd, locale)}
          </span>
          {hasDiscount && product.compareAtDzd && (
            <span className="text-lg text-ink-400 line-through">
              {formatDzd(product.compareAtDzd, locale)}
            </span>
          )}
        </div>

        {/* Size Selection */}
        {product.sizes.length > 0 && (
          <div className="mt-8">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-ink-500 mb-3">
              {isAr ? "اختر المقاس" : "Choisir la taille"}:{" "}
              <span className="text-ink-900 dark:text-white">{selectedSize}</span>
            </h2>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((s) => {
                const isSelected = selectedSize === s.label;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setSelectedSize(s.label)}
                    className={`min-w-[48px] rounded-xl border px-4 py-2 text-sm font-medium transition-colors ${
                      isSelected
                        ? "border-ink-950 bg-ink-950 text-white dark:border-brand-500 dark:bg-brand-500"
                        : "border-ink-200 dark:border-ink-700 bg-white dark:bg-ink-900 text-ink-800 dark:text-ink-200 hover:border-brand-500"
                    }`}
                  >
                    {s.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Color Selection */}
        {product.colors.length > 0 && (
          <div className="mt-6">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-ink-500 mb-3">
              {isAr ? "اختر اللون" : "Choisir la couleur"}:{" "}
              <span className="text-ink-900 dark:text-white">{selectedColor}</span>
            </h2>
            <div className="flex flex-wrap gap-2.5">
              {product.colors.map((c) => {
                const label = isAr ? c.nameAr : c.nameFr;
                const isSelected = selectedColor === label;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setSelectedColor(label)}
                    className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-medium transition-all ${
                      isSelected
                        ? "border-brand-600 bg-brand-50 dark:bg-brand-950 text-ink-950 dark:text-white ring-2 ring-brand-500/20"
                        : "border-ink-200 dark:border-ink-700 bg-white dark:bg-ink-900 text-ink-700 dark:text-ink-200 hover:border-brand-500"
                    }`}
                  >
                    <span
                      className="h-4 w-4 rounded-full border border-ink-300"
                      style={{ backgroundColor: c.hexCode }}
                    />
                    {label}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Direct WhatsApp Button */}
        <div className="mt-8 space-y-3 rounded-2xl border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/60 dark:bg-emerald-950/20 p-5">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-2.5 rounded-full bg-emerald-600 hover:bg-emerald-700 px-6 py-4 text-base font-semibold text-white shadow-sm transition-colors"
          >
            <MessageCircle className="h-5 w-5" />
            {isAr ? "تواصل واطلب عبر واتساب" : "Contacter sur WhatsApp"}
          </a>
          <p className="text-center text-xs text-ink-600 dark:text-ink-400 leading-relaxed">
            {isAr
              ? "سيتم فتح واتساب برسالة جاهزة تحتوي على اسم المنتج، المعرّف (ID)، السعر، المقاس، واللون المختار."
              : "WhatsApp s’ouvrira avec un message pré-rempli contenant le nom du produit, son ID, le prix, la taille et la couleur choisie."}
          </p>
        </div>

        {/* Description */}
        <div className="mt-8 border-t border-ink-200 dark:border-ink-800 pt-6">
          <h2 className="text-sm font-bold text-ink-900 dark:text-white mb-2">
            {isAr ? "وصف المنتج" : "Description"}
          </h2>
          <p className="whitespace-pre-line text-sm leading-relaxed text-ink-600 dark:text-ink-300">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
}
