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
  { key: "carGrandVitara", from: ["client/car-grand-vitara.jpg"], out: "car-grand-vitara.jpg", ratio: null, maxWidth: 720, quality: 90 },
  { key: "carScorpioN", from: ["client/car-scorpio-n.jpg"], out: "car-scorpio-n.jpg", ratio: null, maxWidth: 720, quality: 90 },
  { key: "carBolero", from: ["client/car-bolero.jpg"], out: "car-bolero.jpg", ratio: null, maxWidth: 720, quality: 90 },
  { key: "shopfront", from: ["client/shopfront.jpg"], out: "shopfront.jpg", ratio: null, maxWidth: 720, quality: 90 },
  { key: "lotRow", from: ["client/lot-row.jpg"], out: "lot-row.jpg", ratio: null, maxWidth: 720, quality: 90 },
  { key: "lotBanner", from: ["client/lot-banner.jpg"], out: "lot-banner.jpg", ratio: null, maxWidth: 720, quality: 90 },
  { key: "lotMahindra", from: ["client/lot-mahindra.jpg"], out: "lot-mahindra.jpg", ratio: null, maxWidth: 720, quality: 90 },
];

function cropBox(w, h, ratio, focus) {
  if (!ratio) return { left: 0, top: 0, width: w, height: h };
  if (w / h > ratio) {
    const cw = Math.round(h * ratio);
    const left = focus === "left" ? 0 : focus === "right" ? w - cw : Math.round((w - cw) / 2);
    return { left, top: 0, width: cw, height: h };
  }
  const ch = Math.round(w / ratio);
  const top = focus === "top" ? 0 : focus === "bottom" ? h - ch : Math.round((h - ch) / 2);
  return { left: 0, top, width: w, height: ch };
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
  const box = cropBox(meta.width, meta.height, job.ratio, job.focus);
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
