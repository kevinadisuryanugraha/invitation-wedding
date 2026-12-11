"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Heart } from "lucide-react";
import { WEDDING_CONFIG } from "@/config/wedding";
import { BatikParangDivider } from "@/components/ui/JavaneseOrnaments";

export default function ProfileAndGallery() {
  const { bride, groom } = WEDDING_CONFIG.couple;
  const scenes = WEDDING_CONFIG.galleryScenes;

  const [activeSlide, setActiveSlide] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLElement | null>>([]);
  const rafRef = useRef<number | null>(null);
  const dragStateRef = useRef({
    active: false,
    startX: 0,
    scrollLeft: 0,
    moved: false,
  });

  const applyContinuousCoverflow = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const maxScroll = track.scrollWidth - track.clientWidth;
    if (maxScroll > 0) {
      setScrollProgress(Math.min(1, Math.max(0, track.scrollLeft / maxScroll)));
    }

    const viewportCenter = track.scrollLeft + track.clientWidth / 2;
    const normDenominator = Math.max(track.clientWidth * 0.52, 260);
    let closestIdx = 0;
    let smallestDist = Number.POSITIVE_INFINITY;

    cardRefs.current.forEach((el, idx) => {
      if (!el) return;
      const cardCenter = el.offsetLeft + el.clientWidth / 2;
      const rawOffset = (cardCenter - viewportCenter) / normDenominator;
      const clamped = Math.max(-1.25, Math.min(1.25, rawOffset));
      const absOff = Math.abs(clamped);

      const rotateY = -clamped * 20;
      const translateZ = -absOff * 95;
      const scale = 1 - absOff * 0.12;
      const opacity = Math.max(0.45, 1 - absOff * 0.45);

      el.style.transform = `translateZ(${translateZ.toFixed(1)}px) rotateY(${rotateY.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
      el.style.opacity = opacity.toFixed(2);

      const dist = Math.abs(cardCenter - viewportCenter);
      if (dist < smallestDist) {
        smallestDist = dist;
        closestIdx = idx;
      }
    });

    setActiveSlide(closestIdx);
  }, []);

  const handleTrackScroll = useCallback(() => {
    if (rafRef.current !== null) return;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      applyContinuousCoverflow();
    });
  }, [applyContinuousCoverflow]);

  const scrollToSlide = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(scenes.length - 1, index));
      setActiveSlide(clamped);
      const track = trackRef.current;
      const child = cardRefs.current[clamped];
      if (!track || !child) return;

      const targetLeft =
        child.offsetLeft - (track.clientWidth - child.clientWidth) / 2;
      track.scrollTo({
        left: Math.max(0, targetLeft),
        behavior: "smooth",
      });
    },
    [scenes.length]
  );

  useEffect(() => {
    applyContinuousCoverflow();
    window.addEventListener("resize", applyContinuousCoverflow);
    return () => {
      window.removeEventListener("resize", applyContinuousCoverflow);
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [applyContinuousCoverflow]);

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!track) return;
    dragStateRef.current = {
      active: true,
      startX: e.pageX - track.offsetLeft,
      scrollLeft: track.scrollLeft,
      moved: false,
    };
    setIsDragging(true);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!track || !dragStateRef.current.active) return;
    e.preventDefault();
    const x = e.pageX - track.offsetLeft;
    const walk = (x - dragStateRef.current.startX) * 1.25;
    if (Math.abs(walk) > 6) {
      dragStateRef.current.moved = true;
    }
    track.scrollLeft = dragStateRef.current.scrollLeft - walk;
  };

  const stopDragging = () => {
    if (!dragStateRef.current.active) return;
    dragStateRef.current.active = false;
    setIsDragging(false);
  };

  return (
    <>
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

      <section
        id="galeri"
        className="relative z-20 overflow-hidden bg-[var(--surface-dark)]/75 py-16 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div className="text-center sm:text-left">
              <p className="text-xs uppercase tracking-[0.26em] text-[var(--primary-gold)]">
                Kisah Dalam Ilustrasi
              </p>
              <h2 className="mt-2 font-heading-section text-3xl font-medium text-[var(--accent-cream)] sm:text-4xl">
                Galeri Adegan Karakter
              </h2>
              <p className="mt-1.5 text-xs text-[var(--accent-cream)]/80 sm:text-sm">
                Geser ke kanan atau kiri untuk menelusuri tiap babak kisah kami
              </p>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs font-medium tabular-nums tracking-[0.18em] text-[var(--primary-gold)]">
                0{activeSlide + 1} / 0{scenes.length}
              </span>
              <button
                type="button"
                onClick={() => scrollToSlide(activeSlide - 1)}
                disabled={activeSlide === 0}
                aria-label="Adegan sebelumnya"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--primary-gold)]/55 bg-[var(--primary-dark)] text-[var(--primary-gold)] shadow-lg transition hover:border-[var(--primary-gold)] hover:bg-[var(--surface-elevated)] disabled:opacity-35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-gold-bright)]"
              >
                <ChevronLeft aria-hidden="true" className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollToSlide(activeSlide + 1)}
                disabled={activeSlide === scenes.length - 1}
                aria-label="Adegan berikutnya"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--primary-gold)]/55 bg-[var(--primary-dark)] text-[var(--primary-gold)] shadow-lg transition hover:border-[var(--primary-gold)] hover:bg-[var(--surface-elevated)] disabled:opacity-35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-gold-bright)]"
              >
                <ChevronRight aria-hidden="true" className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Continuous 3D Coverflow Stage */}
        <div className="stage-perspective relative mt-9">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 hidden w-20 bg-gradient-to-r from-[var(--surface-dark)] via-[var(--surface-dark)]/70 to-transparent md:block lg:w-32"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 hidden w-20 bg-gradient-to-l from-[var(--surface-dark)] via-[var(--surface-dark)]/70 to-transparent md:block lg:w-32"
          />

          <button
            type="button"
            onClick={() => scrollToSlide(activeSlide - 1)}
            disabled={activeSlide === 0}
            aria-label="Geser ke kiri"
            className="absolute left-5 top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--primary-gold)]/60 bg-[var(--primary-dark)] text-[var(--primary-gold-bright)] shadow-2xl transition hover:scale-105 hover:bg-[var(--surface-elevated)] disabled:pointer-events-none disabled:opacity-0 md:flex focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-gold-bright)]"
          >
            <ChevronLeft aria-hidden="true" className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={() => scrollToSlide(activeSlide + 1)}
            disabled={activeSlide === scenes.length - 1}
            aria-label="Geser ke kanan"
            className="absolute right-5 top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--primary-gold)]/60 bg-[var(--primary-dark)] text-[var(--primary-gold-bright)] shadow-2xl transition hover:scale-105 hover:bg-[var(--surface-elevated)] disabled:pointer-events-none disabled:opacity-0 md:flex focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-gold-bright)]"
          >
            <ChevronRight aria-hidden="true" className="h-5 w-5" />
          </button>

          <div
            ref={trackRef}
            onScroll={handleTrackScroll}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={stopDragging}
            onMouseLeave={stopDragging}
            className={`preserve-3d no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto px-[6vw] py-6 select-none sm:gap-8 sm:px-[14vw] lg:px-[21vw] ${
              isDragging ? "cursor-grabbing" : "cursor-grab"
            }`}
          >
            {scenes.map((scene, idx) => {
              const isActive = activeSlide === idx;
              const isPortraitAsset = scene.image.includes("char-adat");

              return (
                <figure
                  key={scene.id}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  className={`w-[86vw] max-w-[680px] shrink-0 snap-center overflow-hidden rounded-3xl border bg-gradient-to-b from-[var(--surface-elevated)] to-[var(--surface-dark)] will-change-transform ${
                    isActive
                      ? "border-[var(--primary-gold)]/75 shadow-[0_26px_70px_rgba(0,0,0,0.85)]"
                      : "border-[var(--primary-gold)]/25"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      if (!dragStateRef.current.moved) scrollToSlide(idx);
                    }}
                    aria-label={`Fokus pada ${scene.title}`}
                    className="block w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--primary-gold-bright)]"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--surface-footer)]">
                      {isPortraitAsset ? (
                        <>
                          <div
                            aria-hidden="true"
                            className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(201,168,76,0.16)_0%,rgba(26,18,6,0.92)_68%,#0D0702_100%)]"
                          />
                          <img
                            src={scene.image}
                            alt={scene.alt}
                            width={scene.width}
                            height={scene.height}
                            loading="lazy"
                            draggable={false}
                            className="relative z-10 mx-auto h-full w-auto object-contain"
                          />
                        </>
                      ) : (
                        <img
                          src={scene.image}
                          alt={scene.alt}
                          width={scene.width}
                          height={scene.height}
                          loading="lazy"
                          draggable={false}
                          className="h-full w-full object-cover object-center"
                        />
                      )}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-16 bg-gradient-to-t from-[var(--surface-dark)] via-[var(--surface-dark)]/40 to-transparent"
                      />
                    </div>
                    <figcaption className="p-5 sm:p-7">
                      <span className="text-xs uppercase tracking-[0.2em] text-[var(--primary-gold)]">
                        Adegan 0{idx + 1}
                      </span>
                      <h3 className="mt-1.5 font-heading-section text-xl font-medium text-[var(--primary-gold-bright)] sm:text-2xl">
                        {scene.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--accent-cream)]/85">
                        {scene.caption}
                      </p>
                    </figcaption>
                  </button>
                </figure>
              );
            })}
          </div>
        </div>

        <div className="mx-auto mt-5 max-w-md px-6">
          <div className="h-1 w-full overflow-hidden rounded-sm bg-[var(--primary-gold)]/20">
            <div
              className="h-full bg-gradient-to-r from-[var(--gold-grad-start)] via-[var(--gold-grad-end)] to-[var(--primary-gold)]"
              style={{
                width: `${Math.max(18, Math.round(scrollProgress * 100))}%`,
              }}
            />
          </div>

          <div className="mt-4 flex items-center justify-center gap-2.5">
            {scenes.map((scene, idx) => (
              <button
                key={scene.id}
                type="button"
                aria-label={`Pilih ${scene.title}`}
                onClick={() => scrollToSlide(idx)}
                className={`min-h-[44px] rounded-lg px-4 text-xs font-medium uppercase tracking-[0.14em] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-gold-bright)] ${
                  activeSlide === idx
                    ? "border border-[var(--primary-gold)]/70 bg-[var(--primary-gold)]/20 text-[var(--primary-gold-bright)]"
                    : "border border-transparent text-[var(--accent-cream)]/75 hover:text-[var(--accent-cream)]"
                }`}
              >
                Babak {idx + 1}
              </button>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
