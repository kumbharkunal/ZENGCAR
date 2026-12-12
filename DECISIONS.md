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
- **Research finished without the Chrome extension.** The extension disconnected mid-session, so zengcar.com, its `/terms`, Threads and the reels were read with the project's own Playwright driving installed Chrome, logged out and read-only. Nothing was clicked except page loads.
- **Reel frames captured from the page's own video element.** Element screenshots caught Instagram's sign-up overlay, so each frame is drawn from the playing video into a canvas at its native 720×1280. Nine face-free crops cover five cars (Nexon, Hyundai, Grand Vitara, Scorpio-N, Bolero), the lot and the shopfront (`docs/ASSET_SOURCES.md`). The four cars with no usable frame (Thar ROXX, Scorpio Classic, Nexon EV, Hector) get a drawn segment silhouette. Delivery reels all show faces, so deliveries are links, not pictures.
- **Both ratings, shown apart.** Google 4.9 from 65 reviews (Maps category "Leasing service") and Justdial 4.9 from 66 ratings, read on 12 Dec 2026. They are never merged into one figure, and no review is quoted until ZenGcar picks some with consent.
- **zengcar.com/terms not used** (brief rule 3). It adds "up to 60%, depending on the car model", owners leasing their cars to ZenGcar, a deposit "if any" and US governing law. All of it goes to CLIENT_CHECKLIST as questions.
- **Images through static imports.** `npm run images` writes JPEG masters to `src/assets/images/` and generates `src/content/media.generated.ts`, which imports only the masters that exist. next/image then gives width, height and a blur placeholder at build, and the Vercel optimizer serves AVIF or WebP per width. A missing AI image leaves its key `null`, and the section draws its placeholder. `images.qualities` is `[55, 70, 82]`.
- **Procedural mist** (`scripts/mist.mjs`): two seeded fog layers at half size (42 KB together) that CSS scales up; soft fog loses nothing at half resolution.
- **Icons on a dusk tile.** The grey ribbons vanish on dark tab strips, so every icon puts the night-tint mark on the hero's dusk blue.
- **OG card reads its files at module scope.** Under Cache Components a file read inside the handler made the route dynamic; at module scope it prerenders at build. It shows the hero photo once that exists.

## Phases 2 to 6: build
- **Procedural road instead of AI photos.** Without the Chrome extension there is no ChatGPT, so the hero and final CTA draw a blue-hour (and dawn) road in SVG at build time: a 7 m road, 3 m dashes with 4.5 m gaps, true perspective, eucalyptus rows, one oncoming car's headlights. The hero's largest paint is then the headline text, which is good for LCP.
- **Mist is a mask on a solid colour, not a background image**, so it can never become the LCP element; a vertical fade in the mask keeps the layers from showing an edge.
- **Hero composition switches by aspect ratio** (portrait at 4:5 or taller gets the tall scene and stacked content), so tablets in portrait get the phone composition.
- **Lane rail in royal on day and mist on night.** Azure stays rare (doctrine C2).
- **Offer stage changes per step, not on a continuous scrub.** Each step sets `data-stage`; CSS transitions move the fill and hatch, so a fast scroll retargets them instead of queueing tweens. While the stage runs, the step figures are visually hidden (screen readers still read them) and each step reads as a caption, so no figure shows twice.
- **Car outlines redrawn to scale**: a generic 4 m compact SUV and sedan (height, wheelbase and wheel size to proportion), no make or model.
- **The road is built in the browser from the step markers**: path sampled once, car placed by lookup, no MotionPath or DrawSVG plugin. The car holds 55% of the screen height while the road moves under it, parks past the Year 5 stone, and the year counter shows only while it drives. On phones the counter is a round badge over the road so it never covers text.
- **Lease or buy stacks on phones** (topic, then both answers, ZenGcar's framed) instead of a Buying/Leasing toggle: nothing hidden behind a control.
- **Cars filter uses a short CSS rise** on the re-rendered row instead of GSAP Flip: one plugin fewer for the same effect.
- **Selected states stay quieter than the CTA on night** (segmented control, filter chips), so the WhatsApp button stays the brightest thing in the band.
- **Map from OpenStreetMap, attributed, with no road names except the flyover.** OSM names the nearest main road Bhai Parmanand Marg while the address says Kaimri–Mangali Road; showing both would look like a contradiction. Phones crop in around the pin so labels stay readable.
- **WhatsApp button hides over the footer**, which has its own WhatsApp link (it was covering the footer text).
- **Two sections in the same band share one gap** instead of stacking two section paddings.
