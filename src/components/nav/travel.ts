/**
 * Travel to a section. The motion runtime cancels this event when Lenis is running and
 * scrolls with Lenis instead; otherwise the browser scrolls natively (scroll-padding-top on <html>
 * handles the nav offset). Focus moves to the section so keyboard users continue from there.
 */
export function travelTo(id: string) {
  const target = document.getElementById(id);
  if (!target) return;
  const handled = !window.dispatchEvent(new CustomEvent("zg:scroll-to", { detail: { id }, cancelable: true }));
  if (!handled) {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  }
  history.replaceState(null, "", `#${id}`);
  target.focus({ preventScroll: true });
}
