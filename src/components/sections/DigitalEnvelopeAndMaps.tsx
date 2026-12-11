"use client";

import { useState } from "react";
import {
  Check,
  Copy,
  CreditCard,
  Gift,
} from "lucide-react";
import { WEDDING_CONFIG } from "@/config/wedding";
import { copyTextToClipboard } from "@/lib/clipboard";
import {
  BatikParangDivider,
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
    </>
  );
}
