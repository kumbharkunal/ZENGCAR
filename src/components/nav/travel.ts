/** The last trip started from the menu, so the motion runtime can finish it (see resumeTravel). */
let last = { id: "", at: -Infinity };
let listening = false;

/** A reader who scrolls, touches or types after a trip has taken over: nothing resumes it. */
function release(e: Event) {
  if (e.timeStamp > last.at) last.at = -Infinity;
}

/**
 * Scroll to a section. The motion runtime cancels this event when Lenis is running and scrolls
 * with Lenis instead; otherwise the browser scrolls natively (scroll-padding-top on <html>
 * handles the nav offset).
 */
function scrollToSection(target: HTMLElement) {
  const handled = !window.dispatchEvent(new CustomEvent("zg:scroll-to", { detail: { id: target.id }, cancelable: true }));
  if (!handled) {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  }
}

/** Travel to a section. Focus moves to it so keyboard users continue from there. */
export function travelTo(id: string) {
  const target = document.getElementById(id);
  if (!target) return;
  scrollToSection(target);
  last = { id, at: performance.now() };
  if (!listening) {
    listening = true;
    for (const type of ["wheel", "touchstart", "keydown"]) window.addEventListener(type, release, { passive: true });
  }
  history.replaceState(null, "", `#${id}`);
  target.focus({ preventScroll: true });
}

/**
 * The motion runtime loads on the first input, which can be the tap that opens the menu. If its
 * setup lands while a trip is still under way, its refresh puts the scroll position back (which
 * stops a smooth scroll) and a section going live can change height. The runtime calls this once
 * it is set up, and a trip that started in the last few seconds carries on from where it is.
 */
export function resumeTravel(within = 4000) {
  if (performance.now() - last.at > within) return;
  const target = document.getElementById(last.id);
  if (target) scrollToSection(target);
}
