import type gsapType from "gsap";
import type { ScrollTrigger as ScrollTriggerType } from "gsap/ScrollTrigger";
import type Lenis from "lenis";

export interface MotionContext {
  gsap: typeof gsapType;
  ScrollTrigger: typeof ScrollTriggerType;
  /** prefers-reduced-motion: calm but complete (doctrine M12). */
  reduce: boolean;
  /** Fine pointer with hover (desktop). Phones get the same moments, adapted. */
  fine: boolean;
  lenis: Lenis | null;
}

/** Sets up one section's motion. Returns a cleanup. Must leave the section complete if it bails. */
export type Enhancer = (el: HTMLElement, ctx: MotionContext) => void | (() => void);
