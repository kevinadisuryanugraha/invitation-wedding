"use client";

import { useMemo } from "react";
import type { PerformanceTier } from "@/lib/device-tier";

interface JasmineParticlesProps {
  tier: PerformanceTier;
}

export default function JasmineParticles({ tier }: JasmineParticlesProps) {
  const petals = useMemo(() => {
    // Rendahkan beban raster: kelopak cukup untuk kesan berjatuhan tanpa
    // membanjiri kompositor (jumlah dulu 32/14, jank di CPU terbatas).
    const count = tier === "high" ? 20 : tier === "mid" ? 10 : 0;
    return Array.from({ length: count }, (_, idx) => {
      const left = ((idx * 37) % 96) + 2;
      const delay = ((idx * 1.37) % 9).toFixed(2);
      const duration = (9 + ((idx * 1.9) % 7)).toFixed(2);
      const size = 8 + (idx % 6) * 2;
      const opacity = 0.35 + ((idx % 4) * 0.14);
      return { id: idx, left, delay, duration, size, opacity };
    });
  }, [tier]);

  if (tier === "reduced" || petals.length === 0) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden z-20"
    >
      {petals.map((p) => (
        <span
          key={p.id}
          className="animate-petal-fall absolute -top-6 block rounded-tl-full rounded-br-full bg-gradient-to-br from-[#FFFDF7] via-[#F5EDD6] to-[#C9A84C]/40 will-change-transform"
          style={{
            left: `${p.left}%`,
            width: `${p.size}px`,
            height: `${p.size * 1.35}px`,
            opacity: p.opacity,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
          }}
        />
      ))}
    </div>
  );
}
