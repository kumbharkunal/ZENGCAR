import AxeBuilder from "@axe-core/playwright";
import type { Page } from "@playwright/test";
import { expect, scrollThrough, settle, skipIntro, test, wakeMotion } from "./fixtures";

const tags = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

/** Serious and critical axe violations, one line each with up to five offending nodes. */
async function serious(page: Page) {
  // Text mid-fade measures as low contrast, so let entrances finish first.
  await settle(page);
  const result = await new AxeBuilder({ page }).withTags(tags).analyze();
  return result.violations
    .filter((v) => v.impact === "serious" || v.impact === "critical")
    .map((v) => `${v.id}: ${v.nodes.slice(0, 5).map((n) => n.target.join(" ")).join(" | ")}`);
}

test.beforeEach(async ({ page }) => {
  await skipIntro(page);
  await page.goto("/");
});

test("no serious or critical violations at rest, or with every moment live", async ({ page }) => {
  expect(await serious(page)).toEqual([]);
  await wakeMotion(page);
  await scrollThrough(page);
  expect(await serious(page)).toEqual([]);
});

test("no serious or critical violations with the phone menu open", async ({ page, isMobile }) => {
  test.skip(!isMobile, "phones only");
  await page.locator(".nav-burger").click();
  await expect(page.locator("#nav-sheet a").first()).toBeFocused();
  expect(await serious(page)).toEqual([]);
});
