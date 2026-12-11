// Audit tap target & ukuran font untuk scope mobile-only (Revisi R1).
// Laporan sekali-jalan terhadap hasil static export di out/.
// Jalankan: node scripts/audit-tap-targets.mjs
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { join, extname } from "node:path";
import { chromium } from "@playwright/test";

const OUT_DIR = join(process.cwd(), "out");
const PORT = 4321;
const MIME = {
  ".html": "text/html",
  ".js": "text/javascript",
  ".css": "text/css",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
  ".mp3": "audio/mpeg",
  ".txt": "text/plain",
  ".json": "application/json",
  ".svg": "image/svg+xml",
};

const server = createServer(async (req, res) => {
  let file = join(OUT_DIR, req.url === "/" ? "index.html" : req.url.split("?")[0]);
  try {
    await stat(file);
  } catch {
    file = join(OUT_DIR, "index.html");
  }
  try {
    const body = await readFile(file);
    res.writeHead(200, { "content-type": MIME[extname(file)] ?? "application/octet-stream" });
    res.end(body);
  } catch {
    res.writeHead(404);
    res.end("not found");
  }
});

await new Promise((r) => server.listen(PORT, r));

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 360, height: 800 } });
await page.goto(`http://localhost:${PORT}/`, { waitUntil: "networkidle" });

async function audit(label) {
  const report = await page.evaluate(() => {
    const interactive = document.querySelectorAll(
      "button, a[href], input, textarea, [role='button']"
    );
    const offenders = [];
    let checked = 0;
    for (const el of interactive) {
      const style = getComputedStyle(el);
      if (style.visibility === "hidden" || style.display === "none") continue;
      const box = el.getBoundingClientRect();
      if (box.width === 0 && box.height === 0) continue;
      checked += 1;
      const minSide = Math.min(box.width, box.height);
      if (minSide < 44) {
        offenders.push({
          tag: el.tagName.toLowerCase(),
          label: (el.textContent ?? el.getAttribute("aria-label") ?? "").trim().slice(0, 40),
          w: Math.round(box.width),
          h: Math.round(box.height),
        });
      }
    }
    const smallFonts = [];
    for (const el of document.querySelectorAll("input, textarea")) {
      const size = parseFloat(getComputedStyle(el).fontSize);
      if (size < 16) {
        smallFonts.push({ tag: el.tagName.toLowerCase(), size });
      }
    }
    return { label: window.__auditLabel, checked, offenders, smallFonts };
  });
  report.label = label;
  return report;
}

const results = [];
results.push(await audit("splash-gate"));
await page.getByRole("button", { name: "Buka Undangan" }).click();
await page.waitForTimeout(3000);
// Scroll bertahap sampai dasar halaman agar semua section ter-mount,
// lalu kembali ke atas sebelum audit.
await page.evaluate(async () => {
  const step = 600;
  for (let y = 0; y < document.body.scrollHeight; y += step) {
    window.scrollTo(0, y);
    await new Promise((r) => setTimeout(r, 150));
  }
  window.scrollTo(0, document.body.scrollHeight);
  await new Promise((r) => setTimeout(r, 400));
  window.scrollTo(0, 0);
  await new Promise((r) => setTimeout(r, 400));
});
results.push(await audit("setelah-buka-full-scroll"));

console.log(JSON.stringify(results, null, 2));

await browser.close();
server.close();
process.exit(0);
