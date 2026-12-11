import { NextResponse } from "next/server";
import {
  detectImageExtension,
  listGuestPhotos,
  sanitizeText,
  saveGuestPhoto,
} from "@/lib/guest-gallery-store";
import { clientKey, isRateLimited } from "@/lib/rate-limit";

const MAX_BYTES = 5 * 1024 * 1024; // 5 MB

export async function GET() {
  const photos = await listGuestPhotos();
  return NextResponse.json(
    { photos },
    {
      headers: {
        "Cache-Control": "no-store",
      },
    }
  );
}

export async function POST(request: Request) {
  if (isRateLimited(clientKey(request))) {
    return NextResponse.json(
      { error: "Terlalu banyak unggahan dari perangkat ini. Silakan coba lagi dalam satu jam." },
      { status: 429, headers: { "Retry-After": "3600" } }
    );
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");
    const rawGuestName = formData.get("guestName");
    const rawCaption = formData.get("caption");

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "Berkas foto tidak ditemukan." },
        { status: 400 }
      );
    }

    if (file.size === 0 || file.size > MAX_BYTES) {
      return NextResponse.json(
        { error: "Ukuran foto maksimal 5 MB." },
        { status: 400 }
      );
    }

    const arrayBuf = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuf);
    const ext = detectImageExtension(buffer);

    if (!ext) {
      return NextResponse.json(
        { error: "Format file harus berupa gambar JPG, PNG, atau WebP." },
        { status: 400 }
      );
    }

    const guestName = sanitizeText(rawGuestName, 50) || "Tamu Undangan";
    const caption = sanitizeText(rawCaption, 140);

    const photo = await saveGuestPhoto({
      buffer,
      ext,
      guestName,
      caption,
    });

    return NextResponse.json({ photo }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Gagal menyimpan foto ke galeri acara." },
      { status: 500 }
    );
  }
}
