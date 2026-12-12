/**
 * A blue-hour (or dawn) country road, drawn in perspective from the logo's own idea:
 * a two-lane road with a dashed centre line running to the horizon. It stands in for the mood
 * photographs until they exist (docs/IMAGE_PROMPTS.md), and it is never a photo of anything real.
 * Everything is computed here at build time; the browser only paints static SVG.
 */

type Tone = "dusk" | "dawn";

export interface SceneSpec {
  id: string;
  w: number;
  h: number;
  /** y of the horizon. */
  horizon: number;
  /** x of the vanishing point. */
  vpx: number;
  /** The road's edges where it meets the bottom of the frame. */
  roadL: number;
  roadR: number;
  tone: Tone;
  /** Depth (in near-distances) of an oncoming car's headlights. Dusk only. */
  lights?: number;
  seed: number;
}

// World units in metres: a 7 m two-lane road, 3 m dashes with 4.5 m gaps (the 2:3 rhythm).
const ROAD = 7;
const DASH = 3;
const GAP = 4.5;
const NEAR = 6;
const DASH_W = 0.16;
const EDGE_W = 0.13;
const EDGE_IN = 0.35;

const r1 = (n: number) => Math.round(n * 10) / 10;
const pt = (x: number, y: number) => `${r1(x)},${r1(y)}`;

function rng(seed: number) {
  let s = seed | 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function geometry(s: SceneSpec) {
  const ground = s.h - s.horizon;
  const cx0 = (s.roadL + s.roadR) / 2;
  const ppm0 = (s.roadR - s.roadL) / ROAD;
  const y = (z: number) => s.horizon + ground / z;
  const cx = (z: number) => s.vpx + (cx0 - s.vpx) / z;
  const ppm = (z: number) => ppm0 / z;
  /** A straight band at lateral offset `lat` metres, `width` metres wide, from depth z1 to z2. */
  const band = (lat: number, width: number, z1: number, z2: number) => {
    const a = cx(z1) + lat * ppm(z1);
    const b = cx(z2) + lat * ppm(z2);
    const w1 = (width * ppm(z1)) / 2;
    const w2 = (width * ppm(z2)) / 2;
    return [pt(a - w1, y(z1)), pt(a + w1, y(z1)), pt(b + w2, y(z2)), pt(b - w2, y(z2))].join(" ");
  };

  const far = 400;
  const road = band(0, ROAD, 0.92, far);
  const edges = [band(-(ROAD / 2 - EDGE_IN), EDGE_W, 0.92, far), band(ROAD / 2 - EDGE_IN, EDGE_W, 0.92, far)];

  const dashes: string[] = [];
  for (let d = NEAR * 0.8; d < NEAR * 160; d += DASH + GAP) {
    const z1 = d / NEAR;
    const z2 = (d + DASH) / NEAR;
    if (y(z1) - y(z2) < 0.45) break;
    dashes.push(band(0, DASH_W, z1, z2));
  }

  // Field rows converging on the vanishing point, faint.
  const rows = [6.5, 10, 15, 22, 32, 46, 66, 95].flatMap((m) => [-m, m]).map((lat) => {
    const zb = 0.92;
    return `M${pt(cx(zb) + lat * ppm(zb), y(zb))}L${pt(cx(far) + lat * ppm(far), y(far))}`;
  });

  let lights: { x: number; y: number; sep: number; scale: number } | null = null;
  if (s.lights) {
    const z = s.lights;
    lights = { x: cx(z) + (ROAD / 4) * ppm(z), y: y(z), sep: 1.5 * ppm(z), scale: ppm(z) };
  }
  return { road, edges, dashes, rows, lights };
}

/** A filled circle as path data, so several can share one path. */
const blob = (x: number, y: number, r: number) =>
  `M${r1(x - r)},${r1(y)}a${r1(r)},${r1(r)} 0 1,0 ${r1(2 * r)},0a${r1(r)},${r1(r)} 0 1,0 ${r1(-2 * r)},0Z`;

/**
 * Six eucalyptus silhouettes, base at (0, 0), about 30 units tall: a thin leaning trunk under an
 * airy crown of overlapping lumps. Placed many times with <use>, so the HTML stays small.
 */
function treeShapes(seed: number): string[] {
  const rand = rng(seed);
  return Array.from({ length: 6 }, () => {
    const trunk = 8 + rand() * 7;
    const crownW = 5.5 + rand() * 4.5;
    const crownH = 12 + rand() * 10;
    const lean = (rand() - 0.5) * 2.4;
    const top = -trunk - crownH;
    const parts = [`M-0.8,0L0.8,0L${r1(lean + 0.4)},${r1(-trunk - 3)}L${r1(lean - 0.4)},${r1(-trunk - 3)}Z`];
    // Many small lumps, loosely packed: eucalyptus crowns are airy and ragged, never a ball.
    const lumps = 7 + Math.floor(rand() * 4);
    for (let j = 0; j < lumps; j++) {
      const t = rand();
      const cy = -trunk - crownH * (0.12 + 0.82 * t);
      const spread = crownW * (0.55 + 0.45 * Math.sin(Math.PI * t));
      const cx = lean * (1 + t) + (rand() - 0.5) * spread * 1.5;
      const r = crownW * (0.2 + rand() * 0.2);
      parts.push(blob(cx, Math.max(cy, top + r), r));
    }
    return parts.join("");
  });
}

interface TreeSpot {
  x: number;
  y: number;
  k: number;
  v: number;
  flip: boolean;
}

/**
 * Where the trees stand: a far row along the field edges (gaps where the fields meet) and a few
 * nearer groves. Sizes scale with the frame height so both compositions match; trees shrink where
 * the road meets the horizon.
 */
function treeSpots(s: SceneSpec, layer: "far" | "near"): TreeSpot[] {
  const far = layer === "far";
  const rand = rng(s.seed + (far ? 5 : 9));
  const u = s.h / 900;
  const spots: TreeSpot[] = [];
  for (let x = -12 * u; x < s.w + 12 * u; x += (far ? 5 + rand() * 9 : 9 + rand() * 12) * u) {
    const density = far
      ? 0.55 + 0.45 * Math.sin(x / (s.w * 0.061) + s.seed) * Math.cos(x / (s.w * 0.027) + s.seed * 1.7)
      : Math.sin(x / (s.w * 0.11) + s.seed) - 0.5;
    if (far ? rand() > density : density < 0 || rand() < 0.25) continue;
    const nearRoad = Math.min(1, Math.abs(x - s.vpx) / (s.w * 0.035));
    const k = (far ? 0.5 + rand() * 0.5 : 0.95 + rand() * 0.55) * u * (0.35 + 0.65 * nearRoad);
    spots.push({ x, y: s.horizon + (far ? 1 : 3) * u, k, v: Math.floor(rand() * 6), flip: rand() < 0.5 });
  }
  return spots;
}

/** The low hedge along the field edge that the far trees stand in. */
function hedge(s: SceneSpec): string {
  const rand = rng(s.seed + 13);
  const u = s.h / 900;
  const step = 6 * u;
  const out: string[] = [`M${r1(-step)},${r1(s.horizon + 2)}`];
  for (let x = -step; x <= s.w + step; x += step) {
    out.push(`L${r1(x)},${r1(s.horizon + 1 - (1.2 + rand() * 2.6) * u)}`);
  }
  out.push(`L${r1(s.w + step)},${r1(s.horizon + 2)}Z`);
  return out.join("");
}

const PALETTE = {
  dusk: {
    sky: ["#0a1425", "#10203a", "#223b5b", "#36557a"],
    glow: "#a9c1dd",
    warm: "#e9b98f",
    field: ["#24384f", "#141a22", "#0f1216"],
    fieldGlow: "#55708f",
    road: ["#3c4b5e", "#1b2027", "#121519"],
    paint: "#e8edf3",
    trees: ["#20344f", "#3f5f83"],
    treesNear: ["#122036", "#2a4261"],
    rows: "#9fb6cf",
  },
  dawn: {
    sky: ["#8fa9c9", "#b9cce0", "#d8e3ee", "#e9eef4"],
    glow: "#f4f6f8",
    warm: "#f2d3b8",
    field: ["#aab6bd", "#5d6b75", "#20262d"],
    fieldGlow: "#e5ebf0",
    road: ["#7d8893", "#3a434c", "#191d22"],
    paint: "#f5f7f9",
    trees: ["#7a8fa3", "#b3c2cf"],
    treesNear: ["#62788d", "#9aaebf"],
    rows: "#ffffff",
  },
} as const;

export function RoadScene({ spec, className }: { spec: SceneSpec; className?: string }) {
  const s = spec;
  const p = PALETTE[s.tone];
  const g = geometry(s);
  const id = s.id;
  const lights = g.lights;
  const shapes = treeShapes(s.seed);
  const place = (t: TreeSpot) => `translate(${r1(t.x)} ${r1(t.y)}) scale(${(t.flip ? -t.k : t.k).toFixed(2)} ${t.k.toFixed(2)})`;

  return (
    <svg
      className={className}
      viewBox={`0 0 ${s.w} ${s.h}`}
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={p.sky[0]} />
          <stop offset=".38" stopColor={p.sky[1]} />
          <stop offset=".74" stopColor={p.sky[2]} />
          <stop offset="1" stopColor={p.sky[3]} />
        </linearGradient>
        <radialGradient
          id={`${id}-glow`}
          cx={s.vpx}
          cy={s.horizon}
          r={s.w * 0.42}
          gradientTransform={`translate(${s.vpx} ${s.horizon}) scale(1 ${s.tone === "dusk" ? 0.62 : 0.8}) translate(${-s.vpx} ${-s.horizon})`}
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor={p.glow} stopOpacity={s.tone === "dusk" ? 0.8 : 0.95} />
          <stop offset=".45" stopColor={p.glow} stopOpacity={s.tone === "dusk" ? 0.22 : 0.45} />
          <stop offset="1" stopColor={p.glow} stopOpacity="0" />
        </radialGradient>
        <radialGradient
          id={`${id}-warm`}
          cx={s.vpx}
          cy={s.horizon}
          r={s.w * 0.24}
          gradientTransform={`translate(${s.vpx} ${s.horizon}) scale(1 0.16) translate(${-s.vpx} ${-s.horizon})`}
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor={p.warm} stopOpacity={s.tone === "dusk" ? 0.5 : 0.75} />
          <stop offset="1" stopColor={p.warm} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-field`} x1="0" y1={s.horizon} x2="0" y2={s.h} gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor={p.field[0]} />
          <stop offset=".35" stopColor={p.field[1]} />
          <stop offset="1" stopColor={p.field[2]} />
        </linearGradient>
        <radialGradient
          id={`${id}-fglow`}
          cx={s.vpx}
          cy={s.horizon}
          r={s.w * 0.4}
          gradientTransform={`translate(${s.vpx} ${s.horizon}) scale(1 0.3) translate(${-s.vpx} ${-s.horizon})`}
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor={p.fieldGlow} stopOpacity=".55" />
          <stop offset="1" stopColor={p.fieldGlow} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-road`} x1="0" y1={s.horizon} x2="0" y2={s.h} gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor={p.road[0]} />
          <stop offset=".3" stopColor={p.road[1]} />
          <stop offset="1" stopColor={p.road[2]} />
        </linearGradient>
        <linearGradient id={`${id}-paint`} x1="0" y1={s.horizon} x2="0" y2={s.h} gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor={p.paint} stopOpacity=".25" />
          <stop offset=".5" stopColor={p.paint} stopOpacity=".55" />
          <stop offset="1" stopColor={p.paint} stopOpacity=".8" />
        </linearGradient>
        <linearGradient id={`${id}-trees`} x1="0" y1="0" x2="0" y2="1">
          <stop offset=".35" stopColor={p.trees[0]} />
          <stop offset="1" stopColor={p.trees[1]} />
        </linearGradient>
        <linearGradient id={`${id}-trees2`} x1="0" y1="0" x2="0" y2="1">
          <stop offset=".35" stopColor={p.treesNear[0]} />
          <stop offset="1" stopColor={p.treesNear[1]} />
        </linearGradient>
        {shapes.map((d, i) => (
          <path key={i} id={`${id}-t${i}`} d={d} />
        ))}
        {lights && (
          <radialGradient id={`${id}-lamp`}>
            <stop offset="0" stopColor="#fff6e8" stopOpacity=".95" />
            <stop offset=".18" stopColor="#ffe3bd" stopOpacity=".55" />
            <stop offset="1" stopColor="#ffd9a8" stopOpacity="0" />
          </radialGradient>
        )}
      </defs>

      <rect width={s.w} height={s.horizon + 2} fill={`url(#${id}-sky)`} />
      <rect width={s.w} height={s.horizon + 2} fill={`url(#${id}-glow)`} />
      <rect y={s.horizon - s.h * 0.12} width={s.w} height={s.h * 0.12 + 2} fill={`url(#${id}-warm)`} />

      <g fill={`url(#${id}-trees)`}>
        {treeSpots(s, "far").map((t, i) => (
          <use key={i} href={`#${id}-t${t.v}`} transform={place(t)} />
        ))}
      </g>
      <path d={hedge(s)} fill={p.trees[1]} />
      <rect y={s.horizon} width={s.w} height={s.h - s.horizon} fill={`url(#${id}-field)`} />
      <rect y={s.horizon} width={s.w} height={s.h - s.horizon} fill={`url(#${id}-fglow)`} />
      <g fill={`url(#${id}-trees2)`} opacity=".92">
        {treeSpots(s, "near").map((t, i) => (
          <use key={i} href={`#${id}-t${t.v}`} transform={place(t)} />
        ))}
      </g>
      <path d={g.rows.join("")} stroke={p.rows} strokeOpacity=".05" strokeWidth="1" fill="none" />

      <polygon points={g.road} fill={`url(#${id}-road)`} />
      <g fill={`url(#${id}-paint)`}>
        {g.edges.map((e, i) => (
          <polygon key={i} points={e} opacity=".7" />
        ))}
        {g.dashes.map((d, i) => (
          <polygon key={`d${i}`} points={d} />
        ))}
      </g>

      {lights && (
        <g>
          <ellipse
            cx={lights.x}
            cy={lights.y + lights.scale * 2.2}
            rx={lights.scale * 0.7}
            ry={lights.scale * 2.4}
            fill="#ffe3bd"
            opacity=".08"
          />
          <ellipse cx={lights.x} cy={lights.y} rx={lights.scale * 9} ry={lights.scale * 2.6} fill={`url(#${id}-lamp)`} opacity=".55" />
          <circle cx={lights.x - lights.sep / 2} cy={lights.y} r={lights.scale * 2.4} fill={`url(#${id}-lamp)`} />
          <circle cx={lights.x + lights.sep / 2} cy={lights.y} r={lights.scale * 2.4} fill={`url(#${id}-lamp)`} />
          <circle cx={lights.x - lights.sep / 2} cy={lights.y} r={Math.max(0.9, lights.scale * 0.16)} fill="#fff8ee" />
          <circle cx={lights.x + lights.sep / 2} cy={lights.y} r={Math.max(0.9, lights.scale * 0.16)} fill="#fff8ee" />
        </g>
      )}
    </svg>
  );
}

/** The three compositions used on the page (docs/PLAN.md section 9 framing). */
export const scenes = {
  heroDesktop: { id: "rs-hd", w: 1600, h: 900, horizon: 540, vpx: 1152, roadL: 860, roadR: 1540, tone: "dusk", lights: 11, seed: 7 },
  heroMobile: { id: "rs-hm", w: 900, h: 1600, horizon: 900, vpx: 486, roadL: 110, roadR: 830, tone: "dusk", lights: 9, seed: 3 },
  dawn: { id: "rs-dw", w: 1600, h: 900, horizon: 560, vpx: 800, roadL: 470, roadR: 1130, tone: "dawn", seed: 19 },
} satisfies Record<string, SceneSpec>;
