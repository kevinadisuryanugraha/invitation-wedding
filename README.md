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

## Dokumentasi produk

- `_bmad-output/prd-undangan-shaila-kevin/` — PRD (single source of truth), addendum, rencana arsitektur 3D
- `_bmad-output/execution-plan-2026-12-11.md` — rencana eksekusi + status
- `DESIGN.md` — sistem desain

## Deploy

Vercel — autodeteksi static export dari `next.config.ts`. Env wajib: `NEXT_PUBLIC_SITE_URL`.
