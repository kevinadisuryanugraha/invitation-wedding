import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";

export interface GuestPhotoRecord {
  id: string;
  filename: string;
  url: string;
  guestName: string;
  caption: string;
  createdAt: string;
  storage: "local" | "cloudinary";
}

const STORAGE_DIR = path.join(process.cwd(), "storage", "guest-photos");
const MANIFEST_PATH = path.join(STORAGE_DIR, "manifest.json");
const SAFE_FILENAME_RE = /^[a-zA-Z0-9_-]+\.(jpg|jpeg|png|webp)$/;

// Storage permanen: Cloudinary (unsigned upload preset).
// Tanpa credential env, sistem jatuh ke storage lokal — cukup untuk dev,
// tapi TIDAK untuk produksi Vercel (disk ephemeral, foto hilang per deploy).
const CLOUD_NAME = process.env.CLOUDINARY_CLOUD_NAME;
const UPLOAD_PRESET = process.env.CLOUDINARY_UPLOAD_PRESET;
const CLOUDINARY_ENABLED = Boolean(CLOUD_NAME && UPLOAD_PRESET);

let writeQueue: Promise<unknown> = Promise.resolve();

async function ensureStorage(): Promise<void> {
  await mkdir(STORAGE_DIR, { recursive: true });
}

export function getStorageDir(): string {
  return STORAGE_DIR;
}

export function isSafeFilename(filename: string): boolean {
  return SAFE_FILENAME_RE.test(filename);
}

export function sanitizeText(value: unknown, maxLen: number): string {
  if (typeof value !== "string") return "";
  return value
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLen);
}

export function detectImageExtension(
  bytes: Uint8Array
): "jpg" | "png" | "webp" | null {
  if (bytes.length < 12) return null;

  // JPEG: FF D8 FF
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
    return "jpg";
  }

  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47
  ) {
    return "png";
  }

  // WEBP: "RIFF" .... "WEBP"
  const riff =
    bytes[0] === 0x52 &&
    bytes[1] === 0x49 &&
    bytes[2] === 0x46 &&
    bytes[3] === 0x46;
  const webp =
    bytes[8] === 0x57 &&
    bytes[9] === 0x45 &&
    bytes[10] === 0x42 &&
    bytes[11] === 0x50;
  if (riff && webp) {
    return "webp";
  }

  return null;
}

export function isCloudinaryEnabled(): boolean {
  return CLOUDINARY_ENABLED;
}

async function uploadToCloudinary(
  buffer: Buffer,
  id: string
): Promise<string> {
  const form = new FormData();
  form.append("file", new Blob([new Uint8Array(buffer)]), `${id}.jpg`);
  form.append("upload_preset", UPLOAD_PRESET as string);
  form.append("public_id", id);

  const res = await fetch(
    `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
    { method: "POST", body: form }
  );

  if (!res.ok) {
    throw new Error(`cloudinary_upload_failed_${res.status}`);
  }

  const data = (await res.json()) as { secure_url?: string };
  if (!data.secure_url) {
    throw new Error("cloudinary_missing_secure_url");
  }

  return data.secure_url;
}

export async function listGuestPhotos(): Promise<GuestPhotoRecord[]> {
  await ensureStorage();
  try {
    const raw = await readFile(MANIFEST_PATH, "utf8");
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed;
  } catch {
    return [];
  }
}

export async function saveGuestPhoto(params: {
  buffer: Buffer;
  ext: "jpg" | "png" | "webp";
  guestName: string;
  caption: string;
}): Promise<GuestPhotoRecord> {
  const id = `${Date.now()}-${crypto.randomBytes(4).toString("hex")}`;
  const filename = `${id}.${params.ext}`;

  let url: string;
  let storage: GuestPhotoRecord["storage"] = "local";

  if (CLOUDINARY_ENABLED) {
    try {
      url = await uploadToCloudinary(params.buffer, id);
      storage = "cloudinary";
    } catch {
      // Gagal upload Cloudinary → jatuh ke lokal agar momen tamu tidak hilang.
      url = `/api/guest-photos/file/${filename}`;
    }
  } else {
    url = `/api/guest-photos/file/${filename}`;
  }

  const record: GuestPhotoRecord = {
    id,
    filename,
    url,
    guestName: params.guestName || "Tamu Undangan",
    caption: params.caption,
    createdAt: new Date().toISOString(),
    storage,
  };

  const task = writeQueue.then(async () => {
    await ensureStorage();
    if (storage === "local") {
      await writeFile(path.join(STORAGE_DIR, filename), params.buffer);
    }
    const current = await listGuestPhotos();
    const updated = [record, ...current].slice(0, 200);
    await writeFile(MANIFEST_PATH, JSON.stringify(updated, null, 2), "utf8");
    return record;
  });

  writeQueue = task.catch(() => undefined);
  return task;
}
