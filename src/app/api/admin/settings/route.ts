import { NextResponse } from "next/server";
import { getStoreSettings, prisma } from "@/lib/db";
import { requireAdminApi } from "@/lib/auth";
import { storeSettingsSchema } from "@/lib/validators";
import { sanitizeWhatsappNumber } from "@/lib/algeria";

export async function GET() {
  const auth = await requireAdminApi();
  if (auth.error) return auth.error;

  const settings = await getStoreSettings();
  return NextResponse.json({ settings });
}

export async function PATCH(req: Request) {
  const auth = await requireAdminApi();
  if (auth.error) return auth.error;

  try {
    const body = await req.json();
    const parsed = storeSettingsSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid settings data." },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const settings = await prisma.storeSettings.upsert({
      where: { id: 1 },
      update: {
        storeNameAr: d.storeNameAr,
        storeNameFr: d.storeNameFr,
        taglineAr: d.taglineAr,
        taglineFr: d.taglineFr,
        logoUrl: d.logoUrl || null,
        whatsappNumber: sanitizeWhatsappNumber(d.whatsappNumber),
        contactPhone: d.contactPhone,
        contactEmail: d.contactEmail,
        addressAr: d.addressAr,
        addressFr: d.addressFr,
        instagramUrl: d.instagramUrl || null,
        facebookUrl: d.facebookUrl || null,
        tiktokUrl: d.tiktokUrl || null,
        lowStockThreshold: d.lowStockThreshold,
      },
      create: {
        id: 1,
        storeNameAr: d.storeNameAr,
        storeNameFr: d.storeNameFr,
        taglineAr: d.taglineAr,
        taglineFr: d.taglineFr,
        logoUrl: d.logoUrl || null,
        whatsappNumber: sanitizeWhatsappNumber(d.whatsappNumber),
        contactPhone: d.contactPhone,
        contactEmail: d.contactEmail,
        addressAr: d.addressAr,
        addressFr: d.addressFr,
        instagramUrl: d.instagramUrl || null,
        facebookUrl: d.facebookUrl || null,
        tiktokUrl: d.tiktokUrl || null,
        lowStockThreshold: d.lowStockThreshold,
      },
    });

    return NextResponse.json({ settings });
  } catch {
    return NextResponse.json(
      { error: "Failed to save store settings." },
      { status: 500 }
    );
  }
}
