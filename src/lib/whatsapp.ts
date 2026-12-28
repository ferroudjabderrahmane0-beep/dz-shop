import { sanitizeWhatsappNumber } from "./algeria";

export type WhatsappInquiryPayload = {
  productName: string;
  productId: string;
  priceDzd: number;
  size: string;
  color: string;
  locale: "ar" | "fr";
  productUrl?: string;
};

function fmt(amount: number): string {
  return `${amount.toLocaleString("fr-DZ")} DZD`;
}

export function buildWhatsappProductMessage(
  payload: WhatsappInquiryPayload
): string {
  if (payload.locale === "ar") {
    const lines = [
      `السلام عليكم، أنا مهتم(ة) بهذا المنتج:`,
      ``,
      `المنتج: ${payload.productName}`,
      `معرف المنتج (ID): ${payload.productId}`,
      `السعر: ${fmt(payload.priceDzd)}`,
      `المقاس المختار: ${payload.size}`,
      `اللون المختار: ${payload.color}`,
    ];
    if (payload.productUrl) {
      lines.push(`الرابط: ${payload.productUrl}`);
    }
    lines.push(``);
    lines.push(`هل هو متوفر حالياً؟ شكراً.`);
    return lines.join("\n");
  }

  const lines = [
    `Bonjour, je suis intéressé(e) par ce produit :`,
    ``,
    `Produit : ${payload.productName}`,
    `ID Produit : ${payload.productId}`,
    `Prix : ${fmt(payload.priceDzd)}`,
    `Taille choisie : ${payload.size}`,
    `Couleur choisie : ${payload.color}`,
  ];
  if (payload.productUrl) {
    lines.push(`Lien : ${payload.productUrl}`);
  }
  lines.push(``);
  lines.push(`Est-il disponible actuellement ? Merci.`);
  return lines.join("\n");
}

export function buildWhatsappUrl(
  businessNumber: string,
  message: string
): string {
  const digits = sanitizeWhatsappNumber(businessNumber);
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
