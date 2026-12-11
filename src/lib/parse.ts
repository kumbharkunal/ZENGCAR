/**
 * Reads a car price typed the ways people in India write it:
 * 870000 · 8,70,000 · ₹8,70,000 · 8.7 lakh · 8.7L · 8.7 lac · 8.7 lakhs · 1.2 crore.
 * Returns null for anything else.
 */
export function parsePrice(input: string): number | null {
  const s = input
    .toLowerCase()
    .replace(/[₹,\s]/g, "")
    .replace(/^rs\.?/, "")
    .replace(/\/-$/, "");
  if (!s) return null;

  const match = s.match(/^(\d+(?:\.\d+)?)(lakhs?|lacs?|l|crores?|cr)?$/);
  if (!match) return null;

  const value = Number(match[1]);
  if (!Number.isFinite(value)) return null;

  const unit = match[2];
  if (!unit) return Math.round(value);
  if (unit.startsWith("c")) return Math.round(value * 10_000_000);
  return Math.round(value * 100_000);
}
