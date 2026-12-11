# ZenGcar design doctrine

The rules every section, string and animation is checked against. From the approved plan (section 2.3); conflicts with skills and the calls made are in docs/PLAN.md section 2.2.

**Layout**
- **L1** Design phone-first at 390. No overflow at 320–1920. Use `svh`/`dvh`, never `100vh`. Fixed bars pad with `env(safe-area-inset-*)`.
- **L2** 4 px spacing scale, fluid with `clamp()`. More space above a heading than below.
- **L3** Content max 1360 px; body measure 45–75ch (aim for 62).
- **L4** One job per section; one primary CTA per viewport.
- **L5** The hero holds the h1, one sentence, one CTA group, one proof chip, one visual, and the Hindi line if verified.
- **L6** Cards only where the card is the thing you use (cars, calculator, plan options). Never the same composition twice in a row.
- **L7** Light and dark bands with mist veils between them, never a mid-grey band.
- **L8** Radius as in 2.2; inner radius = outer − gap.

**Type**
- **T1** Archivo + Anek Devanagari (only the two Hindi lines). At most 4 woff2 files, 2 of them preloaded. `swap` with size-adjusted fallbacks.
- **T2** Scale 1.25 on phones, 1.333 on desktop. Display ≤ 6rem. The hero h1 is at most 3 lines at 390 px.
- **T3** Body 16–18 px, inputs ≥ 16 px, captions ≥ 12 px.
- **T4** Line-height: body 1.5–1.6; Latin display 0.96–1.1; Devanagari ≥ 1.4 for display and ≥ 1.6 for body.
- **T5** Display tracking −0.01 to −0.03em. Never track lowercase; no all-caps labels. Light-on-dark text gets +0.01em and +0.05 line-height.
- **T6** Money uses `tabular-nums lining-nums` and en-IN grouping (₹4,35,000), with lakh from our own formatter. Curly quotes, a real ellipsis.
- **T7** `text-wrap: balance` on headings that aren't split; `pretty` on body; never on SplitText targets.
- **T8** The azure "G" lives only in the wordmark. No accented word in a headline; no gradient or italic display.

**Colour**
- **C1** Royal is the only action colour on day. On night the primary button flips to a mist fill with an ink label.
- **C2** Azure appears at most once per viewport (the G, the active lane dash, the night focus ring). It is never text on day.
- **C3** About 90% neutral. No decorative gradients, gradient text or glow (except the one footer headlight). No glass except the nav.
- **C4** Secondary text is a charcoal tint, never a flat mid-grey.
- **C5** Theme `::selection`, `caret-color`, `accent-color`, the scrollbar and `text-underline-offset: .2em`.
- **C6** WhatsApp green only inside the official mark.

**Imagery**
- **I1** AI images are mood only (brief rule 5), with generic alt text.
- **I2** next/image with width and height always set. The LCP image loads eager with `fetchPriority="high"`; everything else is lazy.
- **I3** No text baked into images. Scrims only where text sits.
- **I4** No AI-generated people. Real people appear only from ZenGcar's own posts, with consent listed in CLIENT_CHECKLIST.

**Components**
- **K1** Targets ≥ 44 × 44 px (primary and WhatsApp ≥ 48), at least 8 px apart.
- **K2** Every control has default, hover (fine pointers only), focus-visible, active, disabled and error states. Focus is a 2 px ring with 2 px offset: royal on day, azure-300 on night.
- **K3** Press: `scale(.98)` and 1 px down, 100 ms. Linked cards lift ≤ 2 px on hover. No zoom, tilt, magnetic effects or glow.
- **K4** Calculator: a slider linked to a numeric field, visible labels, `inputmode="decimal"`, results in `aria-live="polite"`, errors next to the field.
- **K5** No modals (sheets only), no autoplay, no timed tabs. The FAQ uses `<details>`.

**Motion**
- **M1** Budget: the five signature moments (section 4), the scroll-linked lane thread, and control feedback. Never section fade-ups, idle loops, marquees, count-ups, custom cursors or text parallax.
- **M2** Three curves, each a CSS variable and a GSAP CustomEase:
  - `out` (.16,1,.3,1) to enter, exit and press
  - `move` (.65,0,.35,1) for travel
  - `sheet` (.32,.72,0,1) for the mobile sheet
  - `none` for anything scrubbed
  
  No ease-in, bounce, elastic or back.
- **M3** Durations:
  - press 100 ms
  - hover 150 ms in, 120 ms out
  - colour 200 ms
  - menus 150–250 ms (closing takes ~75% of opening)
  - sheet 300–400 ms
  - section moments 500–800 ms
  - hero text ≤ 1.2 s in total; ribbon draw ≤ 1.6 s
- **M4** Stagger: hero lines 80 ms apart; groups 30–60 ms apart (≤ 300 ms in total).
- **M5** Animate only transform, opacity, clip-path and stroke-dashoffset.
  - Blur ≤ 8 px, and never on a moving element.
  - No `transition: all`; `will-change` only while animating.
  - On phones, at most 6 DrawSVG paths drawing at once.
- **M6** Hero text enters via CSS from first paint, travelling ≤ 16 px (12 on phones). The LCP image never animates opacity. DrawSVG runs only after hydration.
- **M7** Engines: CSS for hover, press and component state; GSAP for scroll and authored timelines.
- **M8** ScrollTrigger only on top-level timelines.
  - Scrub `true` for the thread, .3–.6 for the road and offer.
  - At most one held stage per page (≤ 150% of the viewport on phones).
  - Refresh after `document.fonts.ready` and the hero image load. No markers.
- **M9** Lenis runs on `gsap.ticker` with `lagSmoothing(0)` and lerp .1. Touch stays native. No snapping or hijacking.
- **M10** Phones get every moment, adapted with `gsap.matchMedia`: ~60% of the travel, words instead of lines, ≤ 12 elements animating per viewport.
- **M11** SplitText splits lines or words, never Devanagari characters. Use `autoSplit` + `onSplit` and `aria: "auto"`, and revert on unmount.
- **M12** Reduced motion: no Lenis, scrub, parallax, translate or scale. The intro is skipped. Drawings appear finished, and the road shows the car at Year 5. Opacity and colour changes ≤ 200 ms and all feedback stay.
- **M13** Interruptible: a retrigger continues from the current value. Motion never blocks input. Anything continuous pauses offscreen.

**Performance**
- **P1** Lighthouse mobile: Performance ≥ 90 and Accessibility ≥ 95. LCP < 2.5 s (aim for 2.0), CLS < 0.05, INP < 200 ms.
- **P2** First-load JS ≤ 180 KB gzip (aim for ~120). The page is a Server Component; the client islands are the nav, the calculator, the cars row and the motion loader. GSAP plugins and Lenis load via `import()`.
- **P3** No preloader and no third-party scripts.
- **P4** Every element has its space reserved.
- **P5** Fonts and icons are self-hosted.
- **P6** Passive listeners; per-frame values live in refs; no task over 50 ms. `content-visibility: auto` only on below-fold sections that aren't held.

**Accessibility**
- **A1** WCAG 2.2 AA: text 4.5:1, large text and non-text 3:1.
- **A2** Landmarks, one h1, a skip link first, `lang="hi"` on Hindi.
- **A3** Everything is keyboard-operable. The sheet traps focus, Esc closes it, and focus returns to the trigger.
- **A4** Decorative SVG gets `aria-hidden`.
- **A5** Calculator results are announced.
- **A6** Nothing is hover-only or colour-only, and the page works at 200% zoom.

**Copy**
- **W1** Nothing invented (brief rules 1–4).
- **W2** The h1 names the offer and the place. Screen 1 states the 5-year term and the one-time payment.
- **W3** Buttons are a verb + object ("Get my quote", "Chat on WhatsApp"). Never "Get started", "Learn more" or "Submit".
- **W4** 10–40 words under a heading; card bodies ≤ 25.
- **W5** Banned words:
  - Hype: elevate, unlock, seamless, effortless, world-class, bespoke, powerful, guaranteed.
  - Category clichés: hassle-free, worry-free, dream car.
  - "journey", except for the literal 5-year term.
  - Filler adverbs: really, just, simply, truly.
  - Virtue words about ZenGcar.
  
  The client's own taglines may be quoted verbatim.
- **W6** Banned structures: "not X, it's Y"; em dashes; exclamation marks; reflexive three-item lists; colon reveals; questions answered at once; stat strips; "A · B · C" meta strings.
- **W7** Every copy block scores ≥ 35/50 on stop-slop.

**Anti-slop bans**
- Grids and templates:
  - icon-in-circle grids
  - the hero-metric template
  - everything centred
  - the hero → features → testimonials → pricing template
- Labels and cues:
  - logo marquees, eyebrow chips
  - 01/02/03 numbering (Year 1–5 is the only sequence)
  - scroll cues
- Surfaces:
  - purple or blue gradients, gradient text
  - decorative glass, glow, blobs, wavy dividers
  - emoji icons, monospace as costume
  - cream + serif + terracotta
  - "→" on every link
- Motion:
  - fade-up on every section, lift on every card
  - `scale(0)` entrances

**QA gates**
- **Q1** Lighthouse meets P1 (median of 3 runs). The build's JS is within budget.
- **Q2** 60 fps through the road on a 4× throttled Pixel 7 profile. A reduced-motion pass. 200% zoom.
- **Q3** 0 serious or critical axe violations. A keyboard pass. No overflow at 320.
- **Q4** The gstack design checklist, by hand: Design ≥ B and AI-slop A. The impeccable audit scores ≥ 3 in every dimension (4 for accessibility).
- **Q5** A blind critic subagent (jury weights) scores Design, Usability, Performance, Accessibility and Responsive ≥ 8.
- **Q6** Copy has zero banned items, stop-slop ≥ 35/50, and every number traced to a source. 21st `check` is clean. Emil's review has no feel-breaking rows.
