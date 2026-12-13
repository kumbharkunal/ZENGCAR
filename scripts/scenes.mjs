#!/usr/bin/env node
/**
 * Writes the procedural road scenes (src/lib/scene.ts) as static files in public/scenes/.
 * The page shows them with <img>, so they stay out of the HTML and the RSC payload and a phone
 * downloads only the tall hero. tests/unit/scene.test.ts fails if a file here is stale.
 * Usage: node scripts/scenes.mjs   (Node 23.6+ runs the TypeScript module directly)
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { sceneSVG, scenes } from "../src/lib/scene.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(root, "public/scenes");
mkdirSync(out, { recursive: true });

for (const [name, spec] of Object.entries(scenes)) {
  const svg = sceneSVG(spec);
  writeFileSync(join(out, `${name}.svg`), svg);
  console.log(`public/scenes/${name}.svg ${(Buffer.byteLength(svg) / 1024).toFixed(1)} KB`);
}
