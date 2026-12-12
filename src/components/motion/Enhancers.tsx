"use client";

import { useEffect } from "react";

/**
 * Loads the motion runtime once the page is idle. Every section is complete HTML without it;
 * the runtime only adds scroll-linked motion on top (docs/PLAN.md section 8).
 */
export function Enhancers() {
  useEffect(() => {
    let stop: (() => void) | undefined;
    let cancelled = false;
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
    const idle = "requestIdleCallback" in window;
    const handle = idle ? window.requestIdleCallback(run, { timeout: 2500 }) : window.setTimeout(run, 300);
    return () => {
      cancelled = true;
      if (idle) window.cancelIdleCallback(handle);
      else window.clearTimeout(handle);
      stop?.();
    };
  }, []);
  return null;
}
