import { expect, test } from "./fixtures";

test("reduced motion: no intro, every moment shown complete, nothing mid-move", async ({ page }) => {
  // A fresh tab: the intro would play here without the preference.
  await page.goto("/");
  expect(await page.evaluate(() => document.documentElement.className)).not.toMatch(/zg-intro/);

  await page.evaluate(() => window.scrollTo(0, 1));
  await page.waitForFunction(() => document.documentElement.dataset.motion === "on", null, { timeout: 20_000 });

  // The enhancers leave the complete static versions in place.
  await expect(page.locator(".offer")).not.toHaveClass(/is-live/);
  await expect(page.locator(".road")).not.toHaveClass(/is-live/);
  await expect(page.locator(".road-hud-odo")).toHaveAttribute("data-value", "5");
  await expect(page.locator(".road-parked")).toBeVisible();
  expect(await page.locator(".visit").getAttribute("data-route")).toBeNull();
  await expect(page.locator(".footer-mark")).not.toHaveClass(/is-dark/);

  // The hero is at rest: full opacity, no offset.
  for (const line of await page.locator(".hero-line").all()) {
    await expect(line).toHaveCSS("opacity", "1");
    await expect(line).toHaveCSS("transform", /^(none|matrix\(1, 0, 0, 1, 0, 0\))$/);
  }
});
