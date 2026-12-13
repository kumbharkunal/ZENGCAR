#!/usr/bin/env node
/**
 * JavaScript budget (docs/DESIGN_DOCTRINE.md P2, docs/PLAN.md section 8).
 *
 * Loads the page as a Pixel 7 and records every script file it fetches:
 * - first load: everything requested before the reader does anything (budget 180 KB gzip),
 * - after a scroll: the motion runtime and its enhancers, which load on the first input
 *   (all JS together, budget 300 KB gzip).
 * Sizes are measured from the bytes themselves, gzipped at level 6 as servers send them, so the
 * result does not depend on what the server or CDN chose to compress with. Inline scripts in the
 * HTML (the boot script and React's server payload) are reported on their own line.
 *
 * Usage: node scripts/measure-js.mjs [url]   (default http://localhost:3000/, from `npm start`)
 * Exits with 1 when a budget is exceeded.
 */
import { chromium, devices } from "@playwright/test";
import { gzipSync } from "node:zlib";

const url = process.argv[2] ?? "http://localhost:3000/";
const BUDGET = { first: 180 * 1024, all: 300 * 1024 };
const kb = (n) => `${(n / 1024).toFixed(1)} KB`;

const browser = await chromium.launch();
const context = await browser.newContext({ ...devices["Pixel 7"] });
await context.addInitScript(() => sessionStorage.setItem("zg-intro", "1"));
const page = await context.newPage();

let phase = "first";
const files = new Map();
const pending = [];
page.on("response", (res) => {
  if (res.request().resourceType() !== "script" || files.has(res.url())) return;
  const entry = { phase, raw: 0, gzip: 0 };
  files.set(res.url(), entry);
  pending.push(
    res.body().then(
      (body) => {
        entry.raw = body.length;
        entry.gzip = gzipSync(body, { level: 6 }).length;
      },
      () => {},
    ),
  );
});

const response = await page.goto(url, { waitUntil: "load" });
await page.waitForLoadState("networkidle");
const html = (await response?.text()) ?? "";

phase = "after";
await page.evaluate(() => window.scrollTo(0, 1));
await page.waitForFunction(() => document.documentElement.dataset.motion === "on", null, { timeout: 30_000 });
await page.evaluate(async () => {
  for (let y = 0; y < document.documentElement.scrollHeight; y += window.innerHeight) {
    window.scrollTo(0, y);
    await new Promise((r) => setTimeout(r, 60));
  }
});
await page.waitForLoadState("networkidle");
await Promise.all(pending);
await browser.close();

const inline = [...html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]).join("");
const sum = (list, key) => list.reduce((n, f) => n + f[key], 0);
const first = [...files.values()].filter((f) => f.phase === "first");
const all = [...files.values()];

console.log(`JavaScript on ${url}`);
for (const [u, f] of files) console.log(`  ${f.phase === "first" ? "first" : "later"}  ${kb(f.gzip).padStart(9)}  ${new URL(u).pathname}`);
console.log(`First load: ${first.length} files, ${kb(sum(first, "gzip"))} gzip (${kb(sum(first, "raw"))} raw). Budget ${kb(BUDGET.first)}.`);
console.log(`All, after a scroll: ${all.length} files, ${kb(sum(all, "gzip"))} gzip (${kb(sum(all, "raw"))} raw). Budget ${kb(BUDGET.all)}.`);
console.log(`Inline in the HTML: ${kb(gzipSync(inline).length)} gzip (${kb(inline.length)} raw).`);

const over = sum(first, "gzip") > BUDGET.first || sum(all, "gzip") > BUDGET.all;
if (over) console.error("Over budget.");
process.exit(over ? 1 : 0);
