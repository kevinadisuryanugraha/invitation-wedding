"use client";

import { ArrowUp } from "lucide-react";

interface BackToTopButtonProps {
  visible: boolean;
  onClick: () => void;
}

export default function BackToTopButton({
  visible,
  onClick,
}: BackToTopButtonProps) {
  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Kembali ke atas halaman"
      title="Kembali ke atas"
      className="fixed bottom-20 right-5 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-[var(--primary-gold)]/55 bg-[var(--primary-dark)] text-[var(--accent-cream)] shadow-lg transition-all hover:border-[var(--primary-gold)] hover:text-[var(--primary-gold)] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-gold-bright)]"
    >
      <ArrowUp aria-hidden="true" className="h-4 w-4" />
    </button>
  );
}
