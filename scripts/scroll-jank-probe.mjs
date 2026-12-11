// Probe jank scroll: ukur rasio frame lambat saat melewati section acara,
// dengan emulasi CPU 4x (kelas HP menengah) + viewport Pixel 7.
// Jalankan: node scripts/scroll-jank-probe.mjs
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { join, extname } from "node:path";
import { chromium, devices } from "@playwright/test";

const OUT_DIR = join(process.cwd(), "out");
const PORT = 4325;
const MIME = {
  ".html": "text/html",
  ".js": "text/javascript",
  ".css": "text/css",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
  ".mp3": "audio/mpeg",
  ".svg": "image/svg+xml",
};

const server = createServer(async (req, res) => {
  let file = join(OUT_DIR, (req.url === "/" ? "index.html" : req.url.split("?")[0]) || "index.html");
  try {
    await stat(file);
    if ((await stat(file)).isDirectory()) file = join(OUT_DIR, "index.html");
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
const context = await browser.newContext({
  ...devices["Pixel 7"],
  reducedMotion: process.env.REDUCED === "1" ? "reduce" : "no-preference",
});
const page = await context.newPage();
await page.goto(`http://localhost:${PORT}/${process.env.PARAM ?? ""}`, { waitUntil: "networkidle" });

const cdp = await context.newCDPSession(page);
await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });

// Simulasikan spesifikasi HP menengah agar detectPerformanceTier() jatuh ke
// tier "mid" — headless Chrome otherwise memakai CPU host (tier "high").
if (process.env.HIGH_TIER !== "1") {
  await cdp.send("Page.addScriptToEvaluateOnNewDocument", {
    source: `
      Object.defineProperty(navigator, "hardwareConcurrency", { get: () => 4 });
      Object.defineProperty(navigator, "deviceMemory", { get: () => 4 });
    `,
  });
  await page.reload({ waitUntil: "networkidle" });
}

if (process.env.NO_IDLE_ANIM === "1") {
  await page.addStyleTag({
    content: ".animate-character-idle, .animate-petal-fall { animation: none !important; }",
  });
}

await page.getByRole("button", { name: "Buka Undangan" }).click();
await page.waitForTimeout(2500);

// Turun ke section #akad lalu scroll bolak-balik di area section acara.
await page.evaluate(() => {
  document.getElementById("akad")?.scrollIntoView({ block: "center" });
});
await page.waitForTimeout(800);

if (process.env.IDLE_ONLY === "1") {
  const idleResult = await page.evaluate(async () => {
    const stats = { total: 0, slow: 0, worst: 0 };
    let last = performance.now();
    const t0 = performance.now();
    function tick(now) {
      const delta = now - last;
      last = now;
      stats.total += 1;
      if (delta > 32) stats.slow += 1;
      if (delta > stats.worst) stats.worst = Math.round(delta);
      if (performance.now() - t0 < 4000) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
    await new Promise((r) => setTimeout(r, 4200));
    return stats;
  });
  console.log(JSON.stringify({
    mode: "idle",
    cpuThrottle: "4x",
    tier: process.env.REDUCED === "1" ? "reduced" : process.env.HIGH_TIER === "1" ? "high" : "mid",
    noIdleAnim: process.env.NO_IDLE_ANIM === "1",
    ...idleResult,
  }, null, 2));
  await browser.close();
  server.close();
  process.exit(0);
}

const result = await page.evaluate(
  async ({ wheel: optsWheel }) => {
  const opts = { wheel: optsWheel };
  const longFrames = { total: 0, slow: 0, worst: 0 };
  let last = performance.now();
  let running = true;

  function tick(now) {
    const delta = now - last;
    last = now;
    longFrames.total += 1;
    if (delta > 32) longFrames.slow += 1;
    if (delta > longFrames.worst) longFrames.worst = Math.round(delta);
    if (running) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);

  const section = document.querySelector("section.stage-perspective");
  if (!section) throw new Error("section acara tidak ditemukan");
  const startY = section.getBoundingClientRect().top + window.scrollY;
  const height = section.getBoundingClientRect().height;
  const durationMs = 8000;
  const start = performance.now();
  const useWheel = opts.wheel;
  const scrollToTarget = (targetY) => {
    if (useWheel) {
      window.dispatchEvent(
        new WheelEvent("wheel", { deltaY: targetY - window.scrollY, cancelable: true })
      );
    } else {
      window.scrollTo(0, targetY);
    }
  };

  await new Promise((resolve) => {
    function stepScroll() {
      const t = (performance.now() - start) / durationMs;
      if (t >= 1) {
        running = false;
        resolve();
        return;
      }
      // Turun-naik lewat section dua kali, kecepatan scroll realistis.
      const phase = t < 0.5 ? t * 2 : (1 - t) * 2;
      scrollToTarget(startY + phase * height);
      requestAnimationFrame(stepScroll);
    }
    requestAnimationFrame(stepScroll);
  });

  return {
    ...longFrames,
    slowRatio: longFrames.total ? Math.round((longFrames.slow / longFrames.total) * 100) : 0,
  };
  },
  { wheel: process.env.SCROLL_MODE === "wheel" }
);

console.log(JSON.stringify({
  cpuThrottle: "4x",
  device: "Pixel 7 (emulasi, CPU 4 core)",
  tier: process.env.REDUCED === "1" ? "reduced" : process.env.HIGH_TIER === "1" ? "high" : "mid",
  scrollMode: process.env.SCROLL_MODE === "wheel" ? "wheel(Lenis)" : "scrollTo(native)",
  ...result,
}, null, 2));

await browser.close();
server.close();
process.exit(0);
