# Undangan Shaila & Kevin

Undangan pernikahan digital — **Shaila Agustin Safitri & Kevin Adisurya Nugraha**, Sabtu, 26 Desember 2026, Masjid Jami' Ar-Raudhah.

> **Scope perangkat (Revisi R1):** mobile phone only — Android & iOS, termasuk in-app browser WhatsApp & Instagram. Desktop: graceful degradation, tanpa jaminan QA.

## Arsitektur

- **Static export murni** (`output: "export"`) — nol server function, distribusi penuh via CDN (Vercel)
- Next.js 15 · React 19 · TypeScript 5.7 · Tailwind 4 · GSAP + Lenis + Three.js
- Pengalaman 3D bertingkat via `src/lib/device-tier.ts` (respects `prefers-reduced-motion` & Save Data)
- Audio gamelan post-gesture + fallback Web Audio Pelog (`src/lib/gamelan-audio.ts`)
- RSVP & amplop digital keluar via WhatsApp — tanpa backend

> Fitur Galeri Selfie Tamu **dilepas** (Amandemen R1.1 — antisipasi spam); kode dapat dipulihkan dari riwayat git.

## Menjalankan lokal

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static export ke out/
npm run lint       # ESLint (flat config)
npm run typecheck  # tsc --noEmit
npm run test:e2e   # Playwright — Pixel 7 + iPhone 13 (WebKit)
```

Salin `.env.example` → `.env` dan isi `NEXT_PUBLIC_SITE_URL` dengan domain final.

## QA mobile

```bash
node scripts/audit-tap-targets.mjs   # audit tap target & font terhadap out/
npx playwright test                  # smoke + overflow 320–480px + reduced-motion
```

Lighthouse mobile terakhir: FCP 1.7s · LCP 1.7s · CLS 0 · A11y 100 · BP 100. Bukti: `_bmad-output/qa/`.

### Uji kehalusan scroll (jank)

```bash
npm run build && node scripts/scroll-jank-probe.mjs          # emulasi Pixel 7 + CPU 4x, tier mid
HIGH_TIER=1 node scripts/scroll-jank-probe.mjs               # jalur flagship (kanvas 3D 30fps)
node scripts/cpu-profile-scroll.mjs                          # profil CPU saat scroll
```

Di HP fisik, bandingkan langsung:

- `/?` — penuh (Lenis + reveal + kanvas 3D sesuai tier)
- `/?notriggers=1` — tanpa animasi reveal (isolasikan biaya animasi)
- `/?nolenis=1` — tanpa smooth scroll Lenis

Interaksi 3D saat scroll sengaja dibatasi: reveal kartu sekali-jalan (bukan scrub), kanvas 3D 30fps tanpa MSAA dengan pixel ratio 1.35 di layar sentuh, dan HP ≤4 core / ≤3GB RAM otomatis memakai jalur ringan tanpa WebGL penuh layar.

## Dokumentasi produk

- `_bmad-output/prd-undangan-shaila-kevin/` — PRD (single source of truth), addendum, rencana arsitektur 3D
- `_bmad-output/execution-plan-2026-12-11.md` — rencana eksekusi + status
- `DESIGN.md` — sistem desain

## Deploy

Vercel — autodeteksi static export dari `next.config.ts`. Env wajib: `NEXT_PUBLIC_SITE_URL`.
