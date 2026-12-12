/**
 * Odometer figures: each digit is a strip of 0–9 that rolls to its value (right to left,
 * 30ms apart). When the shape of the number changes (₹4,20,000 → ₹10,40,000), the whole
 * figure ticks over instead. Plain DOM, so server markup and the client share one version.
 */

const isDigit = (c: string) => c >= "0" && c <= "9";
const shapeOf = (value: string) => value.replace(/\d/g, "0");
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const STRIP = "0\n1\n2\n3\n4\n5\n6\n7\n8\n9";

function cells(value: string): string {
  const chars = [...value];
  let left = chars.filter(isDigit).length;
  return chars
    .map((c) => {
      if (!isDigit(c)) return `<span class="odo-c">${esc(c)}</span>`;
      left -= 1;
      return `<span class="odo-d" style="--d:${c};--r:${left}"><span class="odo-s">${STRIP}</span></span>`;
    })
    .join("");
}

function track(value: string): string {
  return `<span class="odo-t" aria-hidden="true" data-shape="${esc(shapeOf(value))}">${cells(value)}</span>`;
}

/** Inner markup for <span class="odo" data-value={value}>. Screen readers get the plain value. */
export function odometerHTML(value: string): string {
  return `${track(value)}<span class="sr-only">${esc(value)}</span>`;
}

/** Update an odometer in place. `swap` forces a tick-over (reduced motion uses it always). */
export function setOdometer(root: HTMLElement, value: string, swap = false): void {
  if (root.dataset.value === value) return;
  root.dataset.value = value;
  const sr = root.querySelector(".sr-only");
  if (sr) sr.textContent = value;

  const current = root.querySelector<HTMLElement>(".odo-t:not([data-leaving])");
  if (current && !swap && current.dataset.shape === shapeOf(value)) {
    const digits = [...value].filter(isDigit);
    current.querySelectorAll<HTMLElement>(".odo-d").forEach((d, i) => d.style.setProperty("--d", digits[i]));
    return;
  }

  const holder = document.createElement("span");
  holder.innerHTML = track(value);
  const next = holder.firstElementChild as HTMLElement;
  next.dataset.entering = "";
  root.insertBefore(next, sr);
  if (current) {
    current.dataset.leaving = "";
    window.setTimeout(() => current.remove(), 320);
  }
  // Two frames so the entering state is styled before it transitions away.
  requestAnimationFrame(() => requestAnimationFrame(() => delete next.dataset.entering));
}
