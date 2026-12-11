"use client";

import { useEffect, useRef } from "react";
import { CalendarPlus, Clock, Download, MapPin, ShieldCheck } from "lucide-react";
import { WEDDING_CONFIG } from "@/config/wedding";
import { buildGoogleCalendarUrl, downloadIcsCalendar } from "@/lib/calendar";
import {
  BatikParangDivider,
  KawungCorner,
} from "@/components/ui/JavaneseOrnaments";

export default function EventsSection() {
  const { akad, resepsi } = WEDDING_CONFIG.events;
  const idleImagesRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = idleImagesRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        el.classList.toggle("is-idle-paused", !entry.isIntersecting);
      },
      { rootMargin: "96px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="stage-perspective relative z-20 overflow-hidden bg-[var(--primary-dark)]/70 batik-parang-bg px-4 py-16 sm:px-8 sm:py-24">
      <div className="preserve-3d mx-auto max-w-6xl">
        <div className="text-center">
          <p className="text-xs uppercase tracking-[0.26em] text-[var(--primary-gold)]">
            Rangkaian Acara Sakral
          </p>
          <h2 className="mt-2 font-heading-section text-3xl font-medium text-[var(--accent-cream)] sm:text-4xl">
            Akad Nikah &amp; Resepsi
          </h2>
          <BatikParangDivider label="Sabtu · 26 Desember 2026" />
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <article
            id="akad"
            data-animate-wing="left"
            className="card-3d-wrap scroll-mt-10"
          >
            <div className="card-3d-surface relative flex h-full flex-col justify-between rounded-3xl border border-[var(--primary-gold)]/45 bg-gradient-to-b from-[var(--surface-elevated)] to-[var(--surface-dark)] p-7 shadow-2xl sm:p-9">
              <KawungCorner className="pointer-events-none absolute left-3 top-3 h-9 w-9 text-[var(--primary-gold)]/70" />
              <KawungCorner className="pointer-events-none absolute right-3 top-3 h-9 w-9 rotate-90 text-[var(--primary-gold)]/70" />

              <div>
                <span className="inline-block rounded-md border border-[var(--primary-gold)]/40 bg-[var(--primary-dark)] px-3 py-1 text-[10px] uppercase tracking-[0.12em] text-[var(--primary-gold)] sm:text-xs sm:tracking-[0.18em]">
                  Acara I: Busana Putih-Putih
                </span>

                <h3 className="mt-4 font-display-couple text-4xl italic font-semibold text-[var(--primary-gold-bright)]">
                  {akad.title}
                </h3>

                <div className="mt-5 space-y-3.5 text-sm text-[var(--accent-cream)]/90 sm:text-base">
                  <p className="flex items-start gap-3">
                    <Clock
                      aria-hidden="true"
                      className="mt-1 h-4 w-4 shrink-0 text-[var(--primary-gold)]"
                    />
                    <span>
                      <strong className="block font-medium text-[var(--accent-cream)]">
                        {akad.date}
                      </strong>
                      <span className="text-[var(--accent-cream)]/85">
                        Pukul {akad.time}
                      </span>
                    </span>
                  </p>

                  <p className="flex items-start gap-3">
                    <MapPin
                      aria-hidden="true"
                      className="mt-1 h-4 w-4 shrink-0 text-[var(--primary-gold)]"
                    />
                    <span>
                      <strong className="block font-medium text-[var(--accent-cream)]">
                        {akad.venueName}
                      </strong>
                      <span className="text-sm leading-relaxed text-[var(--accent-cream)]/85">
                        {akad.address}
                      </span>
                    </span>
                  </p>

                  <p className="flex items-start gap-3">
                    <ShieldCheck
                      aria-hidden="true"
                      className="mt-1 h-4 w-4 shrink-0 text-[var(--primary-gold)]"
                    />
                    <span>
                      <span className="text-xs uppercase tracking-[0.16em] text-[var(--primary-gold)]">
                        Wali Nikah
                      </span>
                      <strong className="block font-medium text-[var(--accent-cream)]">
                        {akad.waliNikah}
                      </strong>
                    </span>
                  </p>
                </div>
              </div>

              <div className="mt-8 border-t border-[var(--primary-gold)]/20 pt-5">
                <a
                  href={akad.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[var(--gold-grad-start)] to-[var(--gold-grad-end)] px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--primary-dark)] shadow-md transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-gold-bright)]"
                >
                  <MapPin aria-hidden="true" className="h-4 w-4" />
                  <span>Buka Google Maps Akad</span>
                </a>
              </div>
            </div>
          </article>

          <article
            id="resepsi"
            data-animate-wing="right"
            className="card-3d-wrap scroll-mt-10"
          >
            <div className="card-3d-surface relative flex h-full flex-col justify-between rounded-3xl border border-[var(--primary-gold)]/45 bg-gradient-to-b from-[var(--surface-elevated)] to-[var(--surface-dark)] p-7 shadow-2xl sm:p-9">
              <KawungCorner className="pointer-events-none absolute left-3 top-3 h-9 w-9 text-[var(--primary-gold)]/70" />
              <KawungCorner className="pointer-events-none absolute right-3 top-3 h-9 w-9 rotate-90 text-[var(--primary-gold)]/70" />

              <div>
                <span className="inline-block rounded-md border border-[var(--primary-gold)]/40 bg-[var(--accent-maroon)]/65 px-3 py-1 text-[10px] uppercase tracking-[0.12em] text-[var(--primary-gold-bright)] sm:text-xs sm:tracking-[0.18em]">
                  Acara II: Busana Adat Jawa
                </span>

                <h3 className="mt-4 font-display-couple text-4xl italic font-semibold text-[var(--primary-gold-bright)]">
                  {resepsi.title}
                </h3>

                <div className="mt-5 space-y-3.5 text-sm text-[var(--accent-cream)]/90 sm:text-base">
                  <p className="flex items-start gap-3">
                    <Clock
                      aria-hidden="true"
                      className="mt-1 h-4 w-4 shrink-0 text-[var(--primary-gold)]"
                    />
                    <span>
                      <strong className="block font-medium text-[var(--accent-cream)]">
                        {resepsi.date}
                      </strong>
                      <span className="text-[var(--accent-cream)]/85">
                        Pukul {resepsi.time}
                      </span>
                    </span>
                  </p>

                  <p className="flex items-start gap-3">
                    <MapPin
                      aria-hidden="true"
                      className="mt-1 h-4 w-4 shrink-0 text-[var(--primary-gold)]"
                    />
                    <span>
                      <strong className="block font-medium text-[var(--accent-cream)]">
                        {resepsi.venueName},{" "}
                        <span className="text-[var(--primary-gold-bright)]">
                          {resepsi.landmark}
                        </span>
                      </strong>
                      <span className="text-sm leading-relaxed text-[var(--accent-cream)]/85">
                        {resepsi.address}
                      </span>
                    </span>
                  </p>
                </div>
              </div>

              <div className="mt-8 border-t border-[var(--primary-gold)]/20 pt-5">
                <a
                  href={resepsi.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[var(--gold-grad-start)] to-[var(--gold-grad-end)] px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--primary-dark)] shadow-md transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-gold-bright)]"
                >
                  <MapPin aria-hidden="true" className="h-4 w-4" />
                  <span>Buka Google Maps Resepsi</span>
                </a>
              </div>
            </div>
          </article>
        </div>

        <div className="preserve-3d mt-12 grid items-center gap-8 rounded-3xl border border-[var(--primary-gold)]/35 bg-[var(--surface-dark)]/95 p-6 sm:p-10 lg:grid-cols-12">
          <div
            ref={idleImagesRef}
            data-animate-wing="left"
            className="grid grid-cols-2 gap-3 lg:col-span-6"
          >
            <div className="overflow-hidden rounded-2xl border border-[var(--primary-gold)]/45 bg-[var(--primary-dark)] p-1.5 shadow-xl">
              <img
                src="/images/char-akad.jpg"
                alt="Ilustrasi karakter pengantin Shaila dan Kevin mengenakan busana akad nikah serba putih"
                width={896}
                height={1200}
                loading="lazy"
                className="animate-character-idle block h-auto w-full rounded-xl object-cover"
              />
            </div>
            <div className="overflow-hidden rounded-2xl border border-[var(--primary-gold)]/45 bg-[var(--primary-dark)] p-1.5 shadow-xl">
              <img
                src="/images/char-adat.jpg"
                alt="Ilustrasi anime-editorial karakter pengantin Shaila dan Kevin mengenakan busana adat Jawa beludru hitam berbordir emas"
                width={896}
                height={1200}
                loading="lazy"
                className="animate-character-idle block h-auto w-full rounded-xl object-cover"
              />
            </div>
          </div>

          <div
            data-animate-wing="right"
            className="text-center lg:col-span-6 lg:text-left"
          >
            <p className="text-xs uppercase tracking-[0.24em] text-[var(--primary-gold)]">
              Dua Babak Busana Sakral
            </p>
            <h3 className="mt-2 font-heading-section text-2xl font-medium text-[var(--accent-cream)] sm:text-3xl">
              Akad Putih Suci &amp; Adat Jawa Beludru Emas
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-[var(--accent-cream)]/85 sm:text-base">
              Dari kesucian busana akad serba putih hingga keagungan beskap dan
              kebaya beludru hitam berbordir emas dengan batik parang, kami
              menantikan kehadiran serta doa restu Bapak/Ibu/Saudara/i.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <a
                href={buildGoogleCalendarUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[var(--primary-gold)]/60 bg-[var(--surface-elevated)] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--primary-gold-bright)] transition hover:bg-[var(--primary-gold)]/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-gold-bright)]"
              >
                <CalendarPlus aria-hidden="true" className="h-4 w-4" />
                <span>Google Calendar</span>
              </a>
              <button
                type="button"
                onClick={downloadIcsCalendar}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[var(--primary-gold)]/40 bg-transparent px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-cream)] transition hover:border-[var(--primary-gold)] hover:text-[var(--primary-gold)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-gold-bright)]"
              >
                <Download aria-hidden="true" className="h-4 w-4" />
                <span>Unduh .ICS (iCal)</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
