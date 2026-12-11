import { test, expect } from "@playwright/test";

// SM-4 (Revisi R1): nol overflow horizontal pada rentang viewport 320–480px.
const WIDTHS = [320, 360, 430, 480];

for (const width of WIDTHS) {
  test(`tanpa overflow horizontal pada lebar ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/");
    await page.getByRole("button", { name: "Buka Undangan" }).click();
    await expect(page.getByText("Shaila & Kevin").first()).toBeVisible({
      timeout: 15_000,
    });

    const overflow = await page.evaluate(() => {
      const doc = document.documentElement;
      const offenders: { tag: string; cls: string; w: number }[] = [];
      const inner = window.innerWidth;
      for (const el of document.querySelectorAll("body *")) {
        const box = el.getBoundingClientRect();
        if (box.right > inner + 1 || box.left < -1) {
          offenders.push({
            tag: el.tagName.toLowerCase(),
            cls: (el as HTMLElement).className?.toString().slice(0, 60) ?? "",
            w: Math.round(box.width),
          });
        }
      }
      return {
        scrollWidth: doc.scrollWidth,
        innerWidth: inner,
        offenders: offenders.slice(0, 10),
      };
    });

    expect(
      overflow.scrollWidth,
      `scrollWidth ${overflow.scrollWidth} > viewport ${overflow.innerWidth}; offenders: ${JSON.stringify(overflow.offenders)}`
    ).toBeLessThanOrEqual(overflow.innerWidth + 1);
  });
}

test("mode prefers-reduced-motion tetap memuat undangan", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.getByRole("button", { name: "Buka Undangan" })).toBeVisible();
  await page.getByRole("button", { name: "Buka Undangan" }).click();
  await expect(page.getByText("Shaila & Kevin").first()).toBeVisible({
    timeout: 15_000,
  });
});
