# Rencana Arsitektur 3D Spatial & Scroll Choreography Kelas Dunia

- **Tanggal:** 2026-12-05
- **Disusun oleh:** Tim BMAD (Sally · Winston · Amelia · Mary · John · Smithy)
- **Target:** Mengubah arsitektur 3D dari sekadar *vertical parallax* statis menjadi **pengalaman panggung ruang 3D berlayer (*Z-axis depth fly-through*, *multi-directional scrubbed emergence*, dan *scroll-linked WebGL 3D world*)** yang tetap berjalan mulus di HP Android 4G dan patuh penuh terhadap aturan `anti-slop`.

---

## 1. Diagnosis Masalah Arsitektur Saat Ini ("Kenapa Terasa Kaku?")

1. **Splash Gate masih terasa seperti tirai 2D rata:** Hanya menggeser dua panel kiri-kanan secara datar, belum membangun efek menembus gerbang Pendopo berlapis kedalaman Z.
2. **Kanvas 3D terkurung di Hero:** `AmbientStage3D` hanya menaruh 2 lentera kecil di sudut atas dan tidak mengikuti kamera saat tamu menggulir ke bawah.
3. **Animasi scroll masih satu arah (`y: 32 -> 0`, `once: true`):** Tidak ada elemen yang muncul dari arah kiri, kanan, atas, bawah, dan kedalaman Z secara *scrubbed* (mengikuti gerak jari/scroll secara nyata).
4. **Kurangnya interaksi ruang saat kursor/sentuhan bergerak:** Panggung hero dan karakter belum merespons perspektif *tilt* ruang 3D.
5. **Galeri Adegan masih 2D mendatar:** Kartu tetangga hanya mengecil skala datar, belum berotasi membentuk kedalaman *3D Coverflow*.

---

## 2. Empat Pilar Arsitektur 3D Baru (Melampaui Parallax Biasa)

### Pilar A: Gerbang Masuk *3D Z-Tunnel* (Multi-Layer Opening Choreography)
Saat halaman dimuat, tamu langsung berhadapan dengan **4 lapisan perspektif Z nyata** (`perspective: 1400px; transform-style: preserve-3d`) yang merespons gerakan pointer halus:
- **Layer Z+220 (Gerbang Depan):** Bingkai ukiran Pendopo Jawa & sudut Kawung paling dekat ke kamera.
- **Layer Z+90 (Sayap Gunungan Kembar):** Dua siluet Gunungan Wayang berornamen emas mengapit kiri dan kanan.
- **Layer Z+0 (Panggung Fokus):** Kartu undangan pembuka, Aksara Jawa, *Shaila & Kevin*, dan tombol **Buka Undangan**.
- **Layer Z-240 (Latar Dalam & Kabut Emas):** Pendar cahaya teplok dan siluet panggung utama yang sudah mengintip di balik celah gerbang.

**Saat tombol *Buka Undangan* diketuk (durasi ~1.4s):**
Kamera melakukan efek **Z-Axis Fly-Through**:
- Gerbang Depan (`Z+220`) membesar cepat (`scale(1.65)`) dan memudar melewati lensa kamera.
- Sayap Gunungan (`Z+90`) terbelah sambil berputar secara ruang (`rotateY(±48deg) translateX(±45%) translateZ(260px)`).
- Panggung Utama Hero muncul langsung dari kedalaman (`translateZ(-280px) -> translateZ(0)`), menciptakan transisi seolah tamu benar-benar *melangkah masuk* ke dalam Pendopo pernikahan.

---

### Pilar B: *Persistent Scroll-Linked WebGL 3D World* (`WorldStage3D.tsx`)
Mengganti kanvas Hero yang sempit menjadi **1 panggung WebGL Three.js persisten (`fixed inset-0 pointer-events-none`)** di belakang seluruh halaman, dengan kamera 3D yang bergerak menyusuri **jalur spline berdasarkan progres scroll (`0% -> 100%`)**:

| Rentang Scroll | Babak Acara | Koreografi Kamera & Objek 3D Three.js |
| :--- | :--- | :--- |
| **0% – 18%** | Hero Akad Putih | Kamera menatap ruang Pendopo hangat; 4 Lentera Teplok 3D berayun pelan di kedalaman berbeda, 2 Gunungan Wayang 3D geometris berputar lambat di sisi jauh, serta 160 partikel cahaya emas & kelopak melati 3D dalam *depth fog*. |
| **18% – 38%** | Countdown & Ayat Suci | Kamera meluncur maju (*dolly in*) sambil bergeser lembut ke kanan; warna cahaya ambien bertransisi hangat menuju suasana keemasan lembut agar teks Ayat Q.S. Ar-Rum di blok sutra tetap kontras. |
| **38% – 58%** | Akad & Resepsi Adat Jawa | Kamera mengorbit (*subtle yaw + tilt*) melewati **Cincin/Mandala Kawung 3D** yang berotasi pelan di latar belakang; pencahayaan menghangat ke nuansa emas-marun Keraton seiring munculnya busana Beludru Hitam-Emas. |
| **58% – 82%** | Profil, Galeri & Selfie Tamu | Partikel emas 3D memeluk bidang kedalaman saat *Galeri Coverflow* & *Kamera Selfie* aktif; kepadatan partikel diturunkan otomatis di zona baca agar foto tamu tetap fokus. |
| **82% – 100%** | Amplop, Peta & Penutup | Kamera melakukan *crane-up* (mengangkat sudut pandang ke atas dan mundur), memperlihatkan lentera dan siluet gunungan mengambang megah saat mencapai penutup. |

---

### Pilar C: *Multi-Directional Scrubbed 3D DOM Choreography* ("Muncul Dari Mana-Mana")
Seluruh *section* utama tidak lagi sekadar *fade-up* biasa, melainkan memakai **GSAP ScrollTrigger dengan `scrub: 1.0`** dan **`perspective: 1600px`** sehingga elemen merespons kecepatan *scroll* maju-mundur:
- **Hero Stage (Mouse/Pointer 3D Depth Stage):** Panggung karakter Akad Putih-Putih dipecah menjadi lapisan *pedestal* terpisah (halo belakang `Z-60`, bingkai emas `Z+0`, karakter `Z+35`, label bawah `Z+55`) yang miring lembut mengikuti gerak pointer di desktop (`±5°`).
- **Countdown Cards (Staggered Depth Cascade):** Empat kotak hitung mundur (Hari, Jam, Menit, Detik) datang dari **4 sudut & kedalaman berbeda** (`x: ±60, rotateX: 28deg, translateZ: -140px`) lalu terkunci sejajar di titik tengah.
- **Akad & Resepsi (Lateral 3D Wings):** Kartu **Akad Nikah** meluncur masuk dari **sisi kiri** dengan sudut ruang (`xPercent: -18, rotateY: 26deg, translateZ: -160px`), sedangkan kartu **Resepsi** masuk simetris dari **sisi kanan** (`xPercent: +18, rotateY: -26deg, translateZ: -160px`), lalu **terkunci datar sempurna (`0deg`)** saat berada di zona baca tengah!
- **Profil Kedua Mempelai (Converging Pillars):** Kartu **Shaila** datang dari sisi kiri dan kartu **Kevin** datang dari sisi kanan, bertemu di ikon hati tengah yang naik dari kedalaman (`scale: 0.4 -> 1.0, z: -120 -> 0`).
- **Galeri Adegan 3D Coverflow:** Kartu galeri di luar fokus memiringkan bidangnya secara nyata (`rotateY(±20deg) scale(0.86) translateZ(-100px)`), sedangkan kartu tengah menghadap kamera `0deg`.
- **Amplop Digital (Interactive 3D Fold-Open):** Kartu amplop hadir dari bawah dengan efek kemiringan *3D envelope flap* yang benar-benar melipat terbuka (`rotateX(-180deg) -> 0deg`) berbasis `transform-style: preserve-3d`!
- **Safe Reading Lock & Overflow Containment:** Root container memakai `overflow-x: clip` (bukan `overflow: hidden`, agar GSAP pinning tetap bekerja tanpa memicu *scrollbar* horizontal saat elemen datang dari kiri/kanan), dan setiap elemen interaktif mengunci ke sudut `0deg` di zona baca agar tamu senior tetap nyaman membaca dan mengisi form.

---

### Pilar D: Pengaman Performa 60fps & Kepatuhan `Anti-Slop`
- **3-Tier Adaptive Performance:**
  - `high`: Full `WorldStage3D` Three.js scroll-linked + Z-Tunnel + multi-directional GSAP `scrub` + pointer tilt.
  - `mid` (HP RAM < 2GB / CPU <= 2 core): Nonaktifkan Three.js heavy geometry, pertahankan **Z-Tunnel CSS 3D + GSAP 3D `preserve-3d` scrubbed wings** yang sangat ringan di GPU mobile!
  - `reduced` (`prefers-reduced-motion: reduce`): Semua rotasi/fly-through dimatikan, konten langsung tampil datar dan bersih.
- **Aturan `anti-slop` Tetap Terkunci (`DESIGN.md`):**
  - Seluruh elemen dekoratif 3D & layer sayap memakai `pointer-events: none` + `aria-hidden="true"`.
  - Tidak melampaui batas *glassmorphism* (`R-10`), tidak ada animasi *loop* tak berujung pada ikon (`R-19`), semua target sentuh `>= 44×44px` (`R-03`), dan kontras teks WCAG AA (`R-25`) dijaga di atas latar solid/scrim.
