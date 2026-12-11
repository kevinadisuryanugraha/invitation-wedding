export const WEDDING_CONFIG = {
  couple: {
    displayOrder: "Shaila & Kevin",
    fullOrder: "Shaila Agustin Safitri & Kevin Adisurya Nugraha",
    bride: {
      shortName: "Shaila",
      fullName: "Shaila Agustin Safitri",
      childOrder: "Putri dari",
      father: "Bpk. Darnawi",
      mother: "Ibu Suniti",
    },
    groom: {
      shortName: "Kevin",
      fullName: "Kevin Adisurya Nugraha",
      childOrder: "Putra dari",
      father: "Bpk. Tomi Hermanto",
      mother: "Ibu Ati Nurhayati",
    },
  },
  date: {
    isoStartWIB: "2026-12-26T08:00:00+07:00",
    isoEndWIB: "2026-12-26T15:00:00+07:00",
    dayName: "Sabtu",
    dayNumber: "26",
    monthName: "Desember",
    year: "2026",
    fullFormatted: "Sabtu, 26 Desember 2026",
  },
  events: {
    akad: {
      title: "Akad Nikah",
      date: "Sabtu, 26 Desember 2026",
      time: "08.00 – 10.00 WIB",
      venueName: "Masjid Jami' Ar-Raudhah",
      address:
        "RT.10/RW.3, Kel. Dukuh, Kec. Kramat Jati, Kota Jakarta Timur, DKI Jakarta 13550",
      waliNikah: "Bpk. Darnawi",
      mapsUrl: "https://maps.app.goo.gl/f6HbsQFm85k1mJ7YA",
    },
    resepsi: {
      title: "Resepsi Pernikahan",
      date: "Sabtu, 26 Desember 2026",
      time: "11.00 – 15.00 WIB",
      venueName: "Rumah Pernikahan (No. 56)",
      landmark: "Gang Blaum · Tempe Pak Robi",
      address:
        "Jl. Penggilingan Baru Gg. Blaum No. 56, RT.11/RW.3, Kel. Dukuh, Kec. Kramat Jati, Kota Jakarta Timur, DKI Jakarta 13550",
      mapsUrl: "https://maps.app.goo.gl/2yqhz7Ez4P769ExE9",
    },
  },
  whatsapp: {
    displayNumber: "089616682955",
    e164Number: "6289616682955",
  },
  bank: {
    bankName: "Bank BCA",
    accountNumber: "1652775416",
    accountHolder: "Kevin & Shaila",
  },
  sacredContent: {
    bismillahLatin: "Bismillahirrahmanirrahim",
    openingInvitation:
      "Dengan memohon rahmat dan ridho Allah SWT, kami bermaksud menyelenggarakan pernikahan putra-putri kami dan mengundang Bapak/Ibu/Saudara/i untuk hadir serta memberikan doa restu.",
    ayatArabic:
      "وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً ۚ إِنَّ فِي ذَٰلِكَ لَآيَاتٍ لِّقَوْمٍ يَتَفَكَّرُونَ",
    ayatTranslation:
      "Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang. Sungguh, pada yang demikian itu benar-benar terdapat tanda-tanda (kebesaran Allah) bagi kaum yang berpikir.",
    ayatSource: "Q.S. Ar-Rum: 21",
    closingMessage:
      "Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu. Atas kehadiran dan doa restunya, kami mengucapkan terima kasih.",
  },
  galleryScenes: [
    {
      id: "akad-scene",
      title: "Babak I: Ijab Kabul Putih Suci",
      caption:
        "Di bawah cahaya pagi Masjid Jami' Ar-Raudhah, janji suci diikrarkan dengan balutan busana akad serba putih.",
      image: "/images/scene-akad.jpg",
      width: 1344,
      height: 768,
      alt: "Ilustrasi semi-realis karakter pengantin Shaila dan Kevin berbusana akad putih di dalam masjid bernuansa cahaya emas pagi",
    },
    {
      id: "pendopo-scene",
      title: "Babak II: Malam Agung Adat Jawa",
      caption:
        "Dalam keagungan beludru hitam berbordir emas, dua keluarga besar bersatu dalam hangatnya budaya Jawa.",
      image: "/images/scene-pendopo.jpg",
      width: 1344,
      height: 768,
      alt: "Ilustrasi semi-realis karakter pengantin Shaila dan Kevin berbusana adat Jawa beludru hitam emas di pendopo berhiaskan lentera dan melati",
    },
    {
      id: "resepsi-portrait",
      title: "Babak III: Sandingan Pangestu",
      caption:
        "Mengawali langkah rumah tangga sakinah, mawaddah, warahmah bersama restu keluarga di Kramat Jati.",
      image: "/images/char-adat.jpg",
      width: 896,
      height: 1200,
      alt: "Ilustrasi karakter pengantin dalam busana resepsi adat Jawa beskap dan kebaya beludru hitam berbordir emas",
    },
  ],
  selfieGallery: {
    maxFileSizeMb: 5,
    maxDimensionPx: 1280,
  },
  audio: {
    src: "/audio/backsound.mp3",
    volume: 0.65,
  },
  metadata: {
    title: "Undangan Pernikahan Shaila & Kevin | 26 Desember 2026",
    description:
      "Bismillah. Kami mengundang Anda hadir dalam pernikahan adat Jawa Shaila Agustin Safitri & Kevin Adisurya Nugraha pada Sabtu, 26 Desember 2026 di Jakarta Timur.",
    ogImage: "/images/og-banner.jpg",
  },
} as const;
