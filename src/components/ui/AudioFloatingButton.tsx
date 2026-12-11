"use client";

import { Volume2, VolumeX } from "lucide-react";

interface AudioFloatingButtonProps {
  isPlaying: boolean;
  onToggle: () => void;
  visible: boolean;
}

export default function AudioFloatingButton({
  isPlaying,
  onToggle,
  visible,
}: AudioFloatingButtonProps) {
  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isPlaying ? "Matikan musik latar" : "Putar musik latar"}
      title={isPlaying ? "Matikan musik latar" : "Putar musik latar"}
      className="fixed bottom-5 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-[var(--primary-gold)]/70 bg-[var(--primary-dark)] text-[var(--primary-gold)] shadow-[0_8px_24px_rgba(0,0,0,0.65)] transition-transform hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-gold-bright)]"
    >
      {isPlaying ? (
        <Volume2 aria-hidden="true" className="h-5 w-5" />
      ) : (
        <VolumeX aria-hidden="true" className="h-5 w-5 opacity-80" />
      )}
    </button>
  );
}
