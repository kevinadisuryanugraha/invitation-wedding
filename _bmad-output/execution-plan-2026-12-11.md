# Rencana Eksekusi Menyeluruh — Undangan Shaila & Kevin (Pasca Revisi R1)

> **Fix Jank Section Acara — SELESAI (2026-12-11, commit `8b4c4c5`, live):**
> - Laporan pemilik: section "Dua Babak Busana Sakral" patah-patah saat digulir. Diagnosa berlapis via probe emulasi (Pixel 7 + CPU 4x, `scripts/scroll-jank-probe.mjs` + profil CPU):
> - Akar masalah ditemukan: (1) scrub tween 3D memutar kartu besar tiap frame scroll → GPU re-raster; (2) kanvas WebGL `WorldStage3D` merender tanpa henti 60fps penuh layar di tier `high` (≥3 core — mayoritas HP modern); (3) animasi napas gambar + kelopak jalan terus tanpa henti.
> - Fix (koreografi 3D tidak berubah): reveal sekali-jalan `once` menggantikan scrub untuk semua kartu section (tier `high` tetap dapat rotasi 3D di gerak masuk) · kanvas 3D 30fps + tanpa MSAA + pixel ratio 1.35 di layar sentuh · tier rebalance (≤4 core / ≤3GB → jalur ringan tanpa WebGL) · napas gambar `will-change` + pause saat di luar viewport · kelopak 32→20 / 14→10.
> - Hasil emulasi: idle 98% → **3% frame lambat**; scroll tanpa animasi 15% (Lenis sehat, bukan biayanya). Sisa burst reveal = biaya komposit sekali-saat-kartu-masuk — divalidasi di HP fisik.
> - Alat A/B di HP fisik: `/?notriggers=1` (tanpa animasi reveal) vs `/?nolenis=1` (tanpa smooth scroll) — bila masih ada jank, param ini menunjuk penyebabnya. E2E tetap **16/16 pass**.

> **Status Eksekusi (2026-12-11, diperbarui):**
> - Keputusan gerbang FINAL: **G1 = fitur galeri DILEPAS** (anti-spam, keputusan pemilik) — endpoint, storage, rate limit, dan UI galeri dihapus · **G2 = tidak berlaku lagi** (tidak ada unggahan) · **G3 = `*.vercel.app` dulu**, domain kustom pasca-acara.
> - **Arsitektur kembali ke static export murni** (`output: "export"`) — sesuai janji addendum §1.2: nol server function, nol attack surface backend, nol biaya invocation.
> - Fase 0 ✅ selesai: repo git terpisah, ESLint flat config (0 error), sampah dihapus, robots.txt pasang.
> - Fase 1 ✅ selesai (revisi): Playwright device matrix mobile (Pixel 7 + iPhone 13 WebKit), smoke hijau — galeri keluar dari scope.
> - Masih menunggu dari pemilik: URL vercel.app persis untuk `NEXT_PUBLIC_SITE_URL` (fallback saat ini tebakan `undangan-shaila-kevin.vercel.app`).
>
> **Fase 2 QA otomatis — SEBAGIAN SELESAI (2026-12-11):**
> - Lighthouse mobile (emulasi Moto G, Slow 4G): **FCP 1.7s ✅ · LCP 1.7s ✅ · CLS 0 ✅ · A11y 100 ✅ · Best-Practices 100 ✅** · Perf 75 · SEO 66 (by-design: robots.txt Disallow /). Perf <85 pada emulasi = jalur berat 3D; `device-tier` menurunkan beban di HP low-end nyata — **skor agregat SM-1 divalidasi ulang di device nyata**, bukan emulasi.
> - Audit tap-target: **28/28 elemen ≥44px**, input ≥16px ✅. Kontras: **semua kombinasi token lolos WCAG AA/AAA** (terburuk 6.36:1 di titik gelap gradien) ✅. `100dvh` dipakai di SplashGate & HeroStage ✅.
> - E2E: **16/16 pass** (Pixel 7 + iPhone 13 WebKit): smoke alur inti + **nol overflow horizontal 320/360/430/480px** + mode `prefers-reduced-motion` ✅.
> - Fix ikutan: WCAG 2.5.3 Label-in-Name (5 elemen), favicon SVG monogram S·K (error konsol hilang). Bukti: `_bmad-output/qa/lighthouse-mobile-2026-12-11.json`.
> - **Sisa Fase 2 (butuh sumber daya nyata):** uji WA in-app + IG in-app (HP fisik), iOS Safari fisik, preview OG WhatsApp (butuh URL final), sign-off pasangan SM-5.
>
> **QA Produksi — SELESAI (2026-12-11, URL final `invitation-wedding-bay.vercel.app`):**
> - Fix kritis terverifikasi & ter-deploy: `og:image`/`twitter:image` kini menunjuk domain final (sebelumnya domain tebakan → 404, preview WhatsApp kosong). Commit `0cc1930`, auto-deploy Vercel terverifikasi.
> - Live check browser nyata: splash → **BUKA UNDANGAN** ✅ · teks "Bismillah" muncul ✅ · nama & tanggal ✅ · rekening BCA `1652775416` ✅ · 4 link Maps + Google Calendar ✅ · RSVP/Ucapan → `wa.me` dinamis via `window.open` saat submit (sesuai desain) ✅ · robots.txt & icon.svg 200 ✅.
> - Bukti layar: `_bmad-output/qa/production-hero.png`.
> - **Sisa manusiawi (pemilik):** kirim link ke diri sendiri di WhatsApp untuk melihat preview OG · buka link dari WhatsApp & Instagram di HP fisik · uji 1× di iOS Safari · **SM-5** sign-off pasangan.

- **Tanggal:** 2026-12-11 (H-15 menuju hari-H, Sabtu 26 Desember 2026)
- **Disusun:** Tim BMAD penuh — Mary (Analyst) · John (PM) · Sally (UX) · Winston (Architect) · Amelia (Dev)
- **Dasar:** Analisa menyeluruh 2026-12-11 (`team-analysis-2026-12-11.md`) + **Revisi R1: scope perangkat = mobile phone only** (sudah diterapkan ke PRD, addendum, DESIGN.md)
- **Prinsip eksekusi:** Mobile-first mutlak, keputusan besar diselesaikan ≤ 24 jam, rilis produksi paling lambat 18 Desember, semua bukti kualitas terdokumentasi sebelum sign-off.

---

## 1. Dampak Revisi R1 (Correct-Course Assessment)

| Dokumen | Perubahan | Status |
|---|---|---|
| PRD — blok revisi R1 | Dicatat di atas judul | ✅ |
| PRD — JTBD tamu muda (FR konteks) | "ponsel iOS/Android" (laptop dihapus) | ✅ |
| PRD — UJ-2 persona Rara | iPhone saja | ✅ |
| PRD — UJ-3 verifikasi pra-sebar | Mobile Android/iOS saja | ✅ |
| PRD — Stakeholder Pengunjung/Tamu | "mobile phone only" | ✅ |
| PRD — FR salin rekening | Android Chrome + iOS Safari (desktop dihapus) | ✅ |
| PRD — FR Bagikan Undangan | Web Share API + fallback tetap di seluler | ✅ |
| PRD — NFR-2 kompatibilitas | Viewport `320px–480px`, browser desktop dihapus dari matriks uji | ✅ |
| PRD — FR galeri selfie | Opsi kamera web desktop dihapus | ✅ |
| PRD — SM-4 | Viewport `320px–480px` | ✅ |
| Addendum §2.2 Act VI | Kartu lokasi bertumpuk (mobile-first) | ✅ |
| DESIGN.md §1 Identity | Scope mobile phone only dicatat | ✅ |
| 3d-architecture-plan (pointer tilt ±5°) | **Tidak diubah** — efek pointer desktop dipertahankan sebagai bonus gratis (kode sudah ada), tapi keluar dari matriks QA | 📌 catatan |

**Konsekuensi strategis Revisi R1 (Mary):**
- Bertemu arah produk: 70% trafik memang Android 4G dari WhatsApp; JTBD tamu senior sudah mobile. Revisi ini *menajamkan*, bukan memperkecil, nilai produk.
- Anggaran QA yang tadinya terbagi desktop+mobile kini 100% ke mobile → kualitas di perangkat target naik tanpa effort tambahan.
- Desktop tetap menerima *graceful degradation* (layout tetap responsif, tidak rusak) — hanya tanpa jaminan QA dan tanpa fitur khusus desktop.

---

## 2. Tiga Keputusan Gerbang (harus selesai 12 Desember, ≤ 24 jam)

| # | Keputusan | Opsi | Rekomendasi Tim |
|---|---|---|---|
| **G1** | **Nasib Galeri Selfie Tamu** — foto tamu kini ditulis ke disk lokal; di Vercel serverless disk = ephemeral, foto hilang tiap deploy/cold start | (a) Vercel Blob + manifest KV · (b) Cloudinary free tier (API storage+delivery, PRD change request sudah menyebutnya) · (c) Lepas fitur galeri | **(b) Cloudinary** bila akun gratis cukup (25 credits ≈ 300+ foto terkompresi 5MB→~200KB), else **(a) Vercel Blob**. Opsi (c) hanya bila pasangan merasa fitur ini tidak esensial — fitur ini Change Request, bukan janji PRD inti. |
| **G2** | **Moderasi Galeri** — saat ini nama+caption+foto tamu tampil publik tanpa filter | (a) Terbuka penuh + rate limit + pasangan memantau · (b) Tersimpan dulu, tampil setelah disetujui pasangan (flag `approved` di manifest, halaman review sederhana) | **(a) untuk acara santai** dengan rate limit per-IP (mis. 5 upload/jam) — biaya kompleksitas (b) tinggi menjelang hari-H. Tapi keputusan akhir di tangan pasangan (rasa sakral acara). |
| **G3** | **Domain produksi** — `metadataBase` fallback `https://shailakevin.com`, belum ada bukti domain aktif | (a) Beli/aktifkan shailakevin.com → Vercel · (b) Pakai `*.vercel.app` sampai hari-H | **(a)** bila sempat (DNS propagate 1–2 hari), **(b)** sebagai jaminan. OG preview WhatsApp wajib diuji di domain final — WhatsApp meng-cache OG per domain. |

> Ketiga keputusan tidak memblokir Fase 0 (kebersihan repo) — bisa jalan paralel.

---

## 3. Fase Eksekusi (12–25 Desember)

### Fase 0 — Fondasi & Kebersihan (11–12 Des) · Amelia · ~4 jam
| Task | Acceptance Criteria |
|---|---|
| Inisialisasi repo git terpisah di `invitation-wedding/` (`git init`, `.gitignore` node_modules/.next/out/storage, commit awal bersih, import riwayat dari repo besar via `git log` bila perlu) | `git rev-parse --show-toplevel` menunjuk folder project; `git status` bersih |
| Setup ESLint flat config + plugin Next.js, pasang ke `npm run lint`, jalankan di prebuild | `npm run lint` exit 0 tanpa prompt interaktif; build gagal bila lint error |
| Hapus sampah: `ssstik.io_1796407263048.mp3` (root), `out/` (5,8 MB artefak static export lama) | Folder root bersih; audio resmi hanya di `public/audio/` |
| Tandai kedua PDF di `docs/` "SUPERSEDED — lihat `_bmad-output/prd-undangan-shaila-kevin/`" (rename prefix) | Tidak ada risiko membaca draf ganda |
| Tambah `public/robots.txt` (`User-agent: * / Disallow: /`) — belt-and-suspenders di atas noindex meta | URL `/robots.txt` merespons di build |

### Fase 1 — Infrastruktur Kritis (12–14 Des) · Winston + Amelia · ~10 jam
| Task | Acceptance Criteria |
|---|---|
| **G1 dieksekusi:** pindahkan `guest-gallery-store.ts` ke storage permanen (Cloudinary unsigned-upload preset terbatas / Vercel Blob) — simpan record di manifest tetap, hanya *bytes* yang pindah tempat | Upload → foto tampil → **deploy ulang → foto masih ada** (bukti disimpan di laporan) |
| Rate limit POST `/api/guest-photos`: per-IP, mis. 5 upload/jam + batas total manifest (sudah ada cap 200) | Uji: request ke-6 dalam 1 jam → HTTP 429 dengan pesan ramah bahasa Indonesia |
| Pertajam validasi: batasi Content-Length header check, tolak `guestName` kosong → default tetap, pastikan `caption` opsional | Unit uji manual di curl/Postman terdokumentasi |
| E2E harness Playwright (konfigurasi device matrix **mobile-only**: Pixel 7, iPhone 13, viewport 320/360/430) | `npx playwright test` berjalan; 3 test dasar: buka undangan, splash→hero, salin rekening |

### Fase 2 — QA Mobile Menyeluruh (13–15 Des) · Sally + Amelia · ~12 jam
| Task | Acceptance Criteria |
|---|---|
| Lighthouse mobile (profile 4G, perangkat kelas menengah) di build produksi | FCP < 2,0s · LCP < 2,5s · Perf ≥ 85 · A11y ≥ 90 (SM-1) — skor tercatat sebagai bukti |
| Uji manual matriks perangkat: **Chrome Android**, **WA in-app browser Android**, **Instagram in-app**, **Safari iOS** (wajib fisik/emulator) | SM-2 & SM-3 lolos 100% di 4 lingkungan — tiap sel tes difoto/direkam |
| Audit `100dvh` & address-bar: Splash Gate, tombol Back-to-Top, dock audio tidak tertutup address bar WA in-app | 0 tombol terpotong di semua viewport 320–480px |
| Audit a11y tamu senior: kontras teks (dark #1A1206 vs gold #C9A84C diukur), font input ≥16px, tap target ≥48px, `prefers-reduced-motion` | Laporan kontras + hasil axe/Lighthouse a11y lolos |
| Audit galeri tamu UX: empty state, loading state, error state (jaringan lambat, upload gagal, 429 rate limit) | Semua state punya feedback visual; pesan error bahasa Indonesia ramah |
| Uji audio: tidak autoplay sebelum "Buka Undangan"; fallback Pelog Web Audio jalan saat MP3 gagal; volume fade tidak menyalamkan | SM audio PRD lolos di Chrome Android + Safari iOS |
| Uji og-image di WhatsApp (link preview): gambar tampil, tanpa wajah asli, judul+deskripsi benar, di domain final (G3) | Screenshot preview WhatsApp dari 3 nomor berbeda |

### Fase 3 — Perbaikan Temuan & Review (15–17 Des) · Amelia · ~8 jam
| Task | Acceptance Criteria |
|---|---|
| Fix semua temuan Fase 1–2 (buffer re-fix) | Semua AC fase sebelumnya hijau ulang (regression pass) |
| `bmad-code-review` atas seluruh diff fase 0–3 | Tidak ada temuan blokir terbuka |
| E2E Playwright penuh: UJ-1 (RSVP→WhatsApp terformat benar), UJ-2 (salin BCA 1652775416 + toast), splash gate choreography, galeri upload+display | Suite hijau di device matrix mobile |
| Uji beban ringan galeri (simulasi 20 upload berturut) | Rate limit & manifest stabil, tidak ada korupsi JSON |

### Fase 4 — Sign-off & Rilis Produksi (17–19 Des) · John + pemilik acara · ~6 jam
| Task | Acceptance Criteria |
|---|---|
| Checklist **SM-5** bersama Shaila & Kevin: ejaan nama + orang tua, dua karakter (akad putih / adat hitam-emas), og-image, semua data `wedding.ts` | Tanda tangan/approval pasangan tercatat (foto/form) |
| Deploy produksi ke domain final (G3), smoke test 15 menit: splash→scroll penuh→RSVP→salin→maps di 2 perangkat fisik | URL produksi hidup, semua alur inti lolos di produksi |
| Freeze konten: `wedding.ts` dikunci, perubahan lanjutan hanya via hotfix | Tag git `v1.0-release` |

### Fase 5 — Siap Sebar & Hari-H (19–25 Des) · John + Mary · ~4 jam
| Task | Acceptance Criteria |
|---|---|
| Uji broadcast WhatsApp: kirim link ke 5–10 nomor uji (grup keluarga inti), pantau preview OG + kecepatan buka di jaringan 4G nyata | 0 keluhan "lama/gagal buka"; preview rapi |
| Rencana kontingensi hari-H: siapa pantau galeri (G2), siapa pegang akses Vercel/Cloudinary, prosedur rollback (redeploy tag sebelumnya) | Dokumen 1 halaman dibagikan ke 2 orang selain Kevin |
| Monitoring: Vercel Analytics/log function, cek error `/api/guest-photos` 2×/hari | Dashboard bisa diakses pasangan/koordinator |

### Fase 6 — Hari-H (26 Des) · semua · on-call
Pantau galeri & error log tiap 1–2 jam; siap hotfix < 30 menit untuk isu tampilan; **tidak ada deploy fitur baru** — hanya fix kritis.

---

## 4. Register Risiko (top 8)

| Risiko | Dampak | Likelihood | Mitigasi | Pemilik |
|---|---|---|---|---|
| Foto tamu hilang (storage ephemeral) — **perbaikan sedang berjalan** | 🔴 Kritikal | Pasti bila tidak dieksekusi | G1 selesai ≤ 14 Des + bukti deploy-ulang | Winston |
| WA in-app memblokir clipboard/fitur | 🟠 Tinggi | Sedang | Fallback execCommand sudah ada; uji eksplisit Fase 2 | Sally |
| OG preview WhatsApp menampilkan versi cache lama | 🟠 Sedang | Sedang | Uji di domain final sejak 18 Des; debugger WA untuk purge | John |
| Upload abuse (spam 5 MB berulang) | 🟠 Sedang | Sedang | Rate limit + cap 200 + (G1 memindahkan beban ke provider) | Winston |
| Galeri berisi konten tidak pantas di acara sakral | 🟠 Sedang | Rendah–Sedang | G2 keputusan moderasi; pantau Fase 6 | John/Pemilik |
| iOS Safari `100dvh` / address bar memotong CTA | 🟠 Sedang | Sedang | Audit khusus Fase 2 | Sally |
| Single-developer (Kevin) sakit/terhalang | 🟡 Rendah | Rendah | Dokumen kontingensi diakses 2 orang; semua task terdokumentasi di repo | John |
| Scope creep menjelang hari-H | 🟡 Rendah | Tinggi (manusia) | Freeze konten 19 Des; perubahan → backlog pasca-acara | John |

---

## 5. Yang TIDAK Dikerjakan (Disiplin Scope)

- ❌ QA desktop/tablet — graceful degradation saja (Revisi R1).
- ❌ Fitur baru apa pun (dasbor admin, QR check-in, multi-bahasa, PWA baru) — Non-Goals PRD tetap.
- ❌ Refactor besar (`GuestSelfieGallerySection` 628 baris boleh dipecah HANYA bila tersentuh perbaikan G1/G2).
- ❌ Perubahan koreografi 3D — Pilar A/B addendum sudah terimplementasi dan lolos analisa; sentuh hanya bila QA menemukan regresi performa.
- ❌ Migrasi PRD versi/initiative BMAD baru — catatan R1 cukup.

## 6. Definition of Done (keseluruhan)

1. Semua SM-1…SM-5 punya **bukti terukur** (skor, rekaman, screenshot) — bukan pernyataan.
2. Foto tamu selamat dari deploy ulang (bukti eksperimen tersimpan).
3. `npm run lint` + `tsc` + `playwright test` hijau; repo git bersih milik sendiri.
4. URL produksi final hidup ≥ 7 hari sebelum hari-H dengan nol insiden blokir.
5. SM-5 ditandatangani pasangan; rencana kontingensi hari-H dibagikan.

**Total estimasi effort:** ±44 jam terdistribusi 12 hari — realistis untuk satu developer + pasangan sebagai reviewer konten, dengan buffer re-fix di Fase 3.

## 7. Cara Eksekusi dengan BMAD

1. Keputusan G1–G3 kamu ambil (atau lewat `bmad-party-mode` untuk diskasikan cepat dengan seluruh agent).
2. `bmad-ticket` — pecah Fase 0–4 menjadi tiket terurut dengan dependensi (G1 blok Fase 1, dst).
3. Per tiket: `bmad-build` (satu sesi per tiket, review internal otomatis).
4. Fase 2: `bmad-qa-generate-e2e-tests` untuk memperluas suite UJ-1/2/3.
5. Fase 3: `bmad-code-review` atas seluruh diff rilis.
6. Setelah hari-H: `bmad-retrospective` (opsional, pasca acara).
