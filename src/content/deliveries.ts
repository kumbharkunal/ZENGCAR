import { sources, type Source } from "./sources";

export interface Delivery {
  /** ISO date of the post. */
  date: string;
  /** What the reel shows, in neutral words. No names: customers are not identified on the site. */
  label: string;
  source: Source;
}

/**
 * Handover reels from ZenGcar's Instagram, newest first. Every one shows the customer's face,
 * so the site links to them and shows no picture of people (TODO(client): consent, CLIENT_CHECKLIST 17).
 */
export const deliveries: Delivery[] = [
  { date: "2026-12-09", label: "A new car handed over", source: sources.delivery9Dec },
  { date: "2026-11-25", label: "One customer, two cars", source: sources.delivery25Nov },
  { date: "2026-11-16", label: "A new car unveiled", source: sources.delivery16Nov },
  { date: "2026-11-11", label: "Keys handed over", source: sources.delivery11Nov },
  { date: "2026-11-09", label: "Another car handed over", source: sources.delivery9Nov },
  { date: "2026-10-26", label: "A Mahindra Thar ROXX handed over", source: sources.tharRoxx },
];

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "9 Dec 2026", formatted without Intl so server and client always agree. */
export function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
}
