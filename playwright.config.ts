import { defineConfig, devices } from "@playwright/test";

/**
 * End-to-end checks against the production build (docs/PLAN.md section 10).
 * Run `npm run build` first; `npm run e2e` starts `next start` on port 3100 (or reuses one).
 * E2E_URL=https://zengcar.vercel.app runs the same suite against a deployment.
 */
const PORT = 3100;
const external = process.env.E2E_URL;

export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: 0,
  workers: 4,
  reporter: [["list"]],
  timeout: 60_000,
  expect: { timeout: 8_000 },
  use: {
    baseURL: external ?? `http://localhost:${PORT}`,
    trace: "retain-on-failure",
  },
  webServer: external
    ? undefined
    : {
        command: `npx next start -p ${PORT}`,
        url: `http://localhost:${PORT}`,
        reuseExistingServer: true,
        timeout: 60_000,
      },
  projects: [
    {
      name: "pixel-7",
      use: { ...devices["Pixel 7"] },
      testMatch: ["nav", "intro", "offers", "nojs", "a11y", "motion"].map((f) => `${f}.spec.ts`),
    },
    {
      name: "iphone-14",
      use: { ...devices["iPhone 14"] },
      testMatch: ["nav", "intro", "motion"].map((f) => `${f}.spec.ts`),
    },
    {
      name: "desktop-1440",
      use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } },
      testMatch: ["layout", "nav", "intro", "nojs", "links", "a11y", "motion"].map((f) => `${f}.spec.ts`),
    },
    {
      name: "desktop-1920",
      use: { ...devices["Desktop Chrome"], viewport: { width: 1920, height: 1080 } },
      testMatch: ["nav", "motion"].map((f) => `${f}.spec.ts`),
    },
    {
      name: "pixel-7-reduced",
      use: { ...devices["Pixel 7"], reducedMotion: "reduce" },
      testMatch: ["nav", "reduced"].map((f) => `${f}.spec.ts`),
    },
  ],
});
