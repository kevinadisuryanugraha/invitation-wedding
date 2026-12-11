// Audit geometri layout: deteksi overlap, overflow, clipping, edge-bleed,
// jarak antar blok terlalu sempit, dan tombol lebih sempit dari teksnya.
// Pemakaian: node scripts/layout-geometry-audit.mjs [distDir]
// Hasil: laporan konsol + _bmad-output/qa/layout-geometry-report.json
import { chromium } from "playwright";
import { createServer } from "node:http";
import { readFile, mkdir, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { join, extname, resolve } from "node:path";

const dist = resolve(process.argv[2] ?? "out");
const reportPath = resolve("_bmad-output/qa/layout-geometry-report.json");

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
await new Promise((r) => server.listen(4176, r));

const DEVICES = [
  ["320x568", 320, 568, 2, true],
  ["360x740", 360, 740, 3, true],
  ["390x844", 390, 844, 3, true],
  ["430x932", 430, 932, 3, true],
  ["480x900", 480, 900, 2, true],
  ["desktop-1280", 1280, 800, 1, false],
];

const COLLECT = (scopeSel) => {
  const scopeEl = document.querySelector(scopeSel);
  const scope = scopeEl ? scopeEl.getBoundingClientRect() : null;
  const inCarousel = (el) => el.closest(".no-scrollbar") !== null;
  const isDeco = (el) =>
    el.closest('[aria-hidden="true"]') !== null ||
    el.closest(".pointer-events-none") !== null ||
    el.closest("svg") !== null;

  const sel = "p,h1,h2,h3,h4,blockquote,figcaption,span,strong,a,button,input,select,textarea,img,label,li,td,th";
  const els = [...document.querySelectorAll(sel)].filter((el) => {
    if (isDeco(el)) return false;
    if (scope) {
      const er = el.getBoundingClientRect();
      if (er.bottom < scope.top - 4 || er.top > scope.bottom + 4 ||
          er.right < scope.left - 4 || er.left > scope.right + 4) return false;
    }
    const cs = getComputedStyle(el);
    if (cs.display === "none" || cs.visibility === "hidden" || +cs.opacity === 0) return false;
    const r = el.getBoundingClientRect();
    if (r.width < 4 || r.height < 4) return false;
    // hanya leaf-ish: elemen dengan teks langsung atau media/form
    const hasOwnText = [...el.childNodes].some(
      (n) => n.nodeType === 3 && n.textContent.trim().length > 0
    );
    return hasOwnText || ["IMG", "INPUT", "SELECT", "TEXTAREA", "BUTTON", "A"].includes(el.tagName);
  });

  const rect = (el) => {
    const r = el.getBoundingClientRect();
    return { x: r.x, y: r.y, w: r.width, h: r.height, right: r.right, bottom: r.bottom };
  };

  const items = els.map((el) => ({
    tag: el.tagName.toLowerCase(),
    id: el.id || "",
    cls: (el.className && typeof el.className === "string" ? el.className : "").slice(0, 60),
    text: (el.tagName === "IMG" ? el.getAttribute("alt") || "" : el.textContent.trim()).slice(0, 40),
    ...rect(el),
    scrollW: el.scrollWidth,
    scrollH: el.scrollHeight,
    cliW: el.clientWidth,
    cliH: el.clientHeight,
    ovX: getComputedStyle(el).overflowX,
    ovY: getComputedStyle(el).overflowY,
    white: getComputedStyle(el).whiteSpace,
    fs: getComputedStyle(el).fontSize,
  }));

  // pasangan ancestor-descendant di-skip lewat peta containment
  const contains = (a, b) => a !== b && (a.contains(b) || b.contains(a));
  const findings = [];

  // 1) Overlap pasangan
  for (let i = 0; i < items.length; i++) {
    for (let j = i + 1; j < items.length; j++) {
      const A = items[i], B = items[j];
      if (contains(els[i], els[j])) continue;
      if (inCarousel(els[i]) && inCarousel(els[j])) continue; // coverflow transform by-design
      const ox = Math.min(A.right, B.right) - Math.max(A.x, B.x);
      const oy = Math.min(A.bottom, B.bottom) - Math.max(A.y, B.y);
      if (ox > 3 && oy > 3) {
        // abaikan teks di dalam link/button induk yang sama (container a>span)
        if (A.tag === "span" && B.tag === "span" && els[i].closest("a") === els[j].closest("a")) continue;
        findings.push({
          type: "overlap",
          a: `${A.tag}.${A.cls} "${A.text}"`,
          b: `${B.tag}.${B.cls} "${B.text}"`,
          ox: Math.round(ox), oy: Math.round(oy),
        });
      }
    }
  }

  // 2) Edge-bleed konten non-dekoratif (keluar viewport kiri/kanan)
  //   Carousel (overflow-x by-design) dikecualikan.
  const vw = document.documentElement.clientWidth;
  for (let k = 0; k < items.length; k++) {
    const it = items[k];
    if (inCarousel(els[k])) continue;
    if (it.x < -1 || it.right > vw + 1) {
      findings.push({
        type: "edge-bleed",
        el: `${it.tag}.${it.cls} "${it.text}"`,
        x: Math.round(it.x), right: Math.round(it.right), vw,
      });
    }
  }

  // 3) Teks terpotong (overflow hidden + konten lebih besar dari box)
  for (const it of items) {
    if ((it.ovX === "hidden" || it.ovY === "hidden") && (it.scrollH - it.cliH > 6 || it.scrollW - it.cliW > 6)) {
      findings.push({
        type: "clipped",
        el: `${it.tag}.${it.cls} "${it.text}"`,
        dW: it.scrollW - it.cliW, dH: it.scrollH - it.cliH,
      });
    }
  }

  // 4) white-space nowrap yang lebih lebar dari viewport (potensi overflow)
  for (const it of items) {
    if (it.white === "nowrap" && it.scrollW > vw + 2) {
      findings.push({ type: "nowrap-overflow", el: `${it.tag}.${it.cls} "${it.text}"`, w: it.scrollW, vw });
    }
  }

  // 5) Horizontal scroll halaman
  const pageOverflow = document.documentElement.scrollWidth - vw;

  // 6) Elemen ketempol: blok teks vertikal berjarak < 2px dengan saudara sejenis (terlalu dempet)
  const blocks = items.filter((it) => ["P", "H1", "H2", "H3", "H4", "BLOCKQUOTE", "FIGCAPTION"].includes(it.tag));
  for (let i = 0; i < blocks.length; i++) {
    for (let j = i + 1; j < blocks.length; j++) {
      const A = blocks[i], B = blocks[j];
      if (contains(els.find((e) => e.textContent.trim() === A.text && e.tagName.toLowerCase() === A.tag), els.find((e) => e.textContent.trim() === B.text && e.tagName.toLowerCase() === B.tag))) continue;
      const sameCol = A.x < B.right && B.x < A.right;
      const gap = A.y < B.y ? B.y - A.bottom : A.y - B.bottom;
      if (sameCol && gap > -2 && gap < 2 && Math.abs(A.y - B.y) > 8) {
        findings.push({ type: "cramped", a: `${A.tag} "${A.text}"`, b: `${B.tag} "${B.text}"`, gap: Math.round(gap) });
      }
    }
  }

  // 7) Tombol: konten lebih lebar dari tombol (teks terpotong/tergencet)
  for (const it of items) {
    if (it.tag === "button" || it.tag === "a") {
      if (it.scrollW - it.cliW > 2) {
        findings.push({ type: "btn-squeezed", el: `${it.tag} "${it.text}"`, dW: it.scrollW - it.cliW });
      }
      if (it.tag === "button" && it.cliW < 44) {
        findings.push({ type: "btn-tiny", el: `${it.tag} "${it.text}"`, w: Math.round(it.cliW) });
      }
    }
  }

  return { pageOverflow, findings };
};

const SECTIONS = [
  ["hero", "#hero"], ["countdown", "#countdown"], ["ayat", "#ayat"],
  ["events", "section:has(#akad)"], ["profil", "#profil"], ["surat", "#surat"], ["peta", "#peta"],
  ["rsvp", "#hadir"], ["amplop", "#amplop"], ["lokasi", "#lokasi"], ["penutup", "#penutup"],
];

const report = {};
const browser = await chromium.launch();

for (const [name, width, height, dpr, mobile] of DEVICES) {
  const ctx = await browser.newContext({
    viewport: { width, height }, deviceScaleFactor: dpr,
    isMobile: mobile, hasTouch: mobile,
  });
  const page = await ctx.newPage();
  // Audit geometri = layout statis: matikan Lenis + ScrollTrigger via saklar
  // debug bawaan aplikasi agar GSAP reveal tidak tertangkap di tengah tween.
  await page.goto("http://127.0.0.1:4176/?notriggers=1&nolenis=1", { waitUntil: "networkidle" });
  await page.getByRole("button", { name: /buka undangan/i }).click();
  await page.waitForTimeout(1500);

  report[name] = {};
  // splash fit check (viewport, sebelum dibuka) dilakukan terpisah di bawah

  for (const [label, target] of SECTIONS) {
    const loc = page.locator(target).first();
    await loc.scrollIntoViewIfNeeded();
    await page.waitForTimeout(120);
    const res = await page.evaluate(COLLECT, target);
    report[name][label] = res;
  }
  await ctx.close();
}

// Splash: ukur fit kartu pada tiap lebar (belum dibuka)
for (const [name, width, height, dpr, mobile] of DEVICES) {
  const ctx = await browser.newContext({
    viewport: { width, height }, deviceScaleFactor: dpr, isMobile: mobile, hasTouch: mobile,
  });
  const page = await ctx.newPage();
  await page.goto("http://127.0.0.1:4176/?notriggers=1&nolenis=1", { waitUntil: "networkidle" });
  await page.waitForTimeout(600);
  const fit = await page.evaluate(() => {
    const card = document.querySelector("#splash-gate .relative.z-10");
    if (!card) return { missing: true };
    const r = card.getBoundingClientRect();
    const btn = card.querySelector("button");
    const br = btn?.getBoundingClientRect();
    return {
      missing: false,
      cardTop: Math.round(r.top), cardBottom: Math.round(r.bottom),
      vh: window.innerHeight,
      btnBottom: br ? Math.round(br.bottom) : null,
      clippedBottom: r.bottom > window.innerHeight + 1,
      btnVisible: br ? br.bottom <= window.innerHeight : null,
    };
  });
  report[name].splash = fit;
  await ctx.close();
}

await browser.close();
server.close();
await mkdir("_bmad-output/qa", { recursive: true });
await writeFile(reportPath, JSON.stringify(report, null, 1));

// Ringkasan konsol
let total = 0;
for (const [dev, sections] of Object.entries(report)) {
  for (const [sec, res] of Object.entries(sections)) {
    if (res.splash) {
      const s = res.splash;
      if (s.missing) console.log(`[${dev}] splash: kartu TIDAK DITEMUKAN`);
      else if (s.clippedBottom || s.btnVisible === false)
        console.log(`[${dev}] splash TERPOTONG: cardBottom=${s.cardBottom}/${s.vh} btnVisible=${s.btnVisible}`);
    }
    const f = res.findings ?? [];
    if (f.length || (res.pageOverflow ?? 0) > 0) {
      console.log(`[${dev}] ${sec}: overflow=${res.pageOverflow}px findings=${f.length}`);
      for (const x of f.slice(0, 12)) console.log("   ", JSON.stringify(x));
    }
    total += f.length + ((res.pageOverflow ?? 0) > 0 ? 1 : 0);
  }
}
console.log(`\nTOTAL temuan: ${total}`);
console.log("laporan ->", reportPath);
