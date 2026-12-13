import { expect, test } from "./fixtures";

test("the intro never blocks: a tap ends it at once and reaches the page", async ({ page, isMobile }) => {
  // Pause the page's clock so the intro's own 1.5 s timer cannot end it: only the tap can.
  const t0 = new Date("2026-12-20T10:00:00+05:30");
  await page.clock.install({ time: t0 });
  await page.clock.pauseAt(new Date(t0.getTime() + 1000));
  await page.goto("/", { waitUntil: "domcontentloaded" });

  const html = page.locator("html");
  await expect(html).toHaveClass(/(^|\s)zg-intro(\s|$)/);
  const box = await page.locator(".hero-ctas .btn-primary").boundingBox();
  expect(box).not.toBeNull();
  const x = box!.x + box!.width / 2;
  const y = box!.y + box!.height / 2;
  if (isMobile) await page.touchscreen.tap(x, y);
  else await page.mouse.click(x, y);

  await expect(html).toHaveClass(/zg-intro-done/);
  await expect(html).not.toHaveClass(/(^|\s)zg-intro(\s|$)/);
  // The tap went through the overlay to the button underneath.
  await expect(page).toHaveURL(/#calculator$/);
});

test("a repeat visit in the same tab skips it", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveClass(/zg-intro-done/, { timeout: 3_000 });
  await page.reload({ waitUntil: "domcontentloaded" });
  expect(await page.evaluate(() => document.documentElement.className)).not.toMatch(/zg-intro/);
});
