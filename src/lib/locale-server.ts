import { cookies } from "next/headers";
import { LOCALE_COOKIE, Locale, normalizeLocale } from "./i18n";

export async function getServerLocale(): Promise<Locale> {
  const cookieStore = await cookies();
  return normalizeLocale(cookieStore.get(LOCALE_COOKIE)?.value);
}
