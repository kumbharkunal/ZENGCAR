import { expect, skipIntro, test } from "./fixtures";

const widths = [320, 360, 390, 414, 640, 768, 1024, 1280, 1440, 1920];

test("nothing spills sideways from 320 to 1920 px", async ({ page }) => {
  await skipIntro(page);
  for (const width of widths) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    const report = await page.evaluate(() => {
      const root = document.documentElement;
      const vw = root.clientWidth;
      // Elements past either edge that no ancestor below <body> clips (body's own clip would hide a real bug).
      const spill: string[] = [];
      for (const el of document.querySelectorAll<HTMLElement>("body *")) {
        const r = el.getBoundingClientRect();
        if (r.width === 0 || r.height === 0 || (r.right <= vw + 1 && r.left >= -1)) continue;
        if (el.closest(".skip-link, .sr-only, .nav-sheet, .intro")) continue;
        let clipped = false;
        for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
          const s = getComputedStyle(p);
          if (s.overflowX !== "visible" || s.clipPath !== "none") {
            clipped = true;
            break;
          }
        }
        if (!clipped) spill.push(`${el.tagName.toLowerCase()}.${[...el.classList].join(".")} [${Math.round(r.left)}, ${Math.round(r.right)}]`);
      }
      return { overflow: root.scrollWidth - vw, spill: spill.slice(0, 8) };
    });
    expect(report.overflow, `${width}px: page scrolls sideways`).toBeLessThanOrEqual(0);
    expect(report.spill, `${width}px: elements past the edge`).toEqual([]);
  }
});
