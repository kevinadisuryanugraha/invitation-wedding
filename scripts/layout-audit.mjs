// Audit visual layout: screenshot tiap section pada beberapa lebar layar.
// Pemakaian: node scripts/layout-audit.mjs [distDir] [outDir]
// Hasil: PNG per (lebar × section) di _bmad-output/qa/layout-audit/
import { chromium } from "playwright";
import { createServer } from "node:http";
import { readFile, mkdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import { join, extname, resolve } from "node:path";

const dist = resolve(process.argv[2] ?? "out");
const outDir = resolve(process.argv[3] ?? "_bmad-output/qa/layout-audit");

const MIME = {
  ".html": "text/html",
  ".js": "text/javascript",
  ".css": "text/css",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
  ".mp3": "audio/mpeg",
  ".ico": "image/x-icon",
  ".txt": "text/plain",
  ".json": "application/json",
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
  } catch {
    res.writeHead(404);
    res.end("not found");
  }
});
await new Promise((r) => server.listen(4175, r));

const SECTIONS = [
  ["splash", "page"],
  ["hero", "#hero"],
  ["countdown", "#countdown"],
  ["ayat", "#ayat"],
  ["events", "section:has(#akad)"],
  ["profil", "#profil"],
  ["surat", "#surat"],
  ["peta", "#peta"],
  ["rsvp", "#hadir"],
  ["amplop", "#amplop"],
  ["lokasi", "#lokasi"],
  ["penutup", "#penutup"],
];

const DEVICES = [
  ["320x568", 320, 568, 2],
  ["360x740", 360, 740, 3],
  ["390x844", 390, 844, 3],
  ["430x932", 430, 932, 3],
  ["desktop-1280", 1280, 800, 1],
];

await mkdir(outDir, { recursive: true });
const browser = await chromium.launch();

for (const [name, width, height, dpr] of DEVICES) {
  const ctx = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: dpr,
    isMobile: width < 800,
    hasTouch: width < 800,
  });
  const page = await ctx.newPage();
  await page.goto("http://127.0.0.1:4175/", { waitUntil: "networkidle" });
  await page.evaluate(() => {
    document.documentElement.style.scrollBehavior = "auto";
  });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.getByRole("button", { name: /buka undangan/i }).click();
  await page.waitForTimeout(1600);

  for (const [label, target] of SECTIONS) {
    if (label === "splash") continue; // splash hanya sebelum dibuka
    try {
      const el = page.locator(target).first();
      await el.scrollIntoViewIfNeeded();
      await page.waitForTimeout(500);
      const path = join(outDir, `${name}-${label}.png`);
      await el.screenshot({ path, animations: "disabled" });
      console.log("ok", `${name}-${label}`);
    } catch (e) {
      console.log("FAIL", `${name}-${label}`, String(e).slice(0, 120));
    }
  }
  await ctx.close();
}

// Splash khusus: viewport penuh per lebar (belum dibuka)
for (const [name, width, height, dpr] of DEVICES) {
  const ctx = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: dpr,
    isMobile: width < 800,
    hasTouch: width < 800,
  });
  const page = await ctx.newPage();
  await page.goto("http://127.0.0.1:4175/", { waitUntil: "networkidle" });
  await page.waitForTimeout(800);
  const path = join(outDir, `${name}-splash.png`);
  await page.screenshot({ path });
  console.log("ok", `${name}-splash`);
  await ctx.close();
}

await browser.close();
server.close();
console.log("selesai ->", outDir);
