import { sources, type Source } from "./sources";

export interface PlanRule {
  id: "half-back" | "twenty";
  /** claim-only: the headline is public but the mechanics are not, so the UI hides it. */
  status: "published" | "claim-only";
  /** Share of the car's price paid up front. 0.5 = "Pay just 50% of the original car price". */
  upfrontShareOfPrice: number | null;
  /** Share of the upfront payment returned at the end. 0.5 = "paid amount ka 50% wapas". */
  refundShareOfUpfront: number | null;
  termYears: 5;
  endOfTerm: "return" | "keep" | "unknown";
  payment: "one-time";
  sources: Source[];
  todo?: string;
}

/**
 * The one mechanic ZenGcar publishes. Quoted rupee amounts came in at 38–44% of the
 * stated price, so the 50% rule is used only as an upper-bound estimate.
 */
export const halfBackPlan: PlanRule = {
  id: "half-back",
  status: "published",
  upfrontShareOfPrice: 0.5,
  refundShareOfUpfront: 0.5,
  termYears: 5,
  endOfTerm: "return",
  payment: "one-time",
  sources: [sources.halfPlan, sources.halfPlanSep, sources.instagramProfile],
  todo:
    "TODO(client): confirm the base for the 50% (ex-showroom or on-road), what the refund asterisk covers, and when the refund is paid.",
};

/**
 * "Use the car for 5 years at just 20% of on-road price" appears in the bio and on the
 * side board, with no mechanics. It matches the net cost of the half-back plan on the Nexon
 * (₹2.10 lakh of ₹10.40 lakh), so it is kept here and hidden until ZenGcar explains it.
 */
export const twentyClaim: PlanRule = {
  id: "twenty",
  status: "claim-only",
  upfrontShareOfPrice: null,
  refundShareOfUpfront: null,
  termYears: 5,
  endOfTerm: "unknown",
  payment: "one-time",
  sources: [sources.instagramProfile, sources.groundPostCollab],
  todo: "TODO(client): is “20% of on-road price” the net cost of the same plan, or a second plan?",
};

export const plans = [halfBackPlan, twentyClaim];
