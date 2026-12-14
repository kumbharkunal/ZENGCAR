import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type Lenis from "lenis";
import { resumeTravel } from "../nav/travel";
import type { Enhancer, MotionContext } from "./types";

/**
 * Enhancers by `data-enhance` value. Each is its own chunk, loaded only when its section exists.
 */
const registry: Record<string, () => Promise<{ default: Enhancer }>> = {
  hero: () => import("./enhancers/hero"),
  offer: () => import("./enhancers/offer"),
  road: () => import("./enhancers/road"),
  route: () => import("./enhancers/route"),
  headlight: () => import("./enhancers/headlight"),
};

/** Give the main thread back between setup steps so no single task runs long. */
const yieldToMain = () =>
  new Promise<void>((resolve) => {
    const s = (globalThis as { scheduler?: { yield?: () => Promise<void> } }).scheduler;
    if (s?.yield) s.yield().then(resolve);
    else setTimeout(resolve, 0);
  });

export async function start(): Promise<() => void> {
  gsap.registerPlugin(ScrollTrigger, CustomEase);
  CustomEase.create("out", "0.16,1,0.3,1");
  CustomEase.create("move", "0.65,0,0.35,1");
  CustomEase.create("sheet", "0.32,0.72,0,1");
  ScrollTrigger.config({ ignoreMobileResize: true });

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const cleanups: Array<() => void> = [];
  const html = document.documentElement;

  // Lenis on fine pointers only. Touch keeps native momentum; reduced motion keeps native scroll.
  let lenis: Lenis | null = null;
  if (fine && !reduce) {
    const { default: LenisCtor } = await import("lenis");
    lenis = new LenisCtor({ lerp: 0.1, autoRaf: false, anchors: true, stopInertiaOnNavigate: true });
    const l = lenis;
    l.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => l.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const onLock = (e: Event) => ((e as CustomEvent<boolean>).detail ? l.stop() : l.start());
    const onTravel = (e: Event) => {
      const id = (e as CustomEvent<{ id: string }>).detail?.id;
      const target = id ? document.getElementById(id) : null;
      if (!target) return;
      e.preventDefault();
      l.scrollTo(target);
    };
    window.addEventListener("zg:scroll-lock", onLock);
    window.addEventListener("zg:scroll-to", onTravel);
    cleanups.push(() => {
      window.removeEventListener("zg:scroll-lock", onLock);
      window.removeEventListener("zg:scroll-to", onTravel);
      gsap.ticker.remove(tick);
      l.destroy();
    });
  }

  // Lane rail fallback where CSS scroll timelines are missing (Firefox).
  if (!CSS.supports("animation-timeline: scroll()")) {
    const fill = document.querySelector<HTMLElement>(".lane-rail-fill");
    if (fill) {
      const st = ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => fill.style.setProperty("--progress", self.progress.toFixed(4)),
      });
      cleanups.push(() => st.kill());
    }
  }

  const ctx: MotionContext = { gsap, ScrollTrigger, reduce, fine, lenis };
  html.classList.add("motion-ready");

  for (const el of document.querySelectorAll<HTMLElement>("[data-enhance]")) {
    const load = registry[el.dataset.enhance ?? ""];
    if (!load) continue;
    try {
      const { default: enhance } = await load();
      const undo = enhance(el, ctx);
      if (undo) cleanups.push(undo);
    } catch {
      // One failed enhancer leaves its section static; the rest carry on.
    }
    await yieldToMain();
  }

  // Positions depend on the final fonts. The refresh jumps to the top to measure and back, which
  // stops a smooth scroll in flight, so a trip the menu started while this was loading carries on
  // afterwards. Two frames later: a smooth scroll started before those jumps reach the compositor
  // is dropped by it (seen in Chromium).
  const settle = () => {
    ScrollTrigger.refresh();
    requestAnimationFrame(() => requestAnimationFrame(() => resumeTravel()));
  };
  if (document.fonts) document.fonts.ready.then(settle);
  else settle();
  // Every enhancer is set up (the e2e tests and debugging read this).
  html.dataset.motion = "on";

  return () => {
    html.classList.remove("motion-ready");
    delete html.dataset.motion;
    cleanups.reverse().forEach((fn) => fn());
    ScrollTrigger.getAll().forEach((st) => st.kill());
  };
}
