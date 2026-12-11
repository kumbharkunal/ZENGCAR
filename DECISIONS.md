# Decisions and assumptions

Calls made while building, newest last. Design calls made in planning are in `docs/PLAN.md` section 2.2.

## Phase 0: setup (12 Dec 2026)
- **All 21 reference repos cloned** to `.design-skills/` (read-only, gitignored). All 11 plugins installed at project scope, 6 skills via the skills CLI, `web-design` copied to `.claude/skills/`, the awwwards MCP added to `.mcp.json`.
- **impeccable plugin disabled for this project** (`.claude/settings.json`). Its hooks run on every session start, every Edit/Write and every Stop, and the launcher downloads and executes an engine binary we cannot read. Claude Code has no per-plugin hook switch, so the plugin is off here and its skill is used as reading material from `.design-skills/pbakaus__impeccable/`. The engine already on this machine dates from October/November, from earlier use; nothing new was downloaded.
- **vercel-plugin telemetry off** (`VERCEL_PLUGIN_TELEMETRY=off` in `.claude/settings.json`). Its other hooks are local and stay on.
- **taste-skill has no harness hook.** Its `gate.mjs` is something the skill asks the agent to run, not an automatic hook.
- **`skills-lock.json` is gitignored** with the other local agent tooling.

## Phase 1: scaffold
- **create-next-app 16.5.1 defaults kept**: `cacheComponents` and `partialPrefetching` on (they become the default in the next major; a page without dynamic data still prerenders as ○ Static), Tailwind through `@tailwindcss/turbopack` instead of PostCSS, `AGENTS.md` kept.
- **No server-side dates.** The December offer note is switched on by the inline head script (Cache Components forbids `new Date()` during prerender, and a build-time date would freeze).
- **vite 8 and @types/node 24 added**: vitest 5 needs vite as a peer and wants Node types ≥ 22. Node 24 matches Vercel's default runtime.
- **Fonts**: Archivo variable clamped to wdth 100–125 × wght 400–650, Latin + ₹ (48 KB). Anek Devanagari cut to the glyphs HarfBuzz actually uses for our two Hindi lines, intermediate conjunct glyphs included (4.2 KB, shaping verified identical to the full font). Archivo has no ★, so ratings use an SVG star.
- **Wordmark redrawn, mark traced.** The only logo file is a 547 px JPEG. The squared wordmark was rebuilt from measurements (outlines checked against the JPEG at 10x); the organic ribbon mark was traced into two layers (grey road, blue ribbons) with gradients fitted to the original's shading. JPEG chroma subsampling had greyed the thin blue tips; those were restored by shape. CLIENT_CHECKLIST asks for the original vector.
- **Cars only from ZenGcar's own Instagram.** zengcar.com lists Wagon R, Tiago CNG, Punch CNG, Swift and Fortuner with amounts, but brief rule 3 says zengcar.com is not a source of truth and nothing else backs those. They are left out (the plan had kept them as "Listed on zengcar.com"; rule 3 wins). As a result there is no hatchback chip.
- **Vercel**: project `zengcar` created under "Kunal's projects"; `https://zengcar.vercel.app` claimed in Phase 1. Framework pinned to Next.js in `vercel.json` (vite in devDependencies made the detector pick Vite). `.vercelignore` keeps uploads to what the build needs.
- **GitHub → Vercel auto-deploy not connected.** `vercel link` could not connect `kumbharkunal/ZENGCAR` (the Vercel GitHub app likely lacks access to the repo). Deploys go through the Vercel CLI; pushes still land on GitHub `main`.
