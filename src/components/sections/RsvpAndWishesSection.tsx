"use client";

import { useState } from "react";
import {
  AlertCircle,
  Check,
  Heart,
  HeartCrack,
  MessageCircleHeart,
  Minus,
  Plus,
  Send,
  User,
  Users,
} from "lucide-react";
import { WEDDING_CONFIG } from "@/config/wedding";
import { buildRsvpWhatsAppUrl, buildWishWhatsAppUrl } from "@/lib/whatsapp";
import { BatikParangDivider } from "@/components/ui/JavaneseOrnaments";

const WISH_MAX_CHARS = 300;

function FieldLabel({
  htmlFor,
  children,
  optional = false,
}: {
  htmlFor?: string;
  children: React.ReactNode;
  optional?: boolean;
}) {
  return (
    <label
      htmlFor={htmlFor}
      className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7A5E1A]"
    >
      <span>{children}</span>
      {optional ? (
        <span className="font-normal normal-case tracking-normal text-[var(--primary-dark)]/60">
          (opsional)
        </span>
      ) : (
        <span aria-hidden="true" className="text-[var(--accent-maroon)]">
          *
        </span>
      )}
    </label>
  );
}

function FieldError({ id, message }: { id: string; message: string }) {
  return (
    <p
      id={id}
      role="alert"
      className="flex items-center gap-1.5 text-xs font-medium text-[var(--accent-maroon)]"
    >
      <AlertCircle aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
      <span>{message}</span>
    </p>
  );
}

function StepperButton({
  label,
  onClick,
  disabled,
  children,
}: {
  label: string;
  onClick: () => void;
  disabled: boolean;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      disabled={disabled}
      className="flex min-h-[52px] w-12 items-center justify-center text-[var(--primary-dark)] transition hover:bg-[var(--accent-cream)]/70 disabled:opacity-35 disabled:hover:bg-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--primary-gold)]"
    >
      {children}
    </button>
  );
}

export default function RsvpAndWishesSection() {
  const [rsvpName, setRsvpName] = useState("");
  const [attendance, setAttendance] = useState<"hadir" | "tidak_hadir">("hadir");
  const [guestCount, setGuestCount] = useState<number>(2);
  const [rsvpNameError, setRsvpNameError] = useState("");

  const [wishName, setWishName] = useState("");
  const [wishMessage, setWishMessage] = useState("");
  const [wishNameError, setWishNameError] = useState("");
  const [wishMessageError, setWishMessageError] = useState("");

  const handleRsvpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rsvpName.trim()) {
      setRsvpNameError("Mohon isi nama lengkap Anda terlebih dahulu.");
      return;
    }
    setRsvpNameError("");
    const url = buildRsvpWhatsAppUrl({
      name: rsvpName,
      attendance,
      guestCount,
    });
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleWishSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let hasError = false;
    if (!wishName.trim()) {
      setWishNameError("Mohon isi nama pengirim.");
      hasError = true;
    } else {
      setWishNameError("");
    }
    if (!wishMessage.trim()) {
      setWishMessageError("Mohon tuliskan doa dan ucapan Anda.");
      hasError = true;
    } else {
      setWishMessageError("");
    }
    if (hasError) return;
    const url = buildWishWhatsAppUrl({
      name: wishName,
      message: wishMessage,
    });
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const inputBase =
    "min-h-[52px] w-full rounded-xl border bg-white px-4 text-base text-[var(--primary-dark)] placeholder:text-[#6B5C46]/80 transition focus:border-[var(--primary-gold)] focus:outline-none focus:ring-2 focus:ring-[var(--primary-gold)]/45";

  return (
    <section
      id="hadir"
      className="stage-perspective relative z-20 overflow-hidden bg-[var(--accent-cream)] px-4 py-16 text-[var(--primary-dark)] sm:px-8 sm:py-24 scroll-mt-8"
    >
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <p className="text-xs uppercase tracking-[0.26em] text-[var(--accent-maroon)]">
            Konfirmasi &amp; Restu
          </p>
          <h2 className="mt-2 font-heading-section text-3xl font-medium text-[var(--primary-dark)] sm:text-4xl">
            RSVP &amp; Doa Ucapan
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-[var(--primary-dark)]/85">
            Konfirmasi kehadiran serta untaian doa Anda akan langsung terhubung
            ke WhatsApp kami ({WEDDING_CONFIG.whatsapp.displayNumber}).
          </p>
          <BatikParangDivider />
        </div>

        <div className="preserve-3d mt-10 grid gap-8 lg:grid-cols-2">
          <form
            onSubmit={handleRsvpSubmit}
            noValidate
            data-animate-wing="left"
            className="flex flex-col rounded-3xl border border-[#8E6F24]/40 bg-[var(--white-soft)] p-6 shadow-xl sm:p-8"
          >
            <div>
              <div className="flex items-center gap-3 border-b border-[#8E6F24]/25 pb-4">
                <span
                  aria-hidden="true"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--primary-dark)] text-[var(--primary-gold-bright)] shadow-sm"
                >
                  <Users className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-heading-section text-xl font-medium leading-tight text-[var(--primary-dark)]">
                    Konfirmasi Kehadiran
                  </h3>
                  <p className="mt-0.5 text-xs text-[var(--primary-dark)]/70">
                    Mohon isi sebelum hari acara berlangsung
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-6">
                <div>
                  <FieldLabel htmlFor="rsvp-name">Nama Tamu / Keluarga</FieldLabel>
                  <div className="relative mt-2">
                    <User
                      aria-hidden="true"
                      className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-[#7A5E1A]/55"
                    />
                    <input
                      id="rsvp-name"
                      type="text"
                      autoComplete="name"
                      required
                      value={rsvpName}
                      onChange={(e) => {
                        setRsvpName(e.target.value);
                        if (e.target.value.trim()) setRsvpNameError("");
                      }}
                      aria-invalid={Boolean(rsvpNameError)}
                      aria-describedby={rsvpNameError ? "rsvp-name-error" : undefined}
                      placeholder="Tulis nama lengkap Anda"
                      className={`${inputBase} pl-11 ${
                        rsvpNameError
                          ? "border-[var(--accent-maroon)]"
                          : "border-[#8E6F24]/50"
                      }`}
                    />
                  </div>
                  {rsvpNameError ? (
                    <p id="rsvp-name-error" role="alert" className="mt-2">
                      <FieldError id="rsvp-name-error" message={rsvpNameError} />
                    </p>
                  ) : null}
                </div>

                <div>
                  <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7A5E1A]">
                    <span>Status Kehadiran</span>
                    <span aria-hidden="true" className="text-[var(--accent-maroon)]">
                      *
                    </span>
                  </span>
                  <div className="mt-2 grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setAttendance("hadir")}
                      aria-pressed={attendance === "hadir"}
                      className={`flex min-h-[64px] flex-col items-center justify-center gap-0.5 rounded-xl border px-2 py-2 text-center transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-gold)] ${
                        attendance === "hadir"
                          ? "border-[#7A5E1A] bg-gradient-to-b from-[#FDF6E3] to-white shadow-md ring-1 ring-[var(--primary-gold)]/60"
                          : "border-[#8E6F24]/45 bg-white hover:bg-[var(--accent-cream)]/50"
                      }`}
                    >
                      <span className="flex items-center gap-1.5 text-[13px] font-semibold text-[var(--primary-dark)]">
                        {attendance === "hadir" ? (
                          <Check aria-hidden="true" className="h-4 w-4 text-[#7A5E1A]" />
                        ) : (
                          <Heart aria-hidden="true" className="h-4 w-4 text-[#7A5E1A]/50" />
                        )}
                        <span>InsyaAllah Hadir</span>
                      </span>
                      <span className="text-[11px] leading-tight text-[var(--primary-dark)]/65">
                        Kami akan datang
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setAttendance("tidak_hadir")}
                      aria-pressed={attendance === "tidak_hadir"}
                      className={`flex min-h-[64px] flex-col items-center justify-center gap-0.5 rounded-xl border px-2 py-2 text-center transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-gold)] ${
                        attendance === "tidak_hadir"
                          ? "border-[var(--accent-maroon)] bg-gradient-to-b from-[#F9EDE0] to-white shadow-md ring-1 ring-[var(--accent-maroon)]/45"
                          : "border-[#8E6F24]/45 bg-white hover:bg-[var(--accent-cream)]/50"
                      }`}
                    >
                      <span className="flex items-center gap-1.5 text-[13px] font-semibold text-[var(--primary-dark)]">
                        {attendance === "tidak_hadir" ? (
                          <Check aria-hidden="true" className="h-4 w-4 text-[var(--accent-maroon)]" />
                        ) : (
                          <HeartCrack aria-hidden="true" className="h-4 w-4 text-[#7A5E1A]/50" />
                        )}
                        <span>Berhalangan Hadir</span>
                      </span>
                      <span className="text-[11px] leading-tight text-[var(--primary-dark)]/65">
                        Dalam doa dari jauh
                      </span>
                    </button>
                  </div>
                </div>

                {attendance === "hadir" && (
                  <div>
                    <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7A5E1A]">
                      <span>Jumlah Tamu</span>
                    </span>
                    <div className="mt-2 flex items-stretch overflow-hidden rounded-xl border border-[#8E6F24]/50 bg-white shadow-sm">
                      <StepperButton
                        label="Kurangi jumlah tamu"
                        onClick={() => setGuestCount((n) => Math.max(1, n - 1))}
                        disabled={guestCount <= 1}
                      >
                        <Minus aria-hidden="true" className="h-4 w-4" />
                      </StepperButton>
                      <div
                        aria-live="polite"
                        className="flex min-h-[52px] flex-1 items-center justify-center border-x border-[#8E6F24]/30 text-sm font-semibold text-[var(--primary-dark)]"
                      >
                        {guestCount} Orang
                      </div>
                      <StepperButton
                        label="Tambah jumlah tamu"
                        onClick={() => setGuestCount((n) => Math.min(5, n + 1))}
                        disabled={guestCount >= 5}
                      >
                        <Plus aria-hidden="true" className="h-4 w-4" />
                      </StepperButton>
                    </div>
                    <p className="mt-1.5 text-[11px] text-[var(--primary-dark)]/60">
                      1–5 orang per konfirmasi
                    </p>
                  </div>
                )}
              </div>
            </div>

            <button
              type="submit"
              className="mt-8 inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[var(--gold-grad-start)] via-[var(--gold-grad-end)] to-[var(--primary-gold)] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--primary-dark)] shadow-lg transition hover:brightness-105 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7A5E1A]"
            >
              <Send aria-hidden="true" className="h-4 w-4" />
              <span>Kirim via WhatsApp</span>
            </button>
          </form>

          <form
            onSubmit={handleWishSubmit}
            noValidate
            data-animate-wing="right"
            className="flex flex-col rounded-3xl border border-[#8E6F24]/40 bg-[var(--white-soft)] p-6 shadow-xl sm:p-8"
          >
            <div>
              <div className="flex items-center gap-3 border-b border-[#8E6F24]/25 pb-4">
                <span
                  aria-hidden="true"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--primary-dark)] text-[var(--primary-gold-bright)] shadow-sm"
                >
                  <MessageCircleHeart className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-heading-section text-xl font-medium leading-tight text-[var(--primary-dark)]">
                    Doa &amp; Ucapan Restu
                  </h3>
                  <p className="mt-0.5 text-xs text-[var(--primary-dark)]/70">
                    Doa Anda sangat berarti bagi kami
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-6">
                <div>
                  <FieldLabel htmlFor="wish-name">Nama Pengirim</FieldLabel>
                  <div className="relative mt-2">
                    <User
                      aria-hidden="true"
                      className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-[#7A5E1A]/55"
                    />
                    <input
                      id="wish-name"
                      type="text"
                      autoComplete="name"
                      required
                      value={wishName}
                      onChange={(e) => {
                        setWishName(e.target.value);
                        if (e.target.value.trim()) setWishNameError("");
                      }}
                      aria-invalid={Boolean(wishNameError)}
                      placeholder="Tulis nama Anda atau instansi"
                      className={`${inputBase} pl-11 ${
                        wishNameError
                          ? "border-[var(--accent-maroon)]"
                          : "border-[#8E6F24]/50"
                      }`}
                    />
                  </div>
                  {wishNameError ? (
                    <p className="mt-2">
                      <FieldError id="wish-name-error" message={wishNameError} />
                    </p>
                  ) : null}
                </div>

                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <FieldLabel htmlFor="wish-message">Untaian Doa &amp; Ucapan</FieldLabel>
                    <span className="shrink-0 text-[11px] tabular-nums text-[var(--primary-dark)]/60">
                      {wishMessage.length}/{WISH_MAX_CHARS}
                    </span>
                  </div>
                  <textarea
                    id="wish-message"
                    required
                    rows={5}
                    maxLength={WISH_MAX_CHARS}
                    value={wishMessage}
                    onChange={(e) => {
                      setWishMessage(e.target.value);
                      if (e.target.value.trim()) setWishMessageError("");
                    }}
                    aria-invalid={Boolean(wishMessageError)}
                    placeholder="Tuliskan doa restu untuk Shaila & Kevin"
                    className={`mt-2 w-full rounded-xl border bg-white px-4 py-3 text-base text-[var(--primary-dark)] placeholder:text-[#6B5C46]/80 transition focus:border-[var(--primary-gold)] focus:outline-none focus:ring-2 focus:ring-[var(--primary-gold)]/45 ${
                      wishMessageError
                        ? "border-[var(--accent-maroon)]"
                        : "border-[#8E6F24]/50"
                    }`}
                  />
                  {wishMessageError ? (
                    <p className="mt-2">
                      <FieldError id="wish-message-error" message={wishMessageError} />
                    </p>
                  ) : null}
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="mt-8 inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[var(--gold-grad-start)] via-[var(--gold-grad-end)] to-[var(--primary-gold)] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--primary-dark)] shadow-lg transition hover:brightness-105 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7A5E1A]"
            >
              <MessageCircleHeart aria-hidden="true" className="h-4 w-4" />
              <span>Kirim Doa</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
