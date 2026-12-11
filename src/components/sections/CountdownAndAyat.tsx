"use client";

import { useEffect, useState } from "react";
import { WEDDING_CONFIG } from "@/config/wedding";
import {
  BatikParangDivider,
  KawungCorner,
} from "@/components/ui/JavaneseOrnaments";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPassed: boolean;
}

function computeTimeLeft(targetIso: string): TimeLeft {
  const diff = new Date(targetIso).getTime() - Date.now();
  if (Number.isNaN(diff) || diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPassed: true };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, isPassed: false };
}

export default function CountdownAndAyat() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() =>
    computeTimeLeft(WEDDING_CONFIG.date.isoStartWIB)
  );

  useEffect(() => {
    setTimeLeft(computeTimeLeft(WEDDING_CONFIG.date.isoStartWIB));
    const interval = window.setInterval(() => {
      setTimeLeft(computeTimeLeft(WEDDING_CONFIG.date.isoStartWIB));
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const units = [
    { label: "Hari", value: timeLeft.days },
    { label: "Jam", value: timeLeft.hours },
    { label: "Menit", value: timeLeft.minutes },
    { label: "Detik", value: timeLeft.seconds },
  ];

  return (
    <>
      <section
        id="countdown"
        className="stage-perspective relative z-20 overflow-hidden bg-[var(--primary-dark)]/65 px-4 py-16 sm:px-8 sm:py-20"
      >
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-xs uppercase tracking-[0.26em] text-[var(--primary-gold)]">
            Menuju Hari Bahagia
          </p>
          <h2 className="mt-2 font-heading-section text-2xl font-medium text-[var(--accent-cream)] sm:text-3xl">
            {WEDDING_CONFIG.date.fullFormatted}
          </h2>
          <p className="mt-1 text-xs text-[var(--accent-cream)]/80">
            Waktu Indonesia Barat (WIB)
          </p>

          {timeLeft.isPassed ? (
            <div className="mt-8 rounded-2xl border border-[var(--primary-gold)]/45 bg-[var(--surface-elevated)] px-6 py-6 text-center">
              <p className="font-heading-section text-xl text-[var(--primary-gold-bright)]">
                Alhamdulillah, Hari Bahagia Telah Tiba
              </p>
              <p className="mt-1 text-sm text-[var(--accent-cream)]/85">
                Mohon doa restu untuk keluarga sakinah, mawaddah, warahmah.
              </p>
            </div>
          ) : (
            <div className="preserve-3d mt-8 grid grid-cols-4 gap-2.5 sm:gap-5">
              {units.map((unit, idx) => (
                <div
                  key={unit.label}
                  data-countdown-box={idx}
                  className="rounded-2xl border border-[var(--primary-gold)]/45 bg-[var(--surface-dark)]/90 px-2 py-4 shadow-[inset_0_1px_0_rgba(201,168,76,0.22)] sm:px-4 sm:py-6"
                >
                  <span
                    suppressHydrationWarning
                    className="block font-display-couple text-3xl font-semibold tabular-nums text-[var(--primary-gold-bright)] sm:text-5xl"
                  >
                    {String(unit.value).padStart(2, "0")}
                  </span>
                  <span className="mt-1 block text-xs uppercase tracking-[0.18em] text-[var(--accent-cream)]/85">
                    {unit.label}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section
        id="ayat"
        className="stage-perspective relative z-20 overflow-hidden bg-[var(--accent-cream)] px-4 py-16 text-[var(--primary-dark)] sm:px-8 sm:py-24"
      >
        <div
          data-animate-parchment="rise"
          className="relative mx-auto max-w-3xl rounded-3xl border border-[#8E6F24]/35 bg-[var(--white-soft)] px-6 py-10 text-center shadow-[0_24px_60px_rgba(26,18,6,0.12)] sm:px-12 sm:py-14"
        >
          <KawungCorner className="pointer-events-none absolute left-3 top-3 h-10 w-10 text-[#8E6F24]/70" />
          <KawungCorner className="pointer-events-none absolute right-3 top-3 h-10 w-10 rotate-90 text-[#8E6F24]/70" />
          <KawungCorner className="pointer-events-none absolute bottom-3 left-3 h-10 w-10 -rotate-90 text-[#8E6F24]/70" />
          <KawungCorner className="pointer-events-none absolute bottom-3 right-3 h-10 w-10 rotate-180 text-[#8E6F24]/70" />

          <p className="font-heading-section text-sm italic font-semibold text-[var(--accent-maroon)]">
            {WEDDING_CONFIG.sacredContent.bismillahLatin}
          </p>

          <p className="mt-3 text-sm leading-relaxed text-[var(--primary-dark)]/90 sm:text-base">
            {WEDDING_CONFIG.sacredContent.openingInvitation}
          </p>

          <BatikParangDivider />

          <p
            dir="rtl"
            lang="ar"
            className="font-serif text-xl leading-[2] text-[var(--primary-dark)] sm:text-2xl sm:leading-[2.1]"
          >
            {WEDDING_CONFIG.sacredContent.ayatArabic}
          </p>

          <blockquote
            data-ayat-text
            className="mt-6 text-sm italic leading-relaxed text-[var(--primary-dark)]/90 sm:text-base"
          >
            &ldquo;{WEDDING_CONFIG.sacredContent.ayatTranslation}&rdquo;
          </blockquote>

          <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-maroon)]">
            ({WEDDING_CONFIG.sacredContent.ayatSource})
          </p>
        </div>
      </section>
    </>
  );
}
