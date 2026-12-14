#!/usr/bin/env node
/**
 * Image masters for next/image.
 *
 * Reads public/images/raw/ (the AI mood images from docs/IMAGE_PROMPTS.md and the face-free
 * client frames listed in docs/ASSET_SOURCES.md), crops each to its target ratio with sharp and
 * writes a high-quality JPEG master to src/assets/images/. Then it writes
 * src/content/media.generated.ts with a static import for every master that exists and `null`
 * for the rest, so sections fall back to their drawn placeholders until an image arrives.
 *
 * next/image does the rest at request time: per-width AVIF/WebP, blur placeholders for static
 * imports, long-lived cache headers. public/images/raw/ is excluded from deploys (.vercelignore).
 *
 * Usage: npm run images
 */
import sharp from "sharp";
import { existsSync, mkdirSync, writeFileSync, rmSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const RAW = join(root, "public/images/raw");
const OUT = join(root, "src/assets/images");
const GENERATED = join(root, "src/content/media.generated.ts");

const any = (base) => ["png", "jpg", "jpeg", "webp"].map((ext) => `${base}.${ext}`);

/**
 * key: the media key used in src/content/media.ts
 * from: candidate raw files, first match wins
 * ratio: target width / height (null keeps the source ratio)
 * maxWidth: never upscale past the source; never store wider than this
 * focus: crop anchor for sharp ("centre", "attention", or a gravity like "right")
 * region: optional [left, top, width, height] as fractions of the source, applied before the ratio crop
 */
const jobs = [
  // AI mood images. Optional until generated in ChatGPT.
  { key: "heroDesktop", from: any("hero-desktop"), out: "hero-desktop.jpg", ratio: 16 / 9, maxWidth: 2560, focus: "centre", quality: 86 },
  { key: "heroMobile", from: any("hero-mobile"), out: "hero-mobile.jpg", ratio: 9 / 16, maxWidth: 1440, focus: "centre", quality: 86 },
  { key: "interiorDusk", from: any("interior-dusk"), out: "interior-dusk.jpg", ratio: 16 / 9, maxWidth: 2400, focus: "centre", quality: 84 },
  { key: "finalRoad", from: any("final-road"), out: "final-road.jpg", ratio: 16 / 9, maxWidth: 2560, focus: "centre", quality: 86 },
  { key: "finalRoadMobile", from: any("final-road"), out: "final-road-mobile.jpg", ratio: 9 / 16, maxWidth: 1080, focus: "centre", quality: 86 },

  // ZenGcar's own reels: frames cropped face-free at capture (docs/ASSET_SOURCES.md).
  { key: "carNexon", from: ["client/car-nexon.jpg"], out: "car-nexon.jpg", ratio: null, maxWidth: 720, quality: 90 },
  { key: "carAura", from: ["client/car-aura.jpg"], out: "car-aura.jpg", ratio: null, maxWidth: 720, quality: 90 },
  // The top strip of this frame is a cut-off line of banner text, so it is cropped away.
  { key: "carGrandVitara", from: ["client/car-grand-vitara.jpg"], out: "car-grand-vitara.jpg", ratio: 4 / 3, region: [0, 0.12, 1, 0.88], maxWidth: 720, quality: 90 },
  { key: "carScorpioN", from: ["client/car-scorpio-n.jpg"], out: "car-scorpio-n.jpg", ratio: null, maxWidth: 720, quality: 90 },
  { key: "carBolero", from: ["client/car-bolero.jpg"], out: "car-bolero.jpg", ratio: null, maxWidth: 720, quality: 90 },
  { key: "shopfront", from: ["client/shopfront.jpg"], out: "shopfront.jpg", ratio: null, maxWidth: 720, quality: 90 },
  { key: "lotRow", from: ["client/lot-row.jpg"], out: "lot-row.jpg", ratio: null, maxWidth: 720, quality: 90 },
  { key: "lotBanner", from: ["client/lot-banner.jpg"], out: "lot-banner.jpg", ratio: null, maxWidth: 720, quality: 90 },
  { key: "lotMahindra", from: ["client/lot-mahindra.jpg"], out: "lot-mahindra.jpg", ratio: null, maxWidth: 720, quality: 90 },
];

function cropBox(w, h, ratio, focus, region) {
  // The region first (fractions of the source), then the ratio crop inside it.
  const x0 = region ? Math.round(region[0] * w) : 0;
  const y0 = region ? Math.round(region[1] * h) : 0;
  const rw = region ? Math.min(w - x0, Math.round(region[2] * w)) : w;
  const rh = region ? Math.min(h - y0, Math.round(region[3] * h)) : h;
  if (!ratio) return { left: x0, top: y0, width: rw, height: rh };
  if (rw / rh > ratio) {
    const cw = Math.round(rh * ratio);
    const left = focus === "left" ? 0 : focus === "right" ? rw - cw : Math.round((rw - cw) / 2);
    return { left: x0 + left, top: y0, width: cw, height: rh };
  }
  const ch = Math.round(rw / ratio);
  const top = focus === "top" ? 0 : focus === "bottom" ? rh - ch : Math.round((rh - ch) / 2);
  return { left: x0, top: y0 + top, width: rw, height: ch };
}

mkdirSync(OUT, { recursive: true });
const made = new Map();
const report = [];

for (const job of jobs) {
  const src = job.from.map((f) => join(RAW, f)).find((p) => existsSync(p));
  if (!src) {
    report.push(`  - ${job.key}: no raw file (${job.from[0]}), placeholder stays`);
    continue;
  }
  const meta = await sharp(src).metadata();
  const box = cropBox(meta.width, meta.height, job.ratio, job.focus, job.region);
  const width = Math.min(job.maxWidth, box.width);
  const outPath = join(OUT, job.out);
  const info = await sharp(src)
    .rotate()
    .extract(box)
    .resize({ width, withoutEnlargement: true })
    .removeAlpha()
    .toColourspace("srgb")
    .jpeg({ quality: job.quality, mozjpeg: true, chromaSubsampling: "4:4:4" })
    .toFile(outPath);
  made.set(job.key, job.out);
  report.push(`  ✓ ${job.key}: ${meta.width}×${meta.height} → ${info.width}×${info.height}, ${(info.size / 1024).toFixed(0)} KB`);
}

// The share card gets its own softened copy of the hero: card-sized, with the grain blurred away, so
// its PNG stays small enough for chat previews (WhatsApp is the channel that matters here).
const OG_HERO = join(root, "assets/og/hero.jpg");
if (made.has("heroDesktop")) {
  const og = await sharp(join(OUT, made.get("heroDesktop")))
    .resize({ width: 1200, height: 675, fit: "cover" })
    .blur(1.2)
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(OG_HERO);
  report.push(`  ✓ share card background: assets/og/hero.jpg, ${(og.size / 1024).toFixed(0)} KB`);
} else if (existsSync(OG_HERO)) {
  rmSync(OG_HERO);
}

// Remove every master this run did not make (its job was dropped or its raw file deleted), so a
// stale image never ships. Raw files are committed, so a fresh clone rebuilds the same set.
const kept = new Set(made.values());
for (const f of readdirSync(OUT)) if (!kept.has(f)) rmSync(join(OUT, f));

const lines = [
  "// Generated by scripts/optimize-images.mjs (npm run images). Do not edit by hand.",
  "// A key is null until its raw image exists in public/images/raw/.",
  'import type { StaticImageData } from "next/image";',
];
for (const [key, file] of made) lines.push(`import ${key} from "@/assets/images/${file}";`);
lines.push("", "export const generated: Record<string, StaticImageData | null> = {");
for (const job of jobs) lines.push(`  ${job.key}: ${made.has(job.key) ? job.key : "null"},`);
lines.push("};", "");
writeFileSync(GENERATED, lines.join("\n"));

console.log(`Images → src/assets/images\n${report.join("\n")}\nWrote src/content/media.generated.ts (${made.size}/${jobs.length} present)`);
