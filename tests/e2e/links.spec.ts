import { site } from "../../src/content/site";
import { expect, skipIntro, test } from "./fixtures";

test("every link has a name and goes where it should", async ({ page }) => {
  await skipIntro(page);
  await page.goto("/");
  const links = await page.locator("a[href]").evaluateAll((as) =>
    as.map((a) => ({
      href: a.getAttribute("href") ?? "",
      name: (a.getAttribute("aria-label") ?? a.textContent ?? "").trim(),
      target: a.getAttribute("target"),
      rel: a.getAttribute("rel") ?? "",
    })),
  );
  expect(links.length).toBeGreaterThan(30);

  for (const l of links) {
    expect(l.name, `name for ${l.href}`).not.toBe("");
    if (l.href.startsWith("#")) {
      expect(await page.locator(`[id="${l.href.slice(1)}"]`).count(), `target of ${l.href}`).toBe(1);
      continue;
    }
    if (l.href.startsWith("tel:")) {
      expect(l.href).toBe(`tel:${site.phone.tel}`);
      continue;
    }
    if (l.href.startsWith("mailto:")) {
      expect(l.href).toBe(`mailto:${site.email}`);
      continue;
    }
    const url = new URL(l.href);
    expect(url.protocol, l.href).toBe("https:");
    if (url.hostname === "wa.me") {
      expect(url.pathname).toBe(`/${site.phone.whatsapp}`);
      const text = url.searchParams.get("text");
      if (text !== null) {
        expect(text.startsWith("Hi ZenGcar"), text).toBe(true);
        expect(text).not.toMatch(/undefined|NaN|null|\[object/);
      }
    }
    if (l.target === "_blank") expect(l.rel, l.href).toContain("noopener");
  }

  const hrefs = links.map((l) => l.href);
  for (const must of [
    site.address.mapsUrl,
    site.social.instagram.url,
    site.social.facebook.url,
    site.social.threads.url,
    ...site.ratings.map((r) => r.source.url),
  ]) {
    expect(hrefs, must).toContain(must);
  }
});
