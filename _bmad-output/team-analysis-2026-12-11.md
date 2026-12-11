# Laporan Analisa Menyeluruh Tim BMAD — Undangan Shaila & Kevin

- **Tanggal:** 2026-12-11
- **Tim:** Mary (Analyst) · John (PM) · Sally (UX) · Winston (Architect) · Amelia (Dev)
- **Objek:** `invitation-wedding` — Next.js 15.5.29, React 19, TS 5.7, Tailwind 4, GSAP + Lenis + Three.js
- **Bukti:** `npm run build` PASS · `tsc --noEmit` PASS · audit source `src/` · PRD + addendum + 3d-architecture-plan · git log/status

---

## Verdict Ringkas

| Area | Status |
|---|---|
| Build, typecheck, bundle | ✅ Sehat (First Load JS 179 kB, jauh di bawah ambang SM-C1 1,5 MB) |
| Keamanan upload galeri | ✅ Dasar solid (magic byte check, filename regex, sanitize) |
| Arsitektur storage galeri | 🔴 KRITIS — ephemeral disk di Vercel = foto tamu hilang |
| Keselarasan PRD ↔ kode | 🟠 Drift besar: "tanpa backend / static export" sudah tidak berlaku |
| Kualitas proses (lint, test, git, repo) | 🟠 Lint tak terkonfigurasi, 0 test, repo root salah |

---

## 1. Mary — Analyst

**Konteks produk tetap kuat.** Visi (undangan adat Jawa 3D tanpa wajah asli, tamu senior 35–65 th dari WhatsApp, 4G Android kelas menengah) konsisten dari PRD §1–§2 sampai implementasi. Data acara di `src/config/wedding.ts` 100% cocok dengan PRD: nama, silsilah, Masjid Jami' Ar-Raudhah, resepsi Jl. Penggilingan Baru Gg. Blaum No. 56, WA `089616682955`, BCA `1652775416`, 26 Desember 2026.

**Temuan:**

1. **Scope drift tak tercatat (SEDANG).** PRD §1 menegaskan RSVP/ucapan "tanpa login atau backend", Non-Users meniadakan dasbor/admin. Kini ada fitur **Galeri Selfie Tamu** (upload 5 MB, API route, storage server) yang tidak ada di PRD manapun. Fitur bagus, tapi single source of truth sudah basi. Perlu diperbarui lewat `bmad-spec` atau addendum baru.
2. **Risiko reputasi tertinggi bukan teknis, tapi konten (SESUAI PRD).** SM-5 (persetujuan pasangan atas karakter & data keluarga) adalah gerbang rilis paling menentukan; tidak ada bukti sign-off di repo.
3. **Dua draf PDF di `docs/` sudah terkonsolidasi** ke PRD markdown — sebaiknya diberi header "SUPERSEDED" agar tidak membaca ganda.
4. **Waktu:** H-15 dari hari-H (26 Des 2026). Sisa waktu cukup, tapi keputusan Winston (storage) harus selesai minggu ini karena menyangkut infrastruktur.

## 2. John — Product Manager

**Cakupan fungsional terverifikasi di kode:** Splash Gate, Hero 3D, Countdown+Ar-Rum 21, Akad & Resepsi (kedua maps URL ada), Profil & Galeri, RSVP/Doa → WhatsApp, Amplop Digital (BCA), peta — semua terwujud sebagai section di `src/components/sections/`.

**Temuan:**

1. **SM-1 (Lighthouse ≥ 85/90) belum pernah diukur.** Bundle JS sehat, `images.unoptimized` + total aset 3,7 MB — kemungkinan besar lolos, tapi "kemungkinan" bukan bukti. Jalankan Lighthouse mobile (pref: Lab + deviceset) sebelum sign-off.
2. **SM-5 belum ada jejak eksekusi.** Butuh checklist verifikasi pasangan: ejaan nama, dua karakter, og-image tanpa wajah asli, uji klik maps, uji kirim WA, uji salin rekening.
3. **Kriteria sukses galeri tamu tidak didefinisikan.** Fitur baru tanpa SM: berapa foto diharapkan, siapa memantau moderasi (tidak ada moderasi!), apa yang terjadi jika tamu upload konten tidak pantas — risiko di acara sakral.
4. **Open Questions PRD §8 perlu ditutup** — sebagian sudah dijawab oleh realitas kode (backend ada), sebagian belum (domain produksi `shailakevin.com` belum pasti — `metadataBase` fallback env).

## 3. Sally — UX Designer

**DESIGN.md matang dan dipatuhi kode:** token warna (dark `#1A1206`, cream `#F5EDD6`, gold `#C9A84C`), 3 font peran, radius hierarchy, glassmorphism cap, dials ENERGY/RHYTHM/MOTION = 3.

**Temuan positif:**

- Audio gamelan hanya mulai setelah gestur eksplisit "Buka Undangan" (patuh autoplay policy) + fallback sintetis Pelog Web Audio — detail kelas atas.
- `prefers-reduced-motion` & Save Data dihormati via `device-tier.ts` (tier `reduced`).
- Font input & target sentuh sesuai spesifikasi PRD (≥16px / ≥48px).

**Temuan:**

1. **Moderasi galeri tamu = risiko UX nyata (TINGGI).** Nama & caption tamu ditampilkan apa adanya (`sanitizeText` buang kontrol karakter, tapi tidak filter kata kasar). Tamu senior melihat galeri yang bisa diisi siapa saja. Butuh: persetujuan sebelum tampil, atau flag moderasi sederhana.
2. **Empty state & slow-state galeri** perlu dicek di jaringan lambat: `fetch no-store` galeri bisa lama; skeleton/feedback harus ada (ada di komponen, verifikasi visual menyeluruh masih perlu).
3. **Verifikasi visual lintas perangkat belum terbukti** — UJ-3 (320px WA in-app browser, iOS Safari) masih harus dijalankan sebagai gerbang rilis.

## 4. Winston — Architect

**Temuan terpenting seluruh analisa:**

1. **🔴 KRITIS — Storage galeri tamu ephemeral.** `guest-gallery-store.ts` menulis foto + `manifest.json` ke `process.cwd()/storage/guest-photos`. Deploy target = Vercel (bukti commit `chore(deploy): exclude large local assets from Vercel upload`). Filesystem Vercel serverless **ephemeral**: setiap deploy/instance baru = seluruh foto tamu & manifest **hilang permanen**. Galeri akan kosong tepat saat acara. Wajib dipindah ke Vercel Blob / S3 / Cloudflare R2 + manifest di KV/DB, ATAU fitur galeri dilepas. Jangan rilis dalam bentuk sekarang.
2. **🟠 Addendum memalsukan arsitektur.** Addendum §1.2 memilih "Static Export `output: 'export'`… tanpa biaya server". `next.config.ts` kini **server build** (API routes). Konsekuensi: biaya function, cold start, dan kebutuhan keputusan hosting baru. Dokumen arsitektur harus direvisi (Pilar B addendum tetap valid; layer penyimpanan tidak).
3. **🟠 Tanpa rate limit / perlindungan abuse.** POST `/api/guest-photos` terbuka: 5 MB × tanpa batas frekuensi, manifest cap 200 foto. Link disebar ke ratusan tamu — satu aktor jahat bisa memenuhi disk (di mana pun disk itu berada). Tambah rate limit sederhana per-IP + ukuran total.
4. **Keamanan upload dasar sudah benar (POSITIF):** magic-byte sniffing (bukan percaya ekstensi), regex filename `^[a-zA-Z0-9_-]+\.(jpg|jpeg|png|webp)$` menutup path traversal, `X-Content-Type-Options: nosniff`, cache immutable aman karena ID unik.
5. **RENDAH:** `public/robots.txt` tidak ada (noindex meta sudah ada — cukup, tapi belt-and-suspenders murah); `metadataBase` fallback domain硬-coded `shailakevin.com` — pastikan env produksi benar.

## 5. Amelia — Developer

**Kesehatan engineer:**

- `next build` ✅ (5 halaman, 2 API route), `tsc --noEmit` ✅.
- Three.js ter-code-split benar via `dynamic(..., { ssr: false })` di `WeddingExperience.tsx` — halaman utama 179 kB First Load.
- Kode bersih & kecil: 3.385 baris TS/TSX total, section terpisah rapi, `writeQueue` serialisasi tulis manifest, `detectImageExtension` sniff header.

**Temuan:**

1. **🟠 Repo root salah.** `git rev-parse --show-toplevel` = `C:/laragon/www` — satu repo raksasa memuat wealthy-project, IDNProject, dan project ini sekaligus. Risiko: commit project lain terbawa (git status memperlihatkannya), riwayat campur, tidak bisa deploy-from-repo bersih. **Inisialisasi repo terpisah untuk `invitation-wedding`** sebelum rilis.
2. **🟠 Lint tidak terkonfigurasi.** `npm run lint` membuka prompt interaktif "How would you like to configure ESLint?" — artinya lint tidak pernah jalan di repo ini. Setup ESLint (flat config + next plugin) dan masukkan ke prebuild.
3. **🟠 Nol test.** Tidak ada unit/E2E. Minimum untuk gerbang rilis: E2E Playwright untuk 3 journey inti PRD (UJ-1 RSVP→WA, UJ-2 salin rekening, Splash→Hero) + `bmad-qa-generate-e2e-tests` sudah tersedia.
4. **RENDAH — kebersihan:**
   - `ssstik.io_1796407263048.mp3` (452 KB, unduhan TikTok) nyasar di root — hapus/pindah.
   - `out/` (5,8 MB) artefak static export lama — usang karena build kini server mode — hapus dari disk & dari kepala.
   - `next lint` deprecated di Next 16 — migrasi ke ESLint CLI sekalian.
   - `GuestSelfieGallerySection.tsx` 628 baris — kandidat pecah (upload form vs grid) bila akan dikembangkan.

---

## Keputusan yang Diminta (prioritas urut)

1. **Pilih nasib galeri selfie** (Winston): pindah ke object storage + rate limit, atau lepas fitur. *Jangan rilis seperti sekarang.* — `bmad-spec` untuk merekam keputusan.
2. **Repo terpisah + ESLint + E2E minimum** (Amelia).
3. **Perbarui PRD/addendum**: backend galeri, arsitektur server mode, SM baru galeri — `bmad-spec` / addendum revisi.
4. **Jalankan Lighthouse mobile + uji UJ-1/2/3 manual di WA in-app** untuk SM-1/2/3, lalu checklist SM-5 ditandatangani pasangan.
5. **Kebersihan**: hapus `ssstik.mp3` root, `out/`, tandai PDF `docs/` superseded.

Rencana teknis 3D & koreografi (3d-architecture-plan.md) — Pilar A/B — terimplementasi sesuai desain dan **tidak ada temuan melawan**; WorldStage3D persisten + JasmineParticles sesuai Pilar B.
