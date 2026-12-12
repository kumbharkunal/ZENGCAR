#!/usr/bin/env node
/**
 * App icons from the redrawn mark (src/components/brand/mark-paths.ts):
 * the night-tint ribbons on a dusk tile, so the icon reads on light and dark tab strips.
 *
 *   src/app/icon.svg          vector tab icon (rounded tile)
 *   src/app/favicon.ico       16/32/48 PNG-in-ICO fallback
 *   src/app/apple-icon.png    180×180, full bleed (iOS rounds it)
 *   public/icons/icon-192.png, icon-512.png   web manifest (full bleed, mark inside the safe zone)
 *
 * Usage: node scripts/icons.mjs
 */
import sharp from "sharp";
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const ts = readFileSync(join(root, "src/components/brand/mark-paths.ts"), "utf8");
const get = (name) => ts.match(new RegExp(`export const ${name} = "([^"]+)"`))[1];
const GREY = get("MARK_GREY");
const BLUE = get("MARK_BLUE");
const [, , MW, MH] = get("MARK_VIEWBOX").split(" ").map(Number);

const DUSK = "#0e1a2e";

/** size: tile px; markShare: mark width as a share of the tile; radius: corner radius share. */
function tileSvg(size, markShare, radius) {
  const w = size * markShare;
  const s = w / MW;
  const h = MH * s;
  const x = (size - w) / 2;
  const y = (size - h) / 2;
  const r = size * radius;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}">
<defs>
<linearGradient id="g" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#8a9198"/><stop offset="1" stop-color="#d3d8dd"/></linearGradient>
<linearGradient id="b" x1=".3" y1="1" x2=".7" y2="0"><stop offset="0" stop-color="#2f6dbb"/><stop offset=".55" stop-color="#3d8fd0"/><stop offset="1" stop-color="#6cc4ea"/></linearGradient>
<radialGradient id="sky" cx=".5" cy=".1" r="1"><stop offset="0" stop-color="#1b2f4d"/><stop offset="1" stop-color="${DUSK}"/></radialGradient>
</defs>
<rect width="${size}" height="${size}" rx="${r.toFixed(2)}" fill="url(#sky)"/>
<g transform="translate(${x.toFixed(3)} ${y.toFixed(3)}) scale(${s.toFixed(5)})">
<path fill="url(#g)" fill-rule="evenodd" d="${GREY}"/>
<path fill="url(#b)" fill-rule="evenodd" d="${BLUE}"/>
</g>
</svg>`;
}

const png = (svg, size) => sharp(Buffer.from(svg), { density: 72 * 4 }).resize(size, size).png({ compressionLevel: 9 }).toBuffer();

// Tab icon (vector). A 64-unit tile; the mark fills 80% of it.
writeFileSync(join(root, "src/app/icon.svg"), tileSvg(64, 0.8, 0.22));

// favicon.ico: PNG payloads (supported by every browser that still asks for .ico).
const icoSizes = [16, 32, 48];
const pngs = await Promise.all(icoSizes.map((s) => png(tileSvg(s, s <= 16 ? 0.9 : 0.84, 0.2), s)));
const header = Buffer.alloc(6);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(icoSizes.length, 4);
let offset = 6 + 16 * icoSizes.length;
const dir = icoSizes.map((s, i) => {
  const e = Buffer.alloc(16);
  e.writeUInt8(s, 0);
  e.writeUInt8(s, 1);
  e.writeUInt8(0, 2);
  e.writeUInt8(0, 3);
  e.writeUInt16LE(1, 4);
  e.writeUInt16LE(32, 6);
  e.writeUInt32LE(pngs[i].length, 8);
  e.writeUInt32LE(offset, 12);
  offset += pngs[i].length;
  return e;
});
writeFileSync(join(root, "src/app/favicon.ico"), Buffer.concat([header, ...dir, ...pngs]));

// Apple touch icon and manifest icons: full bleed, mark inside the 80% safe zone.
writeFileSync(join(root, "src/app/apple-icon.png"), await png(tileSvg(180, 0.7, 0), 180));
mkdirSync(join(root, "public/icons"), { recursive: true });
writeFileSync(join(root, "public/icons/icon-192.png"), await png(tileSvg(192, 0.68, 0), 192));
writeFileSync(join(root, "public/icons/icon-512.png"), await png(tileSvg(512, 0.68, 0), 512));

console.log("Icons: src/app/icon.svg, favicon.ico (16/32/48), apple-icon.png, public/icons/icon-192.png, icon-512.png");
