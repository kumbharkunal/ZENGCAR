"use client";

import { useEffect } from "react";

/** Any of these means a reader is here and about to move: time to load the motion. */
const WAKE = ["scroll", "wheel", "touchstart", "pointerdown", "keydown", "mousemove"] as const;

/**
 * Loads the motion runtime when the reader first moves (scroll, touch, key, pointer). Every
 * section is complete HTML without it; the runtime only adds scroll-linked motion on top
 * (docs/PLAN.md section 8). Waiting for a first input keeps its setup (GSAP, ScrollTrigger and
 * the enhancers measuring the page) out of the first seconds on a slow phone, and costs nothing
 * for a visitor who reads the hero and leaves. A page restored mid-scroll or opened on an anchor
 * loads it straight away.
 */
export function Enhancers() {
  useEffect(() => {
    let stop: (() => void) | undefined;
    let cancelled = false;
    let woken = false;
    let idleHandle = 0;
    const idle = "requestIdleCallback" in window;

    const run = () => {
      import("./runtime")
        .then(({ start }) => start())
        .then((cleanup) => {
          if (cancelled) cleanup();
          else stop = cleanup;
        })
        .catch(() => {
          // Motion is an enhancement. If it fails to load, the page stays complete and static.
        });
    };
    const wake = () => {
      if (woken) return;
      woken = true;
      WAKE.forEach((t) => window.removeEventListener(t, wake));
      // Let the input that woke us paint first.
      idleHandle = idle ? window.requestIdleCallback(run, { timeout: 500 }) : window.setTimeout(run, 50);
    };

    if (window.scrollY > 0 || window.location.hash) wake();
    else WAKE.forEach((t) => window.addEventListener(t, wake, { passive: true }));

    return () => {
      cancelled = true;
      WAKE.forEach((t) => window.removeEventListener(t, wake));
      if (idle) window.cancelIdleCallback(idleHandle);
      else window.clearTimeout(idleHandle);
      stop?.();
    };
  }, []);
  return null;
}
