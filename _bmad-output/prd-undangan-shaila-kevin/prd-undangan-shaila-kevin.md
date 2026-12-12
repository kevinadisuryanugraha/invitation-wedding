---
title: Website Undangan Pernikahan Digital 3D & Scroll Parallax — Shaila & Kevin
status: final
created: 2026-12-04
updated: 2026-12-11
---

# PRD: Website Undangan Pernikahan Digital 3D & Scroll Parallax — Shaila & Kevin

> **Revisi R1 — 2026-12-11 (keputusan pemilik acara):** Target perangkat dipersempit dari *semua perangkat* menjadi **mobile phone only** — ponsel Android & iOS, termasuk *in-app browser* WhatsApp dan Instagram. Desktop/laptop keluar dari jaminan kualitas: halaman tetap dapat diakses dengan *graceful degradation* tanpa anggaran QA desktop. Seluruh FR/NFR/SM yang menyebut desktop/laptop/viewport di atas 480px telah disesuaikan pada revisi ini.
>
> **Amandemen R1.5 — 2026-12-11 (keputusan pemilik acara):** Section **Rangkaian Acara** dan **Peta Interaktif** yang redundan digabung menjadi **satu section terpadu**: kartu Acara kini ringkas (tanggal, waktu, venue & landmark — alamat lengkap tidak duplikat), diikuti showcase dua gambar karakter + tombol kalender, lalu modul **Peta Interaktif bertab** (Akad/Resepsi) sebagai satu-satunya sumber alamat lengkap & navigasi ("Buka di Google Maps"). Komponen `MapsEmbedSection.tsx` dihapus; anchor `/#peta`, `/#akad`, `/#resepsi` dipertahankan.
>
> **Amandemen R1.4 — 2026-12-11 (keputusan pemilik acara):** Blok teks showcase busana ("**Dua Babak Busana Sakral**", "**Akad Putih Suci & Beludru Emas**", dan paragraf deskripsinya) dihapus. Dua gambar karakter menjadi panel visual penuh berdampingan; tombol **Google Calendar** & **Unduh .ICS** dipertahankan, kini terpusat di bawah panel gambar.
>
> **Amandemen R1.3 — 2026-12-11 (keputusan pemilik acara):** Nama pemilik rekening amplop digital diubah dari *Kevin & Shaila* menjadi **Shaila Agustin Safitri** (FR Amplop Digital & A-3 disesuaikan).
>
> **Amandemen R1.2 — 2026-12-11 (keputusan pemilik acara):** Nama **wali nikah** dihapus dari tampilan **Detail Akad Nikah** (FR-8). Silsilah orang tua tetap tampil pada **Profil Pasangan & Orang Tua**. Catatan persetujuan historis pada §0 Status Dokumen tetap sebagai riwayat.
>
> **Amandemen R1.1 — 2026-12-11 (keputusan pemilik acara):** Fitur **Galeri Selfie Tamu & Momen Acara** (Change Request) **dilepas seluruhnya** untuk mencegah spam/abuse unggahan. Endpoint `/api/guest-photos`, penyimpanan foto, pembatas laju, dan UI galeri dihapus dari codebase; situs kembali ke **static export murni** tanpa server function (selaras addendum §1.2). Fitur dapat dihidupkan kembali dari riwayat git bila kelak dibutuhkan.

## 0. Document Purpose

Dokumen Product Requirements Document (PRD) ini disusun untuk tim lintas fungsi BMAD (Product, Business Analysis, UX Design, System Architecture, Engineering) serta pemilik acara (**Shaila Agustin Safitri** & **Kevin Adisurya Nugraha**) sebagai sumber kebenaran tunggal (*single source of truth*) dalam merancang, membangun, dan memverifikasi website undangan pernikahan adat Jawa berbasis 3D Design, UI/UX modern, dan Scroll Parallax profesional.

Dokumen ini mengonsolidasikan dan memperdalam dua draf awal di `docs/` (`PRD - Website Undangan Shaila & Kevin.pdf` dan `PRD – Wedding Invitation Website Shaila & Kevin.pdf`) beserta pembaruan data resmi acara (lokasi Masjid Jami' Ar-Raudhah, alamat rumah resepsi di Kramat Jati, tanggal acara, dan silsilah orang tua). Seluruh istilah domain dikunci pada **§3 Glossary** dan dirujuk secara konsisten oleh User Journeys (`UJ-N`), Functional Requirements (`FR-N`), dan Success Metrics (`SM-N`). Keputusan teknis mendalam, matriks opsi arsitektur 3D/parallax, koreografi animasi per-*scroll*, serta spesifikasi aset didokumentasikan pada dokumen pendamping [addendum.md](file:///c:/laragon/www/kevin-work/invitation-wedding/_bmad-output/prd-undangan-shaila-kevin/addendum.md).

---

## 1. Vision

Sebagian besar undangan pernikahan digital di Indonesia jatuh ke dalam dua ekstrem: *template* statis yang generik dan membosankan, atau halaman penuh video/aset berat yang macet di ponsel Android kelas menengah saat dibuka dari tautan WhatsApp. Untuk pernikahan adat Jawa **Shaila Agustin Safitri** dan **Kevin Adisurya Nugraha**, undangan digital harus menghadirkan pengalaman *digital storytelling* yang sakral, mewah, dan emosional—tanpa menampilkan foto wajah asli pasangan.

Visi produk ini adalah menciptakan **pengalaman web interaktif satu halaman (*single-page application*) bertema Jawa Klasik Kontemporer** yang menggabungkan kedalaman ruang 3D (*3D ambient stage*), koreografi *scroll parallax* multi-lapisan, dan **Karakter Pasangan Tanpa Wajah Asli** dalam dua balutan busana: **Busana Akad Putih-Putih** yang suci dan **Busana Adat Jawa** beludru hitam-emas yang agung. Saat tamu menggulir layar, elemen arsitektur dan budaya Jawa—siluet wayang/gunungan, motif batik parang dan kawung, lentera teplok emas, serta kelopak melati—bergerak dalam harmoni kedalaman yang halus layaknya panggung pertunjukan wayang modern.

Di balik estetika *award-level* tersebut, fungsionalitas inti tetap dirancang bebas friksi untuk semua generasi tamu: akses cepat di jaringan 4G, navigasi peta satu ketukan untuk dua lokasi di Kramat Jati, pengiriman konfirmasi kehadiran (*RSVP*) serta doa dan ucapan langsung ke WhatsApp `089616682955` tanpa *login* atau *backend*, serta penyalinan nomor rekening **BCA `1652775416`** untuk **Amplop Digital** dengan umpan balik instan.

---

## 2. Target User

### 2.1 Jobs To Be Done (JTBD)

- **Keluarga Besar & Kerabat Senior (Prioritas Utama — usia 35–65 tahun):**
  - *Ketika menerima tautan undangan di grup WhatsApp keluarga*, saya ingin langsung memahami siapa yang menikah, kapan dan di mana Akad Nikah serta Resepsi berlangsung, lalu membuka peta arah dan mengirim ucapan/konfirmasi kehadiran tanpa harus membuat akun, tanpa teks kecil yang sulit dibaca, dan tanpa aplikasi yang lag.
- **Tamu Muda, Sahabat & Rekan Kerja (usia 20–34 tahun):**
  - *Ketika membuka undangan dari ponsel iOS/Android*, saya ingin merasakan pengalaman visual 3D dan *scroll parallax* yang unik dan berkesan, menyalin nomor rekening BCA secara akurat untuk mengirim tanda kasih, serta membagikan tautan undangan dengan rapi.
- **Pemilik Acara / Pasangan & Keluarga Inti (Shaila & Kevin):**
  - *Sebelum dan selama masa sebar undangan*, kami ingin memastikan representasi **Karakter Pasangan Tanpa Wajah Asli** sesuai syariat dan referensi busana kami, seluruh data keluarga dan lokasi 100% akurat, privasi alamat rumah/rekening terjaga dari mesin pencari, serta seluruh balasan RSVP dan doa masuk langsung ke WhatsApp `089616682955` tanpa biaya pemeliharaan *server*.

### 2.2 Non-Users (v1)

- Publik umum atau *search engine crawler* (website bukan situs publik untuk diindeks Google; dilindungi `noindex`).
- Admin operasional penyelenggara acara (*wedding organizer*) yang membutuhkan dasbor CRM tamu, *check-in* QR *scanner*, atau manajemen meja (*seating chart*).
- Tamu luar negeri yang membutuhkan antarmuka multi-bahasa selain Bahasa Indonesia (kecuali salam pembuka Islami/Jawa standar).

### 2.3 Key User Journeys

- **UJ-1. Pak Hendra (54 tahun, paman dari pihak ayah) mengecek lokasi dan kirim RSVP dari WhatsApp.**
  - **Persona + context:** Pak Hendra mengakses tautan dari pesan WhatsApp keluarga menggunakan ponsel Android kelas menengah di jaringan 4G yang tidak selalu stabil.
  - **Entry state:** Pengguna anonim membuka URL utama melalui *in-app browser* WhatsApp di layar 360px.
  - **Path:**
    1. Pak Hendra melihat **Layar Pembuka (*Splash Gate*)** bertuliskan *Bismillah* dan nama *Shaila & Kevin*, lalu mengetuk tombol besar **Buka Undangan** (minimal tinggi 48px) yang sekaligus mengaktifkan audio gamelan lembut.
    2. Ia menggulir ke bawah melewati **Panggung Utama (*Hero Stage*)** dengan **Karakter Akad Putih-Putih** dan **Hitung Mundur** menuju hari-H.
    3. Ia membaca bagian **Detail Akad Nikah** (Masjid Jami' Ar-Raudhah) dan **Detail Resepsi** (Jl. Penggilingan Baru Gg. Blaum), lalu mengetuk tombol **Buka Google Maps** untuk memastikan rute.
    4. Ia menggulir ke bagian **Formulir RSVP**, mengisi nama dan status *Hadir* dengan jumlah 2 tamu, lalu menekan tombol kirim.
  - **Climax:** Aplikasi WhatsApp terbuka otomatis dengan pesan RSVP terformat rapi menuju nomor `089616682955`; Pak Hendra cukup menekan tombol *Send* di WhatsApp.
  - **Resolution:** Pak Hendra merasa tenang karena jadwal, lokasi masjid/rumah, dan konfirmasi kehadirannya sudah tuntas dalam kurang dari 2 menit.
  - **Edge case:** Jika jaringan melambat atau perangkat memiliki RAM rendah (< 1GB / WebGL nonaktif), **Lapisan 3D Ambien** otomatis turun ke mode statis/CSS ringan sehingga Pak Hendra tetap bisa membaca seluruh teks dan menekan seluruh CTA tanpa *crash* atau halaman kosong.

- **UJ-2. Rara (26 tahun, rekan kerja) menikmati pengalaman 3D Adat Jawa, mengirim doa, dan menyalin Amplop Digital.**
  - **Persona + context:** Rara membuka tautan di iPhone karena penasaran melihat konsep undangan adat Jawa tanpa foto wajah asli.
  - **Entry state:** Membuka tautan utama atau tautan langsung `/#resepsi` dari *chat* pribadi.
  - **Path:**
    1. Rara mengetuk **Buka Undangan** dan menikmati transisi *scroll parallax* 5 lapisan di **Panggung Utama** (kelopak melati, lentera 3D berputar, siluet wayang, serta **Karakter Akad Putih-Putih**).
    2. Saat memasuki bagian **Detail Resepsi** dan **Galeri Adegan Karakter**, ia menyaksikan transisi dramatis menuju **Karakter Adat Jawa** (beskap & kebaya beludru hitam berbordir emas) dengan *card flip* berbingkai ornamen kawung dan *horizontal scroll gallery*.
    3. Rara mengisi **Formulir Ucapan & Doa** dan mengirimkannya ke WhatsApp `089616682955`.
    4. Rara membuka kartu **Amplop Digital** (animasi amplop terbuka saat di-*scroll* atau diklik), lalu mengetuk **Salin Nomor Rekening** pada rekening **BCA `1652775416`**.
  - **Climax:** Nomor rekening tersalin ke *clipboard* dengan notifikasi *toast* **"Nomor berhasil disalin!"** yang muncul selama 2 detik.
  - **Resolution:** Rara mentransfer tanda kasih lewat aplikasi m-banking tanpa salah ketik angka dan membagikan tautan undangan ke grup rekan kerja menggunakan fitur **Bagikan Undangan**.
  - **Edge case:** Jika *in-app browser* memblokir `navigator.clipboard.writeText()`, sistem menggunakan *fallback* `document.execCommand('copy')` atau menampilkan teks terseleksi dengan instruksi salin manual agar nomor rekening tetap bisa disalin.

- **UJ-3. Shaila & Kevin melakukan verifikasi akhir pra-sebar (*Pre-Launch Sign-off*).**
  - **Persona + context:** Pasangan pemilik acara memeriksa hasil *staging* sebelum membagikan tautan ke ratusan tamu.
  - **Entry state:** Membuka URL *staging* dari perangkat mobile Android/iOS (mobile phone only).
  - **Path:**
    1. Memeriksa akurasi ejaan nama lengkap kedua mempelai dan kedua pasang orang tua (**Bpk. Darnawi & Ibu Suniti**, **Bpk. Tomi Hermanto & Ibu Ati Nurhayati**).
    2. Memeriksa kedua pose **Karakter Pasangan Tanpa Wajah Asli** sesuai foto referensi busana, memastikan tidak ada foto wajah asli yang muncul termasuk pada gambar *Open Graph* (`og:image`) saat tautan dibagikan di WhatsApp.
    3. Menguji tautan Google Maps Masjid Jami' Ar-Raudhah (`https://maps.app.goo.gl/f6HbsQFm85k1mJ7YA`), tautan peta rumah resepsi, tombol salin rekening BCA `1652775416`, dan format pesan pada kedua formulir WhatsApp (`089616682955`).
  - **Climax:** Seluruh data terverifikasi 100% akurat dan pesan uji masuk ke WhatsApp `089616682955` tanpa cacat format.
  - **Resolution:** Pasangan menyetujui rilis ke domain produksi dan mulai menyebarkan tautan undangan.

- **UJ-4. Tamu membuka Tautan Langsung (*Deep Link*) dari pesan pengingat H-1.**
  - **Persona + context:** Tamu yang sebelumnya sudah melihat undangan ingin langsung mengecek alamat Akad Nikah atau langsung mengisi RSVP.
  - **Entry state:** Mengetuk URL dengan fragmen `/#akad`, `/#resepsi`, atau `/#hadir`.
  - **Path:** Halaman memuat dan (setelah melewati atau melewati cepat **Layar Pembuka**) langsung menggulir mulus ke bagian yang dituju dengan penanda fokus yang jelas.
  - **Climax:** Tamu langsung melihat kartu **Detail Akad Nikah** atau **Formulir RSVP** tanpa harus *scroll* manual dari atas.

---

## 3. Glossary

Istilah berikut mengikat seluruh dokumen PRD, dokumen UX, arsitektur, dan implementasi kode. Dilarang mengganti dengan sinonim di luar daftar ini.

- **Pengunjung / Tamu** — Pengguna akhir yang mengakses Website Undangan melalui perangkat seluler (mobile phone only).
- **Pasangan** — Kedua mempelai pemilik acara: **Shaila Agustin Safitri** (Mempelai Wanita) dan **Kevin Adisurya Nugraha** (Mempelai Pria).
- **Layar Pembuka (*Splash Gate*)** — Layar pembuka layar-penuh (*full-viewport cover*) yang tampil pertama kali sebelum konten utama digulir, berisi salam pembuka, inisial/nama Pasangan, dan CTA **Buka Undangan** untuk memicu transisi masuk serta audio latar.
- **Panggung Utama (*Hero Stage*)** — Bagian pertama setelah Layar Pembuka yang menampilkan nama Pasangan, tanggal pernikahan, **Lapisan 3D Ambien**, dan **Karakter Akad Putih-Putih** dalam susunan **Sistem Parallax 5 Lapisan**.
- **Sistem Parallax 5 Lapisan** — Arsitektur kedalaman visual vertikal dengan 5 bidang Z-depth terkoordinasi (`L1` Langit Malam/Fajar Jawa `-400px`, `L2` Siluet Wayang/Gunungan/Candi `-300px`, `L3` Ornamen Batik & Kelopak Melati `-150px`, `L4` Subjek Karakter Pasangan `0px`, `L5` Lentera Emas & Dedaunan Latar Depan `+100px`) yang digerakkan oleh mesin *scroll*.
- **Lapisan 3D Ambien** — Elemen 3D WebGL ringan (lentera teplok emas low-poly berputar, partikel kelopak melati, dan efek kabut cahaya hangat) yang mendukung atmosfer panggung Jawa dengan *graceful fallback* ke aset 2D/SVG statis pada perangkat lemah atau mode *reduced motion*.
- **Karakter Pasangan Tanpa Wajah Asli** — Aset ilustrasi/karakter bergaya semi-realis atau *flat* modern (atau *stylized character*) tanpa menggunakan foto wajah asli manusia, terdiri dari dua varian busana:
  - **Karakter Akad Putih-Putih** — Pasangan mengenakan busana Akad Nikah serba putih (pria: beskap/koko putih, peci/sorban putih, kain/sarung batik nuansa putih/krem; wanita: kebaya putih, hijab putih, buket bunga putih).
  - **Karakter Adat Jawa** — Pasangan mengenakan busana Resepsi Adat Jawa (pria: beskap beludru hitam berbordir emas, blangkon cokelat keemasan, kain batik parang cokelat keemasan; wanita: kebaya beludru hitam berbordir emas, hijab hitam, buket mawar & anggrek putih).
- **Audio Gamelan** — Musik latar instrumental gamelan Jawa yang baru diputar setelah interaksi pengguna (ketukan tombol **Buka Undangan**) dan dapat dimatikan/dinyalakan kapan saja via **Kontrol Audio Melayang**.
- **Kontrol Audio Melayang** — Tombol persisten di sudut kanan bawah viewport untuk menjeda/memutar **Audio Gamelan**.
- **Detail Akad Nikah** — Bagian informasi sakral ijab kabul berisi tanggal, waktu WIB, lokasi (**Masjid Jami' Ar-Raudhah**), serta tombol **Buka Google Maps**.
- **Detail Resepsi** — Bagian informasi syukuran/resepsi pernikahan berisi tanggal, waktu WIB, alamat lengkap rumah (**Rumah Nomor 56, Jl. Penggilingan Baru Gg. Blaum (Tempe Pak Robi), RT.11/RW.3, Kel. Dukuh, Kec. Kramat Jati, Kota Jakarta Timur, DKI Jakarta 13550**), tampilan **Karakter Adat Jawa**, dan tombol **Buka Google Maps** (`https://maps.app.goo.gl/2yqhz7Ez4P769ExE9`).
- **Formulir RSVP** — Formulir kehadiran sisi klien (*client-side*) berisi nama tamu, status kehadiran (Hadir / Tidak Hadir), dan jumlah tamu yang mengarahkan ke **Tautan Deeplink WhatsApp** tujuan `089616682955`.
- **Formulir Ucapan & Doa** — Formulir sisi klien berisi nama pengirim dan teks doa/ucapan yang mengarahkan ke **Tautan Deeplink WhatsApp** tujuan `089616682955`.
- **Tautan Deeplink WhatsApp** — URL berformat `https://wa.me/6289616682955?text=<URL-encoded>` yang dibentuk di peramban untuk membuka aplikasi WhatsApp dengan pesan terisi otomatis.
- **Amplop Digital** — Bagian pemberian tanda kasih non-tunai yang menampilkan kartu **Bank BCA** dengan nomor rekening **`1652775416`**, nama pemilik rekening, animasi kartu/amplop terbuka, serta tombol **Salin Nomor Rekening**.
- **Berkas Konfigurasi Acara** — Satu berkas konfigurasi terpusat di kode sumber yang menyimpan seluruh data dinamis (nama mempelai, orang tua, tanggal/jam WIB, alamat, URL Maps, nomor WhatsApp, dan nomor rekening BCA) agar mudah diperbarui sebelum *deploy*.

---

## 4. Features

Website disusun sebagai *single-page application* (SPA) vertikal tanpa *navbar* atas yang memadati layar. Seluruh bagian di bawah ini saling terhubung melalui alur *scroll storytelling*.

### 4.1 Layar Pembuka & Audio Gamelan (*Splash Gate & Audio*)

**Description:** Saat halaman pertama kali dibuka, Tamu disambut **Layar Pembuka** berlatar gelap malam Jawa (`#1A1206`) dengan bingkai ornamen kawung emas, kalimat *Bismillahirrahmanirrahim*, nama **Shaila & Kevin**, dan sebuah tombol **Buka Undangan** berarea sentuh minimal 44×44px (disarankan 48px tinggi). Sebelum tombol diketuk, halaman utama dikunci (*scroll lock*) dan Audio Gamelan tidak berbunyi otomatis guna mematuhi kebijakan *autoplay* browser modern. Setelah tombol diketuk, gerbang/tirai gunungan Jawa terbuka dengan animasi ≤ 3 detik, *scroll* dibuka, dan **Audio Gamelan** mulai mengalun lembut (dengan fade-in volume) serta dapat dikendalikan lewat **Kontrol Audio Melayang** di kanan bawah. Realizes UJ-1, UJ-2.

**Functional Requirements:**

#### FR-1: Layar Pembuka Interaktif (*Splash Gate*)
Tamu dapat membuka tirai pembuka undangan dengan satu ketukan tombol **Buka Undangan** setelah animasi pengenalan singkat selesai (maksimal 3 detik).
- **Consequences (testable):**
  - Sebelum tombol **Buka Undangan** diketuk, *vertical scroll* halaman utama terkunci sehingga Tamu tidak terlewat bagian pembuka.
  - Ketukan tombol **Buka Undangan** memicu transisi pembuka ≤ 3 detik, membuka kunci *scroll*, dan memicu pemutaran **Audio Gamelan**.
  - Jika Tamu membuka tautan langsung (`/#akad`, `/#resepsi`, `/#hadir`), setelah mengetuk **Buka Undangan**, halaman otomatis menggulir ke *section* target tersebut (realizes UJ-4).
  - Jika JavaScript dinonaktifkan, konten utama tetap dapat dibaca tanpa tertutup Layar Pembuka.

#### FR-2: Kontrol Audio Gamelan
Tamu dapat memutar dan menjeda **Audio Gamelan** kapan saja menggunakan **Kontrol Audio Melayang** di sudut kanan bawah setelah undangan dibuka.
- **Consequences (testable):**
  - Audio tidak pernah melakukan *autoplay* bersuara sebelum ada interaksi pengguna pada browser Chrome Android maupun Safari iOS.
  - Mengetuk **Kontrol Audio Melayang** mengubah status putar/jeda seketika dengan indikator visual dan atribut `aria-label` yang jelas (mis. "Matikan musik latar" / "Putar musik latar").
  - Jika berkas audio gagal dimuat, tombol menampilkan status nonaktif yang aman tanpa memunculkan galat yang merusak tata letak.

---

### 4.2 Panggung Utama, 3D Ambien & Koreografi Scroll Parallax

**Description:** Jantung visual dari undangan ini adalah **Panggung Utama** dan **Sistem Parallax 5 Lapisan** yang menjadikan pengguliran halaman terasa seperti membuka adegan wayang kulit kontemporer dalam ruang 3D. Di Panggung Utama tampil **Karakter Akad Putih-Putih** (tanpa wajah asli), tipografi emas *Cormorant Garamond Italic* untuk nama **Shaila & Kevin**, tanggal pernikahan, serta **Lapisan 3D Ambien** (lentera emas low-poly berputar lambat 360° dan 80–120 partikel kelopak melati). Sepanjang halaman ke bawah, setiap *section* memiliki karakter animasi khusus (*scroll-driven storytelling*)—mulai dari *text reveal* kutipan ayat, *3D card flip* berbingkai emas pada kartu Akad & Resepsi, *scroll pin & zoom-in* pada profil keluarga, hingga *parallax terbalik* di bagian penutup. Realizes UJ-1, UJ-2.

**Functional Requirements:**

#### FR-3: Sistem Parallax 5 Lapisan & Lapisan 3D Ambien
Tamu menyaksikan kedalaman visual multi-lapisan yang responsif terhadap posisi *scroll* di Panggung Utama dan transisi antarbagian.
- **Consequences (testable):**
  - Sistem merender 5 lapisan kedalaman (`L1` hingga `L5`) dengan rasio kecepatan berbeda (`0.1×`, `0.3×`, `0.5×`, `1.0×`, `1.4×`).
  - Pada perangkat dengan dukungan WebGL memadai dan preferensi gerak normal, **Lapisan 3D Ambien** merender lentera 3D berputar dan partikel melati (80–120 partikel di perangkat standar; diturunkan otomatis ke 30–40 partikel di perangkat berperforma rendah).
  - Pada perangkat tanpa WebGL, RAM rendah (< 1GB / *low-memory heuristic*), atau ketika `prefers-reduced-motion: reduce` aktif, sistem otomatis melakukan *fallback* ke ilustrasi SVG/CSS statis tanpa error konsol dan seluruh teks/CTA tetap terlihat.

#### FR-4: Animasi Scroll Per-Section
Sistem menggerakkan elemen visual pada setiap bagian utama seiring posisi *scroll* Tamu secara mulus.
- **Consequences (testable):**
  - Panggung Utama memunculkan nama Pasangan per huruf/baris dan menaikkan **Karakter Akad Putih-Putih** dari bawah.
  - Bagian Ayat Q.S. Ar-Rum: 21 menampilkan *text reveal* bertahap yang mudah dibaca.
  - Kartu **Detail Akad Nikah** dan **Detail Resepsi** menampilkan animasi kemunculan/flip berbingkai ornamen emas tanpa mengganggu keterbacaan teks alamat.
  - Bagian **Galeri Adegan Karakter** menyajikan 2–3 adegan ilustrasi dalam *carousel* atau *horizontal scroll* yang dapat digeser dengan sentuhan (*swipe*) maupun tombol panah aksesibel.
  - Bagian Penutup menerapkan efek *parallax* ringan tanpa menutupi tombol kembali ke atas.

**Feature-specific NFRs:**
- Properti `will-change: transform` hanya dipasang pada elemen parallax yang sedang aktif agar tidak membebani memori GPU ponsel Android kelas menengah.
- Target frame rate animasi mendekati 60fps pada perangkat Android kelas menengah, dan tidak menyebabkan *Cumulative Layout Shift* (CLS ≥ 0.1).

---

### 4.3 Karakter Pasangan Tanpa Wajah Asli

**Description:** Sesuai prinsip privasi dan kesakralan Pasangan, website **tidak menggunakan foto wajah asli manusia** di bagian mana pun (termasuk pratinjau tautan *Open Graph*). Pasangan direpresentasikan melalui **Karakter Pasangan Tanpa Wajah Asli** bergaya ilustrasi semi-realis / *flat* modern (SVG atau PNG transparan resolusi tinggi minimal 1000px tinggi) dengan detail busana akurat sesuai foto referensi yang disediakan Pasangan (foto referensi hanya digunakan oleh desainer/ilustrator dan tidak dipublikasikan di website). Realizes UJ-2, UJ-3.

**Functional Requirements:**

#### FR-5: Dua Set Busana Karakter Pengantin Tanpa Wajah Asli
Sistem menampilkan **Karakter Akad Putih-Putih** pada Panggung Utama & bagian Akad Nikah, serta **Karakter Adat Jawa** pada bagian Resepsi & Galeri Adegan.
- **Consequences (testable):**
  - **Karakter Akad Putih-Putih** menampilkan mempelai pria berbusana beskap/baju koko putih, peci/sorban putih, dan kain/sarung batik nuansa putih/krem; serta mempelai wanita berkebaya putih, hijab putih, dan buket bunga putih.
  - **Karakter Adat Jawa** menampilkan mempelai pria berbusana beskap beludru hitam berbordir emas, blangkon cokelat keemasan, dan kain batik parang cokelat keemasan; serta mempelai wanita berkebaya beludru hitam berbordir emas, hijab hitam, dan buket mawar & anggrek putih.
  - Tidak ada satu pun berkas gambar foto wajah asli pasangan di dalam `/public` atau tag `<meta property="og:image">`.
  - Seluruh gambar karakter memiliki atribut `alt` deskriptif dan dimuat dengan prioritas *preload* untuk karakter Panggung Utama serta *lazy loading* untuk karakter di bawah lipatan layar (*below the fold*).

---

### 4.4 Hitung Mundur, Ayat Suci, Profil Keluarga & Informasi Acara

**Description:** Bagian inti informasi menyajikan data pernikahan secara terstruktur dan akurat: **Hitung Mundur** waktu nyata menuju hari-H dalam zona waktu WIB (**Sabtu, 26 Desember 2026**), kutipan suci **Q.S. Ar-Rum: 21** (teks Arab & terjemahan resmi Kementerian Agama RI), profil kedua mempelai beserta silsilah lengkap orang tua, serta informasi **Detail Akad Nikah** dan **Detail Resepsi** dilengkapi tombol navigasi peta dan tombol simpan ke kalender. `[ASSUMPTION: Jam pelaksanaan diset standar WIB (Akad 08.00–10.00 WIB, Resepsi 11.00–15.00 WIB) di Berkas Konfigurasi Acara agar mudah disesuaikan apabila Pasangan memiliki jam khusus.]` Realizes UJ-1, UJ-3, UJ-4.

**Functional Requirements:**

#### FR-6: Hitung Mundur Waktu Nyata (*Countdown Timer*)
Tamu melihat penghitung waktu mundur (Hari, Jam, Menit, Detik) menuju tanggal dan jam Akad Nikah dalam zona waktu WIB (`Asia/Jakarta`, UTC+7).
- **Consequences (testable):**
  - Angka hitung mundur diperbarui setiap 1 detik secara akurat mengacu pada target waktu WIB di **Berkas Konfigurasi Acara**.
  - Apabila waktu target sudah terlewati (hari-H atau pasca-acara), tampilan tidak menampilkan angka negatif, melainkan status elegan (mis. "Hari Bahagia Telah Tiba" / "Alhamdulillah Telah Dilaksanakan").

#### FR-7: Profil Mempelai & Silsilah Orang Tua
Tamu dapat membaca nama lengkap kedua mempelai dan kedua pasang orang tua secara jelas dan tanpa salah eja.
- **Consequences (testable):**
  - Mempelai Wanita tercantum sebagai **Shaila Agustin Safitri**, putri dari **Bpk. Darnawi & Ibu Suniti**.
  - Mempelai Pria tercantum sebagai **Kevin Adisurya Nugraha**, putra dari **Bpk. Tomi Hermanto & Ibu Ati Nurhayati**.
  - Urutan tampilan nama dan gelar mengikuti persetujuan Pasangan (standar undangan: **Shaila Agustin Safitri** & **Kevin Adisurya Nugraha**).

#### FR-8: Detail Akad Nikah, Detail Resepsi & Peta Lokasi
Tamu dapat melihat jadwal, alamat lengkap, dan membuka aplikasi peta untuk kedua lokasi acara dalam satu ketukan.
- **Consequences (testable):**
  - Kartu **Detail Akad Nikah** menampilkan tanggal acara (**Sabtu, 26 Desember 2026**), jam WIB, nama tempat (**Masjid Jami' Ar-Raudhah, RT.10/RW.3, Dukuh, Kec. Kramat Jati, Kota Jakarta Timur, DKI Jakarta 13550**), serta tombol **Buka Google Maps** yang mengarah ke `https://maps.app.goo.gl/f6HbsQFm85k1mJ7YA`.
  - Kartu **Detail Resepsi** menampilkan tanggal acara (**Sabtu, 26 Desember 2026**), jam WIB, alamat lengkap (**Rumah Nomor 56, Jl. Penggilingan Baru Gg. Blaum (Tempe Pak Robi), RT.11/RW.3, Kel. Dukuh, Kec. Kramat Jati, Kota Jakarta Timur, DKI Jakarta 13550**), serta tombol **Buka Google Maps** yang mengarah ke `https://maps.app.goo.gl/2yqhz7Ez4P769ExE9`.
  - Bagian **Lokasi & Peta** merangkum kedua titik lokasi dengan tautan `target="_blank" rel="noopener noreferrer"` yang membuka aplikasi Google Maps bawaan di Android/iOS tanpa galat 404.

#### FR-9: Simpan ke Kalender (*Should Have*)
Tamu dapat menambahkan jadwal pernikahan ke Google Calendar atau mengunduh berkas `.ics` (Apple Calendar / iCal).
- **Consequences (testable):**
  - Mengetuk tombol **Simpan ke Kalender** menyediakan opsi tautan Google Calendar yang terisi otomatis (judul, tanggal, jam WIB, dan alamat lokasi) serta unduhan berkas `.ics` yang valid.

---

### 4.5 RSVP & Formulir Ucapan/Doa ke WhatsApp (`089616682955`)

**Description:** Website beroperasi 100% tanpa *backend* dan tanpa basis data tamu demi menjaga privasi serta nol biaya operasional. Baik **Formulir RSVP** maupun **Formulir Ucapan & Doa** memvalidasi masukan di peramban, menyusun templat pesan berbahasa Indonesia yang santun, melakukan *URL-encoding*, lalu membuka **Tautan Deeplink WhatsApp** menuju nomor **`089616682955`** (`6289616682955`). Tamu tetap menekan tombol kirim di dalam aplikasi WhatsApp. Realizes UJ-1, UJ-2, UJ-3.

**Functional Requirements:**

#### FR-10: Formulir RSVP ke WhatsApp
Tamu dapat mengisi konfirmasi kehadiran dan jumlah tamu, lalu mengirimkannya via WhatsApp ke `089616682955`.
- **Consequences (testable):**
  - Bidang wajib: **Nama Tamu** (teks tidak boleh kosong) dan **Status Kehadiran** (*Hadir* / *Tidak Hadir*). Bidang **Jumlah Tamu** (1–5 atau pilihan angka) aktif dan wajib hanya ketika status *Hadir* dipilih; apabila *Tidak Hadir*, frasa jumlah tamu dihilangkan dari pesan.
  - Format pesan yang dihasilkan mengikuti templat:
    - Jika Hadir: `Assalamualaikum, saya [Nama] akan hadir pada pernikahan Shaila & Kevin dengan [jumlah] tamu. Terima kasih.`
    - Jika Tidak Hadir: `Assalamualaikum, saya [Nama] mohon maaf berhalangan hadir pada pernikahan Shaila & Kevin. Terima kasih.`
  - Klik tombol kirim memvalidasi input (ukuran font input minimal `16px` agar iOS Safari tidak melakukan *auto-zoom*) dan membuka `https://wa.me/6289616682955?text=...` dengan parameter ter-*URL-encode* secara aman.

#### FR-11: Formulir Ucapan & Doa ke WhatsApp
Tamu dapat menuliskan nama dan pesan doa/ucapan restu, lalu mengirimkannya ke WhatsApp `089616682955`.
- **Consequences (testable):**
  - Bidang wajib: **Nama Pengirim** dan **Pesan Ucapan / Doa** (keduanya divalidasi tidak kosong/hanya spasi).
  - Format pesan yang dihasilkan mengikuti templat:
    `Assalamualaikum, saya [Nama] ingin menyampaikan: [Pesan]. Semoga menjadi keluarga sakinah, mawaddah, warahmah.`
  - Klik tombol kirim membuka `https://wa.me/6289616682955?text=...` dengan seluruh karakter khusus dan baris baru ter-*URL-encode* sempurna.

**Out of Scope:**
- Penyimpanan daftar ucapan ke database server atau tampilan *live wall* ucapan publik dari database (seluruh ucapan mengalir langsung ke WhatsApp pemilik).

---

### 4.6 Amplop Digital (BCA `1652775416`) & Utilitas Berbagi

**Description:** Untuk tamu yang berhalangan hadir atau ingin menyampaikan tanda kasih secara non-tunai, bagian **Amplop Digital** menyajikan interaksi animasi amplop/kartu elegan yang terbuka saat di-*scroll* atau diketuk, menampilkan detail rekening **Bank BCA `1652775416`** beserta nama pemilik rekening, dan menyediakan tombol satu ketukan **Salin Nomor Rekening**. Selain itu tersedia tombol kembali ke atas (muncul setelah *scroll* > 50%) dan utilitas **Bagikan Undangan** (*Should Have*). Realizes UJ-2, UJ-3.

**Functional Requirements:**

#### FR-12: Kartu Amplop Digital & Salin Nomor Rekening BCA
Tamu dapat membuka kartu **Amplop Digital** dan menyalin nomor rekening **BCA `1652775416`** ke papan klip (*clipboard*) dengan satu ketukan.
- **Consequences (testable):**
  - Kartu menampilkan nama bank (**Bank BCA**), nomor rekening (**`1652775416`**) dalam tipografi kontras tinggi dan mudah dibaca, serta nama pemilik rekening (**Shaila Agustin Safitri**).
  - Mengetuk **Salin Nomor Rekening** menyalin string angka bersih `1652775416` (tanpa spasi/tanda hubung) ke *clipboard* di Android Chrome dan iOS Safari, lalu menampilkan notifikasi *toast* **"Nomor berhasil disalin!"** selama ± 2 detik.
  - Tersedia mekanisme *fallback* salin apabila `navigator.clipboard` dibatasi oleh *in-app browser* atau konteks non-HTTPS lokal.

#### FR-13: Navigasi Kembali ke Atas & Bagikan Undangan
Tamu dapat kembali ke bagian atas halaman dengan mudah setelah menggulir jauh, serta membagikan tautan undangan.
- **Consequences (testable):**
  - Tombol **Kembali ke Atas** muncul setelah Tamu menggulir ≥ 50% tinggi halaman, berarea sentuh minimal 44×44px, dan tidak bertabrakan dengan **Kontrol Audio Melayang** di kanan bawah.
  - (*Should Have*) Tombol **Bagikan Undangan** mendukung *Web Share API* (`navigator.share`) pada perangkat seluler dengan *fallback* salin tautan + buka WhatsApp (tetap dalam perangkat seluler).

---

### 4.7 Aesthetic, Cultural Direction & Information Architecture

**Description:** Nuansa visual memadukan keanggunan Jawa klasik dengan desain web modern (*dark luxury meets warm silk*): ornamen emas di atas latar malam Jawa gelap dan blok krem sutra yang sejuk di mata.

- **Palet Warna Resmi:**
  - `--primary-gold`: `#C9A84C` (aksen utama, ornamen kawung/parang, border kartu)
  - `--primary-dark`: `#1A1206` (latar belakang utama malam Jawa)
  - `--accent-cream`: `#F5EDD6` (teks utama di latar gelap & latar section terang)
  - `--accent-maroon`: `#6B1A1A` (aksen sekunder, divider batik)
  - `--white-soft`: `#FDFAF4` (kartu konten & bagian Amplop Digital)
  - `--overlay-dark`: `rgba(0, 0, 0, 0.55)` (lapisan overlay kontras teks di atas parallax)
- **Tipografi:**
  - Nama Pasangan / *Hero Title*: `Cormorant Garamond` Italic, emas, 48–72px (responsif dengan `clamp()`).
  - *Heading Section*: `Playfair Display` Regular/SemiBold, 28–36px.
  - *Body Text*: `Lato` atau `DM Sans`, 14–16px (input formulir wajib ≥ 16px).
  - Label Ornamental: *Aksara Jawa* dalam format vektor SVG (murni dekoratif, diberi `aria-hidden="true"`).
- **Motif & Ornamen Budaya:** Batik parang (pembatas & tekstur latar parallax), ornamen kawung (bingkai kartu & header section), siluet wayang/gunungan (lapisan hero 3D/parallax), bunga melati (partikel & transisi), serta lentera teplok emas (properti 3D ambien).
- **Struktur 13 Section Berurutan (Atas → Bawah):**
  1. `Opening / Splash Gate` — Bismillah, inisial/nama Pasangan, CTA **Buka Undangan**.
  2. `Hero Stage` — Nama **Shaila & Kevin**, tanggal pernikahan, **Karakter Akad Putih-Putih**, **Lapisan 3D Ambien**, melati jatuh.
  3. `Countdown Timer` — Hitung mundur real-time WIB (`Hari : Jam : Menit : Detik`).
  4. `Kutipan Ayat Suci` — Q.S. Ar-Rum: 21 (teks Arab & terjemahan resmi Kemenag RI) berbingkai kawung.
  5. `Detail Akad Nikah` (`/#akad`) — Tanggal, waktu WIB, Masjid Jami' Ar-Raudhah, tombol Maps & Kalender.
  6. `Detail Resepsi` (`/#resepsi`) — Tanggal, waktu WIB, alamat rumah Kramat Jati, **Karakter Adat Jawa**, tombol Maps.
  7. `Profil Pasangan & Orang Tua` — Shaila binti Bpk. Darnawi & Ibu Suniti; Kevin bin Bpk. Tomi Hermanto & Ibu Ati Nurhayati.
  8. `Galeri Karakter / Adegan` — 2–3 adegan ilustrasi cerita pertemuan/prosesi adat tanpa wajah asli (*horizontal scroll/carousel*).
  9. `Formulir RSVP` (`/#hadir`) — Nama, kehadiran, jumlah tamu → **Tautan Deeplink WhatsApp** `089616682955`.
  10. `Formulir Ucapan & Doa` — Nama, doa/ucapan → **Tautan Deeplink WhatsApp** `089616682955`.
  11. `Amplop Digital` — Animasi amplop membuka, **Bank BCA `1652775416`**, tombol salin + toast.
  12. `Lokasi & Peta` — Ringkasan dua titik lokasi (Masjid Jami' Ar-Raudhah & Rumah Resepsi) + tautan Google Maps.
  13. `Penutup / Footer` — Ucapan terima kasih, nama kedua keluarga besar, *reverse parallax*, kredit ringkas.

---

### 4.8 Cross-Cutting Non-Functional Requirements (NFRs)

- **NFR-1 Performa & Bobot Halaman:** First Contentful Paint (FCP) < 2,0 detik, Largest Contentful Paint (LCP) < 2,5 detik, dan Cumulative Layout Shift (CLS) < 0,1 pada simulasi jaringan 4G seluler. Muatan awal (*initial payload*) ≤ 1,5 MB; modul Three.js, aset gambar di bawah lipatan layar, dan Audio Gamelan dimuat secara *lazy/deferred*. Skor Lighthouse target: Performance ≥ 85, Accessibility ≥ 90.
- **NFR-2 Kompatibilitas Perangkat & In-App Browser:** Tampil tanpa cacat tata letak (*0 layout break*) pada lebar viewport `320px` hingga `480px` (mobile phone only), teruji pada Chrome Android, Safari iOS, serta *in-app browser* WhatsApp dan Instagram (termasuk penanganan tinggi `100dvh` agar *address bar* tidak memotong tombol pembuka).
- **NFR-3 Aksesibilitas (WCAG AA):** Rasio kontras teks memenuhi standar WCAG AA (minimal 4.5:1 untuk teks isi, 3:1 untuk teks besar) menggunakan lapisan `--overlay-dark` bila teks berada di atas ornamen; seluruh input form memiliki `<label>` eksplisit; seluruh gambar bermakna memiliki `alt`; elemen dekoratif memakai `aria-hidden="true"`; navigasi *keyboard* berfungsi dan preferensi `prefers-reduced-motion` dipatuhi penuh.
- **NFR-4 Keamanan & Privasi Data Keluarga:** Halaman disajikan melalui HTTPS, seluruh masukan form di-*sanitize*/*URL-encode* sebelum membentuk tautan WhatsApp, tanpa skrip pelacakan pihak ketiga yang tidak perlu. Karena halaman memuat alamat rumah pribadi dan nomor rekening BCA, `<meta name="robots" content="noindex, nofollow">` wajib dipasang agar tidak diindeks mesin pencari.
- **NFR-5 Pemeliharaan (*Maintainability*):** Seluruh data acara (nama, orang tua, tanggal/jam, alamat, tautan Maps, nomor WhatsApp, dan nomor rekening BCA) dipusatkan dalam satu **Berkas Konfigurasi Acara** sehingga perubahan H-sekian dapat dilakukan tanpa menyentuh logika komponen UI.
- **NFR-6 Keandalan & Ketersediaan:** *Uptime* hosting minimal 99,9% selama minimal 3 bulan pasca-rilis; seluruh konten informasi dan tombol CTA inti tetap dapat diakses sekalipun inisialisasi WebGL/Three.js gagal atau JavaScript tidak berjalan penuh.

---

## 5. Non-Goals (Explicit)

- **Kamera Selfie Tamu & Galeri Momen Acara (Change Request — DILEPAS per Amandemen R1.1, 2026-12-11):** Tidak dirilis; keputusan pemilik untuk mencegah spam/abuse unggahan. Seluruh endpoint `/api/guest-photos`, penyimpanan, dan UI galeri telah dihapus dari codebase.
- **Non-Goals tersisa:** galeri foto pre-wedding wajah asli pasangan, dasbor admin/QR check-in, live streaming, multi-bahasa, dan sakelar dark/light mode.

---

## 6. MVP Scope

### 6.1 In Scope (Wajib Rilis v1)
- Layar Pembuka interaktif dengan animasi transisi ≤ 3 detik dan Audio Gamelan (mulai setelah interaksi, plus Kontrol Audio Melayang).
- Panggung Utama dengan **Sistem Parallax 5 Lapisan** dan **Lapisan 3D Ambien** (lentera 3D & partikel melati) lengkap dengan *fallback* otomatis untuk perangkat rendah/WebGL nonaktif/`reduced-motion`.
- **Karakter Pasangan Tanpa Wajah Asli** dalam 2 set busana (**Karakter Akad Putih-Putih** dan **Karakter Adat Jawa**) + 2–3 adegan galeri ilustrasi.
- Seluruh 13 *section* berurutan termasuk Hitung Mundur WIB, Q.S. Ar-Rum: 21, Profil & Orang Tua, Detail Akad Nikah (Masjid Jami' Ar-Raudhah), Detail Resepsi (Jl. Penggilingan Baru Gg. Blaum), Peta Lokasi, Amplop Digital BCA `1652775416` dengan salin *clipboard* + toast, serta Penutup.
- Formulir RSVP & Formulir Ucapan/Doa dengan validasi sisi klien dan pengalihan **Tautan Deeplink WhatsApp** ke `089616682955`.
- Tombol Simpan ke Kalender (Google Calendar / `.ics`), Bagikan Undangan, Kembali ke Atas (> 50% scroll), *deep-link* hash (`/#akad`, `/#resepsi`, `/#hadir`), SEO/Open Graph ilustrasi tanpa wajah, dan meta `noindex`.

### 6.2 Out of Scope for MVP
- Parameter URL tamu personal (`?to=...`) — *ditunda pasca-v1 agar distribusi tautan di grup keluarga tetap ringkas; `[NOTE FOR PM: mudah ditambahkan < 2 jam jika Pasangan berubah pikiran]`.*
- Integrasi otomatis pencatatan RSVP ke Google Sheets via webhook/Make/Zapier — *ditunda karena di luar cakupan tanpa-backend; rekap dicatat manual oleh Pasangan dari WhatsApp.*
- Pembuatan model 3D *full-rigged* wajah/tubuh manusia (*morph-target GLTF*) untuk karakter pengantin — *diganti ilustrasi 2.5D berlapis/Lottie berkualitas tinggi demi ketajaman detail kebaya/batik dan performa 60fps di Android.*

---

## 7. Success Metrics

**Primary**
- **SM-1 Performa Akses Mobile 4G:** FCP < 2,0 detik, LCP < 2,5 detik, dan Skor Lighthouse Mobile Performance ≥ 85 serta Accessibility ≥ 90 pada build produksi. *Validates FR-3, NFR-1, NFR-3.*
- **SM-2 Tingkat Keberhasilan Alur WhatsApp:** 100% uji coba pengiriman pada perangkat Android (Chrome & WA in-app browser) dan iOS (Safari) membuka aplikasi WhatsApp menuju `6289616682955` dengan pesan terformat utuh tanpa karakter rusak. *Validates FR-10, FR-11.*
- **SM-3 Akurasi Navigasi & Amplop Digital:** 100% uji klik tombol Maps membuka titik lokasi yang benar tanpa 404, dan tombol **Salin Nomor Rekening** menyalin `1652775416` dengan toast konfirmasi 2 detik di Android & iOS. *Validates FR-8, FR-12.*

**Secondary**
- **SM-4 Kelancaran Animasi & Responsivitas:** Frame rate mendekati 60fps pada perangkat Android kelas menengah serta 0 kerusakan tata letak (*0 horizontal overflow / overlap*) pada viewport `320px–480px`. *Validates FR-3, FR-4, NFR-2.*
- **SM-5 Persetujuan Karakter & Konten:** 100% tanda tangan persetujuan Pasangan terhadap dua set Karakter Pasangan Tanpa Wajah Asli dan seluruh data keluarga sebelum peluncuran publik. *Validates FR-5, FR-7, UJ-3.*

**Counter-metrics (do not optimize)**
- **SM-C1 Kompleksitas Poligon / Ukuran Bundle 3D:** Jangan mengoptimalkan skor "kekayaan efek 3D" dengan menaikkan ukuran bundle awal di atas `1,5 MB` atau menurunkan frame rate perangkat Android kelas menengah di bawah ambang nyaman. *Counterbalances SM-1, SM-4.*
- **SM-C2 Durasi Intro Pembuka:** Jangan memperpanjang animasi pembuka melebihi `3 detik` demi estetika dramatis jika hal itu menunda tamu senior mencapai informasi acara dan tombol Maps. *Counterbalances SM-1.*

---

## 8. Open Questions

Seluruh pertanyaan pemblokir utama telah dikonfirmasi oleh Pasangan (**26 Desember 2026**, pemilik rekening **Kevin & Shaila**, pin Google Maps rumah resepsi `https://maps.app.goo.gl/2yqhz7Ez4P769ExE9`, gaya karakter **semi-realis / anime-editorial**, serta persetujuan rekomendasi Tim BMAD untuk wali nikah **Bpk. Darnawi** dan urutan nama **Shaila & Kevin**). Item opsional pasca-build:

1. **Jam Spesifik Akad & Resepsi (WIB):** Apakah jam pelaksanaan standar (Akad 08.00–10.00 WIB, Resepsi 11.00–15.00 WIB) sudah sesuai atau ada jam khusus yang perlu diperbarui di `src/config/wedding.ts`?
2. **Audio Gamelan & Domain Kustom:** Apakah Pasangan ingin mengganti audio instrumental gamelan default dengan berkas musik khusus dan menghubungkan domain kustom saat deploy?

---

## 9. Assumptions Index

*Seluruh `[ASSUMPTION]` pada dokumen ini dirangkum untuk catatan:*

- **A-1 (§4.4):** Tanggal acara dikunci ke **Sabtu, 26 Desember 2026** (`2026-12-26T08:00:00+07:00`); jam pelaksanaan sementara menggunakan standar WIB (Akad 08.00–10.00 WIB, Resepsi 11.00–15.00 WIB) di **Berkas Konfigurasi Acara** (`src/config/wedding.ts`).
- **A-2 (§4.4):** Sesuai persetujuan rekomendasi Tim BMAD, wali nikah tercantum sebagai **Bpk. Darnawi** dan urutan penulisan utama adalah **Shaila & Kevin**.
- **A-3 (§4.6):** Pemilik rekening **BCA `1652775416`** tercantum atas nama **Shaila Agustin Safitri** (Amandemen R1.3; sebelumnya *Kevin & Shaila*).
- **A-4 (§4.3):** Gaya ilustrasi **Karakter Pasangan Tanpa Wajah Asli** menggunakan gaya **semi-realis / anime-editorial** tanpa foto wajah asli manusia.
