"use client";

import { useState } from "react";
import { MapPin, Navigation } from "lucide-react";
import { WEDDING_CONFIG } from "@/config/wedding";
import { BatikParangDivider } from "@/components/ui/JavaneseOrnaments";

type VenueKey = "akad" | "resepsi";

function buildEmbedQuery(venueName: string, address: string) {
  return `https://www.google.com/maps?q=${encodeURIComponent(
    `${venueName}, ${address}`
  )}&output=embed&hl=id`;
}

export default function MapsEmbedSection() {
  const { akad, resepsi } = WEDDING_CONFIG.events;
  const [activeVenue, setActiveVenue] = useState<VenueKey>("akad");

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
    <section
      id="peta"
      className="relative z-20 overflow-hidden bg-[var(--surface-dark)]/75 px-4 py-16 sm:px-8 sm:py-20"
    >
      <div className="stage-perspective mx-auto max-w-3xl">
        <div className="text-center">
          <p className="text-xs uppercase tracking-[0.26em] text-[var(--primary-gold)]">
            Denah Menuju Lokasi
          </p>
          <h2 className="mt-2 font-heading-section text-3xl font-medium text-[var(--accent-cream)] sm:text-4xl">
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
    </section>
  );
}
