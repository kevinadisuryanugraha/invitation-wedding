// Probe detail tipografi mobile: wrap tak terduga, label kecil yang muat
// pas/over, tinggi tombol berpasangan, posisi & baris teks kunci.
// Pemakaian: node scripts/typography-probe.mjs [distDir]
import { chromium } from "playwright";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { join, extname, resolve } from "node:path";

const dist = resolve(process.argv[2] ?? "out");
const MIME = {
  ".html": "text/html", ".js": "text/javascript", ".css": "text/css",
  ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg",
  ".webp": "image/webp", ".mp3": "audio/mpeg", ".ico": "image/x-icon",
  ".txt": "text/plain", ".json": "application/json",
};
const server = createServer(async (req, res) => {
  try {
    let p = decodeURIComponent(new URL(req.url, "http://x").pathname);
    if (p === "/") p = "/index.html";
    let file = join(dist, p);
    if (!existsSync(file) || extname(file) === "") file = join(file, "index.html");
    const data = await readFile(file);
    res.writeHead(200, { "content-type": MIME[extname(file)] ?? "application/octet-stream" });
    res.end(data);
  } catch { res.writeHead(404); res.end(); }
});
await new Promise((r) => server.listen(4177, r));

const WIDTHS = [320, 360, 390, 430];
const browser = await chromium.launch();

const PROBE = () => {
  const lines = (el) => {
    const cs = getComputedStyle(el);
    const lh = parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) * 1.5;
    return Math.max(1, Math.round(el.getBoundingClientRect().height / lh));
  };
  const out = {};
  const q = (s) => document.querySelector(s);
  const info = (s) => {
    const el = typeof s === "string" ? q(s) : s;
    if (!el) return null;
    const r = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    return {
      text: el.textContent.trim().slice(0, 34),
      w: Math.round(r.width), h: Math.round(r.height),
      lines: lines(el), fs: cs.fontSize,
      x: Math.round(r.x), right: Math.round(r.right),
    };
  };

  out.heroTitle = info("[data-hero-title]");
  out.heroFull = info("section#hero p.font-heading-section");
  out.heroDateRow = info('section#hero [data-hero-actions] > div:first-child');
  out.cdLabels = [...document.querySelectorAll("#countdown span.block.uppercase")].map(info);
  out.cdDigits = [...document.querySelectorAll("#countdown [data-countdown-box] span:first-child")].map(info);
  out.eventBadges = [...document.querySelectorAll('section:has(#akad) article span.inline-block')].map(info);
  out.eventH3 = [...document.querySelectorAll("article h3.font-display-couple")].map(info);
  out.duaLabel = info('p.uppercase.tracking-\\[0\\.24em\\]');
  out.duaH3 = info('h3.font-heading-section.text-2xl');
  out.btnCalendar = [...document.querySelectorAll('section:has(#akad) a[aria-label], section:has(#akad) button, section:has(#akad) a[href*="calendar"], section:has(#akad) a[href*="google"]')].filter(e => e.textContent.trim()).map(info);
  out.galeriBtns = [...document.querySelectorAll('#galeri button')].filter(e => !e.textContent.trim()).map((el) => {
    const r = el.getBoundingClientRect();
    return { cls: el.className.slice(0, 50), w: Math.round(r.width), h: Math.round(r.height), x: Math.round(r.x), disabled: el.disabled };
  });
  out.babakDots = [...document.querySelectorAll('#galeri button.min-h-\\[44px\\]')].map(info);
  out.slideTitle = info('#galeri figure figcaption h3');
  out.brideName = info('#profil h3');
  out.rsvpToggleBtns = [...document.querySelectorAll('#hadir button[aria-pressed]')].map((el) => {
    const i = info(el);
    const span = el.querySelector("span");
    return { ...i, spanLines: span ? lines(span) : null, spanText: span?.textContent };
  });
  out.rsvpSubmit = info('#hadir button[type="submit"]');
  out.acctNumber = info('#amplop p.font-mono');
  out.acctCopyBtn = info('#amplop button.w-full');
  out.amplopToggle = info('#amplop button[aria-expanded]');
  out.lokasiH3 = [...document.querySelectorAll('#lokasi h3')].map(info);
  out.lokasiBtns = [...document.querySelectorAll('#lokasi a')].filter(e => e.textContent.trim()).map(info);
  out.footDate = info('#penutup p.mt-10');
  out.footShare = info('#penutup button');
  out.ayatAr = info('#ayat p[lang="ar"]');
  out.footH2 = info('#penutup h2');
  // tombol aktif bawah-tengah vs FAB
  const fab = q('button[aria-label*="musik"]');
  out.fab = fab ? info(fab) : null;
  return out;
};

for (const w of WIDTHS) {
  const ctx = await browser.newContext({ viewport: { width: w, height: 800 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  const page = await ctx.newPage();
  await page.goto("http://127.0.0.1:4177/?notriggers=1&nolenis=1", { waitUntil: "networkidle" });
  await page.getByRole("button", { name: /buka undangan/i }).click();
  await page.waitForTimeout(1200);
  const res = {};
  for (const [label, sel] of [["hero", "#hero"], ["countdown", "#countdown"], ["events", "section:has(#akad)"], ["galeri", "#galeri"], ["profil", "#profil"], ["rsvp", "#hadir"], ["amplop", "#amplop"], ["lokasi", "#lokasi"], ["penutup", "#penutup"], ["ayat", "#ayat"]]) {
    await page.locator(sel).first().scrollIntoViewIfNeeded();
    await page.waitForTimeout(80);
    Object.assign(res, await page.evaluate(PROBE));
  }
  console.log(`\n===== ${w}px =====`);
  console.log(JSON.stringify(res, (k, v) => (v === undefined ? null : v), 1));
  await ctx.close();
}
await browser.close();
server.close();
