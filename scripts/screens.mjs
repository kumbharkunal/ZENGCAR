#!/usr/bin/env node
/**
 * Section screenshots for review and the client report, saved to docs/screenshots/.
 * A phone (Pixel 7) and a 1440 px desktop each read the page top to bottom, the way a person
 * scrolls, so every scroll moment is captured in the state a reader sees. The phone also opens
 * the menu.
 *
 * Usage: node scripts/screens.mjs [url]   (default http://localhost:3000/, from `npm start`)
 */
import { chromium, devices } from "@playwright/test";
import { mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const url = process.argv[2] ?? "http://localhost:3000/";
const out = join(dirname(fileURLToPath(import.meta.url)), "../docs/screenshots");
mkdirSync(out, { recursive: true });

/** [file name, selector, fraction of the element's height to scroll past] */
const stops = [
  ["01-hero", null, 0],
  ["02-offer", "#offer", 0.42],
  ["03-road", "#how", 0.45],
  ["04-compare", "#compare", 0],
  ["05-calculator", "#calculator", 0.12],
  ["06-cars", "#cars", 0],
  ["07-deliveries", "#deliveries", 0],
  ["08-reviews", "#reviews", 0],
  ["09-faq", "#faq", 0],
  ["10-visit", "#visit", 0.2],
  ["11-final", ".final", 0],
  ["12-footer", "end", 0],
];

const runs = [
  ["phone", { ...devices["Pixel 7"] }],
  ["desktop", { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 }],
];

const browser = await chromium.launch();
for (const [name, options] of runs) {
  const context = await browser.newContext(options);
  await context.addInitScript(() => sessionStorage.setItem("zg-intro", "1"));
  const page = await context.newPage();
  await page.goto(url, { waitUntil: "load" });
  // A cold headless browser can take a second or two to paint its first frame, so wait for the
  // hero's entrance to finish rather than for a fixed time.
  await page.waitForFunction(
    () => [...document.querySelectorAll(".hero-line")].every((el) => el.getAnimations().every((a) => a.playState === "finished")),
    null,
    { timeout: 30_000 },
  );
  await page.waitForTimeout(300);
  const shot = (file) => page.screenshot({ path: join(out, `${name}-${file}.jpg`), type: "jpeg", quality: 80 });

  await shot("01-hero");
  // The first scroll wakes the motion runtime, as it does for a reader.
  await page.evaluate(() => window.scrollTo(0, 1));
  await page.waitForFunction(() => document.documentElement.dataset.motion === "on", null, { timeout: 30_000 });

  for (const [file, selector, frac] of stops.slice(1)) {
    await page.evaluate(
      async ([selector, frac]) => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        let y = max;
        if (selector !== "end") {
          const el = document.querySelector(selector);
          const r = el.getBoundingClientRect();
          y = Math.min(max, r.top + window.scrollY + frac * r.height);
        }
        // Travel there in small steps so scrubbed moments follow along.
        while (Math.abs(window.scrollY - y) > 2) {
          const step = Math.sign(y - window.scrollY) * Math.min(Math.abs(y - window.scrollY), window.innerHeight / 4);
          window.scrollBy(0, step);
          await new Promise((r) => setTimeout(r, 60));
          if (Math.abs(step) < 1) break;
        }
      },
      [selector, frac],
    );
    await page.waitForTimeout(1400);
    await shot(file);
  }

  if (name === "phone") {
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(600);
    await page.locator(".nav-burger").click();
    await page.waitForTimeout(900);
    await shot("13-menu");
  }
  await context.close();
  console.log(`${name}: saved to docs/screenshots/`);
}
await browser.close();
