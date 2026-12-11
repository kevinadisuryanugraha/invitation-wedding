import { WEDDING_CONFIG } from "@/config/wedding";

export interface RsvpPayload {
  name: string;
  attendance: "hadir" | "tidak_hadir";
  guestCount: number;
}

export interface WishPayload {
  name: string;
  message: string;
}

function buildWhatsAppLink(text: string): string {
  const encoded = encodeURIComponent(text);
  return `https://wa.me/${WEDDING_CONFIG.whatsapp.e164Number}?text=${encoded}`;
}

export function buildRsvpWhatsAppUrl(payload: RsvpPayload): string {
  const cleanName = payload.name.trim();
  const count = Math.max(1, Math.min(10, Math.floor(payload.guestCount || 1)));

  const message =
    payload.attendance === "hadir"
      ? `Assalamualaikum, saya ${cleanName} akan hadir pada pernikahan Shaila & Kevin dengan ${count} tamu. Terima kasih.`
      : `Assalamualaikum, saya ${cleanName} mohon maaf tidak hadir pada pernikahan Shaila & Kevin. Terima kasih.`;

  return buildWhatsAppLink(message);
}

export function buildWishWhatsAppUrl(payload: WishPayload): string {
  const cleanName = payload.name.trim();
  const cleanMessage = payload.message.trim();

  const text = `Assalamualaikum, saya ${cleanName} ingin menyampaikan: ${cleanMessage}. Semoga menjadi keluarga sakinah, mawaddah, warahmah.`;

  return buildWhatsAppLink(text);
}
