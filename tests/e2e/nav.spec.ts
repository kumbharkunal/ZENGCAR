import { nav } from "../../src/content/copy";
import { expect, skipIntro, test, topOf } from "./fixtures";

test.beforeEach(async ({ page }) => {
  await skipIntro(page);
  await page.goto("/");
});

test.describe("phone menu", () => {
  test.skip(({ isMobile }) => !isMobile, "phones only");

  test("opens, keeps focus inside, closes on Esc and gives focus back", async ({ page }) => {
    const burger = page.locator(".nav-burger");
    await expect(burger).toHaveAttribute("aria-label", nav.open);
    await burger.click();

    await expect(burger).toHaveAttribute("aria-expanded", "true");
    await expect(burger).toHaveAttribute("aria-label", nav.close);
    const sheet = page.locator("#nav-sheet");
    await expect(sheet.locator("a").first()).toBeFocused();
    expect(await page.locator("main").evaluate((el) => (el as HTMLElement).inert)).toBe(true);

    // Tab and Shift+Tab never leave the sheet (or its close button).
    for (const key of [...Array(14).fill("Tab"), ...Array(6).fill("Shift+Tab")]) {
      await page.keyboard.press(key);
      const inside = await page.evaluate(() => {
        const a = document.activeElement;
        return !!a && (!!a.closest("#nav-sheet") || a.classList.contains("nav-burger"));
      });
      expect(inside, `focus after ${key}`).toBe(true);
    }

    await page.keyboard.press("Escape");
    await expect(burger).toHaveAttribute("aria-expanded", "false");
    await expect(burger).toBeFocused();
    expect(await page.locator("main").evaluate((el) => (el as HTMLElement).inert)).toBe(false);
  });

  test("a link closes the menu and lands its section under the nav", async ({ page }) => {
    for (const link of [nav.links[1], nav.links[4]]) {
      await page.locator(".nav-burger").click();
      await page.locator("#nav-sheet").getByRole("link", { name: link.label, exact: true }).click();
      await expect(page.locator(".nav-burger")).toHaveAttribute("aria-expanded", "false");
      await expect(page).toHaveURL(new RegExp(`#${link.id}$`));
      await expect.poll(() => topOf(page, `#${link.id}`), { timeout: 10_000 }).toBeGreaterThan(-2);
      await expect.poll(() => topOf(page, `#${link.id}`), { timeout: 10_000 }).toBeLessThan(140);
      await expect(page.locator(`#${link.id}`)).toBeFocused();
    }
  });

  test("a trip still lands when the motion code arrives during it", async ({ page }) => {
    // From here on every script arrives late, as on a slow phone network, so the motion runtime
    // (woken by the tap on the menu button) is set up while the page is still travelling.
    // Hydrated first: the nav marks the root with the band's tint once its observer runs.
    await page.waitForLoadState("load");
    await page.waitForFunction(() => !!document.documentElement.dataset.tint);
    await page.route(/\/_next\/static\/chunks\/.+\.js/, async (route) => {
      await new Promise((r) => setTimeout(r, 400));
      await route.continue();
    });
    const link = nav.links[4];
    await page.locator(".nav-burger").click();
    await page.locator("#nav-sheet").getByRole("link", { name: link.label, exact: true }).click();
    await expect(page.locator("html")).toHaveAttribute("data-motion", "on", { timeout: 15_000 });
    await expect.poll(() => topOf(page, `#${link.id}`), { timeout: 10_000 }).toBeGreaterThan(-2);
    await expect.poll(() => topOf(page, `#${link.id}`), { timeout: 10_000 }).toBeLessThan(140);
  });
});

test.describe("desktop nav", () => {
  test.skip(({ isMobile }) => isMobile, "desktop only");

  test("each link brings its section up and marks it current", async ({ page }) => {
    const bar = page.locator("nav.nav-desktop");
    for (const link of nav.links) {
      await bar.getByRole("link", { name: link.label, exact: true }).click();
      await expect.poll(() => topOf(page, `#${link.id}`), { timeout: 10_000 }).toBeGreaterThan(-2);
      await expect.poll(() => topOf(page, `#${link.id}`), { timeout: 10_000 }).toBeLessThan(140);
      await expect(bar.getByRole("link", { name: link.label, exact: true })).toHaveAttribute("aria-current", "location");
    }
  });
});
