# Progress

| Phase | Status | Notes |
|---|---|---|
| 0 Setup | Done | 21 repos cloned; 11 plugins (project scope); 6 skills; web-design copied; awwwards MCP added. Hook audit done: impeccable disabled for this project, vercel-plugin telemetry off (DECISIONS.md). Planning scrap files deleted. |
| 1 Scaffold | Done | Next 16.5.1 app, tokens, fonts, brand vectors, content model, unit tests (37 passing). GitHub `main` pushed. Vercel project `zengcar` live at https://zengcar.vercel.app (skeleton). Docs written. Research finished (Justdial, Facebook, Google Maps, zengcar.com and its terms, Threads). Nine face-free reel frames captured. Image pipeline, mist textures, icons, manifest and OG card. "Before" Lighthouse on zengcar.com: Performance 29, Accessibility 83, LCP 7.6 s (median of 3, mobile). |
| 2 Images | Done (photographs, 14 Dec) | The four mood images were generated in ChatGPT (via Claude in Chrome) from `docs/IMAGE_PROMPTS.md`, one chat each, checked at full size, and cleaned of car badges. `npm run images` made the masters: the hero (desktop and phone), the calculator backdrop and the closing road now use them, with photo-specific hero scrims and a JPEG share card. The procedural road (`src/lib/scene.ts`) stays as the fallback if a raw image is removed (DECISIONS.md, "The mood photographs"). |
| 3 Nav + motion infra | Done | Glass pill nav (tint by band, compact, hide on scroll down, active indicator), mobile sheet (clip-path from the pill, focus trap, Esc, inert background), WhatsApp button, lane rail and progress hairline on CSS scroll timelines, idle-loaded motion runtime (GSAP + Lenis on fine pointers only). |
| 4 Intro + hero | Done | CSS-only intro (first visit, never blocks input), hero entrance from first paint, scrubbed push-in and mist drift. |
| 5 Offer, road, calculator | Done | Offer stage (fill, hatch, odometer), the five-year road (winding road built from the markers, car, stones, year counter), calculator (two modes, odometer results, WhatsApp quote). |
| 6 Other sections | Done | Lease or buy, cars row, deliveries, proof, FAQ, visit (OSM map with a drawn route), final CTA, footer headlight. |
| 7 Polish | Done | Screenshot passes at 390 and 1440 throughout (car outlines to scale, tree line, offer captions, section gaps, map crop). Then three rounds driven by blind critics using the jury weights (Design 40, Usability 30, Creativity 20, Content 10). Each critic was independent and saw only the screenshots, and they scored 7.05, then 7.26, then 7.10 on round 2. The plan's gate of 8 is not met: the critics' remaining points need photography (CLIENT_CHECKLIST 17), client answers or a phase-2 redesign (DECISIONS.md, Phase 7). |
| 8 QA | Done | First production Lighthouse (mobile): Performance 62. Fixed the intro that blanked the page, moved the road scenes to static files, mist to background images, motion to first input, offer contrast (axe). PageSpeed Insights on production then scored 100 on every category for both mobile and desktop: mobile LCP 1.2 s, TBT 0 ms, CLS 0 (`docs/lighthouse/psi-*.jpg`). Playwright suite (`npm run e2e`: 37 checks on Pixel 7, iPhone 14 WebKit, 1440, 1920 and reduced motion, plus 10 device-specific skips) passes, and the navigation checks passed four repeats in a row. It covers the menu, focus trap and Esc, nav landings, the intro never blocking, the December note by date, no-JS content, every link, axe (no serious or critical) at rest, live and with the menu open, scroll moments reaching their end states, reduced motion and no sideways spill from 320 to 1920 px. It found and fixed three bugs: anchors landed 176 px low, the nav hid right after a trip started from it, and a menu trip stopped when the motion runtime arrived mid-way (DECISIONS.md, Phase 7 round 2). JS (`npm run measure:js`): 159.0 KB gzip on first load (budget 180), 210.0 KB after the first scroll (budget 300). On 14 Dec PageSpeed Insights couldn't be re-run (no API quota, extension disconnected). Local Lighthouse on this laptop shows no regression between commits, at a median of 69 for both 793d934 and round 2; zengcar.com scores 34 on the same laptop (DECISIONS.md, Phase 7 round 3). Section screenshots in `docs/screenshots/` (`npm run screens`). |
| 9 Deploy + report | Done | Production at https://zengcar.vercel.app, deployed with the Vercel CLI. The Vercel GitHub app has no access to the repo, so a push doesn't deploy. Every round was deployed and checked live: the full e2e suite passes against production (37 checks, 10 device-specific skips), including the build with the photographs (14 Dec, one worker, while other projects' processes were loading the laptop and WebKit crashed with two). The navigation checks also passed repeats there. Lighthouse results are in "After" below. The section 13 report was posted in the session on 14 Dec 2026. |

## "Before": zengcar.com, Lighthouse 13 mobile (local, 12 Dec 2026)
| Run | Perf | A11y | BP | SEO | LCP | CLS | TBT | FCP | SI | Bytes |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 31 | 83 | 100 | 100 | 7.6 s | 0 | 3,260 ms | 5.2 s | 6.5 s | 1,090 KB |
| 2 | 29 | 83 | 100 | 100 | 7.4 s | 0 | 3,950 ms | 5.4 s | 8.1 s | 1,091 KB |
| 3 | 29 | 83 | 100 | 100 | 7.7 s | 0 | 3,340 ms | 5.6 s | 8.2 s | 1,090 KB |

Median: Performance 29, Accessibility 83, LCP 7.6 s, TBT 3,340 ms. Reports: `docs/lighthouse/before-zengcar-com-mobile-{1,2,3}.json`.

## "After": zengcar.vercel.app, Lighthouse 13 mobile (local, 14 Dec 2026)
Same laptop and method as "Before", with zengcar.com measured again the same day so the two sit side by side:
| Site (median of 3) | Perf | A11y | BP | SEO | LCP | CLS | TBT | FCP | SI |
|---|---|---|---|---|---|---|---|---|---|
| zengcar.vercel.app | 70 | 100 | 100 | 100 | 1.9 s | 0 | 2,466 ms | 1.3 s | 3.5 s |
| zengcar.com, same day | 34 | 83 | 100 | 100 | 7.2 s | 0 | 2,111 ms | 5.0 s | 5.8 s |

Desktop (one run): 75, 100, 100, 100; LCP 0.45 s, TBT 548 ms, CLS 0. This laptop inflates blocking time for every page: zengcar.com's TBT moved from 3,340 to 2,111 ms between two days with no change to that site. PageSpeed Insights on production, Google's lab, is the reference:
| Date | Build | Mobile | Desktop |
|---|---|---|---|
| 13 Dec | drawn road | 100, 100, 100, 100; LCP 1.2 s, TBT 0 ms, CLS 0 | 100, 100, 100, 100 |
| 14 Dec, 23:01 | photographs | 100, 100, 100, 100; FCP 1.1 s, LCP 1.4 s, TBT 40 ms, CLS 0, SI 2.7 s | 99, 100, 100, 100; FCP 0.3 s, LCP 0.4 s, TBT 10 ms, CLS 0 |

(Performance, Accessibility, Best Practices, SEO; screenshots `docs/lighthouse/psi-*.jpg`.) The local runs above were before the photographs; the commits between them measure the same on this laptop (DECISIONS.md, Phase 7 round 3). Reports: `docs/lighthouse/after-*-2026-12-14*.json`, `docs/lighthouse/before-zengcar-com-mobile-2026-12-14-*.json`.

## Failures and fallbacks
- `vercel link` could not connect the GitHub repo (Vercel GitHub app access). Fallback: deploy with the Vercel CLI after each phase.
- First production deploys failed (33k files uploaded; Vite preset detected). Fixed with `.vercelignore` and `vercel.json` (`framework: nextjs`).
- Claude in Chrome disconnected during Phase 1 research. Fallback: the project's Playwright with installed Chrome, logged out and read-only, for zengcar.com, its terms, Threads and the reel frames. The ChatGPT images need the extension; it is retried in Phase 2.
- Instagram's sign-up overlay covered element screenshots of the reels. Fallback: frames drawn from the video element into a canvas at native size.
- Instagram's Delivery highlight needs a login. Skipped; the deliveries section uses the dated delivery reels instead.
- ChatGPT image generation needs Claude in Chrome, which stayed disconnected. Fallback: procedural SVG scenes (see Phase 2 row). When the extension came back, the scenes were kept on merit (DECISIONS.md, Phase 8).
- One full e2e run had a single axe failure on desktop that never repeated in 15 further runs, and its message was lost. The likely cause, axe measuring hero text mid-fade, is now ruled out: the check waits for every entrance to finish.
- The intro's root class matched the overlay's `display: none` rule and hid the whole page on first visits (found in the Phase 8 Lighthouse filmstrip). Fixed; see DECISIONS.md, Phase 8.
- One local e2e run hit a stale server: stopping the background `npx next start` left its node process holding port 3100, serving old chunk names over the rebuilt `.next`, so most checks saw 500s. Stopped by its PID and rerun clean. Servers now start with `node node_modules/next/dist/bin/next start`, which stops cleanly.
- The new trip test first waited for `networkidle`, which never settled in WebKit against production. It now waits for the nav's hydration mark.
- On 14 Dec another project's Playwright suite ran on this laptop at the same time, and two WebKit pages crashed in a local run during it. A short DNS outage then failed one live run outright. Both reran clean.
- The live e2e run failed once on Pixel 7: a menu trip stopped short. Root cause and fix in DECISIONS.md (Phase 7 round 2); a new test forces the race.
- Local Lighthouse runs and traces on this laptop vary up to 2x between identical runs (busy hybrid-core CPU under 4x throttling). Reported numbers are medians of three, checked against PageSpeed Insights on production.
