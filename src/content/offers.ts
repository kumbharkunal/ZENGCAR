import { sources, type Source } from "./sources";

export interface Offer {
  id: string;
  text: string;
  /** Inclusive start, ISO timestamp with the India offset. */
  validFrom: string;
  /** Exclusive end, ISO timestamp with the India offset. */
  validUntil: string;
  source: Source;
  todo?: string;
}

/**
 * Time-boxed offers. An inline script in <head> checks the visitor's clock against these
 * dates before first paint, so an expired note never shows and never shifts the layout.
 */
export const offers: Offer[] = [
  {
    id: "dec-2026",
    text: "₹21,000 off cars in stock this December.",
    validFrom: "2026-12-01T00:00:00+05:30",
    validUntil: "2027-01-01T00:00:00+05:30",
    source: sources.decemberOffer,
    todo: "TODO(client): confirm the ₹21,000 offer ends on 31 December and how it applies with the refund.",
  },
];

export function isOfferLive(offer: Offer, now: Date = new Date()): boolean {
  const t = now.getTime();
  return t >= Date.parse(offer.validFrom) && t < Date.parse(offer.validUntil);
}
