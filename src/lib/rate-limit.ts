// Pembatas laju sederhana in-memory per instance server.
// Catatan serverless: batas berlaku per instance — Vercel dapat menjalankan
// beberapa instance sehingga ini garda pertama, bukan pembatas absolut.
// Garda kedua: cap total manifest 200 foto di guest-gallery-store.ts.
const WINDOW_MS = 60 * 60 * 1000; // 1 jam
const MAX_REQUESTS = 5;

const hits = new Map<string, number[]>();

export function clientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  const ip = forwarded?.split(",")[0]?.trim();
  return ip && ip.length > 0 ? ip : "unknown";
}

export function isRateLimited(key: string): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);

  if (recent.length >= MAX_REQUESTS) {
    hits.set(key, recent);
    return true;
  }

  recent.push(now);
  hits.set(key, recent);

  if (hits.size > 1000) {
    for (const [k, times] of hits) {
      if (times.every((t) => now - t >= WINDOW_MS)) hits.delete(k);
    }
  }

  return false;
}
