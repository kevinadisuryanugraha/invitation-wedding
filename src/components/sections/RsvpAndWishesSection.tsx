"use client";

import { useState } from "react";
import { AlertCircle, Check, MessageCircleHeart, Send, Users } from "lucide-react";
import { WEDDING_CONFIG } from "@/config/wedding";
import { buildRsvpWhatsAppUrl, buildWishWhatsAppUrl } from "@/lib/whatsapp";
import { BatikParangDivider } from "@/components/ui/JavaneseOrnaments";

export default function RsvpAndWishesSection() {
  const [rsvpName, setRsvpName] = useState("");
  const [attendance, setAttendance] = useState<"hadir" | "tidak_hadir">("hadir");
  const [guestCount, setGuestCount] = useState<number>(2);
  const [rsvpError, setRsvpError] = useState("");

  const [wishName, setWishName] = useState("");
  const [wishMessage, setWishMessage] = useState("");
  const [wishError, setWishError] = useState("");

  const handleRsvpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rsvpName.trim()) {
      setRsvpError("Mohon isi nama lengkap Anda terlebih dahulu.");
      return;
    }
    setRsvpError("");
    const url = buildRsvpWhatsAppUrl({
      name: rsvpName,
      attendance,
      guestCount,
    });
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleWishSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!wishName.trim() || !wishMessage.trim()) {
      setWishError("Mohon isi nama pengirim beserta doa dan ucapan Anda.");
      return;
    }
    setWishError("");
    const url = buildWishWhatsAppUrl({
      name: wishName,
      message: wishMessage,
    });
    window.open(url, "_blank", "noopener,noreferrer");
  };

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
            className="flex flex-col justify-between rounded-3xl border border-[#8E6F24]/40 bg-[var(--white-soft)] p-6 shadow-xl sm:p-8"
          >
            <div>
              <div className="flex items-center gap-2.5 text-[var(--accent-maroon)]">
                <Users aria-hidden="true" className="h-5 w-5" />
                <h3 className="font-heading-section text-2xl font-medium text-[var(--primary-dark)]">
                  Konfirmasi Kehadiran
                </h3>
              </div>

              <div className="mt-6 space-y-5">
                <div>
                  <label
                    htmlFor="rsvp-name"
                    className="block text-xs font-semibold uppercase tracking-[0.16em] text-[var(--primary-dark)]/90"
                  >
                    Nama Tamu / Keluarga *
                  </label>
                  <input
                    id="rsvp-name"
                    type="text"
                    required
                    value={rsvpName}
                    onChange={(e) => setRsvpName(e.target.value)}
                    placeholder="Tulis nama lengkap Anda"
                    className="mt-2 w-full min-h-[48px] rounded-xl border border-[#8E6F24]/50 bg-white px-4 py-3 text-base text-[var(--primary-dark)] placeholder:text-[#6B5C46] focus:border-[#7A5E1A] focus:outline-none focus:ring-2 focus:ring-[var(--primary-gold)]/50"
                  />
                </div>

                <div>
                  <span className="block text-xs font-semibold uppercase tracking-[0.16em] text-[var(--primary-dark)]/90">
                    Status Kehadiran *
                  </span>
                  <div className="mt-2 grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setAttendance("hadir")}
                      aria-pressed={attendance === "hadir"}
                      className={`flex min-h-[48px] items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7A5E1A] ${
                        attendance === "hadir"
                          ? "border-[var(--primary-dark)] bg-[var(--primary-dark)] text-[var(--primary-gold-bright)] shadow"
                          : "border-[#8E6F24]/45 bg-white text-[var(--primary-dark)] hover:bg-[var(--accent-cream)]/60"
                      }`}
                    >
                      {attendance === "hadir" && (
                        <Check aria-hidden="true" className="h-4 w-4" />
                      )}
                      <span>InsyaAllah Hadir</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setAttendance("tidak_hadir")}
                      aria-pressed={attendance === "tidak_hadir"}
                      className={`flex min-h-[48px] items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-maroon)] ${
                        attendance === "tidak_hadir"
                          ? "border-[var(--accent-maroon)] bg-[var(--accent-maroon)] text-white shadow"
                          : "border-[#8E6F24]/45 bg-white text-[var(--primary-dark)] hover:bg-[var(--accent-cream)]/60"
                      }`}
                    >
                      {attendance === "tidak_hadir" && (
                        <Check aria-hidden="true" className="h-4 w-4" />
                      )}
                      <span>Berhalangan Hadir</span>
                    </button>
                  </div>
                </div>

                {attendance === "hadir" && (
                  <div>
                    <label
                      htmlFor="rsvp-guests"
                      className="block text-xs font-semibold uppercase tracking-[0.16em] text-[var(--primary-dark)]/90"
                    >
                      Jumlah Tamu
                    </label>
                    <select
                      id="rsvp-guests"
                      value={guestCount}
                      onChange={(e) => setGuestCount(Number(e.target.value))}
                      className="mt-2 w-full min-h-[48px] rounded-xl border border-[#8E6F24]/50 bg-white px-4 py-3 text-base text-[var(--primary-dark)] focus:border-[#7A5E1A] focus:outline-none focus:ring-2 focus:ring-[var(--primary-gold)]/50"
                    >
                      {[1, 2, 3, 4, 5].map((num) => (
                        <option key={num} value={num}>
                          {num} Orang
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                {rsvpError && (
                  <p
                    role="alert"
                    className="flex items-center gap-2 text-sm font-medium text-[var(--accent-maroon)]"
                  >
                    <AlertCircle aria-hidden="true" className="h-4 w-4 shrink-0" />
                    <span>{rsvpError}</span>
                  </p>
                )}
              </div>
            </div>

            <button
              type="submit"
              className="mt-7 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[var(--primary-dark)] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--primary-gold-bright)] shadow-lg transition hover:bg-[var(--surface-elevated)] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7A5E1A]"
            >
              <Send aria-hidden="true" className="h-4 w-4" />
              <span>Kirim RSVP via WhatsApp</span>
            </button>
          </form>

          <form
            onSubmit={handleWishSubmit}
            noValidate
            data-animate-wing="right"
            className="flex flex-col justify-between rounded-3xl border border-[#8E6F24]/40 bg-[var(--white-soft)] p-6 shadow-xl sm:p-8"
          >
            <div>
              <div className="flex items-center gap-2.5 text-[var(--accent-maroon)]">
                <MessageCircleHeart aria-hidden="true" className="h-5 w-5" />
                <h3 className="font-heading-section text-2xl font-medium text-[var(--primary-dark)]">
                  Doa &amp; Ucapan Restu
                </h3>
              </div>

              <div className="mt-6 space-y-5">
                <div>
                  <label
                    htmlFor="wish-name"
                    className="block text-xs font-semibold uppercase tracking-[0.16em] text-[var(--primary-dark)]/90"
                  >
                    Nama Pengirim *
                  </label>
                  <input
                    id="wish-name"
                    type="text"
                    required
                    value={wishName}
                    onChange={(e) => setWishName(e.target.value)}
                    placeholder="Tulis nama Anda atau instansi"
                    className="mt-2 w-full min-h-[48px] rounded-xl border border-[#8E6F24]/50 bg-white px-4 py-3 text-base text-[var(--primary-dark)] placeholder:text-[#6B5C46] focus:border-[#7A5E1A] focus:outline-none focus:ring-2 focus:ring-[var(--primary-gold)]/50"
                  />
                </div>

                <div>
                  <label
                    htmlFor="wish-message"
                    className="block text-xs font-semibold uppercase tracking-[0.16em] text-[var(--primary-dark)]/90"
                  >
                    Untaian Doa &amp; Ucapan *
                  </label>
                  <textarea
                    id="wish-message"
                    required
                    rows={4}
                    value={wishMessage}
                    onChange={(e) => setWishMessage(e.target.value)}
                    placeholder="Tuliskan doa restu untuk Shaila & Kevin"
                    className="mt-2 w-full rounded-xl border border-[#8E6F24]/50 bg-white px-4 py-3 text-base text-[var(--primary-dark)] placeholder:text-[#6B5C46] focus:border-[#7A5E1A] focus:outline-none focus:ring-2 focus:ring-[var(--primary-gold)]/50"
                  />
                </div>

                {wishError && (
                  <p
                    role="alert"
                    className="flex items-center gap-2 text-sm font-medium text-[var(--accent-maroon)]"
                  >
                    <AlertCircle aria-hidden="true" className="h-4 w-4 shrink-0" />
                    <span>{wishError}</span>
                  </p>
                )}
              </div>
            </div>

            <button
              type="submit"
              className="mt-7 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[var(--gold-grad-start)] to-[var(--gold-grad-end)] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--primary-dark)] shadow-lg transition hover:brightness-105 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7A5E1A]"
            >
              <MessageCircleHeart aria-hidden="true" className="h-4 w-4" />
              <span>Kirim Doa ke WhatsApp</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
