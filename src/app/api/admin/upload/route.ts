import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { saveValidatedImage } from "@/lib/storage";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

export async function POST(req: Request) {
  const auth = await requireAdminApi();
  if (auth.error) return auth.error;

  const ip = getClientIp(req);
  const rl = checkRateLimit(`upload:${ip}`, 40, 10 * 60 * 1000);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: "Upload rate limit exceeded. Please wait a moment." },
      { status: 429 }
    );
  }

  try {
    const formData = await req.formData();
    const files = formData
      .getAll("files")
      .filter((item): item is File => item instanceof File);

    if (files.length === 0) {
      return NextResponse.json(
        { error: "No image files provided." },
        { status: 400 }
      );
    }

    if (files.length > 10) {
      return NextResponse.json(
        { error: "You can upload up to 10 images at a time." },
        { status: 400 }
      );
    }

    const urls: string[] = [];
    for (const file of files) {
      const url = await saveValidatedImage(file);
      urls.push(url);
    }

    return NextResponse.json({ urls }, { status: 201 });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to upload images.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
