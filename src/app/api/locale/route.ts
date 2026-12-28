import { NextResponse } from "next/server";
import { LOCALE_COOKIE, normalizeLocale } from "@/lib/i18n";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const locale = normalizeLocale(body?.locale);
    const res = NextResponse.json({ locale });
    res.cookies.set(LOCALE_COOKIE, locale, {
      httpOnly: false,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 365,
    });
    return res;
  } catch {
    return NextResponse.json({ error: "Invalid locale payload" }, { status: 400 });
  }
}
