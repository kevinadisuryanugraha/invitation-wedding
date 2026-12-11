import React from "react";

export function GununganSilhouette({
  className = "",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 280 420"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M140 8C140 8 188 74 226 146C256 202 264 266 250 320C238 364 202 390 164 402L140 412L116 402C78 390 42 364 30 320C16 266 24 202 54 146C92 74 140 8 140 8Z"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="url(#gununganGrad)"
        fillOpacity="0.22"
      />
      <path
        d="M140 36C140 36 176 92 204 152C228 202 234 258 220 306C208 344 176 368 140 380C104 368 72 344 60 306C46 258 52 202 76 152C104 92 140 36 140 36Z"
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="4 4"
        opacity="0.7"
      />
      {/* Tree of life central trunk & symmetrical branches */}
      <path
        d="M140 375V88M140 285C114 270 96 246 92 218M140 285C166 270 184 246 188 218M140 230C118 214 106 194 105 168M140 230C162 214 174 194 175 168M140 175C124 162 118 144 120 124M140 175C156 162 162 144 160 124"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.75"
      />
      {/* Sacred lotus base */}
      <circle cx="140" cy="316" r="14" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="140" cy="316" r="4" fill="currentColor" opacity="0.8" />
      <defs>
        <linearGradient id="gununganGrad" x1="140" y1="8" x2="140" y2="412" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#C9A84C" stopOpacity="0.45" />
          <stop offset="60%" stopColor="#6B1A1A" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#1A1206" stopOpacity="0.05" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function KawungCorner({
  className = "",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M2 2H42M2 2V42"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeOpacity="0.8"
      />
      <path
        d="M10 10C18 10 24 16 24 24C16 24 10 18 10 10Z"
        stroke="currentColor"
        strokeWidth="1.2"
        fill="currentColor"
        fillOpacity="0.16"
      />
      <path
        d="M24 24C32 24 38 30 38 38C30 38 24 32 24 24Z"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.65"
      />
      <circle cx="10" cy="10" r="2.2" fill="currentColor" />
    </svg>
  );
}

export function BatikParangDivider({
  label,
  className = "",
}: {
  label?: string;
  className?: string;
}) {
  return (
    <div
      className={`flex items-center justify-center gap-4 my-6 select-none ${className}`}
      aria-hidden={!label}
    >
      <span className="h-px flex-1 max-w-[120px] bg-gradient-to-r from-transparent via-[var(--primary-gold)]/60 to-[var(--primary-gold)]" />
      <svg
        viewBox="0 0 64 24"
        className="w-12 h-5 text-[var(--primary-gold)] shrink-0"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M32 2L42 12L32 22L22 12L32 2Z"
          stroke="currentColor"
          strokeWidth="1.2"
          fill="currentColor"
          fillOpacity="0.18"
        />
        <path
          d="M8 12C14 6 18 6 22 12C18 18 14 18 8 12ZM42 12C46 6 50 6 56 12C50 18 46 18 42 12Z"
          stroke="currentColor"
          strokeWidth="1.1"
        />
        <circle cx="32" cy="12" r="2.5" fill="currentColor" />
      </svg>
      {label ? (
        <span className="text-[11px] uppercase tracking-[0.28em] text-[var(--primary-gold)] font-medium">
          {label}
        </span>
      ) : null}
      <span className="h-px flex-1 max-w-[120px] bg-gradient-to-l from-transparent via-[var(--primary-gold)]/60 to-[var(--primary-gold)]" />
    </div>
  );
}

export function AksaraJawaOrnament({
  className = "",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 220 36"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Decorative stylized Javanese script-inspired calligraphic flourish */}
      <path
        d="M14 24C14 14 24 10 28 18C32 26 40 24 42 16C44 10 52 10 54 18C56 26 64 24 68 14M82 14C86 24 94 24 98 14C102 6 112 10 110 22M124 14C128 24 138 24 142 14C146 6 154 12 154 22M168 16C174 10 184 10 186 20C188 28 200 26 206 14"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.82"
      />
      <circle cx="110" cy="8" r="1.8" fill="currentColor" />
      <circle cx="53" cy="8" r="1.5" fill="currentColor" />
      <circle cx="160" cy="8" r="1.5" fill="currentColor" />
    </svg>
  );
}
