import { setOdometer } from "@/lib/odometer";
import type { Enhancer } from "../types";

const NS = "http://www.w3.org/2000/svg";
/** The car holds this height on screen while the road scrolls under it. */
const LINE = 0.55;

interface Pt {
  x: number;
  y: number;
}
interface Sample extends Pt {
  len: number;
  angle: number;
}

/** Smooth curve through every point (Catmull-Rom as cubic Béziers). */
function curve(p: Pt[]): string {
  const f = (n: number) => Math.round(n * 10) / 10;
  let d = `M${f(p[0].x)} ${f(p[0].y)}`;
  for (let i = 0; i < p.length - 1; i++) {
    const p0 = p[i - 1] ?? p[i];
    const p1 = p[i];
    const p2 = p[i + 1];
    const p3 = p[i + 2] ?? p2;
    d += ` C${f(p1.x + (p2.x - p0.x) / 6)} ${f(p1.y + (p2.y - p0.y) / 6)} ${f(p2.x - (p3.x - p1.x) / 6)} ${f(p2.y - (p3.y - p1.y) / 6)} ${f(p2.x)} ${f(p2.y)}`;
  }
  return d;
}

/**
 * Signature moment 3, the page's peak. Draws a winding road through the step markers and drives a
 * small car down it as you scroll, lighting each marker it passes while the HUD counts the years.
 * Without this the section shows a straight road, every stone lit and the car parked at Year 5.
 */
const road: Enhancer = (el, { gsap, ScrollTrigger, reduce, fine }) => {
  if (reduce) return;
  const body = el.querySelector<HTMLElement>(".road-body");
  const list = el.querySelector<HTMLElement>(".road-steps");
  const hud = el.querySelector<HTMLElement>(".road-hud-odo");
  const parked = el.querySelector<SVGSVGElement>(".road-parked");
  if (!body || !list || !hud || !parked) return;

  const markers = [...list.querySelectorAll<HTMLElement>(".road-marker")];
  const lights = markers.map((m) => m.querySelector<HTMLElement>(".road-stone") ?? m);
  const isStone = lights.map((l) => l.classList.contains("road-stone"));
  if (markers.length < 2) return;

  const svg = document.createElementNS(NS, "svg");
  svg.classList.add("road-svg");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("focusable", "false");
  const layer = (cls: string) => {
    const p = document.createElementNS(NS, "path");
    p.classList.add(cls);
    svg.appendChild(p);
    return p;
  };
  const shoulder = layer("road-shoulder");
  const surface = layer("road-surface");
  const centre = layer("road-centre");
  const travel = layer("road-travel");

  const car = document.createElement("div");
  car.className = "road-car";
  car.setAttribute("aria-hidden", "true");
  const carSvg = parked.cloneNode(true) as SVGSVGElement;
  carSvg.removeAttribute("class");
  car.appendChild(carSvg);

  body.prepend(svg);
  body.appendChild(car);
  el.classList.add("is-live");

  let samples: Sample[] = [];
  let markerLens: number[] = [];
  let total = 0;
  let year = -1;
  let tween: ReturnType<typeof gsap.to> | null = null;
  let hudST: ReturnType<typeof ScrollTrigger.create> | null = null;
  const proxy = { y: 0 };

  const at = (y: number): Sample => {
    if (y <= samples[0].y) return samples[0];
    let lo = 0;
    let hi = samples.length - 1;
    if (y >= samples[hi].y) return samples[hi];
    while (hi - lo > 1) {
      const mid = (lo + hi) >> 1;
      if (samples[mid].y < y) lo = mid;
      else hi = mid;
    }
    const a = samples[lo];
    const b = samples[hi];
    const t = b.y === a.y ? 0 : (y - a.y) / (b.y - a.y);
    return { x: a.x + (b.x - a.x) * t, y, len: a.len + (b.len - a.len) * t, angle: a.angle + (b.angle - a.angle) * t };
  };

  const place = () => {
    if (samples.length === 0) return;
    const s = at(proxy.y);
    car.style.transform = `translate3d(${s.x.toFixed(1)}px, ${s.y.toFixed(1)}px, 0) rotate(${(s.angle - 90).toFixed(1)}deg)`;
    travel.style.strokeDashoffset = (total - s.len).toFixed(1);
    let stones = 0;
    markerLens.forEach((len, i) => {
      const on = s.len >= len - 2;
      lights[i].classList.toggle("is-lit", on);
      if (on && isStone[i]) stones += 1;
    });
    if (stones !== year) {
      year = stones;
      setOdometer(hud, String(stones));
    }
  };

  const build = () => {
    tween?.scrollTrigger?.kill();
    tween?.kill();
    hudST?.kill();

    const box = body.getBoundingClientRect();
    const olBox = list.getBoundingClientRect();
    const centres = markers.map((m) => {
      const r = m.getBoundingClientRect();
      return { x: r.left + r.width / 2 - box.left, y: r.top + r.height / 2 - box.top };
    });
    const colW = markers[0].getBoundingClientRect().width;
    const roadW = parseFloat(getComputedStyle(el).getPropertyValue("--road-w")) || 40;
    const sway = colW < 100 ? 10 : Math.min(36, (colW - roadW) / 2 - 4);
    const cx = centres[0].x;
    const top = olBox.top - box.top + roadW / 2;
    const bottom = olBox.bottom - box.top - roadW / 2;

    // Through every marker, swinging out to alternate sides between them.
    const pts: Pt[] = [{ x: cx, y: top }];
    let prev = pts[0];
    centres.forEach((c, i) => {
      pts.push({ x: cx + (i % 2 ? -sway : sway), y: (prev.y + c.y) / 2 });
      pts.push({ x: cx, y: c.y });
      prev = c;
    });
    pts.push({ x: cx + sway * 0.6, y: (prev.y + bottom) / 2 }, { x: cx, y: bottom });

    const d = curve(pts);
    svg.setAttribute("width", String(box.width));
    svg.setAttribute("height", String(box.height));
    svg.setAttribute("viewBox", `0 0 ${box.width} ${box.height}`);
    for (const p of [shoulder, surface, centre, travel]) p.setAttribute("d", d);
    shoulder.style.strokeWidth = `${roadW + 6}px`;
    surface.style.strokeWidth = `${roadW}px`;

    total = travel.getTotalLength();
    travel.style.strokeDasharray = `${total.toFixed(1)} ${total.toFixed(1)}`;

    const n = Math.max(240, Math.round(total / 3));
    samples = [];
    for (let i = 0; i <= n; i++) {
      const len = (total * i) / n;
      const p = travel.getPointAtLength(len);
      samples.push({ x: p.x, y: p.y, len, angle: 90 });
    }
    for (let i = 0; i < samples.length; i++) {
      const a = samples[Math.max(0, i - 2)];
      const b = samples[Math.min(samples.length - 1, i + 2)];
      samples[i].angle = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
    }
    markerLens = centres.map((c) => at(c.y).len);

    // The car parks just past the Year 5 stone, where the static version shows it.
    const y0 = top;
    const y5 = Math.min(bottom, centres[centres.length - 1].y + 46);
    proxy.y = y0;
    tween = gsap.to(proxy, {
      y: y5,
      ease: "none",
      onUpdate: place,
      scrollTrigger: {
        trigger: body,
        start: `top+=${y0.toFixed(0)} ${LINE * 100}%`,
        end: `top+=${y5.toFixed(0)} ${LINE * 100}%`,
        scrub: fine ? 0.6 : 0.3,
      },
    });
    // The year counter rides along while the car drives, and bows out once Year 5 has passed it.
    hudST = ScrollTrigger.create({
      trigger: body,
      start: `top+=${y0.toFixed(0)} 80%`,
      end: `top+=${y5.toFixed(0)} 30%`,
      onToggle: (self) => el.classList.toggle("hud-on", self.isActive),
    });
    place();
  };

  build();

  let raf = 0;
  let lastW = list.offsetWidth;
  let lastH = list.offsetHeight;
  const ro = new ResizeObserver(() => {
    if (list.offsetWidth === lastW && list.offsetHeight === lastH) return;
    lastW = list.offsetWidth;
    lastH = list.offsetHeight;
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(build);
  });
  ro.observe(list);

  return () => {
    ro.disconnect();
    cancelAnimationFrame(raf);
    tween?.scrollTrigger?.kill();
    tween?.kill();
    hudST?.kill();
    el.classList.remove("hud-on");
    svg.remove();
    car.remove();
    el.classList.remove("is-live");
    lights.forEach((l) => l.classList.remove("is-lit"));
    setOdometer(hud, "5", true);
  };
};

export default road;
