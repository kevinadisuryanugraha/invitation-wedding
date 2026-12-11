"use client";

import { Heart } from "lucide-react";
import { WEDDING_CONFIG } from "@/config/wedding";
import { BatikParangDivider } from "@/components/ui/JavaneseOrnaments";

export default function ProfileSection() {
  const { bride, groom } = WEDDING_CONFIG.couple;

  return (
    <section
      id="profil"
      className="relative z-20 overflow-hidden bg-[var(--accent-cream)] px-4 py-16 text-[var(--primary-dark)] sm:px-8 sm:py-24"
    >
      <div className="stage-perspective mx-auto max-w-5xl">
        <div className="text-center">
          <p className="text-xs uppercase tracking-[0.26em] text-[var(--accent-maroon)]">
            Mempelai Berbahagia
          </p>
          <h2 className="mt-2 font-heading-section text-3xl font-medium text-[var(--primary-dark)] sm:text-4xl">
            Putra &amp; Putri Kedua Keluarga
          </h2>
          <BatikParangDivider />
        </div>

        <div className="preserve-3d mt-10 grid items-stretch gap-6 md:grid-cols-11">
          <div
            data-animate-profile="left"
            className="flex flex-col justify-center rounded-3xl border border-[#8E6F24]/40 bg-[var(--white-soft)] p-7 text-center shadow-lg md:col-span-5 sm:p-9"
          >
            <span className="text-xs uppercase tracking-[0.22em] text-[#7A5E1A]">
              Mempelai Wanita
            </span>
            <h3 className="mt-3 font-display-couple text-3xl italic font-semibold text-[var(--primary-dark)] sm:text-4xl">
              {bride.fullName}
            </h3>
            <p className="mt-4 text-xs uppercase tracking-[0.18em] text-[var(--accent-maroon)]">
              {bride.childOrder}
            </p>
            <p className="mt-1.5 text-sm font-medium text-[var(--primary-dark)]/90 sm:text-base">
              {bride.father} &amp; {bride.mother}
            </p>
          </div>

          <div className="flex items-center justify-center md:col-span-1">
            <div
              data-animate-profile="center"
              aria-hidden="true"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-[#8E6F24]/50 bg-[var(--primary-dark)] text-[var(--primary-gold-bright)] shadow-md"
            >
              <Heart className="h-5 w-5 fill-current" />
            </div>
          </div>

          <div
            data-animate-profile="right"
            className="flex flex-col justify-center rounded-3xl border border-[#8E6F24]/40 bg-[var(--white-soft)] p-7 text-center shadow-lg md:col-span-5 sm:p-9"
          >
            <span className="text-xs uppercase tracking-[0.22em] text-[#7A5E1A]">
              Mempelai Pria
            </span>
            <h3 className="mt-3 font-display-couple text-3xl italic font-semibold text-[var(--primary-dark)] sm:text-4xl">
              {groom.fullName}
            </h3>
            <p className="mt-4 text-xs uppercase tracking-[0.18em] text-[var(--accent-maroon)]">
              {groom.childOrder}
            </p>
            <p className="mt-1.5 text-sm font-medium text-[var(--primary-dark)]/90 sm:text-base">
              {groom.father} &amp; {groom.mother}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
