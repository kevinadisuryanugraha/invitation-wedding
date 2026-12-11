"use client";

import { Share2 } from "lucide-react";
import { WEDDING_CONFIG } from "@/config/wedding";
import { copyTextToClipboard } from "@/lib/clipboard";
import { GununganSilhouette } from "@/components/ui/JavaneseOrnaments";

interface PenutupSectionProps {
  onShowToast?: (message: string) => void;
}

export default function PenutupSection({ onShowToast }: PenutupSectionProps) {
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
      onShowToast?.("Tautan undangan berhasil disalin!");
    }
  };

  return (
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
  );
}
