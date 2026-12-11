"use client";

import { useEffect, useRef } from "react";
import { ChevronDown, MapPin } from "lucide-react";
import { WEDDING_CONFIG } from "@/config/wedding";
import type { PerformanceTier } from "@/lib/device-tier";
import JasmineParticles from "@/components/3d/JasmineParticles";
import {
  AksaraJawaOrnament,
  BatikParangDivider,
  GununganSilhouette,
} from "@/components/ui/JavaneseOrnaments";

interface HeroStageProps {
  tier: PerformanceTier;
}

export default function HeroStage({ tier }: HeroStageProps) {
  const altarRef = useRef<HTMLDivElement>(null);
  const targetTiltRef = useRef({ rx: 0, ry: 0 });
  const currentTiltRef = useRef({ rx: 0, ry: 0 });

  useEffect(() => {
    if (tier === "reduced") return;

    let rafId = 0;
    const tick = () => {
      const cur = currentTiltRef.current;
      const tgt = targetTiltRef.current;
      cur.rx += (tgt.rx - cur.rx) * 0.1;
      cur.ry += (tgt.ry - cur.ry) * 0.1;

      if (altarRef.current) {
        altarRef.current.style.transform = `rotateX(${cur.rx.toFixed(2)}deg) rotateY(${cur.ry.toFixed(2)}deg)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [tier]);

  const handleStagePointer = (e: React.PointerEvent<HTMLElement>) => {
    if (tier === "reduced" || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    targetTiltRef.current = { rx: ny * -6, ry: nx * 8 };
  };

  const resetTilt = () => {
    targetTiltRef.current = { rx: 0, ry: 0 };
  };

  return (
    <section
      id="hero"
      onPointerMove={handleStagePointer}
      onPointerLeave={resetTilt}
      className="stage-perspective relative flex min-h-[100dvh] w-full flex-col items-center justify-between overflow-hidden bg-transparent px-4 pb-8 pt-12 text-center sm:px-8 sm:pb-10 sm:pt-16"
    >
      {/* L1 (-400px): Full-bleed Sacred Mosque Scene with deep WCAG AA contrast scrim */}
      <div
        data-parallax-layer="l1"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <img
          src="/images/scene-akad.jpg"
          alt=""
          width={1344}
          height={768}
          fetchPriority="high"
          className="h-full w-full scale-105 object-cover object-[center_35%] opacity-48"
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(26,18,6,0.72)_0%,rgba(20,13,4,0.78)_54%,rgba(13,7,2,0.95)_100%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--primary-dark)]/80 via-transparent to-[var(--primary-dark)]" />
      </div>

      {/* L2 (-300px): Twin Gunungan Wings & Batik Parang */}
      <div
        data-parallax-layer="l2"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 batik-parang-bg opacity-80"
      >
        <GununganSilhouette
          data-hero-wing="left"
          className="absolute -left-24 top-1/2 h-[380px] w-[260px] -translate-y-1/2 text-[var(--primary-gold)]/28 sm:left-4 sm:h-[480px]"
        />
        <GununganSilhouette
          data-hero-wing="right"
          className="absolute -right-24 top-1/2 h-[380px] w-[260px] -translate-y-1/2 text-[var(--primary-gold)]/28 sm:right-4 sm:h-[480px]"
        />
      </div>

      {/* L3 (-150px): Falling Jasmine Petals */}
      <div
        data-parallax-layer="l3"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20"
      >
        <JasmineParticles tier={tier} />
      </div>

      {/* L4 (0px, 1.0x anchor): Centered Monumental Typography Stage */}
      <div
        data-parallax-layer="l4"
        className="preserve-3d relative z-40 mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center"
      >
        <div
          ref={altarRef}
          className="preserve-3d flex w-full flex-col items-center will-change-transform"
        >
          <div
            data-hero-copy
            className="flex flex-col items-center text-center"
            style={{ transform: "translateZ(24px)" }}
          >
            <p className="text-xs font-medium uppercase tracking-[0.28em] text-[var(--primary-gold)]">
              Undangan Pernikahan Adat Jawa
            </p>

            <AksaraJawaOrnament className="mt-3 h-7 w-44 text-[var(--primary-gold)]/90" />

            <h1
              data-hero-title
              className="mt-4 font-display-couple text-[length:clamp(2.5rem,13.5vw,3.75rem)] italic font-semibold leading-[1.02] tracking-wide text-[var(--primary-gold-bright)] drop-shadow-[0_10px_32px_rgba(0,0,0,0.85)] sm:text-7xl lg:text-[6.25rem]"
            >
              {WEDDING_CONFIG.couple.displayOrder}
            </h1>

            <p className="mt-4 font-heading-section text-base tracking-wide text-[var(--accent-cream)] sm:text-xl">
              {WEDDING_CONFIG.couple.fullOrder}
            </p>

            <BatikParangDivider className="my-5 w-full max-w-md" />
          </div>

          <div
            data-hero-actions
            className="flex flex-col items-center gap-6 text-center"
            style={{ transform: "translateZ(36px)" }}
          >
            <div className="flex flex-col items-center gap-1.5 sm:flex-row sm:gap-5">
              <p className="text-sm font-medium uppercase tracking-[0.22em] text-[var(--primary-gold-bright)]">
                {WEDDING_CONFIG.date.fullFormatted}
              </p>
              <span
                aria-hidden="true"
                className="hidden h-3.5 w-px bg-[var(--primary-gold)]/55 sm:inline-block"
              />
              <p className="inline-flex items-center gap-1.5 text-sm text-[var(--accent-cream)]/95">
                <MapPin
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-[var(--primary-gold)]"
                />
                <span>Kramat Jati, Jakarta Timur</span>
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3.5">
              <a
                href="#akad"
                className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-gradient-to-r from-[var(--gold-grad-start)] to-[var(--gold-grad-end)] px-7 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--primary-dark)] shadow-[0_10px_30px_rgba(0,0,0,0.6)] transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-gold-bright)]"
              >
                Lihat Jadwal Acara
              </a>
              <a
                href="#hadir"
                className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-[var(--primary-gold)]/65 bg-[var(--surface-dark)]/90 px-7 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-cream)] shadow-lg transition hover:bg-[var(--surface-elevated)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-gold-bright)]"
              >
                Konfirmasi RSVP
              </a>
            </div>
          </div>
        </div>
      </div>

      <a
        href="#countdown"
        aria-label="Gulir ke Bawah ke hitungan mundur"
        className="relative z-40 mt-4 inline-flex min-h-[44px] flex-col items-center justify-center gap-1 px-4 text-xs uppercase tracking-[0.2em] text-[var(--primary-gold)] transition hover:text-[var(--primary-gold-bright)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-gold)]"
      >
        <span>Gulir ke Bawah</span>
        <ChevronDown aria-hidden="true" className="h-4 w-4" />
      </a>
    </section>
  );
}
