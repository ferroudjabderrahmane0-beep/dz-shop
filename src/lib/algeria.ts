export function normalizeAlgerianPhone(input: string): string | null {
  const cleaned = input.replace(/[\s\-().]/g, "");
  let digits = cleaned;
  if (digits.startsWith("+213")) {
    digits = "0" + digits.slice(4);
  } else if (digits.startsWith("00213")) {
    digits = "0" + digits.slice(5);
  } else if (digits.startsWith("213") && digits.length === 12) {
    digits = "0" + digits.slice(3);
  }
  return /^0[567]\d{8}$/.test(digits) ? digits : null;
}

export function sanitizeWhatsappNumber(input: string): string {
  const digits = input.replace(/\D/g, "");
  if (digits.startsWith("0")) {
    return "213" + digits.slice(1);
  }
  return digits || "213550000000";
}
