export function formatDzd(amount: number, locale: "fr" | "ar" = "fr"): string {
  const formatted = new Intl.NumberFormat(locale === "ar" ? "ar-DZ" : "fr-DZ", {
    maximumFractionDigits: 0,
  }).format(amount);
  return locale === "ar" ? `${formatted} دج` : `${formatted} DZD`;
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 120);
}

export function safeExternalUrl(url?: string | null): string | null {
  if (!url) return null;
  const trimmed = url.trim();
  if (trimmed.startsWith("https://") || trimmed.startsWith("http://")) {
    return trimmed;
  }
  return null;
}

export function getDbErrorStatus(err: unknown): { status: number; message: string } {
  if (err && typeof err === "object" && "code" in err) {
    const code = String((err as { code?: unknown }).code);
    if (code === "P2002") {
      return { status: 409, message: "A record with this unique value already exists." };
    }
    if (code === "P2025") {
      return { status: 404, message: "Requested record was not found." };
    }
    if (code === "P2003") {
      return { status: 400, message: "Invalid reference to a related record." };
    }
  }
  return { status: 500, message: "Internal server error." };
}
