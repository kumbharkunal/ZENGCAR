import { expect, scrollThrough, skipIntro, test, wakeMotion } from "./fixtures";

test("every scroll moment reaches its end state", async ({ page }) => {
  await skipIntro(page);
  await page.goto("/");
  await wakeMotion(page);

  // Below the fold at wake-up, so each moment is armed.
  await expect(page.locator(".offer")).toHaveClass(/is-live/);
  await expect(page.locator(".road")).toHaveClass(/is-live/);
  await expect(page.locator(".visit")).toHaveAttribute("data-route", "hidden");
  await expect(page.locator(".footer-mark")).toHaveClass(/is-dark/);

  await scrollThrough(page);

  // The offer rests on its last step.
  const last = await page.locator(".offer-step").last().getAttribute("data-step");
  await expect(page.locator(".offer")).toHaveAttribute("data-stage", last ?? "");
  // The car has passed every stone and the counter reads Year 5.
  const stones = await page.locator(".road .road-stone").count();
  await expect(page.locator(".road .road-stone.is-lit")).toHaveCount(stones);
  await expect(page.locator(".road-hud-odo")).toHaveAttribute("data-value", "5");
  // The route to the pin is drawn and the footer G is on.
  await expect(page.locator(".visit")).toHaveAttribute("data-route", "drawn");
  await expect(page.locator(".footer-mark")).not.toHaveClass(/is-dark/);
});

test("a reader who opens the page mid-way sees finished moments", async ({ page }) => {
  await skipIntro(page);
  await page.goto("/#visit");
  await page.waitForFunction(() => document.documentElement.dataset.motion === "on", null, { timeout: 20_000 });
  // Already passed: nothing resets behind the reader.
  await expect(page.locator(".offer")).not.toHaveClass(/is-live/);
  await expect(page.locator(".visit")).not.toHaveAttribute("data-route", "hidden");
});
