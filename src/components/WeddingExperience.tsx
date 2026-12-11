"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { detectPerformanceTier, type PerformanceTier } from "@/lib/device-tier";
import { gamelanPlayer } from "@/lib/gamelan-audio";
import SplashGate from "@/components/sections/SplashGate";
import HeroStage from "@/components/sections/HeroStage";
import CountdownAndAyat from "@/components/sections/CountdownAndAyat";
import EventsSection from "@/components/sections/EventsSection";
import ProfileAndGallery from "@/components/sections/ProfileAndGallery";
import GuestSelfieGallerySection from "@/components/sections/GuestSelfieGallerySection";
import RsvpAndWishesSection from "@/components/sections/RsvpAndWishesSection";
import DigitalEnvelopeAndMaps from "@/components/sections/DigitalEnvelopeAndMaps";
import AudioFloatingButton from "@/components/ui/AudioFloatingButton";
import BackToTopButton from "@/components/ui/BackToTopButton";
import Toast from "@/components/ui/Toast";

const WorldStage3D = dynamic(
  () => import("@/components/3d/WorldStage3D"),
  { ssr: false }
);

export default function WeddingExperience() {
  const rootRef = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const scrollProgressRef = useRef<number>(0);

  const [isOpened, setIsOpened] = useState(false);
  const [heroRevealStarted, setHeroRevealStarted] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [tier, setTier] = useState<PerformanceTier>("mid");
  const [toastMsg, setToastMsg] = useState("");
  const [toastVisible, setToastVisible] = useState(false);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    setTier(detectPerformanceTier());
  }, []);

  // Lock body scroll while SplashGate is closed
  useEffect(() => {
    if (!isOpened) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpened]);

  // Smooth Hero Z-emergence synced with SplashGate curtain flight
  useEffect(() => {
    if (!heroRevealStarted || tier === "reduced") return;

    const ctx = gsap.context(() => {
      gsap.from("[data-hero-copy]", {
        y: -26,
        z: -100,
        rotateX: 10,
        opacity: 0,
        duration: 0.95,
        ease: "power3.out",
        clearProps: "transform",
      });

      gsap.from("[data-hero-actions]", {
        y: 30,
        z: -60,
        opacity: 0,
        duration: 0.9,
        delay: 0.14,
        ease: "power3.out",
        clearProps: "transform",
      });
    }, rootRef);

    return () => ctx.revert();
  }, [heroRevealStarted, tier]);

  useEffect(() => {
    if (!isOpened) return;

    const updateProgress = (progress: number) => {
      scrollProgressRef.current = progress;
      const shouldShow = progress >= 0.5;
      setShowBackToTop((prev) => (prev === shouldShow ? prev : shouldShow));
    };

    const handleVisibility = () => {
      const playing = gamelanPlayer.handleVisibilityChange(
        document.visibilityState === "hidden"
      );
      setIsPlayingAudio(playing);
    };

    document.addEventListener("visibilitychange", handleVisibility);

    if (tier === "reduced") {
      const handleFallbackScroll = () => {
        const scrollable =
          document.documentElement.scrollHeight - window.innerHeight;
        if (scrollable > 0) {
          updateProgress(Math.min(1, Math.max(0, window.scrollY / scrollable)));
        }
      };
      window.addEventListener("scroll", handleFallbackScroll, { passive: true });
      return () => {
        window.removeEventListener("scroll", handleFallbackScroll);
        document.removeEventListener("visibilitychange", handleVisibility);
      };
    }

    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      touchMultiplier: 1.25,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", (e: { progress: number }) => {
      updateProgress(Math.min(1, Math.max(0, e.progress || 0)));
      ScrollTrigger.update();
    });

    const rafCallback = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(rafCallback);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      const parallaxSpecs: Array<[string, number, number]> = [
        ["l1", 45, 1.04],
        ["l2", 95, 1.08],
        ["l3", 145, 1.02],
        ["l4", -36, 1],
      ];

      parallaxSpecs.forEach(([layer, yOffset, targetScale]) => {
        gsap.to(`[data-parallax-layer="${layer}"]`, {
          y: yOffset,
          scale: targetScale,
          ease: "none",
          scrollTrigger: {
            trigger: "#hero",
            start: "top top",
            end: "bottom top",
            scrub: 0.45,
          },
        });
      });

      gsap.to('[data-hero-wing="left"]', {
        x: -70,
        rotateY: 28,
        opacity: 0.08,
        ease: "none",
        scrollTrigger: {
          trigger: "#hero",
          start: "top top",
          end: "bottom top",
          scrub: 0.45,
        },
      });

      gsap.to('[data-hero-wing="right"]', {
        x: 70,
        rotateY: -28,
        opacity: 0.08,
        ease: "none",
        scrollTrigger: {
          trigger: "#hero",
          start: "top top",
          end: "bottom top",
          scrub: 0.45,
        },
      });

      const countdownOffsets = [
        { x: -55, y: 40, ry: 20 },
        { x: -20, y: 55, ry: 10 },
        { x: 20, y: 55, ry: -10 },
        { x: 55, y: 40, ry: -20 },
      ];
      gsap.utils.toArray<HTMLElement>("[data-countdown-box]").forEach((box, idx) => {
        const cfg = countdownOffsets[idx % countdownOffsets.length];
        gsap.from(box, {
          x: cfg.x,
          y: cfg.y,
          rotateX: 24,
          rotateY: cfg.ry,
          scale: 0.9,
          opacity: 0.55,
          ease: "none",
          scrollTrigger: {
            trigger: "#countdown",
            start: "top 95%",
            end: "top 64%",
            scrub: 0.45,
          },
        });
      });

      gsap.utils
        .toArray<HTMLElement>('[data-animate-parchment="rise"]')
        .forEach((el) => {
          gsap.from(el, {
            y: 44,
            rotateX: 14,
            scale: 0.94,
            opacity: 0.55,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top 95%",
              end: "top 62%",
              scrub: 0.45,
            },
          });
        });

      gsap.utils.toArray<HTMLElement>("[data-animate-wing]").forEach((wing) => {
        const dir = wing.getAttribute("data-animate-wing") === "right" ? 1 : -1;
        gsap.from(wing, {
          x: dir * 56,
          y: 24,
          rotateY: dir * -18,
          opacity: 0.55,
          ease: "none",
          scrollTrigger: {
            trigger: wing,
            start: "top 95%",
            end: "top 62%",
            scrub: 0.45,
          },
        });
      });

      gsap.from('[data-animate-profile="left"]', {
        x: -60,
        rotateY: 18,
        opacity: 0.55,
        ease: "none",
        scrollTrigger: {
          trigger: "#profil",
          start: "top 94%",
          end: "top 60%",
          scrub: 0.45,
        },
      });
      gsap.from('[data-animate-profile="right"]', {
        x: 60,
        rotateY: -18,
        opacity: 0.55,
        ease: "none",
        scrollTrigger: {
          trigger: "#profil",
          start: "top 94%",
          end: "top 60%",
          scrub: 0.45,
        },
      });
      gsap.from('[data-animate-profile="center"]', {
        scale: 0.45,
        rotateZ: -35,
        opacity: 0.25,
        ease: "none",
        scrollTrigger: {
          trigger: "#profil",
          start: "top 92%",
          end: "top 60%",
          scrub: 0.45,
        },
      });

      gsap.from('[data-animate-envelope="fold"]', {
        y: 48,
        rotateX: 20,
        scale: 0.93,
        opacity: 0.55,
        ease: "none",
        scrollTrigger: {
          trigger: "#amplop",
          start: "top 94%",
          end: "top 62%",
          scrub: 0.45,
        },
      });

      gsap.from('[data-parallax-footer="reverse"]', {
        y: 80,
        scale: 0.88,
        ease: "none",
        scrollTrigger: {
          trigger: "#penutup",
          start: "top bottom",
          end: "bottom bottom",
          scrub: 0.45,
        },
      });
    }, rootRef);

    const refreshId = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      cancelAnimationFrame(refreshId);
      document.removeEventListener("visibilitychange", handleVisibility);
      ctx.revert();
      gsap.ticker.remove(rafCallback);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [isOpened, tier]);

  const handleBeginOpen = () => {
    const started = gamelanPlayer.start();
    setIsPlayingAudio(started);
    window.setTimeout(() => {
      setHeroRevealStarted(true);
    }, 450);
  };

  const handleOpenInvitation = () => {
    setIsOpened(true);

    // Support direct deep links (#akad, #resepsi, #hadir) after gate opens
    if (typeof window !== "undefined" && window.location.hash) {
      const targetId = window.location.hash.slice(1);
      window.setTimeout(() => {
        const target = document.getElementById(targetId);
        if (target && lenisRef.current) {
          lenisRef.current.scrollTo(target);
        } else if (target) {
          target.scrollIntoView({ behavior: "smooth" });
        }
      }, 220);
    }
  };

  const handleToggleAudio = () => {
    const nowPlaying = gamelanPlayer.toggle();
    setIsPlayingAudio(nowPlaying);
  };

  const handleBackToTop = () => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setToastVisible(true);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastVisible(false);
    }, 2200);
  };

  return (
    <div ref={rootRef} className="relative min-h-screen w-full overflow-x-clip">
      <WorldStage3D tier={tier} scrollProgressRef={scrollProgressRef} />

      <SplashGate
        isOpen={isOpened}
        tier={tier}
        onBeginOpen={handleBeginOpen}
        onOpen={handleOpenInvitation}
      />

      <main className="relative z-20">
        <HeroStage tier={tier} />
        <CountdownAndAyat />
        <EventsSection />
        <ProfileAndGallery />
        <GuestSelfieGallerySection onShowToast={showToast} />
        <RsvpAndWishesSection />
        <DigitalEnvelopeAndMaps onShowToast={showToast} />
      </main>

      <AudioFloatingButton
        isPlaying={isPlayingAudio}
        onToggle={handleToggleAudio}
        visible={isOpened}
      />
      <BackToTopButton
        visible={isOpened && showBackToTop}
        onClick={handleBackToTop}
      />
      <Toast message={toastMsg} visible={toastVisible} />
    </div>
  );
}
