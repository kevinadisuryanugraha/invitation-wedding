// CPU profile saat scroll melewati section acara (emulasi Pixel 7 + throttle 4x).
// Jalankan: node scripts/cpu-profile-scroll.mjs
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { join, extname } from "node:path";
import { chromium, devices } from "@playwright/test";

const OUT_DIR = join(process.cwd(), "out");
const PORT = 4326;
const MIME = {
  ".html": "text/html", ".js": "text/javascript", ".css": "text/css",
  ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp",
  ".mp3": "audio/mpeg", ".svg": "image/svg+xml",
};
const server = createServer(async (req, res) => {
  let file = join(OUT_DIR, req.url === "/" ? "index.html" : req.url.split("?")[0]);
  try { await stat(file); } catch { file = join(OUT_DIR, "index.html"); }
  try {
    const body = await readFile(file);
    res.writeHead(200, { "content-type": MIME[extname(file)] ?? "application/octet-stream" });
    res.end(body);
  } catch { res.writeHead(404); res.end(); }
});
await new Promise((r) => server.listen(PORT, r));

const browser = await chromium.launch();
const context = await browser.newContext({ ...devices["Pixel 7"] });
const page = await context.newPage();
await page.goto(`http://localhost:${PORT}/`, { waitUntil: "networkidle" });

const cdp = await context.newCDPSession(page);
await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
await cdp.send("Page.addScriptToEvaluateOnNewDocument", {
  source: `Object.defineProperty(navigator,"hardwareConcurrency",{get:()=>4});Object.defineProperty(navigator,"deviceMemory",{get:()=>4});`,
});
await page.reload({ waitUntil: "networkidle" });

await page.getByRole("button", { name: "Buka Undangan" }).click();
await page.waitForTimeout(2500);
await page.evaluate(() => document.getElementById("akad")?.scrollIntoView({ block: "center" }));
await page.waitForTimeout(800);

await cdp.send("Profiler.enable");
await cdp.send("Profiler.setSamplingInterval", { interval: 200 });
await cdp.send("Profiler.start");

await page.evaluate(async () => {
  const section = document.querySelector("section.stage-perspective");
  if (!section) throw new Error("no section");
  const startY = section.getBoundingClientRect().top + window.scrollY;
  const height = section.getBoundingClientRect().height;
  const durationMs = 5000;
  const start = performance.now();
  await new Promise((resolve) => {
    (function stepScroll() {
      const t = (performance.now() - start) / durationMs;
      if (t >= 1) { resolve(); return; }
      const phase = t < 0.5 ? t * 2 : (1 - t) * 2;
      window.scrollTo(0, startY + phase * height);
      requestAnimationFrame(stepScroll);
    })();
  });
});

const { profile } = await cdp.send("Profiler.stop");

// Agregasi self-time per node URL:functionName.
const nodesById = new Map(profile.nodes.map((n) => [n.id, n]));
const selfHits = new Map();
for (const [nodeId, hits] of Object.entries(profile.timeDeltas ? {} : {})) void 0;
for (const s of profile.samples ?? []) {
  const node = nodesById.get(s);
  if (!node) continue;
  const cf = node.callFrame;
  const url = (cf.url || "unknown").replace(/^.*\/(_next|node_modules)\//, "$1/");
  const key = `${cf.functionName || "(anonymous)"} @ ${url}:${cf.lineNumber}`;
  selfHits.set(key, (selfHits.get(key) ?? 0) + 1);
}
const total = [...selfHits.values()].reduce((a, b) => a + b, 0);
const top = [...selfHits.entries()]
  .sort((a, b) => b[1] - a[1])
  .slice(0, 15)
  .map(([k, v]) => ({ pct: Math.round((v / total) * 1000) / 10, hits: v, fn: k }));
console.log(JSON.stringify({ totalSamples: total, top }, null, 2));

await browser.close();
server.close();
process.exit(0);
