# Design Direction: Undangan Pernikahan Adat Jawa Shaila & Kevin

## 1. Identity & Mood

Pengalaman undangan digital satu halaman untuk pernikahan adat Jawa **Shaila Agustin Safitri** dan **Kevin Adisurya Nugraha** (Sabtu, 26 Desember 2026 di Kramat Jati, Jakarta Timur). Nuansa memadukan kesakralan malam Pendopo Jawa dengan keterbacaan editorial yang ramah bagi tamu lintas usia (35–65 tahun pada ponsel Android 4G dan tamu muda di ponsel iOS — scope perangkat *mobile phone only* per Revisi R1), tanpa menampilkan foto wajah asli pasangan.

## 2. Liveliness Dials

- **ENERGY: 3 (Ceremonial Editorial)** — Gerbang *Splash* terbelah saat dibuka, panggung utama 5-lapisan 3D, serta kontras dramatis antara latar malam Jawa (`#1A1206`) dan lembaran krem sutra (`#F5EDD6`).
- **RHYTHM: 3 (Varied Composition)** — Setiap bagian berganti komposisi sesuai fungsi kontennya: panggung *split* hero, deret hitung mundur, kartu ayat sutra, dua kartu jadwal + *showcase* asimetris busana adat, silsilah keluarga berpasangan, galeri horizontal *snap-center*, modul kamera selfie + grid foto tamu, dua formulir WhatsApp sejajar, amplop interaktif terpusat, dua kartu lokasi, dan penutup simetris.
- **MOTION: 3 (Scroll-Choreographed, No Endless Icon Loops)** — Digerakkan oleh GSAP `ScrollTrigger` + `Lenis` + 1 kanvas WebGL Three.js terisolasi untuk lentera teplok emas, dengan *fallback* otomatis untuk `prefers-reduced-motion: reduce` dan perangkat memori rendah, serta bebas animasi *pulse*/*bounce* tak berujung pada ikon UI.

## 3. Core Color System (3 Core Colors + 1 Accent)

- **Core 1 — Ground Gelap Malam Jawa:** `--primary-dark: #1A1206` dan varian permukaan bertingkat (`--surface-dark: #140D04`, `--surface-card: #211608`, `--surface-footer: #0D0702`). Dipilih untuk merepresentasikan pendopo malam dan kain beludru hitam adat Jawa.
- **Core 2 — Krem Sutra Hangat:** `--accent-cream: #F5EDD6` dan `--white-soft: #FDFAF4`. Dipilih agar teks panjang (ayat suci, silsilah, formulir RSVP/doa, dan kartu rekening) memiliki kontras baca tinggi di siang hari.
- **Core 3 — Emas Klasik (Primary Accent):** `--primary-gold: #C9A84C` dan `--primary-gold-bright: #E3C878`. Dipakai secara terarah pada nama mempelai, tombol aksi utama, dan garis bingkai motif Jawa.
- **Secondary Cultural Accent:** `--accent-maroon: #6B1A1A`. Dipakai hemat untuk penanda label di atas permukaan terang dan divider batik.

## 4. Typography (Brand Character Reasons)

- **Couple Display (`Cormorant Garamond`, Italic):** Memberi suara kaligrafis klasik yang anggun untuk nama mempelai (`Shaila & Kevin`) dan judul acara sakral.
- **Section Headings (`Playfair Display`):** Serif editorial berwibawa untuk judul setiap babak acara.
- **Body & Forms (`DM Sans`):** Sans-serif humanis berjarak huruf lapang agar alamat, jadwal WIB, dan input formulir (`>= 16px`) terbaca jelas oleh tamu senior di layar sempit.

## 5. Purpose-Gate Design Rationale (R-31)

- **Motif Batik Parang & Kawung (`R-07`):** Menggantikan grid generik dengan pola diagonal Batik Parang dan ornamen sudut Kawung yang berakar langsung pada tradisi pernikahan Jawa.
- **Karakter Ilustrasi Tanpa Wajah Asli (`R-22`):** Menggunakan ilustrasi *semi-realis / anime-editorial* dalam dua busana resmi pasangan (Akad Putih-Putih & Adat Jawa Beludru Hitam-Emas) demi menjaga privasi tanpa menghilangkan kehangatan personal.
- **Glassmorphism Dose Cap (`R-10`):** `backdrop-blur` dibatasi maksimal pada 2 permukaan mengambang utama (kartu *Splash Gate* dan notifikasi *Toast*); kartu konten, tombol melayang, dan modal menggunakan permukaan solid kontras tinggi.
- **Radius Hierarchy (`R-11`):** Sudut membulat besar (`rounded-2xl`/`rounded-3xl`) untuk kartu konten, sudut tajam lembut (`rounded-xl`) untuk input formulir, `rounded-md` untuk penanda label/status non-interaktif, dan `rounded-full` khusus untuk tombol CTA utama.
