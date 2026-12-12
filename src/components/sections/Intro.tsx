import { Lockup } from "@/components/brand/Logo";

/**
 * Signature moment 1: the lanes arrive. Pure CSS, first visit in a tab only, under 1.2s.
 * The boot script in layout.tsx turns it on before first paint and ends it on any input.
 * It never takes pointer events, and the hero is already painted underneath it.
 */
export function Intro() {
  return (
    <div className="intro" aria-hidden="true">
      <Lockup id="intro-logo" className="intro-logo logo-night" />
    </div>
  );
}
