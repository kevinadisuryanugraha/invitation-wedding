"use client";

import { WEDDING_CONFIG } from "@/config/wedding";
import { BatikParangDivider, KawungCorner } from "@/components/ui/JavaneseOrnaments";

export default function LoveLetterSection() {
  const { loveLetter, couple } = WEDDING_CONFIG;

  return (
    <section
      id="surat"
      className="relative z-20 overflow-hidden bg-[var(--surface-dark)]/75 px-4 py-16 sm:px-8 sm:py-24"
    >
      <div className="stage-perspective mx-auto max-w-2xl">
        <div className="text-center">
          <p className="text-xs uppercase tracking-[0.26em] text-[var(--primary-gold)]">
            Sepucuk Surat
          </p>
          <h2 className="mt-2 font-heading-section text-3xl font-medium text-[var(--accent-cream)] sm:text-4xl">
            Untuk Tamu Undangan
          </h2>
          <BatikParangDivider />
        </div>

        <div
          data-animate-wing="left"
          className="relative mt-8 rounded-3xl border border-[var(--primary-gold)]/45 bg-[var(--white-soft)] p-7 text-[var(--primary-dark)] shadow-2xl sm:p-10"
        >
          <KawungCorner className="absolute left-4 top-4 h-9 w-9 text-[var(--primary-gold)]/60" />
          <KawungCorner className="absolute right-4 top-4 h-9 w-9 rotate-90 text-[var(--primary-gold)]/60" />

          <p className="text-center font-heading-section text-sm italic text-[var(--accent-maroon)] sm:text-base">
            {loveLetter.greeting}
          </p>

          <p className="mt-6 text-sm font-semibold uppercase tracking-[0.14em] text-[#7A5E1A]">
            {loveLetter.opening}
          </p>

          {loveLetter.paragraphs.map((paragraph) => (
            <p
              key={paragraph.slice(0, 24)}
              className="mt-4 text-sm leading-relaxed text-[var(--primary-dark)]/90 sm:text-base"
            >
              {paragraph}
            </p>
          ))}

          <div
            aria-hidden="true"
            className="mx-auto mt-6 h-px w-24 bg-[var(--primary-gold)]/60"
          />

          <blockquote className="mt-6 text-center">
            {loveLetter.pantun.map((line) => (
              <p
                key={line.slice(0, 24)}
                className="font-display-couple text-lg italic leading-relaxed text-[var(--accent-maroon)] sm:text-xl"
              >
                {line}
              </p>
            ))}
          </blockquote>

          <p className="mt-8 text-right text-sm font-semibold uppercase tracking-[0.14em] text-[#7A5E1A]">
            {loveLetter.closing}
          </p>
          <p className="mt-1 text-right font-display-couple text-2xl italic font-semibold text-[var(--primary-dark)] sm:text-3xl">
            {couple.displayOrder}
          </p>
        </div>
      </div>
    </section>
  );
}
