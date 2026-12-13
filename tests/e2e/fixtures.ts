import { test as base, expect, type Page } from "@playwright/test";

declare global {
  interface Window {
    __cls?: number;
  }
}

/** Every test fails on a console error, an uncaught exception or a hydration warning. */
export const test = base.extend<{ errors: string[] }>({
  errors: [
    async ({ page }, use) => {
      const errors: string[] = [];
      page.on("console", (m) => {
        if (m.type() === "error" || /hydrat/i.test(m.text())) errors.push(m.text());
      });
      page.on("pageerror", (e) => errors.push(String(e)));
      await use(errors);
      expect(errors, "console errors").toEqual([]);
    },
    { auto: true },
  ],
});

export { expect };

/** A reader who has already seen the intro in this tab. */
export async function skipIntro(page: Page) {
  await page.addInitScript(() => sessionStorage.setItem("zg-intro", "1"));
}

type LayoutShift = PerformanceEntry & { value: number; hadRecentInput: boolean };

/** Sum every layout shift without recent input, from the first paint on (read with cls()). */
export async function watchLayoutShift(page: Page) {
  await page.addInitScript(() => {
    window.__cls = 0;
    new PerformanceObserver((list) => {
      for (const e of list.getEntries() as LayoutShift[]) {
        if (!e.hadRecentInput) window.__cls = (window.__cls ?? 0) + e.value;
      }
    }).observe({ type: "layout-shift", buffered: true });
  });
}

export const cls = (page: Page) => page.evaluate(() => window.__cls ?? 0);

/** The first scroll loads the motion runtime; wait until every enhancer is set up. */
export async function wakeMotion(page: Page) {
  await page.evaluate(() => window.scrollTo(0, 1));
  await page.waitForFunction(() => document.documentElement.dataset.motion === "on", null, { timeout: 20_000 });
  await page.evaluate(() => window.scrollTo(0, 0));
}

/** Read the whole page the way a person does: a quarter screen at a time, down to the end. */
export async function scrollThrough(page: Page) {
  await page.evaluate(async () => {
    const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
    const max = () => document.documentElement.scrollHeight - window.innerHeight;
    for (let guard = 0; window.scrollY < max() - 2 && guard < 400; guard++) {
      window.scrollBy(0, Math.round(window.innerHeight / 4));
      await wait(70);
    }
    await wait(1200);
  });
}

/** Top of an element relative to the viewport. */
export const topOf = (page: Page, selector: string) =>
  page.locator(selector).first().evaluate((el) => el.getBoundingClientRect().top);

/** Wait until every finite animation and transition has finished (scroll-driven ones excepted). */
export async function settle(page: Page) {
  await page.waitForFunction(
    () =>
      document
        .getAnimations()
        .filter((a) => a.timeline instanceof DocumentTimeline && a.playState === "running")
        .every((a) => a.effect?.getComputedTiming().endTime === Infinity),
    null,
    { timeout: 10_000 },
  );
}
