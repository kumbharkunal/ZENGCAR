const inr = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 });

/** ₹4,20,000 (Indian digit grouping). */
export function formatINR(amount: number): string {
  return `₹${inr.format(Math.round(amount))}`;
}

/** 4,20,000 without the rupee sign, for odometer digits. */
export function formatGrouped(amount: number): string {
  return inr.format(Math.round(amount));
}

/**
 * ₹4.20 lakh, ₹13 lakh, ₹2.18 lakh.
 * Two decimals like ZenGcar's own posts; whole lakhs drop the decimals.
 * Rounds in integer space: Intl would round the double 2.175 down to "2.17".
 */
export function formatLakh(amount: number): string {
  const hundredths = Math.round(amount / 1000);
  const whole = Math.floor(hundredths / 100);
  const frac = hundredths % 100;
  return frac === 0 ? `₹${whole} lakh` : `₹${whole}.${String(frac).padStart(2, "0")} lakh`;
}

/** "20%" with no decimals; "about" belongs in the sentence, not here. */
export function formatPercent(share: number): string {
  return `${Math.round(share * 100)}%`;
}
