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
- **Procedural road instead of AI photos.** Without the Chrome extension there is no ChatGPT, so the hero and final CTA draw a blue-hour (and dawn) road in SVG at build time: a 7 m road, 3 m dashes with 4.5 m gaps, true perspective, eucalyptus rows, one oncoming car's headlights. (Phase 8: the scenes moved to static files; see below.)
- **Mist was a mask on a solid colour** with a vertical fade in the mask. (Phase 8 made it a background image: Chrome counts mask images for LCP too, and fetches them in CORS mode.)
- **Hero composition switches by aspect ratio** (portrait at 4:5 or taller gets the tall scene and stacked content), so tablets in portrait get the phone composition.
- **Lane rail in royal on day and mist on night.** Azure stays rare (doctrine C2).
- **Offer stage changes per step, not on a continuous scrub.** Each step sets `data-stage`; CSS transitions move the fill and hatch, so a fast scroll retargets them instead of queueing tweens. While the stage runs, the step figures are visually hidden (screen readers still read them) and each step reads as a caption; the stage shows the active step's label above its figure (Phase 7).
- **Car outlines redrawn to scale**: a generic 4 m compact SUV and sedan (height, wheelbase and wheel size to proportion), no make or model.
- **The road is built in the browser from the step markers**: path sampled once, car placed by lookup, no MotionPath or DrawSVG plugin. The car holds 55% of the screen height while the road moves under it, parks past the Year 5 stone, and the year counter rides beside it (Phase 7).
- **Lease or buy stacks on phones** (topic, then both answers, ZenGcar's framed) instead of a Buying/Leasing toggle: nothing hidden behind a control.
- **Cars filter uses a short CSS rise** on the re-rendered row instead of GSAP Flip: one plugin fewer for the same effect.
- **Selected states stay quieter than the CTA on night** (segmented control, filter chips), so the WhatsApp button stays the brightest thing in the band.
- **Map from OpenStreetMap, attributed, with no road names except the flyover.** OSM names the nearest main road Bhai Parmanand Marg while the address says Kaimri–Mangali Road; showing both would look like a contradiction. Phones crop in around the pin so labels stay readable.
- **WhatsApp button hides over the footer**, which has its own WhatsApp link (it was covering the footer text). Phase 7 extends this to every in-section WhatsApp button.
- **Two sections in the same band share one gap** instead of stacking two section paddings.

## Phase 8: performance (13 Dec 2026)
The first production Lighthouse run (mobile) scored Performance 62: the page stayed white until 3.8 s, the far mist was the LCP at 3.5 s, and TBT was 750 ms.
- **The intro blanked the page.** The root state class `intro` also matched the overlay's own `.intro { display: none }`, so on a first visit the whole document was hidden until the 1.5 s timer ended, and the intro itself never showed. The root classes are now `zg-intro` and `zg-intro-done`.
- **Road scenes are static SVG files** (`src/lib/scene.ts`, written by `npm run scenes` to `public/scenes/`), shown with `<picture>` and `<img>`. Inline, the three scenes were about 60 KB of HTML, repeated inside the RSC payload, plus about 600 elements to hydrate. The HTML is now 280 KB (was 416 KB) and 26 KB with Brotli (was 52 KB). A phone downloads only the tall hero (2.6 KB Brotli), and the dawn scene loads lazily. A unit test fails if a scene file is stale.
- **Mist is a background image, not a mask.** Chrome counts mask images as LCP candidates and fetches them in CORS mode, so the preload never matched and the far mist painted late as the LCP. As backgrounds (colour baked into the texture, opacity on the layer, a gradient-only mask for the fade) they use their preloads. The textures are now a quarter of display size: 14 KB together, was 43 KB.
- **The motion runtime loads on the first input** (scroll, touch, key, pointer or mouse move), or at once when the page opens mid-scroll or on an anchor. Its setup (GSAP, ScrollTrigger and the enhancers measuring the page) no longer competes with the first seconds of load on a slow phone. Two guards stop it changing what the reader is already looking at:
  - The offer stage goes live only if the reader hasn't reached it yet, because live mode changes the section's height.
  - The map route stays drawn if it is already on screen.
- **Offer steps dim by colour, not opacity.** axe flagged the 0.28 opacity at 1.6:1. Inactive labels are now #80858c (3.46:1, large text) and notes #6b7077 (4.65:1).
- **The phone offer stage sticks at the top edge** with the nav height as padding, so steps scrolling past never show in the strip under the nav.
- **The procedural scenes stay; the mood photographs are optional slots.** (Superseded on 14 Dec: the photographs were generated and now ship, see "The mood photographs" at the end. The drawn scenes remain the fallback.) With the drawn scenes the production page scores 100 on Performance, Accessibility, Best Practices and SEO (PageSpeed Insights, mobile and desktop, 13 Dec 2026). The drawn road also comes straight from the logo's road. So the four ChatGPT images were not generated for the demo, and their prompts stay ready in `docs/IMAGE_PROMPTS.md`. Save one to `public/images/raw/` and run `npm run images`, and the hero, calculator and closing section switch to it with no code change:
  - The hero needs both crops: `heroDesktop` and `heroMobile`, art-directed, eager, high fetch priority, quality 82.
  - The calculator places `interiorDusk` dimmed to 30% behind the panel: lazy, quality 55.
  - The closing section uses `finalRoad`, plus its tall centre crop on portrait screens: lazy, quality 70.
  
  This was tested with labelled stand-ins at 390 and 1440 px, then removed. `npm run images` now also deletes a master whose raw file is gone, so a removed image can't ship.
- **Anchors land under the nav, once.** `html` has `scroll-padding-top: 88px` and every `[id]` also had `scroll-margin-top: 88px`. Browsers and Lenis add the two, so sections landed 176 px down (found by the e2e suite). Only the `html` padding stays, which also keeps keyboard focus clear of the fixed nav.
- **Only the reader's own scrolling hides the nav.** Focus moves to a section after a nav trip and the page travels down, which used to hide the nav at once, so the next link was out of reach. A first fix held the nav until scrolling settled, and still lost the race now and then in the full e2e run. The nav now hides only after a wheel, a touch drag or a scroll key within the last 800 ms, so a trip the page makes (a nav link, focus, a reload) never hides it.
- **`html[data-motion="on"]`** marks the moment every enhancer is set up. The e2e suite and the screenshot script wait for it instead of guessing.
- **The offer re-syncs on every scroll update.** A fast flick on iPhone could jump clean over the last step's band, so the stage stayed one step behind. A watcher over the whole section now works out the active step from the scroll position on every update and as it leaves in either direction.

## Phase 7: polish after the blind critic (13 Dec 2026)
A fresh critic subagent scored the screenshots 7.05 (jury weights; the plan's gate is 8). Its fixes, all within the truth rules:
- **Year counter beside the road.** The phone badge and the desktop pill sat over the road and hid the Year 2 stone, so the stones read 3, 2, 3, 4, 5. The counter now sits in the drive step's empty cell beside Years 2 to 4, a large figure that sticks level with the car. It fills the blank column the critic also flagged, and never covers a stone or text.
- **The offer figure has its label.** The stage shows the active step's label above the figure, kept to one line so a longer label never moves the page. The legend gained a key for the outline ("The car's price"), which shows from the first step; the other two keys arrive with the hatch.
- **"Your net" became "Your cost for five years"** in the offer, its legend and the calculator. "Net" read as finance jargon.
- **Hero lead.** The half that comes back is set in the brighter colour and weight. The phone scrim darkens the road from just below the headlights, so the road lines no longer cross the text. The wide scene keeps its left 55% nearly clear of trees (`calm` in `src/lib/scene.ts`), and the desktop scrim is a little deeper.
- **Opaque menu sheet** (#101317): the hero showed through at 97%.
- **The WhatsApp button steps aside** wherever a section shows its own WhatsApp button (`[data-fab-hide]`: the calculator results, the visit buttons, the closing section). It had covered the calculator's small print on phones. Round 2 adds the cars row, the road's question chips and the FAQ list.
- **Car buttons line up** at the bottom of every card. The Grand Vitara frame drops a strip of cut-off banner text (`region` in `scripts/optimize-images.mjs`, now implemented).
- **Calculator figures line up** through a shared subgrid when one label wraps.
- **Copy**: "Recent handovers" (was "Drive today", which read as same-day delivery) with plainer row labels; "Watch customer reviews on Instagram" (the card held links, not words); "Ask us about" before the road's question chips, so the group reads as a verb and object; the footer button says "Chat on WhatsApp".
- **Neutral play marks** on reel links. The colour Instagram mark stays on the follow button and in the footer.
- **The December note shows once**, in the cars section.
- **Visit buttons stack evenly** at every width, directions first, and the shopfront photo spans the column.
- **The closing road fades into the footer's night** instead of stopping at a hard edge.
- **The desktop nav pill sits on the content grid's edges.**

### Round 2 (14 Dec 2026)
The critic rescored the new screenshots at 7.26. This round takes its remaining points that need no new facts:
- **Denser nav glass.** Day fill 0.80 (0.90 once compact), night 0.62 (0.78): headings sliding under the pill no longer compete with its links. The phone progress dashes sit inside the pill, clear of its rounded ends.
- **The nav tint picks the right band when two overlap.** The observer only reports changes, so over the closing road's fade and the footer the pill stayed light. It now keeps every band under the pill and takes the last one in page order. The fade is a night band of its own (`.final-fade`), so the pill turns dark as the road meets the footer.
- **The hero lead moved up with the heading** at every width. On phones it sits in the sky, and the road's lines only pass the buttons; the ghost button has a quiet dark fill so they never run through its label.
- **Calm sky in the wide scene.** No trees in the first 44% of the width, then a short ramp to full density. The cubic falloff left stray specks behind the text.
- **Offer steps have their own headings** ("You pay once", "Half of it comes back", "The other half is your cost") and the stage keeps the short label ("Paid up front", "Back after five years", "Your cost for five years"), so the same words never show twice.
- **Calculator split bar.** The two equal figures sit over a bar split in proportion: hatched for the half that comes back, solid for your cost, the same marks as the offer's car. It shows why the two numbers match.
- **Less WhatsApp.** The floating button also steps aside over the cars row, the road's question chips and the FAQ list. The visit block drops its "Call us" button: the phone number is the call link (44 px tall, read as "Call +91 74044 06692"). Each handover row ends in one play mark; "Watch on Instagram" stays for screen readers.
- **The December note says what it means:** the ₹21,000 is off cars in stock this December, the amounts shown are from October, so ask for today's figure.
- **A bigger road on desktop** (60 px wide in a 150 px column, 56 px stones, a 28 × 46 px car), with its call to action under the last step instead of alone on the left.
- **Unlit stone caps** in charcoal on silver (5.4:1, was 3.7:1).
- **The FAQ list reaches the grid's edge**; answers keep a 62ch measure.
- **Tighter desktop rhythm:** section padding `clamp(88px, 10vw, 144px)` (was up to 192 px).
- **A menu trip survives the motion runtime arriving mid-way.** The runtime loads on the first input, which can be the tap that opens the menu. Its ScrollTrigger refresh jumps to the top to measure and back, and that stopped the trip: the live Pixel 7 run failed this way, and a local probe stopped short in 6 of 8 trips. The runtime now resumes a trip started in the last 4 seconds, two frames after the refresh, because Chromium dropped a smooth scroll started before those jumps reached the compositor. A wheel, touch or key after the trip hands it back to the reader, and nothing resumes it. A new e2e test delays every script by 400 ms to force the race. The probe then landed 18 trips out of 18.

### Round 3 (14 Dec 2026)
A fresh critic scored round 2 at 7.10 (the three independent runs so far: 7.05, 7.26, 7.10). Its points that need no new facts:
- **"Half your payment comes back"** (was "Half of it comes back"): beside a whole car, "it" could read as half the car's price.
- **Car cards give the car's price** where the offer stated one ("on a ₹10.40 lakh car"), and the calculator says "Car price in the October 2026 offer: ₹10.40 lakh" (was "Quoted with a price of").
- **The December note leads with the offer** in bold, then the caveat.
- **The hero lead grows with the screen** (18 px on phones, up to 24 px on wide screens): the 50% hook had read small under the headline.
- **Nav glass at 0.88 (day) and 0.74 (night)**, 0.94 and 0.86 once compact: headings no longer ghost through the pill.
- **The phone progress dashes fill a faint track** in the lane rail's colours (royal on day, mist on night), so a short line reads as progress rather than a glitch.
- **The root paints the band's colour**, so the scrollbar gutter (and an overscroll) never shows a light strip beside a dark band.
- **The footer overlaps the closing section by a pixel.** That section's height can land on a fraction, which left a light seam above the footer.
- **The lot photo in Recent handovers has a caption** with its source reel's date.

Not taken, and why: per-year facts on the road and per-row handover photos would need facts and face-free frames we don't have; radio cards in the calculator and an FAQ link in the nav are reasonable, but they redesign tested controls late in the build, so they go to phase 2. Photography stays the largest gap (CLIENT_CHECKLIST item 17).

**Performance check.** PageSpeed Insights couldn't be re-run today: its keyless API quota is 0 and the Chrome extension was disconnected. On this laptop (Lighthouse 13, mobile, simulated throttling, medians of 3, 14 Dec), the previous commit (793d934) and round 2 measure the same, 69 with TBT 2.1 and 2.0 s, so the rounds cost nothing. The same laptop gives zengcar.com 34 (LCP 7.2 s, TBT 2.1 s): this machine inflates blocking time for any page, which is why PageSpeed Insights is the reference.

**Band colours no longer cross-fade on `<html>`.** A trace showed long style recalculations whenever the band changed. The scrollbar and lane rail colours are inherited custom properties on the root, and a 200 ms transition on them re-styles every element on every frame. At 4x CPU (a mid-range phone) each crossing between a light and a dark band produced 200–217 ms frames. Without the transition they stay at 17 ms. The colours now switch at once; the nav pill keeps its own cross-fade, which touches only a few elements. Load-time TBT on this laptop is unchanged by this: it comes from layout after the font swaps and from hydration. `content-visibility` on the lower sections would cut that layout work, but it changes section heights until they render, which affects anchor landings and scroll triggers. It is left for phase 2, with its own tests.

## The mood photographs (14 Dec 2026)
The four images were generated on request after all, in ChatGPT through Claude in Chrome, each from its prompt in `docs/IMAGE_PROMPTS.md` in a new chat. The account is on the Free plan; four images went through without a limit.
- **What came back.** 1672 × 941 for the three landscape images and 941 × 1672 for the phone hero: ChatGPT's 16:9 size, not the 2560 px the prompts asked for. The masters keep that size (no upscaling). Each was checked at full size for text, logos, people and a warped car.
- **Car badges removed.** The desktop hero's car had a tiny abstract grille emblem, softened in place. The phone hero's car had oval badges on the grille and bonnet that look like a real maker's (ZenGcar leases Hyundais), so both are covered with the grille and bonnet texture beside them. Logos would imply a tie-up (doctrine). The files in `public/images/raw/` are the cleaned ones; plates were already blank.
- **The hero gets its own scrims over the photographs** (`.hero[data-photo]`). The photo's sky behind the text is brighter than the drawn scene's: the silver lead measured 3.0:1 on phones and 4.1:1 on desktop. Now the lead is in the brighter colour over a deeper scrim, with a soft shadow: 8.9:1 on phones, 8.0:1 on desktop, and the Hindi line at least 4.75:1. The car and the road under the buttons stay clear.
- **Alt text** now says what the hero shows: "A car with its headlights on, on a misty country road at blue hour".
- **The share card uses the photo, as a JPEG.** Its left scrim had never rendered, because Satori ignores the `inset` shorthand; it now has explicit edges. With the photo the PNG was 505 KB, too heavy for chat previews (the live drawn card was 154 KB). `npm run images` now writes a softened card-sized copy of the hero to `assets/og/hero.jpg`, and the card is rendered once at module scope and returned as an 80 KB JPEG. Rendering it inside the handler made Next treat the route as dynamic.
- **Loading.** The phone hero is a 27 KB AVIF at 750 px, fetched early at high priority. The largest paint is still the far mist texture (Chrome seems to treat a full-screen image as background), and on this laptop it lands about 0.2 s later than with the drawn road, about 2.5 s under Lighthouse's simulated throttling. PageSpeed Insights measured 1.2 s for the drawn version.
- **Still soft:** the closing section's tall phone crop is cut from the landscape image and is only 529 px wide. A dedicated portrait render of the dawn road would sharpen it; it's a phase-2 item.
