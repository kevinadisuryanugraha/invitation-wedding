# Technical, 3D & Scroll Parallax Concept Addendum — Undangan Shaila & Kevin

Dokumen ini menyimpan kedalaman konsep arsitektur teknis, keputusan desain 3D & *scroll animation*, matriks opsi yang dipertimbangkan oleh Tim BMAD, serta spesifikasi aset dan performa untuk mendukung PRD [prd-undangan-shaila-kevin.md](file:///c:/laragon/www/kevin-work/invitation-wedding/_bmad-output/prd-undangan-shaila-kevin/prd-undangan-shaila-kevin.md).

---

## 1. Options-Considered Matrix (Keputusan Arsitektur Tim BMAD)

### 1.1 Pendekatan Visual 3D & Karakter Tanpa Wajah Asli
| Opsi | Kelebihan | Risiko / Kekurangan | Keputusan Tim |
| :--- | :--- | :--- | :--- |
| **Opsi A: Full 3D Rigged Character + Full WebGL Scene (Three.js/Spline)** | Imersif penuh 360°; dapat diputar bebas | Ukuran aset GLB besar (5–15 MB); detail bordir kebaya beludru & batik parang rentan terlihat kaku/*uncanny*; boros baterai & lag di Android kelas menengah (70% target trafik) | **Ditolak** |
| **Opsi B: Hybrid 2.5D Depth Stage + Targeted Three.js Ambient (Direkomendasikan)** | Karakter ilustrasi semi-realis/modern tanpa wajah asli tampil tajam (SVG/WebP high-DPI berlapis), **dipadukan** panggung 5–7 *depth layer* CSS 3D/GSAP ScrollTrigger + **1–2 elemen WebGL ringan** (Lentera Jawa 3D low-poly berputar, partikel kelopak melati, *warm volumetric glow*) | Karakter tidak bisa diputar 360° penuh seperti game, namun gerak *parallax* kedalaman & animasi *idle breathing* terasa jauh lebih sinematik dan mewah | **Dipilih** |
| **Opsi C: Pure CSS Scroll & Lottie Tanpa WebGL** | Paling ringan untuk HP < 1GB RAM | Kurang terasa "3D Design Profesional" pada bagian *hero* di perangkat modern | **Dijadikan Mode Fallback Otomatis** |

### 1.2 Pilihan Tech Stack Frontend
| Layer | Pilihan Utama (Recommended) | Alternatif Lightweight | Alasan Pemilihan |
| :--- | :--- | :--- | :--- |
| **Framework** | **Next.js (App Router, Static Export `output: 'export'`)** + TypeScript | Vite + React/Vue + TypeScript | Static export menghasilkan HTML/CSS/JS statis cepat di CDN Vercel tanpa biaya server, sekaligus mendukung *metadata/OG tags* statis yang rapi saat tautan dibagikan di WhatsApp. |
| **Styling** | **Tailwind CSS + CSS Custom Properties** | Vanilla CSS Modules | Token warna Jawa (`--primary-gold`, `--primary-dark`, dll.) terpusat, mudah menjaga konsistensi jarak, ukuran tap ≥ 44px, dan font input ≥ 16px. |
| **Scroll & Animation** | **GSAP (`ScrollTrigger`, `SplitText`/text reveal) + Lenis Smooth Scroll** | CSS Scroll-Driven Animations | GSAP ScrollTrigger adalah standar industri untuk sinkronisasi *pinning*, *scrubbing*, *card flip*, dan *horizontal gallery* yang konsisten lintas Chrome Android & Safari iOS. |
| **3D Ambient Engine** | **Three.js** (hanya 1 *canvas* terisolasi di Hero / latar ambien, *dynamic import*) | Pure CSS 3D Transforms | Terisolasi agar dapat dilepas total (*skip load*) ketika perangkat terdeteksi lemah atau `prefers-reduced-motion` aktif. |
| **Partikel & Karakter** | Canvas/CSS lightweight particles atau `tsParticles` + SVG/WebP berlapis / Lottie | Video WebM transparan | Bobot jauh lebih kecil dari video dan tajam di layar Retina/AMOLED. |
| **Hosting** | **Vercel / Cloudflare Pages (CDN Global)** | Netlify | Zero-config static hosting, HTTPS otomatis, SLA tinggi untuk jangka ≥ 3 bulan. |

---

## 2. Arsitektur 5-Layer Depth Parallax & 3D Scene Choreography

### 2.1 Peta Kedalaman (Z-Axis Architecture)

| Layer | Elemen Visual | Kedalaman (Z) | Kecepatan Scroll | Perilaku Teknis |
| :--- | :--- | :--- | :--- | :--- |
| **L1 (Far Sky)** | Gradien langit malam Jawa (`#1A1206` → `#2C1E0B`) & pijar emas hangat | `-400px` | `0.1×` | CSS radial gradient + kabut cahaya halus |
| **L2 (Culture Silhouette)** | Siluet Candi / Pendopo / Gunungan Wayang & motif parang samar | `-300px` | `0.3×` | Vektor SVG dioptimalkan, *scrubbed* via GSAP |
| **L3 (Mid Ornament)** | Ornamen kawung berputar pelan & kelopak bunga melati melayang | `-150px` | `0.5×` | Komposisi SVG + partikel kedalaman menengah |
| **L4 (Hero Subject)** | **Karakter Akad Putih-Putih** / **Karakter Adat Jawa** (tanpa wajah asli) + Kartu Informasi | `0px` | `1.0×` *(anchor)* | Idle *breathing* lembut + *scale/rise entrance* |
| **L5 (Foreground Framing)** | Lentera Jawa 3D (Three.js low-poly emas), dedaunan sudut, & kilau emas | `+100px` | `1.4×` | `pointer-events: none` agar tidak menghalangi klik tombol! |

> **Catatan Arsitektur Kritis (UX & Engineering):** Seluruh elemen pada `L1–L3` dan `L5` wajib memiliki `pointer-events: none` dan `aria-hidden="true"` sehingga tidak pernah menghalangi ketukan tombol di *in-app browser* WhatsApp atau Instagram.

### 2.2 Storyboard Koreografi Scroll (Act-by-Act)

1. **Act I — Gerbang Pendopo (*Splash Gate*):**
   - Latar gelap malam Jawa, ornamen gunungan emas terbelah dua ke kiri-kanan saat tombol **Buka Undangan** diketuk (durasi transisi 1,2–1,8 detik, total intro ≤ 3 detik).
   - Memicu *fade-in* Audio Gamelan Jawa instrumental.
2. **Act II — Panggung Sakral (*Hero Stage*):**
   - Tipografi *Cormorant Garamond Italic* emas **"Shaila & Kevin"** muncul bertahap; **Karakter Akad Putih-Putih** naik halus dari kabut cahaya hangat di `L4`.
   - Lentera Jawa 3D low-poly di `L5` berputar 360° lambat dengan *warm point light*; 80–120 kelopak melati turun pelan.
3. **Act III — Penantian & Ayat Suci (*Countdown & Q.S. Ar-Rum: 21*):**
   - Panel hitung mundur berbingkai garis emas tipis muncul dengan *staggered fade-up*.
   - Ayat Arab Q.S. Ar-Rum: 21 dan terjemahan Kemenag RI muncul bertahap di atas latar krem sutra (`#F5EDD6`) agar kontras baca bagi tamu senior (35–65 th) maksimal.
4. **Act IV — Dua Babak Peristiwa (*Akad Nikah & Resepsi*):**
   - Kartu **Detail Akad Nikah** (Masjid Jami' Ar-Raudhah) dan **Detail Resepsi** (Jl. Penggilingan Baru Gg. Blaum) muncul dengan efek *3D subtle perspective tilt / card reveal* berbingkai ornamen kawung emas.
   - Transisi dari Akad ke Resepsi memicu pergantian visual menuju **Karakter Adat Jawa** (beludru hitam berbordir emas).
5. **Act V — Silsilah & Galeri Adegan (*Profil & Galeri Karakter*):**
   - Kartu profil **Shaila Agustin Safitri** (putri Bpk. Darnawi & Ibu Suniti) dan **Kevin Adisurya Nugraha** (putra Bpk. Tomi Hermanto & Ibu Ati Nurhayati) melakukan *scroll zoom-in* halus.
   - **Galeri Karakter** (2–3 adegan ilustrasi perjalanan/prosesi Jawa) menggunakan *horizontal scroll carousel* yang tetap mendukung *swipe* jari di mobile dan tombol Prev/Next.
6. **Act VI — Ikatan Silaturahmi & Tanda Kasih (*RSVP, Doa & Amplop Digital*):**
   - **Formulir RSVP** dan **Formulir Ucapan & Doa** dirancang dalam kartu berkontras tinggi (`#FDFAF4`) dengan input besar (`≥ 16px` font, tinggi tombol `≥ 48px`) untuk langsung membuka WhatsApp `089616682955`.
   - **Amplop Digital** memicu animasi lipatan amplop emas terbuka saat masuk *viewport* (atau saat diketuk), memunculkan nomor rekening **BCA `1652775416`** dengan tombol **Salin Nomor Rekening**.
7. **Act VII — Peta Lokasi & Penutup (*Maps & Reverse Parallax Footer*):**
   - Dua kartu lokasi bertumpuk (mobile-first — selaras Revisi R1 *mobile phone only*; desktop hanya *graceful degradation* tanpa anggaran QA) dengan tombol besar **Buka Google Maps**.
   - Penutup menghadirkan *reverse parallax* lembut (siluet wayang & kelopak melati naik perlahan saat scroll mencapai dasar).

---

## 3. Tiered Performance & Graceful Degradation Matrix

Untuk menjamin target **FCP < 2s, LCP < 2.5s, CLS < 0.1, dan Performance ≥ 85** pada 70% trafik Android kelas menengah:

| Kondisi Perangkat / Pengguna | Deteksi Teknis | Perilaku Visual & Animasi |
| :--- | :--- | :--- |
| **Tier High / Standard** | WebGL tersedia, `navigator.deviceMemory >= 2` (atau tidak dibatasi), `prefers-reduced-motion: no-preference` | 5-layer GSAP parallax penuh, Lenis smooth scroll, Three.js Lentera 3D + 80–120 partikel melati. |
| **Tier Mid / Low-Memory** | `navigator.deviceMemory < 2` atau `hardwareConcurrency <= 4` atau Save-Data aktif | WebGL Three.js dilewati (*skip dynamic import*), diganti Lentera SVG + CSS transform ringan, partikel melati dibatasi ≤ 30 elemen CSS atau nonaktif. |
| **Tier Safe / Reduced Motion** | WebGL tidak didukung atau `prefers-reduced-motion: reduce` | Seluruh parallax gerak jauh dan animasi partikel dimatikan; transisi hanya *opacity fade* sederhana; semua teks & CTA langsung tampil statis. |
| **No-JS Fallback** | JavaScript mati / gagal muat | Layar Pembuka tidak memblokir konten (via `<noscript>` / progressive enhancement); semua informasi acara, alamat, nomor rekening, dan tautan Google Maps terbaca utuh. |

---

## 4. Character Art Direction Brief (Tanpa Wajah Asli)

1. **Prinsip Tanpa Wajah Asli:** Wajah karakter dapat digayakan sebagai **ilustrasi siluet halus / gaya *faceless minimal editorial* / atau fitur wajah ilustratif generik non-realistik** yang sama sekali tidak menyerupai atau mengambil fitur foto wajah asli Shaila & Kevin. Wajib dikonfirmasi bersama foto referensi busana.
2. **Set 1 — Karakter Akad Putih-Putih:**
   - **Kevin:** Beskap atau baju koko putih bersih bertekstur halus, peci/sorban putih, kain/sarung batik bernuansa putih-krem gading, sikap tangan takzim/bersanding rapi.
   - **Shaila:** Kebaya akad putih dengan detail brokat/bordir halus, hijab putih rapi, memegang buket bunga melati/mawar putih.
3. **Set 2 — Karakter Adat Jawa (Resepsi):**
   - **Kevin:** Beskap beludru hitam pekat dengan bordir benang emas klasik, blangkon motif batik cokelat keemasan (gaya Yogyakarta/Surakarta sesuai referensi foto), jarik/kain batik parang cokelat keemasan, keris terselip rapi (opsional sesuai referensi).
   - **Shaila:** Kebaya beludru hitam berbordir emas senada, hijab hitam anggun dengan sentuhan ronce melati/ornamen emas tipis, jarik batik parang senada, memegang buket mawar & anggrek putih.
4. **Spesifikasi Teknis Aset Karakter:**
   - Format: SVG vektor berlapis (jika gaya *flat/editorial*) atau WebP transparan (disertai PNG sumber ≥ 1000px tinggi) dengan *bounding box* konsisten agar tidak terjadi *layout shift* saat gambar dimuat.

---

## 5. Rancangan Struktur Kode & Berkas Konfigurasi Terpusat

```text
/src (atau /app)
├── app/
│   ├── layout.tsx          # Google Fonts (Cormorant Garamond, Playfair Display, DM Sans), metadata SEO/OG, noindex
│   ├── page.tsx            # Komposisi SPA 13 section + dynamic import Lentera 3D
│   └── globals.css         # CSS variables (--primary-gold, --primary-dark, dll.) & fallback no-js
├── config/
│   └── wedding.ts          # Berkas Konfigurasi Acara tunggal (nama, ortu, tanggal WIB, alamat, Maps, WA, BCA)
├── components/
│   ├── sections/           # SplashGate, HeroStage, CountdownSection, AyatSection, AkadSection,
│   │                       # ResepsiSection, CoupleProfileSection, CharacterGallerySection,
│   │                       # RsvpSection, WishesSection, DigitalEnvelopeSection, MapsSection, FooterSection
│   ├── 3d/                 # AmbientStage3D.tsx (Three.js lazy-loaded), JasmineParticles.tsx
│   ├── characters/         # CharacterAkad.tsx, CharacterAdat.tsx
│   └── ui/                 # AudioFloatingButton.tsx, BackToTopButton.tsx, GoldFrame.tsx, Toast.tsx
├── lib/
│   ├── whatsapp.ts         # Builder & URL-encoder Tautan Deeplink WhatsApp (RSVP & Ucapan)
│   ├── calendar.ts         # Generator tautan Google Calendar & file .ics
│   ├── clipboard.ts        # Salin clipboard + fallback legacy + trigger toast
│   └── device-tier.ts      # Deteksi WebGL, deviceMemory, dan prefers-reduced-motion
└── public/
    ├── images/             # Karakter (WebP/SVG), ornamen kawung/parang SVG, og-banner.jpg (tanpa wajah asli)
    └── audio/              # gamelan-instrumental.mp3 / .ogg
```
