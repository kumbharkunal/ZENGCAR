import type { Enhancer } from "../types";

/**
 * Signature moment 5: the footer wordmark rises out of the dark and only the G switches on.
 * It only goes dark while it is still below the screen, so it never switches off in view.
 */
const headlight: Enhancer = (el, { reduce }) => {
  if (reduce) return;
  const mark = el.querySelector<HTMLElement>(".footer-mark");
  if (!mark || mark.getBoundingClientRect().top < window.innerHeight) return;

  mark.classList.add("is-dark");
  const io = new IntersectionObserver(
    ([entry]) => {
      if (!entry?.isIntersecting) return;
      io.disconnect();
      mark.classList.remove("is-dark");
    },
    { rootMargin: "0px 0px -12% 0px" },
  );
  io.observe(mark);

  return () => {
    io.disconnect();
    mark.classList.remove("is-dark");
  };
};

export default headlight;
