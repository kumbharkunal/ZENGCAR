import { cls, expect, skipIntro, test, watchLayoutShift } from "./fixtures";

/** The December note is decided before first paint, so it never pops in or out. */
const cases = [
  { when: "2026-12-20T10:00:00+05:30", shown: true, label: "shows during December" },
  { when: "2027-01-01T00:00:00+05:30", shown: false, label: "is gone from 1 January 2027" },
];

for (const c of cases) {
  test(`the December note ${c.label}, with no layout shift`, async ({ page }) => {
    await page.clock.setFixedTime(new Date(c.when));
    await skipIntro(page);
    await watchLayoutShift(page);
    await page.goto("/");

    const notes = page.locator('[data-offer="dec-2026"]');
    expect(await notes.count()).toBeGreaterThan(0);
    for (const note of await notes.all()) {
      if (c.shown) await expect(note).toBeVisible();
      else await expect(note).toBeHidden();
    }
    await page.waitForTimeout(600);
    expect(await cls(page)).toBeLessThan(0.01);
  });
}
