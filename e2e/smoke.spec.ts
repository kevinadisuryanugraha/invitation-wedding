import { test, expect } from "@playwright/test";

// Smoke test alur inti PRD (mobile-only per Revisi R1).

test("splash gate tampil dan tombol Buka Undangan tersedia", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.getByRole("button", { name: "Buka Undangan" })).toBeVisible();
});

test("buka undangan menampilkan nama mempelai", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Buka Undangan" }).click();
  await expect(page.getByText("Shaila & Kevin").first()).toBeVisible({
    timeout: 15_000,
  });
});

test("nomor rekening BCA tampil untuk amplop digital", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Buka Undangan" }).click();
  await expect(page.getByText("1652775416").first()).toBeVisible({
    timeout: 15_000,
  });
});
