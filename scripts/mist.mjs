#!/usr/bin/env node
/**
 * Procedural ground mist for the hero and the placeholders: two soft fog layers that tile
 * horizontally, so CSS can drift them sideways at two rates. White with alpha, denser near the
 * ground. Deterministic (seeded), so re-running gives the same files.
 *
 * Output: public/textures/mist-far.webp, public/textures/mist-near.webp, rendered at a quarter
 * of their display size: the fog is soft and only its alpha is used (as a CSS mask), so the
 * browser scales it up four times for free and the files stay a few KB (the far layer is the
 * hero's largest paint, so its bytes sit on the LCP path).
 * Also assets/og/mist.png, the same fog as a PNG for the Open Graph image (Satori reads PNG).
 * Usage: node scripts/mist.mjs
 */
import sharp from "sharp";
import { mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = join(root, "public/textures");
mkdirSync(OUT, { recursive: true });

function mulberry32(seed) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Value noise on a lattice that wraps every `px` cells in x (and `py` in y). */
function lattice(px, py, rnd) {
  const g = new Float32Array(px * py).map(() => rnd());
  const s = (t) => t * t * t * (t * (t * 6 - 15) + 10);
  return (x, y) => {
    const xi = Math.floor(x), yi = Math.floor(y);
    const u = s(x - xi), v = s(y - yi);
    const x0 = ((xi % px) + px) % px, x1 = (x0 + 1) % px;
    const y0 = ((yi % py) + py) % py, y1 = (y0 + 1) % py;
    const a = g[y0 * px + x0], b = g[y0 * px + x1], c = g[y1 * px + x0], d = g[y1 * px + x1];
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  };
}

/**
 * width × height texture; cells = lattice cells across the width at the base octave.
 * Each octave doubles the cells, so every octave still wraps at the texture edge.
 */
function mist({ width, height, cells, octaves, seed, floor, gain, maxAlpha, groundBias, stretch }, [r, g, b]) {
  const rnd = mulberry32(seed);
  const layers = Array.from({ length: octaves }, (_, k) => {
    const cx = cells * 2 ** k;
    return { cx, n: lattice(cx, 4096, rnd) };
  });
  const buf = Buffer.alloc(width * height * 4);
  for (let y = 0; y < height; y++) {
    const fy = y / height;
    // Denser towards the ground, fading out to nothing at the top edge.
    const falloff = Math.pow(Math.min(1, fy / groundBias), 1.6);
    const top = Math.min(1, fy / 0.18);
    for (let x = 0; x < width; x++) {
      let sum = 0, amp = 1, norm = 0;
      for (const { cx, n } of layers) {
        const scale = cx / width;
        sum += amp * n(x * scale, y * scale * stretch + 17.3);
        norm += amp;
        amp *= gain;
      }
      const v = sum / norm;
      let a = Math.max(0, (v - floor) / (1 - floor));
      a = a * a * (3 - 2 * a);
      a *= falloff * top * maxAlpha;
      const i = (y * width + x) * 4;
      buf[i] = r;
      buf[i + 1] = g;
      buf[i + 2] = b;
      // ±0.5 LSB dither so the soft alpha never bands.
      buf[i + 3] = Math.max(0, Math.min(255, Math.round(Math.min(1, a) * 255 + (rnd() - 0.5))));
    }
  }
  return buf;
}

// colour: the layer's fog tint on the page (the hero CSS sets each layer's opacity).
const layers = [
  { name: "mist-far", colour: [169, 193, 221], width: 400, height: 90, cells: 4, octaves: 5, seed: 7, floor: 0.3, gain: 0.5, maxAlpha: 0.5, groundBias: 0.9, stretch: 3.5 },
  { name: "mist-near", colour: [205, 220, 236], width: 400, height: 75, cells: 3, octaves: 5, seed: 23, floor: 0.36, gain: 0.55, maxAlpha: 0.62, groundBias: 0.8, stretch: 4.5 },
];
const WHITE = [236, 241, 247];
const white = {};

for (const l of layers) {
  const raw = mist(l, l.colour);
  white[l.name] = await sharp(mist(l, WHITE), { raw: { width: l.width, height: l.height, channels: 4 } }).blur(0.8).png().toBuffer();
  const info = await sharp(raw, { raw: { width: l.width, height: l.height, channels: 4 } })
    .blur(0.8)
    .webp({ quality: 40, alphaQuality: 72, effort: 6 })
    .toFile(join(OUT, `${l.name}.webp`));
  console.log(`${l.name}.webp ${info.width}×${info.height} ${(info.size / 1024).toFixed(1)} KB`);
}

// The Open Graph renderer reads PNG, not WebP: one combined layer at half size (the card
// shows it at 1200 wide), palette-quantised to stay well inside the 500 KB OG bundle limit.
mkdirSync(join(root, "assets/og"), { recursive: true });
const far = await sharp(white["mist-far"]).resize(600, 135).toBuffer();
const near = await sharp(white["mist-near"]).resize(600, 112).toBuffer();
const og = await sharp({ create: { width: 600, height: 135, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
  .composite([{ input: far, top: 0, left: 0 }, { input: near, top: 23, left: 0 }])
  .png({ compressionLevel: 9, palette: true, quality: 70, dither: 1 })
  .toFile(join(root, "assets/og/mist.png"));
console.log(`assets/og/mist.png 600×135 ${(og.size / 1024).toFixed(1)} KB`);
