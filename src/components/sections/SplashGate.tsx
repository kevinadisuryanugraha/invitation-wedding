"use client";

import { useEffect, useRef, useState } from "react";
import { WEDDING_CONFIG } from "@/config/wedding";
import type { PerformanceTier } from "@/lib/device-tier";
import {
  AksaraJawaOrnament,
  GununganSilhouette,
  KawungCorner,
} from "@/components/ui/JavaneseOrnaments";

interface SplashGateProps {
  isOpen: boolean;
  tier: PerformanceTier;
  onBeginOpen?: () => void;
  onOpen: () => void;
}

export default function SplashGate({
  isOpen,
  tier,
  onBeginOpen,
  onOpen,
}: SplashGateProps) {
  const [isOpening, setIsOpening] = useState(false);
  const tunnelRef = useRef<HTMLDivElement>(null);
  const targetTiltRef = useRef({ rx: 0, ry: 0 });
  const currentTiltRef = useRef({ rx: 0, ry: 0 });

  useEffect(() => {
    if (isOpen || isOpening || tier === "reduced") return;

    let rafId = 0;
    const tick = () => {
      const cur = currentTiltRef.current;
      const tgt = targetTiltRef.current;
      cur.rx += (tgt.rx - cur.rx) * 0.1;
      cur.ry += (tgt.ry - cur.ry) * 0.1;
      if (tunnelRef.current) {
        tunnelRef.current.style.transform = `rotateX(${cur.rx.toFixed(2)}deg) rotateY(${cur.ry.toFixed(2)}deg)`;
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(rafId);
  }, [isOpen, isOpening, tier]);

  if (isOpen) return null;

  const handleEnter = () => {
    if (isOpening) return;
    setIsOpening(true);
    onBeginOpen?.();
    const delay = tier === "reduced" ? 150 : 950;
    window.setTimeout(() => {
      onOpen();
    }, delay);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (tier === "reduced" || isOpening || e.pointerType !== "mouse") return;
    targetTiltRef.current = {
      rx: (e.clientY / window.innerHeight - 0.5) * -7,
      ry: (e.clientX / window.innerWidth - 0.5) * 9,
    };
  };

  return (
    <>
      <noscript>
        <style>{`#splash-gate { display: none !important; }`}</style>
      </noscript>
      <div
        id="splash-gate"
        role="dialog"
        aria-modal="true"
        aria-label="Pembuka Undangan Pernikahan Shaila dan Kevin"
        onPointerMove={handlePointerMove}
        className={`tunnel-perspective fixed inset-0 z-50 flex min-h-[100dvh] items-center justify-center overflow-hidden bg-[var(--surface-footer)] px-5 py-8 transition-opacity duration-500 ease-out ${
          isOpening ? "pointer-events-none opacity-0 delay-450" : "opacity-100"
        }`}
      >
        <div
          ref={tunnelRef}
          className="preserve-3d relative flex w-full max-w-4xl items-center justify-center will-change-transform"
          style={
            isOpening
              ? {
                  transform: "translateZ(260px) scale(1.12)",
                  transition: "transform 900ms cubic-bezier(0.22, 1, 0.36, 1)",
                }
              : undefined
          }
        >
          {/* Layer Z-220 */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(201,168,76,0.28)_0%,rgba(107,26,26,0.22)_42%,transparent_72%)] blur-2xl transition-transform duration-900 ease-out"
            style={{
              transform: isOpening
                ? "translateZ(-40px) scale(1.8)"
                : "translateZ(-220px)",
            }}
          />

          {/* Layer Z+90: Twin Gunungan Wayang Wing Doors */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center preserve-3d"
          >
            <div
              className="transition-all duration-900 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{
                transform: isOpening
                  ? "translateX(-55vw) translateZ(260px) rotateY(-64deg) scale(1.2)"
                  : "translateX(-150px) translateZ(90px) rotateY(14deg)",
                opacity: isOpening ? 0 : 0.48,
              }}
            >
              <GununganSilhouette className="h-[420px] w-[280px] text-[var(--primary-gold)]" />
            </div>

            <div
              className="transition-all duration-900 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{
                transform: isOpening
                  ? "translateX(55vw) translateZ(260px) rotateY(64deg) scale(1.2)"
                  : "translateX(150px) translateZ(90px) rotateY(-14deg)",
                opacity: isOpening ? 0 : 0.48,
              }}
            >
              <GununganSilhouette className="h-[420px] w-[280px] text-[var(--primary-gold)]" />
            </div>
          </div>

          {/* Layer Z+200: Foreground Carved Archway Portal */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 mx-auto hidden h-[560px] max-w-2xl rounded-[2.5rem] border border-[var(--primary-gold)]/30 transition-all duration-900 ease-[cubic-bezier(0.22,1,0.36,1)] sm:block"
            style={{
              transform: isOpening
                ? "translateZ(560px) scale(1.9)"
                : "translateZ(200px) scale(1.02)",
              opacity: isOpening ? 0 : 0.85,
            }}
          >
            <KawungCorner className="absolute left-3 top-3 h-14 w-14 text-[var(--primary-gold)]/70" />
            <KawungCorner className="absolute right-3 top-3 h-14 w-14 rotate-90 text-[var(--primary-gold)]/70" />
            <KawungCorner className="absolute bottom-3 left-3 h-14 w-14 -rotate-90 text-[var(--primary-gold)]/70" />
            <KawungCorner className="absolute bottom-3 right-3 h-14 w-14 rotate-180 text-[var(--primary-gold)]/70" />
          </div>

          {/* Layer Z+0: Center Invitation Card */}
          <div
            className="relative z-10 flex w-full max-w-md flex-col items-center rounded-2xl border border-[var(--primary-gold)]/55 bg-[var(--primary-dark)]/88 px-6 py-10 text-center shadow-[0_30px_90px_rgba(0,0,0,0.88)] backdrop-blur-md transition-all duration-800 ease-[cubic-bezier(0.22,1,0.36,1)] sm:px-10 sm:py-12"
            style={{
              transform: isOpening
                ? "translateZ(320px) scale(1.2) rotateX(-6deg)"
                : "translateZ(0px)",
              opacity: isOpening ? 0 : 1,
            }}
          >
            <KawungCorner className="pointer-events-none absolute left-3 top-3 h-10 w-10 text-[var(--primary-gold)]/75" />
            <KawungCorner className="pointer-events-none absolute right-3 top-3 h-10 w-10 rotate-90 text-[var(--primary-gold)]/75" />
            <KawungCorner className="pointer-events-none absolute bottom-3 left-3 h-10 w-10 -rotate-90 text-[var(--primary-gold)]/75" />
            <KawungCorner className="pointer-events-none absolute bottom-3 right-3 h-10 w-10 rotate-180 text-[var(--primary-gold)]/75" />

            <p className="text-xs uppercase tracking-[0.28em] text-[var(--primary-gold)]">
              The Wedding of
            </p>

            <AksaraJawaOrnament className="mt-3 h-7 w-40 text-[var(--primary-gold)]/85" />

            <p className="mt-3 font-heading-section text-sm italic text-[var(--accent-cream)]/90">
              {WEDDING_CONFIG.sacredContent.bismillahLatin}
            </p>

            <h1 className="mt-4 font-display-couple text-5xl italic font-semibold tracking-wide text-[var(--primary-gold-bright)] sm:text-6xl">
              {WEDDING_CONFIG.couple.displayOrder}
            </h1>

            <div className="mt-4 inline-flex items-center gap-3 rounded-md border border-[var(--primary-gold)]/35 bg-[var(--surface-elevated)] px-4 py-1.5 text-xs tracking-[0.18em] text-[var(--accent-cream)]">
              <span>{WEDDING_CONFIG.date.fullFormatted}</span>
            </div>

            <p className="mt-5 max-w-xs text-sm leading-relaxed text-[var(--accent-cream)]/85">
              Dengan penuh rasa syukur, kami mengundang Bapak/Ibu/Saudara/i
              untuk menghadiri hari bahagia pernikahan adat Jawa kami.
            </p>

            <button
              type="button"
              onClick={handleEnter}
              className="mt-8 inline-flex min-h-[48px] w-full max-w-[260px] items-center justify-center rounded-full bg-gradient-to-r from-[var(--gold-grad-start)] via-[var(--gold-grad-end)] to-[var(--primary-gold)] px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.16em] text-[var(--primary-dark)] shadow-[0_12px_34px_rgba(201,168,76,0.34)] transition-all hover:brightness-110 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-gold-bright)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--primary-dark)]"
            >
              Buka Undangan
            </button>

            <p className="mt-3 text-xs text-[var(--accent-cream)]/75">
              Ketuk untuk membuka dan memutar musik latar
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
