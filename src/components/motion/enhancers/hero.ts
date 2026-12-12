import type { Enhancer } from "../types";

/** Hero on scroll: the road pushes in a little and the two mist layers drift at different rates. */
const hero: Enhancer = (el, { gsap, reduce, fine }) => {
  if (reduce) return;
  const push = el.querySelector(".hero-push");
  const far = el.querySelector(".hero-mist--far");
  const near = el.querySelector(".hero-mist--near");
  if (!push || !far || !near) return;
  const k = fine ? 1 : 0.5;

  const tl = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: fine ? true : 0.3 },
  });
  tl.to(push, { scale: 1 + 0.06 * k }, 0)
    .to(far, { x: -40 * k }, 0)
    .to(near, { x: -96 * k }, 0);

  return () => {
    tl.scrollTrigger?.kill();
    tl.kill();
    gsap.set([push, far, near], { clearProps: "transform" });
  };
};

export default hero;
