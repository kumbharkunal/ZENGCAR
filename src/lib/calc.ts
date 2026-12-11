import type { FleetCar } from "@/content/fleet";
import type { PlanRule } from "@/content/plans";

export const PRICE_MIN = 500_000;
export const PRICE_MAX = 5_000_000;
export const PRICE_STEP = 10_000;
const MONTHS = 60;

export interface Quote {
  /** One-time payment. */
  payNow: number;
  /** Paid back at the end of the term. */
  refund: number;
  /** payNow − refund. */
  net: number;
  /** net ÷ 60, rounded to ₹10. Only for comparison. */
  perMonth: number;
  /** The car price the quote is based on, when known. */
  price: number | null;
  /** net ÷ price, when the price is known. */
  netShareOfPrice: number | null;
  /** published: ZenGcar's own amount. rule: their stated 50% rule, an upper bound. */
  basis: "published" | "rule";
}

function build(payNow: number, plan: PlanRule, price: number | null, basis: Quote["basis"]): Quote {
  const refundShare = plan.refundShareOfUpfront ?? 0;
  const refund = Math.round(payNow * refundShare);
  const net = payNow - refund;
  return {
    payNow,
    refund,
    net,
    perMonth: Math.round(net / MONTHS / 10) * 10,
    price,
    netShareOfPrice: price ? net / price : null,
    basis,
  };
}

/** A car with a published amount. Returns null for cars that need today's price. */
export function quoteForCar(car: FleetCar, plan: PlanRule): Quote | null {
  if (!car.leaseAmount) return null;
  return build(car.leaseAmount, plan, car.statedPrice ?? null, "published");
}

/** Any price, using the stated "50% of the original car price" rule. */
export function quoteForPrice(price: number, plan: PlanRule): Quote | null {
  if (!Number.isFinite(price) || price <= 0 || plan.upfrontShareOfPrice == null) return null;
  const payNow = Math.round(price * plan.upfrontShareOfPrice);
  return build(payNow, plan, price, "rule");
}

export type ClampResult = { value: number; clamped: "low" | "high" | null };

export function clampPrice(price: number): ClampResult {
  if (price < PRICE_MIN) return { value: PRICE_MIN, clamped: "low" };
  if (price > PRICE_MAX) return { value: PRICE_MAX, clamped: "high" };
  return { value: Math.round(price / PRICE_STEP) * PRICE_STEP, clamped: null };
}
