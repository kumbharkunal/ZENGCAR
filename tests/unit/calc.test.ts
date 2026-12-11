import { describe, expect, it } from "vitest";
import { fleet, featuredCar, segmentsInFleet } from "@/content/fleet";
import { isOfferLive, offers } from "@/content/offers";
import { halfBackPlan, plans } from "@/content/plans";
import { clampPrice, PRICE_MAX, PRICE_MIN, quoteForCar, quoteForPrice } from "@/lib/calc";
import { formatGrouped, formatINR, formatLakh, formatPercent } from "@/lib/format";
import { parsePrice } from "@/lib/parse";
import { carQuoteMessage, priceQuoteMessage, questionMessage, waUrl } from "@/lib/whatsapp";

describe("quoteForCar", () => {
  it("works the Nexon CNG example from their October offer", () => {
    const q = quoteForCar(featuredCar, halfBackPlan)!;
    expect(featuredCar.model).toBe("Nexon CNG");
    expect(q.payNow).toBe(420_000);
    expect(q.refund).toBe(210_000);
    expect(q.net).toBe(210_000);
    expect(q.perMonth).toBe(3_500);
    expect(q.price).toBe(1_040_000);
    expect(formatPercent(q.netShareOfPrice!)).toBe("20%");
    expect(q.basis).toBe("published");
  });

  it("returns null for a car without a published amount", () => {
    const scorpio = fleet.find((c) => c.id === "mahindra-scorpio-n")!;
    expect(quoteForCar(scorpio, halfBackPlan)).toBeNull();
  });

  it("has no price share when ZenGcar stated no price", () => {
    const aura = fleet.find((c) => c.id === "hyundai-aura-cng")!;
    const q = quoteForCar(aura, halfBackPlan)!;
    expect(q.payNow).toBe(370_000);
    expect(q.refund).toBe(185_000);
    expect(q.netShareOfPrice).toBeNull();
  });
});

describe("quoteForPrice", () => {
  it("uses the 50% rule as an upper bound", () => {
    const q = quoteForPrice(1_200_000, halfBackPlan)!;
    expect(q.payNow).toBe(600_000);
    expect(q.refund).toBe(300_000);
    expect(q.net).toBe(300_000);
    expect(q.perMonth).toBe(5_000);
    expect(q.netShareOfPrice).toBeCloseTo(0.25);
    expect(q.basis).toBe("rule");
  });

  it("rounds the monthly figure to the nearest ₹10", () => {
    const q = quoteForPrice(870_000, halfBackPlan)!;
    expect(q.payNow).toBe(435_000);
    expect(q.net).toBe(217_500);
    expect(q.perMonth).toBe(3_630); // 3,625 → 3,630
  });

  it("rejects zero, negatives and NaN", () => {
    expect(quoteForPrice(0, halfBackPlan)).toBeNull();
    expect(quoteForPrice(-5, halfBackPlan)).toBeNull();
    expect(quoteForPrice(Number.NaN, halfBackPlan)).toBeNull();
  });

  it("never quotes from the claim-only 20% plan", () => {
    const twenty = plans.find((p) => p.id === "twenty")!;
    expect(twenty.status).toBe("claim-only");
    expect(quoteForPrice(1_000_000, twenty)).toBeNull();
  });
});

describe("clampPrice", () => {
  it("clamps to ₹5–50 lakh and snaps to ₹10,000", () => {
    expect(clampPrice(100_000)).toEqual({ value: PRICE_MIN, clamped: "low" });
    expect(clampPrice(9_000_000)).toEqual({ value: PRICE_MAX, clamped: "high" });
    expect(clampPrice(1_234_567)).toEqual({ value: 1_230_000, clamped: null });
  });
});

describe("format", () => {
  it("formats rupees with Indian grouping", () => {
    expect(formatINR(420_000)).toBe("₹4,20,000");
    expect(formatINR(1_234_567)).toBe("₹12,34,567");
    expect(formatINR(3_500)).toBe("₹3,500");
    expect(formatGrouped(1_040_000)).toBe("10,40,000");
  });

  it("formats lakhs like ZenGcar's posts", () => {
    expect(formatLakh(420_000)).toBe("₹4.20 lakh");
    expect(formatLakh(370_000)).toBe("₹3.70 lakh");
    expect(formatLakh(1_300_000)).toBe("₹13 lakh");
    expect(formatLakh(4_600_000)).toBe("₹46 lakh");
    expect(formatLakh(1_040_000)).toBe("₹10.40 lakh");
  });

  it("rounds half-lakh hundredths up in integer space", () => {
    expect(formatLakh(217_500)).toBe("₹2.18 lakh");
    expect(formatLakh(212_499)).toBe("₹2.12 lakh");
  });
});

describe("parsePrice", () => {
  it.each([
    ["870000", 870_000],
    ["8,70,000", 870_000],
    ["₹8,70,000", 870_000],
    ["Rs. 8,70,000/-", 870_000],
    ["8.7 lakh", 870_000],
    ["8.7L", 870_000],
    ["8.7 l", 870_000],
    ["8.7 lac", 870_000],
    ["8.7 Lakhs", 870_000],
    ["12 lakh", 1_200_000],
    ["1.2 crore", 12_000_000],
    ["  10.4 lakh ", 1_040_000],
  ])("reads %s", (input, expected) => {
    expect(parsePrice(input)).toBe(expected);
  });

  it.each(["", "abc", "8.7 lakh rupees", "8..7", "-5", "1e6", "lakh"])("ignores %j", (input) => {
    expect(parsePrice(input)).toBeNull();
  });
});

describe("whatsapp", () => {
  it("encodes the rupee sign, spaces and newlines for the right number", () => {
    const url = waUrl("₹4.20 lakh\nNexon");
    expect(url.startsWith("https://wa.me/917404406692?text=")).toBe(true);
    expect(url).toContain("%E2%82%B9");
    expect(url).toContain("%0A");
    expect(decodeURIComponent(url.split("?text=")[1])).toBe("₹4.20 lakh\nNexon");
  });

  it("builds the car message from the published amount", () => {
    expect(carQuoteMessage(featuredCar)).toBe(
      "Hi ZenGcar, I'd like the 5-year lease on a Tata Nexon CNG. Your October offer showed ₹4.20 lakh, with 50% back after 5 years. What's the price today?",
    );
  });

  it("asks for today's price when there is no amount", () => {
    const scorpio = fleet.find((c) => c.id === "mahindra-scorpio-n")!;
    expect(carQuoteMessage(scorpio)).toBe(
      "Hi ZenGcar, what's today's 5-year lease price on the Mahindra Scorpio-N?",
    );
  });

  it("builds the price message", () => {
    expect(priceQuoteMessage(1_200_000)).toBe(
      "Hi ZenGcar, I'm looking at a car priced around ₹12 lakh. How much would the 5-year lease be?",
    );
    expect(questionMessage("Who holds the RC?")).toContain("Who holds the RC?");
  });
});

describe("content", () => {
  it("only offers filter chips for segments that have cars", () => {
    for (const s of segmentsInFleet) expect(fleet.some((c) => c.segment === s)).toBe(true);
    expect(segmentsInFleet).not.toContain("Hatchback");
  });

  it("gives every car a source and every amount a label", () => {
    for (const car of fleet) {
      expect(car.sources.length).toBeGreaterThan(0);
      if (car.leaseAmount) expect(car.amountLabel).toBeTruthy();
    }
  });

  it("ends the December offer at midnight IST on 1 January", () => {
    const dec = offers.find((o) => o.id === "dec-2026")!;
    expect(isOfferLive(dec, new Date("2026-12-12T12:00:00+05:30"))).toBe(true);
    expect(isOfferLive(dec, new Date("2026-12-31T23:59:59+05:30"))).toBe(true);
    expect(isOfferLive(dec, new Date("2027-01-01T00:00:00+05:30"))).toBe(false);
    expect(isOfferLive(dec, new Date("2026-11-30T23:59:59+05:30"))).toBe(false);
  });
});
