import { expect, test } from "./fixtures";

test.use({ javaScriptEnabled: false });

test("without JavaScript every section is readable", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  for (const h of await page.locator("main h2").all()) {
    await expect(h).toBeVisible();
    await expect(h).toHaveCSS("opacity", "1");
  }
  for (const line of await page.locator(".hero-line").all()) await expect(line).toHaveCSS("opacity", "1");
  // The worked example and the calculator's default result are in the HTML.
  await expect(page.locator(".offer")).toContainText("₹4,20,000");
  await expect(page.locator("#calculator")).toContainText("₹2,10,000");
  // The road shows every year.
  await expect(page.locator(".road .road-stone")).toHaveCount(5);
});

test("without JavaScript the FAQ opens and every car has its enquiry link", async ({ page }) => {
  await page.goto("/");
  const item = page.locator("details.faq-item").first();
  await item.locator("summary").click();
  await expect(item).toHaveAttribute("open", "");
  await expect(item.locator(".faq-body")).toBeVisible();

  const cards = page.locator(".car-card:not(.car-card--more)");
  expect(await cards.count()).toBeGreaterThan(5);
  for (const card of await cards.all()) {
    await expect(card.locator("a.car-cta")).toHaveAttribute("href", /^https:\/\/wa\.me\/917404406692\?text=/);
  }
});
