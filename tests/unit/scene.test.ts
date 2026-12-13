import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { sceneSVG, scenes } from "@/lib/scene";

describe("road scenes", () => {
  for (const [name, spec] of Object.entries(scenes)) {
    it(`public/scenes/${name}.svg matches src/lib/scene.ts (run npm run scenes)`, () => {
      const file = readFileSync(join(process.cwd(), "public/scenes", `${name}.svg`), "utf8");
      expect(file).toBe(sceneSVG(spec));
    });

    it(`${name} is a standalone SVG sized to its frame`, () => {
      const svg = sceneSVG(spec);
      expect(svg.startsWith('<svg xmlns="http://www.w3.org/2000/svg"')).toBe(true);
      expect(svg).toContain(`viewBox="0 0 ${spec.w} ${spec.h}"`);
      expect(svg).not.toMatch(/NaN|undefined|Infinity/);
    });
  }
});
