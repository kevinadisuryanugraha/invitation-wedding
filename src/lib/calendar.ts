import { WEDDING_CONFIG } from "@/config/wedding";

export function buildGoogleCalendarUrl(): string {
  const title = `Pernikahan ${WEDDING_CONFIG.couple.displayOrder}`;
  const details = `Akad Nikah (${WEDDING_CONFIG.events.akad.time}) di ${WEDDING_CONFIG.events.akad.venueName}. Resepsi (${WEDDING_CONFIG.events.resepsi.time}) di ${WEDDING_CONFIG.events.resepsi.address}.`;
  const location = `${WEDDING_CONFIG.events.akad.venueName}, ${WEDDING_CONFIG.events.akad.address}`;
  // 26 Dec 2026 08:00-15:00 WIB => 01:00-08:00 UTC
  const dates = "20261226T010000Z/20261226T080000Z";

  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: title,
    dates,
    details,
    location,
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function downloadIcsCalendar(): void {
  if (typeof window === "undefined") return;

  const icsLines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Shaila Kevin Wedding//ID",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    "UID:shaila-kevin-20261226@invitation",
    "DTSTAMP:20261204T000000Z",
    "DTSTART:20261226T010000Z",
    "DTEND:20261226T080000Z",
    `SUMMARY:Pernikahan ${WEDDING_CONFIG.couple.displayOrder}`,
    `LOCATION:${WEDDING_CONFIG.events.akad.venueName} - ${WEDDING_CONFIG.events.akad.address}`,
    `DESCRIPTION:Akad Nikah (${WEDDING_CONFIG.events.akad.time}) & Resepsi (${WEDDING_CONFIG.events.resepsi.time}) di ${WEDDING_CONFIG.events.resepsi.address}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ];

  const blob = new Blob([icsLines.join("\r\n")], {
    type: "text/calendar;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "Pernikahan-Shaila-Kevin-26Des2026.ics";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
