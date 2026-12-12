"use client";

import { useEffect, useRef, useState } from "react";
import { CalendarPlus, Clock, Download, MapPin, Navigation } from "lucide-react";
import { WEDDING_CONFIG } from "@/config/wedding";
import { buildGoogleCalendarUrl, downloadIcsCalendar } from "@/lib/calendar";
import {
  BatikParangDivider,
  KawungCorner,
} from "@/components/ui/JavaneseOrnaments";

type VenueKey = "akad" | "resepsi";

function buildEmbedQuery(venueName: string, address: string) {
  return `https://www.google.com/maps?q=${encodeURIComponent(
    `${venueName}, ${address}`
  )}&output=embed&hl=id`;
}

export default function EventsSection() {
  const { akad, resepsi } = WEDDING_CONFIG.events;
  const idleImagesRef = useRef<HTMLDivElement | null>(null);
  const [activeVenue, setActiveVenue] = useState<VenueKey>("akad");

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

  const venues: Record<
    VenueKey,
    { label: string; venueName: string; address: string; time: string; mapsUrl: string }
  > = {
    akad: {
      label: "Akad Nikah",
      venueName: akad.venueName,
      address: akad.address,
      time: akad.time,
      mapsUrl: akad.mapsUrl,
    },
    resepsi: {
      label: "Resepsi",
      venueName: resepsi.venueName,
      address: resepsi.address,
      time: resepsi.time,
      mapsUrl: resepsi.mapsUrl,
    },
  };

  const venue = venues[activeVenue];
  const landmark = activeVenue === "resepsi" ? resepsi.landmark : undefined;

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
            <div className="card-3d-surface relative flex h-full flex-col rounded-3xl border border-[var(--primary-gold)]/45 bg-gradient-to-b from-[var(--surface-elevated)] to-[var(--surface-dark)] p-7 shadow-2xl sm:p-9">
              <KawungCorner className="pointer-events-none absolute left-3 top-3 h-9 w-9 text-[var(--primary-gold)]/70" />
              <KawungCorner className="pointer-events-none absolute right-3 top-3 h-9 w-9 rotate-90 text-[var(--primary-gold)]/70" />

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
                      Lihat denah pada peta di bawah
                    </span>
                  </span>
                </p>
              </div>
            </div>
          </article>

          <article
            id="resepsi"
            data-animate-wing="right"
            className="card-3d-wrap scroll-mt-10"
          >
            <div className="card-3d-surface relative flex h-full flex-col rounded-3xl border border-[var(--primary-gold)]/45 bg-gradient-to-b from-[var(--surface-elevated)] to-[var(--surface-dark)] p-7 shadow-2xl sm:p-9">
              <KawungCorner className="pointer-events-none absolute left-3 top-3 h-9 w-9 text-[var(--primary-gold)]/70" />
              <KawungCorner className="pointer-events-none absolute right-3 top-3 h-9 w-9 rotate-90 text-[var(--primary-gold)]/70" />

              <span className="inline-block rounded-md border border-[var(--primary-gold)]/40 bg-[var(--accent-maroon)]/65 px-3 py-1 text-[10px] uppercase tracking-[0.12em] text-[var(--primary-gold-bright)] sm:text-xs sm:tracking-[0.18em]">
                Acara II: Busana Beludru Emas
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
                      Lihat denah pada peta di bawah
                    </span>
                  </span>
                </p>
              </div>
            </div>
          </article>
        </div>

        <div className="preserve-3d mt-12">
          <div
            ref={idleImagesRef}
            data-animate-wing="left"
            className="grid grid-cols-2 gap-3 sm:gap-4"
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
                alt="Ilustrasi anime-editorial karakter pengantin Shaila dan Kevin mengenakan busana beludru hitam berbordir emas"
                width={896}
                height={1200}
                loading="lazy"
                className="animate-character-idle block h-auto w-full rounded-xl object-cover"
              />
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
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

        <div id="peta" className="preserve-3d mt-14 scroll-mt-10">
          <div className="text-center">
            <p className="text-xs uppercase tracking-[0.26em] text-[var(--primary-gold)]">
              Denah Menuju Lokasi
            </p>
            <h2 className="mt-2 font-heading-section text-2xl font-medium text-[var(--accent-cream)] sm:text-3xl">
              Peta Interaktif
            </h2>
            <BatikParangDivider />
          </div>

          <div
            className="mt-7 flex justify-center gap-3"
            role="tablist"
            aria-label="Pilih lokasi acara"
          >
            {(Object.keys(venues) as VenueKey[]).map((key) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={activeVenue === key}
                onClick={() => setActiveVenue(key)}
                className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border px-5 text-xs font-semibold uppercase tracking-[0.14em] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-gold-bright)] ${
                  activeVenue === key
                    ? "border-[var(--primary-gold)] bg-[var(--primary-gold)]/20 text-[var(--primary-gold-bright)]"
                    : "border-[var(--primary-gold)]/40 text-[var(--accent-cream)]/80 hover:border-[var(--primary-gold)]/70 hover:text-[var(--accent-cream)]"
                }`}
              >
                <MapPin aria-hidden="true" className="h-4 w-4" />
                {venues[key].label}
              </button>
            ))}
          </div>

          <div data-animate-wing="right" className="mt-6">
            <div className="overflow-hidden rounded-3xl border border-[var(--primary-gold)]/45 bg-[var(--surface-elevated)]/60 shadow-2xl">
              <iframe
                key={activeVenue}
                title={`Peta lokasi ${venue.label}: ${venue.venueName}`}
                src={buildEmbedQuery(venue.venueName, venue.address)}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="h-[300px] w-full border-0 sm:h-[380px]"
              />
              <div className="px-5 py-5 text-center sm:px-7">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--primary-gold)]">
                  {venue.label} · {venue.time}
                </p>
                <h3 className="mt-1.5 font-heading-section text-xl font-medium text-[var(--accent-cream)]">
                  {venue.venueName}
                </h3>
                <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[var(--accent-cream)]/85">
                  {venue.address}
                </p>
                {landmark ? (
                  <p className="mt-1 text-xs italic text-[var(--accent-cream)]/70">
                    {landmark}
                  </p>
                ) : null}
                <a
                  href={venue.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[var(--primary-gold)]/60 bg-[var(--surface-dark)] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--primary-gold-bright)] transition hover:bg-[var(--primary-gold)]/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-gold-bright)]"
                >
                  <Navigation aria-hidden="true" className="h-4 w-4" />
                  <span>Buka di Google Maps</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
