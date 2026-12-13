import type { Enhancer } from "../types";

/**
 * The lane line's last stretch: the dashed route to the showroom pin draws itself once, when the
 * map comes into view. Without this (or with reduced motion) the route is simply there.
 */
const route: Enhancer = (el, { reduce }) => {
  if (reduce) return;
  const map = el.querySelector(".map-svg");
  if (!map) return;
  // Already on screen or passed: leave the route drawn instead of wiping it in front of the reader.
  if (map.getBoundingClientRect().top < window.innerHeight) return;

  el.dataset.route = "hidden";
  const io = new IntersectionObserver(
    ([entry]) => {
      if (!entry?.isIntersecting) return;
      io.disconnect();
      // One frame with the hidden state styled, so the transition has a start.
      requestAnimationFrame(() => requestAnimationFrame(() => (el.dataset.route = "drawn")));
    },
    { rootMargin: "0px 0px -25% 0px" },
  );
  io.observe(map);

  return () => {
    io.disconnect();
    delete el.dataset.route;
  };
};

export default route;
