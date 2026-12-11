"use client";

import { CheckCircle2 } from "lucide-react";

interface ToastProps {
  message: string;
  visible: boolean;
}

export default function Toast({ message, visible }: ToastProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed bottom-20 left-1/2 z-50 -translate-x-1/2 transition-all duration-300 ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <div className="flex items-center gap-2.5 rounded-full border border-[var(--primary-gold)]/70 bg-[#231708]/95 px-5 py-2.5 text-sm font-medium text-[var(--accent-cream)] shadow-2xl backdrop-blur-md">
        <CheckCircle2 className="h-4 w-4 text-[var(--primary-gold)]" />
        <span>{message}</span>
      </div>
    </div>
  );
}
