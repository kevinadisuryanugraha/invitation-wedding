"use client";

import { useState } from "react";
import {
  Check,
  Copy,
  CreditCard,
  Gift,
  MapPin,
  Share2,
} from "lucide-react";
import { WEDDING_CONFIG } from "@/config/wedding";
import { copyTextToClipboard } from "@/lib/clipboard";
import {
  BatikParangDivider,
  GununganSilhouette,
  KawungCorner,
} from "@/components/ui/JavaneseOrnaments";

interface DigitalEnvelopeAndMapsProps {
  onShowToast: (message: string) => void;
}

export default function DigitalEnvelopeAndMaps({
  onShowToast,
}: DigitalEnvelopeAndMapsProps) {
  const [envelopeOpen, setEnvelopeOpen] = useState(true);
  const [copiedBank, setCopiedBank] = useState(false);

  const handleCopyAccount = async () => {
    const ok = await copyTextToClipboard(WEDDING_CONFIG.bank.accountNumber);
    if (ok) {
      setCopiedBank(true);
      onShowToast("Nomor berhasil disalin!");
      window.setTimeout(() => setCopiedBank(false), 2000);
    } else {
      onShowToast(`Salin manual: ${WEDDING_CONFIG.bank.accountNumber}`);
    }
  };

  const handleShare = async () => {
    const shareUrl = typeof window !== "undefined" ? window.location.href : "";
    const shareText = `Bismillah. Kami mengundang Bapak/Ibu/Saudara/i hadir pada pernikahan adat Jawa ${WEDDING_CONFIG.couple.fullOrder} (${WEDDING_CONFIG.date.fullFormatted}).`;

    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: WEDDING_CONFIG.metadata.title,
          text: shareText,
          url: shareUrl,
        });
        return;
      } catch {
        // Fallback to copying link when share sheet is dismissed
      }
    }

    const copied = await copyTextToClipboard(shareUrl);
    if (copied) {
      onShowToast("Tautan undangan berhasil disalin!");
    }
  };

  const { akad, resepsi } = WEDDING_CONFIG.events;

  return (
    <>
      <section
        id="amplop"
        className="relative z-20 overflow-hidden bg-[var(--primary-dark)]/70 batik-parang-bg px-4 py-16 sm:px-8 sm:py-24"
      >
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs uppercase tracking-[0.26em] text-[var(--primary-gold)]">
            Tanda Kasih
          </p>
          <h2 className="mt-2 font-heading-section text-3xl font-medium text-[var(--accent-cream)] sm:text-4xl">
            Amplop Digital
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[var(--accent-cream)]/85">
            Doa restu Bapak/Ibu/Saudara/i merupakan karunia yang sangat berarti
            bagi kami. Apabila berhalangan hadir dan ingin menyampaikan tanda
            kasih, dapat melalui rekening berikut:
          </p>
          <BatikParangDivider />

          <div className="envelope-3d-stage mx-auto mt-10 max-w-md">
            <div
              data-animate-envelope="fold"
              className="preserve-3d relative mx-auto"
            >
              {/* 3D Folding Triangular Envelope Flap */}
              <div
                aria-hidden="true"
                className="envelope-flap-3d pointer-events-none mx-auto h-14 w-[90%] overflow-hidden"
                style={{
                  transform: envelopeOpen
                    ? "rotateX(-165deg) translateY(-4px)"
                    : "rotateX(0deg) translateY(34px)",
                  opacity: envelopeOpen ? 0.55 : 1,
                }}
              >
                <svg
                  viewBox="0 0 400 72"
                  preserveAspectRatio="none"
                  className="h-full w-full"
                >
                  <polygon
                    points="0,0 400,0 200,70"
                    fill="#2A1C0A"
                    stroke="#C9A84C"
                    strokeWidth="2"
                  />
                </svg>
              </div>

              <div
                className={`transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  envelopeOpen
                    ? "translate-y-0 opacity-100 scale-100"
                    : "pointer-events-none -translate-y-6 opacity-0 scale-95 h-0 overflow-hidden"
                }`}
              >
                <div className="relative overflow-hidden rounded-3xl border border-[var(--primary-gold)]/55 bg-[var(--white-soft)] p-7 text-[var(--primary-dark)] shadow-[0_26px_65px_rgba(0,0,0,0.65)] sm:p-9">
                  <KawungCorner className="pointer-events-none absolute left-3 top-3 h-9 w-9 text-[#8E6F24]/60" />
                  <KawungCorner className="pointer-events-none absolute right-3 top-3 h-9 w-9 rotate-90 text-[#8E6F24]/60" />

                  <div className="flex items-center justify-center gap-2 text-[var(--primary-dark)]">
                    <CreditCard
                      aria-hidden="true"
                      className="h-5 w-5 text-[var(--accent-maroon)]"
                    />
                    <span className="text-lg font-bold tracking-wide">
                      {WEDDING_CONFIG.bank.bankName}
                    </span>
                  </div>

                  <p className="mt-4 text-xs uppercase tracking-[0.2em] text-[var(--accent-maroon)]">
                    Nomor Rekening
                  </p>
                  <p className="mt-1 select-all font-mono text-2xl font-bold tracking-[0.12em] text-[var(--primary-dark)] sm:text-3xl">
                    {WEDDING_CONFIG.bank.accountNumber}
                  </p>

                  <p className="mt-2 text-sm font-medium text-[var(--primary-dark)]/90">
                    a.n.{" "}
                    <strong className="text-[var(--primary-dark)]">
                      {WEDDING_CONFIG.bank.accountHolder}
                    </strong>
                  </p>

                  <button
                    type="button"
                    onClick={handleCopyAccount}
                    className="mt-6 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[var(--gold-grad-start)] via-[var(--gold-grad-end)] to-[var(--primary-gold)] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--primary-dark)] shadow-md transition hover:brightness-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-dark)]"
                  >
                    {copiedBank ? (
                      <>
                        <Check aria-hidden="true" className="h-4 w-4" />
                        <span>Nomor Tersalin!</span>
                      </>
                    ) : (
                      <>
                        <Copy aria-hidden="true" className="h-4 w-4" />
                        <span>Salin Nomor</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setEnvelopeOpen((prev) => !prev)}
              aria-expanded={envelopeOpen}
              className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[var(--primary-gold)]/55 bg-[var(--surface-elevated)] px-5 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--primary-gold-bright)] transition hover:bg-[var(--primary-gold)]/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-gold-bright)]"
            >
              <Gift aria-hidden="true" className="h-4 w-4" />
              <span>
                {envelopeOpen ? "Tutup Kartu Amplop" : "Buka Amplop Digital"}
              </span>
            </button>
          </div>
        </div>
      </section>

      <section
        id="lokasi"
        className="relative z-20 overflow-hidden bg-[var(--surface-dark)]/75 px-4 py-16 sm:px-8 sm:py-20"
      >
        <div className="stage-perspective mx-auto max-w-5xl">
          <div className="text-center">
            <p className="text-xs uppercase tracking-[0.26em] text-[var(--primary-gold)]">
              Penunjuk Arah
            </p>
            <h2 className="mt-2 font-heading-section text-3xl font-medium text-[var(--accent-cream)] sm:text-4xl">
              Lokasi Acara di Jakarta Timur
            </h2>
            <BatikParangDivider />
          </div>

          <div className="preserve-3d mt-8 grid gap-6 md:grid-cols-2">
            <div
              data-animate-wing="left"
              className="flex flex-col rounded-3xl border border-[var(--primary-gold)]/35 bg-[var(--surface-elevated)]/95 p-6 sm:p-7"
            >
              <span className="text-xs uppercase tracking-[0.18em] text-[var(--primary-gold)]">
                Titik 01: Akad Nikah ({akad.time})
              </span>
              <h3 className="mt-2 font-heading-section text-xl font-medium text-[var(--accent-cream)]">
                {akad.venueName}
              </h3>
              <p className="mt-2 mb-5 text-sm leading-relaxed text-[var(--accent-cream)]/85">
                {akad.address}
              </p>
              <a
                href={akad.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl border border-[var(--primary-gold)]/60 bg-[var(--surface-dark)] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--primary-gold-bright)] transition hover:bg-[var(--primary-gold)]/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-gold-bright)]"
              >
                <MapPin aria-hidden="true" className="h-4 w-4" />
                <span>Peta Akad Nikah</span>
              </a>
            </div>

            <div
              data-animate-wing="right"
              className="flex flex-col rounded-3xl border border-[var(--primary-gold)]/35 bg-[var(--surface-elevated)]/95 p-6 sm:p-7"
            >
              <span className="text-xs uppercase tracking-[0.18em] text-[var(--primary-gold)]">
                Titik 02: Resepsi ({resepsi.time})
              </span>
              <h3 className="mt-2 font-heading-section text-xl font-medium text-[var(--accent-cream)]">
                {resepsi.venueName}
              </h3>
              {resepsi.landmark ? (
                <p className="mt-1 text-xs italic text-[var(--accent-cream)]/70">
                  {resepsi.landmark}
                </p>
              ) : null}
              <p className="mt-2 mb-5 text-sm leading-relaxed text-[var(--accent-cream)]/85">
                {resepsi.address}
              </p>
              <a
                href={resepsi.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl border border-[var(--primary-gold)]/60 bg-[var(--surface-dark)] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--primary-gold-bright)] transition hover:bg-[var(--primary-gold)]/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-gold-bright)]"
              >
                <MapPin aria-hidden="true" className="h-4 w-4" />
                <span>Peta Rumah Resepsi</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer
        id="penutup"
        className="relative z-20 overflow-hidden bg-gradient-to-b from-[var(--surface-dark)]/75 to-[var(--surface-footer)]/95 px-4 pb-20 pt-16 text-center sm:px-8 sm:pt-24"
      >
        <div
          data-parallax-footer="reverse"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-end justify-center opacity-15"
        >
          <GununganSilhouette className="h-[340px] w-[240px] text-[var(--primary-gold)]" />
        </div>

        <div className="relative z-10 mx-auto max-w-2xl">
          <p className="font-heading-section text-sm italic text-[var(--primary-gold)]">
            Wassalamualaikum Warahmatullahi Wabarakatuh
          </p>

          <p className="mt-4 text-sm leading-relaxed text-[var(--accent-cream)]/90 sm:text-base">
            {WEDDING_CONFIG.sacredContent.closingMessage}
          </p>

          <h2 className="mt-7 font-display-couple text-4xl italic font-semibold text-[var(--primary-gold-bright)] sm:text-5xl">
            {WEDDING_CONFIG.couple.displayOrder}
          </h2>

          <p className="mt-4 text-xs leading-relaxed text-[var(--accent-cream)]/80">
            Keluarga {WEDDING_CONFIG.couple.bride.father} &amp;{" "}
            {WEDDING_CONFIG.couple.bride.mother}
            <br />
            Keluarga {WEDDING_CONFIG.couple.groom.father} &amp;{" "}
            {WEDDING_CONFIG.couple.groom.mother}
          </p>

          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[var(--primary-gold)]/50 bg-[var(--primary-dark)] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-cream)] transition hover:border-[var(--primary-gold)] hover:text-[var(--primary-gold)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-gold-bright)]"
            >
              <Share2 aria-hidden="true" className="h-4 w-4" />
              <span>Bagikan Undangan</span>
            </button>
          </div>

          <p className="mt-10 text-xs tracking-[0.14em] text-[var(--accent-cream)]/75">
            26 Desember 2026 · Kramat Jati, Jakarta Timur
          </p>
        </div>
      </footer>
    </>
  );
}
