import { setOdometer } from "@/lib/odometer";
import type { Enhancer } from "../types";

/**
 * Signature moment 2: the offer in one glance. Each step sets the stage as it crosses the reading
 * line (the fill, the hatch, the label, the odometer). CSS transitions do the moving, so a fast
 * scroll retargets them mid-flight instead of queueing tweens.
 */
const offer: Enhancer = (el, { ScrollTrigger, reduce }) => {
  if (reduce) return;
  // Live mode changes the section's height. If the reader is already in or past it (a fast first
  // scroll, a reload, a link), it stays in its complete static form rather than jump under them.
  if (el.getBoundingClientRect().top < window.innerHeight) return;
  const steps = [...el.querySelectorAll<HTMLElement>(".offer-step")];
  const odo = el.querySelector<HTMLElement>(".offer-odo");
  const label = el.querySelector<HTMLElement>(".offer-stage-label");
  if (steps.length === 0 || !odo || !label) return;

  const finalLabel = label.textContent ?? "";
  const finalValue = odo.dataset.value ?? "";
  let current = -1;

  const show = (i: number) => {
    if (i === current) return;
    current = i;
    const step = steps[i];
    steps.forEach((s, j) => s.toggleAttribute("data-active", j === i));
    el.dataset.stage = step.dataset.step ?? "";
    label.textContent = step.dataset.label ?? "";
    setOdometer(odo, step.dataset.value ?? "");
  };

  el.classList.add("is-live");
  show(0);

  const triggers = steps.map((step, i) =>
    ScrollTrigger.create({
      trigger: step,
      start: "top 62%",
      end: "bottom 62%",
      onToggle: (self) => {
        if (self.isActive) show(i);
      },
    }),
  );

  // The step under the reading line, worked out from the scroll position. A fast flick can jump
  // clean over a step's band without toggling it, so the whole section re-syncs on every update
  // and once more as it leaves in either direction.
  const sync = () => {
    let idx = 0;
    triggers.forEach((t, i) => {
      if (window.scrollY >= t.start) idx = i;
    });
    show(idx);
  };
  sync();
  const watch = ScrollTrigger.create({
    trigger: el,
    start: "top bottom",
    end: "bottom top",
    onUpdate: sync,
    onLeave: sync,
    onLeaveBack: sync,
  });
  ScrollTrigger.addEventListener("refresh", sync);

  return () => {
    ScrollTrigger.removeEventListener("refresh", sync);
    watch.kill();
    triggers.forEach((t) => t.kill());
    el.classList.remove("is-live");
    delete el.dataset.stage;
    steps.forEach((s) => s.removeAttribute("data-active"));
    label.textContent = finalLabel;
    setOdometer(odo, finalValue, true);
  };
};

export default offer;
