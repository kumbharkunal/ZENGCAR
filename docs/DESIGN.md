# ZenGcar design system

Concept, palette, type, grid, motion and the references behind them. Tokens live in `src/styles/tokens.css` and `src/app/globals.css`; the rules are in `docs/DESIGN_DOCTRINE.md`.

## Concept: "Drive Calm", built on the Calm Lane system

**Why keep it, sharpened.** The concept isn't imposed: the brand's name starts with *Zen*, their cover says "Experience the Calm", and their posters say "Drive More. Worry Less." Buying a car brings noise: a down payment, a loan, EMIs, depreciation, paperwork. ZenGcar's offer removes it. **The page should feel the way the offer feels.** The sharpening is to make the logo's road the *only* graphic idea and run it through everything (the Calm Lane system):
- The ribbons draw in the intro.
- The dashed centre line becomes the scroll rail, section dividers, the calculator slider track and the 5-year road.
- Milestone stones count the years.
- The blue "G" is the single source of brand light: it lights last in the intro and returns as a headlight in the footer.

The page is one drive at blue hour:
1. **Dusk** (arrive): the hero.
2. **Day** (understand): the offer, the road, lease or buy.
3. **Night** (choose): the calculator, the cars.
4. **Dawn** (trust and start): deliveries, proof, FAQ, visit, the final CTA.
5. **Night**: the footer.

### Palette (logo-derived, WCAG-checked; ratios computed in plan mode)
| Token | Hex | Role | Key contrast |
|---|---|---|---|
| ink-950 | #0A0C0F | Footer, deepest night | |
| graphite-900 | #121519 | Night sections | mist on it 17.05:1 |
| graphite-800 / 700 | #1A1E23 / #2A2F36 | Cards and strokes on night | |
| dusk-900 / 600 / 200 | #0E1A2E / #3A5A80 / #A9C1DD | Hero gradients and placeholder sky | dusk-200 on dusk-900 9.42:1 |
| mist-50 / 100 | #F5F7F9 / #ECEFF3 | Day sections and day cards | |
| silver-300 | #C3C8CE | Hairlines on night text, disabled | 10.87:1 on graphite |
| grey-600 | #5E6268 | Tertiary text on day | 5.71:1 on mist ✔ (the logo's #74787D is 4.14:1, so large text only) |
| charcoal-600 | #45484D | Secondary text on day (the logo's charcoal) | 8.55:1 |
| ink-900 | #15181C | Primary text on day | 16.58:1 |
| **royal-600** | #1E4F92 | Brand anchor: primary buttons, links on day | white on it 8.11:1 · on mist 7.55:1 |
| royal-700 | #183F75 | Hover/pressed | white on it 10.46:1 |
| **azure-500** | #1A9AD3 | Light: the "G", fills, active states on night | 5.76:1 on graphite ✔ · 2.96:1 on mist, so decoration only on day |
| azure-300 | #6CC4EA | Text accents and focus rings on night, the headlight glow | 9.35:1 on graphite |
| (WhatsApp green) | #25D366 | Only inside the official WhatsApp mark | |

Rules:
- No pure black or white surfaces; use ink and mist instead.
- Royal is the only action colour on day. On night the primary button flips to a mist fill with an ink label, because royal on graphite is 2.26:1.
- Azure appears at most once per viewport: the G, an active lane dash, or the night focus ring.
- Focus ring: 2px royal on day, 2px azure-300 on night, 2px offset.
- Warmth (headlights, dawn) lives only in photography, never in UI colour.

### Typography
- **Archivo** (variable wdth × wght, OFL) is the single voice: width *is* the expression. Expanded (wdth 110–118) is used for display, figures and labels; normal width (100) for text. Its wide cuts read automotive, and its "Z" echoes the logo. It has real `tnum` (verified in the sources), so the figures don't jitter and **no mono face is needed**.
- **Anek Devanagari** (Ek Type, variable wdth, OFL) for the Hindi line(s), with `lang="hi"` and line-height 1.4 for the matras. Its width axis matches Archivo Expanded.
- A serif accent was considered and rejected: a second Latin voice would dilute the single-family discipline that reads premium in automotive (Porsche, BMW and Polestar each run one corporate sans).

| Style | Size (fluid) | LH | Tracking | wdth / wght |
|---|---|---|---|---|
| display-xl (hero) | clamp(2.5rem, 1.45rem + 4.6vw, 6rem) | 0.98 | -0.03em | 116 / 560 |
| display-l (section) | clamp(2.25rem, 1.3rem + 3.6vw, 4.5rem) | 1.0 | -0.025em | 115 / 560 |
| display-m | clamp(1.75rem, 1.3rem + 1.8vw, 2.75rem) | 1.08 | -0.015em | 110 / 560 |
| figure-xl (odometer) | clamp(2.5rem, 1.6rem + 3.6vw, 5rem) | 1 | -0.02em | 112 / 520, tabular |
| title | 1.25rem | 1.3 | -0.005em | 105 / 600 |
| body-l / body | 1.125rem / 1rem | 1.6 | 0 | 100 / 400, measure ≤ 62ch |
| small | 0.875rem | 1.5 | 0.005em | 100 / 450 |
| label (fields, HUD; no eyebrows, no caps) | 0.875rem, sentence case | 1.3 | 0.01em | 112 / 560 |
| hindi accent | clamp(1.25rem, 1rem + 1vw, 1.75rem) | 1.4 | 0 | Anek 110 / 500 |

### Grid, spacing, radius, surfaces
- Grid: 12 columns ≥1024 (content max 1360px, margins `clamp(20px,5vw,96px)`, gutter 24px) · 8 columns at 768–1023 (gutter 20) · 4 columns below 768 (margins 20, gutter 16).
- Spacing scale (4-based): 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 128 · 192. Section padding-block `clamp(96px, 14vw, 192px)`.
- Radius has two levels:
  - pill (999) for everything you press: nav, buttons, chips, segmented controls
  - 12px for everything you look at: cards, photos, inputs
  
  Big panels (the calculator cluster, the mobile sheet) use 20px.
- Hairlines: 1px ink/10% on day, white/10% on night. **Lane dashes** use the 2:3 dash-to-gap rhythm of Indian rural centre lines (12px / 18px), a 2px stroke and round caps.
- Elevation is nearly flat: one soft shadow, only for floating things (nav, FAB, sheet). Cards get tone and hairlines, not shadows.

### Iconography
- Phosphor **Light** at 20/24px, always paired with a label, imported per icon (server-rendered, zero JS).
- Social marks: theSVG **originals** (Instagram, Facebook, Threads, WhatsApp), with official colours and the variant chosen per background; never recoloured.
- Car-maker marks: none in the demo. Each card names its make in text, because logos would imply dealer tie-ups.
- Custom brand glyphs, drawn in-house as SVG: lane line, milestone stone, segment silhouettes (hatchback, sedan, SUV), the offer car silhouette.

### Motion principles (doctrine M1–M13 in 2.3)
| Token | Value | Use |
|---|---|---|
| `--ease-out` | cubic-bezier(.16,1,.3,1) (GSAP CustomEase "out") | Enter, exit, press, reveals |
| `--ease-move` | cubic-bezier(.65,0,.35,1) | Travel: the nav indicator, card reflow on filter |
| `--ease-sheet` | cubic-bezier(.32,.72,0,1) | The mobile sheet |
| `none` | | Anything scrubbed |
| Durations | press 100 · hover 150 in / 120 out · colour 200 · menus 150–250 (closing at ~75%) · sheet 380 open / 280 close · section moments 500–800 · hero text ≤ 1200 in total · ribbon draw ≤ 1600 ms | |
| Stagger | hero lines 80 · groups 30–60 (≤ 300 in total) | |
| Distance | entrances 12–16px; headline lines masked at 100% on exit; image parallax ≤ 8% of its height (≤ 4% on phones); never parallax on text | |
| Scrub | lane thread `true`; road and offer .6 on desktop (smoothed by Lenis) and .3 on touch | |

- Animate only transform, opacity, clip-path and stroke-dashoffset.
  - No `transition: all`.
  - `will-change` only while animating.
  - Blur ≤ 8px, and never on a moving element.
- No library springs, and nothing overshoots. No ease-in, bounce, elastic or back.
- No scroll-jacking and no GSAP pins: the offer's CSS sticky stage is the page's only held moment.
- Nothing loops or counts up. No section fade-ups, no hover zoom, no custom cursor.
- **Reduced motion is calm but complete:**
  - No Lenis, scrub, parallax, translate or scale.
  - Opacity and colour changes ≤ 200 ms and all feedback stay.
  - The intro is skipped.
  - Ribbons and the road appear drawn, with the car parked at Year 5 and every stone lit.
  - The offer shows all four numbers; odometers show final values.
- **Phones get every moment, adapted** via `gsap.matchMedia`:
  - ~60% of the travel
  - a shorter sticky stage (≤ 150% of the viewport)
  - words instead of lines
  - half-amplitude image parallax
  - ≤ 12 animating elements per viewport

### Signature moments (the brief's five, each made excellent)
1. **Intro, the lanes arrive** (first visit only, ≤ 1.2 s, pure CSS, switched on before first paint by a tiny inline script that reads sessionStorage):
   - The ribbon paths draw, and the dashed centre lines start flowing like road markings under a car.
   - The "G" lights azure last.
   - The overlay opens from the centre like headlights parting mist. Its colours are the hero's sky, so the hand-off is seamless.
   - It never blocks: it has `pointer-events: none`, and any key, tap, wheel or scroll ends it at once. The hero, with its LCP image at full opacity, is already painted underneath.
   - Skipped on repeat visits and under reduced motion.
2. **The offer in one glance:** a hairline car silhouette fills with azure light to exactly the share you pay, while odometer digits roll on-road price → pay now → back after 5 years → net.
3. **The 5-year road (the page's peak):** the logo's road path winds through How it works, and a small car rides it (MotionPath, scrubbed) past five milestone stones. Each stone is white with a **royal-blue cap**, our brand version of the national-highway stone's yellow cap, and reads "Year 1" to "Year 5".
4. **Calm motion language:** long ease-outs and mist veils instead of hard cuts. One dashed lane line threads the page:
   - it leaves the hero and marks scroll progress;
   - it becomes the calculator's slider track (solid azure where travelled, dashes ahead) and the cars row's progress bar;
   - it ends as the dashed route to the showroom pin in Visit us.
   
   The calculator's results roll in on the same odometer digits as the offer.
5. **Footer headlight:** the oversized wordmark rises out of the dark in charcoal on ink (600 ms). Only the "G" switches on in azure (300 ms), with one soft bloom, then rests.


## Lessons from design.md systems
- **Tesla:** blue only on the primary action → royal is our only action colour.
- **BMW:** a light canvas with dark bands, never the same surface twice in a row → the blue-hour rhythm. Weights ≥ 400 on phones and Devanagari.
- **Renault:** copy below photos, not on them → only the hero and final CTA set text over imagery.
- **Apple:** one blue for links, CTAs and focus; the colour change between bands is the divider.
- **Revolut:** on a dark band the CTA is the brightest pixel → the mist button on night.
- **Wise:** real money right next to the headline → the offer section shows rupees immediately after the hero, and "Get my quote" sits in the hero.


## Reference board (agent C: Awwwards MCP and direct fetches; synthesized, never cloned)

| # | Reference | Where found | Borrow (one pattern) | Avoid |
|---|---|---|---|---|
| 1 | Quiklyz (Mahindra Finance) · quiklyz.com/car-subscription-vs-car-loan | Live, India | A calculator that outputs two totals side by side, plus the three **end-of-term outcomes spelled out** | 0.8 MB HTML, jargon plan names |
| 2 | Maruti Suzuki Subscribe · marutisuzuki.com/subscribe | Live, India | The "white plate vs black plate" tile: **who holds the RC, answered in one card** | Partner-logo strips (would imply tie-ups) |
| 3 | DriveBerry · driveberry.fr | Awwwards HM, 1 Sep 2026 | Floating glass pill nav, proof chips, footer wordmark in a rounded panel | Preloader, 3 s durations, 19px tap targets |
| 4 | Motorq · motorq.com | Awwwards HM, 27 Oct 2026 | **Gradient "mist" blends between sections**; a car with floating stat chips | B2B density, saturated orange |
| 5 | Forge Automotive · forgeautomotive.co.uk | Awwwards SOTD, 25 Oct 2026 | Clip-path menu transition (pill → sheet) | Dark, shouty supercar tone, WebGL |
| 6 | Dwell · dwell.au | Awwwards HM, 9 Nov 2026 | **"Rent or buy? There's a third way" framing**, with assumptions printed under the comparison | Implied returns, WebGL |
| 7 | Réno Énergie · renoenergie.ca | Awwwards HM, 30 Oct 2026 | Sliders feeding one huge number; fixed-dates schedule; registration details in the contact block | Blurred "locked" results, sub-24px targets |
| 8 | Autonomy · autonomy.com | Live, US | **A segmented control that trades upfront against ongoing**, for switching between plans | Asterisked prices |
| 9 | FINN · finn.com | Live, Germany | A lease / buy / rent yes-no matrix; a four-step strip under the hero | Strike-through promo prices |
| 10 | Serein Wealth · sereinwealth.com | Awwwards nominee, Nov 2026 | **The calm finance voice**: misty hero, white pill nav, a "veil" between sections, CSS-only motion, `cubic-bezier(.16,1,.3,1)` at about 700 ms | A card rail with no peek or snap cue |
| 11 | Eightythree Design · eightythree-design.de | Awwwards nominee, Nov 2026 | A station-dot journey with an active stop, and a **"skip the journey" link** | Three.js, the all-dark look |
| 12 | The Ride to Rio · ridetorio.com | Awwwards HM, 18 Oct 2026 | **A scroll HUD** (day · miles) plus a milestone list: our Year counter beside the 5-year road | WebGL map |

Brands that couldn't be verified: Polestar has no subscription page (404). Lynk & Co, Volvo and Porsche Drive sit behind bot walls (403). Hyundai India has no lease page found. None of them is used.

**What we take (synthesis)**
1. **One offer, one number, one picture above the fold.** Options sit behind a segmented control, never side by side; cognitive load is the enemy (Autonomy). Today that control switches the calculator between "Pick a car" and "Enter a price".
2. **Rupee examples beat percentages.** The silhouette fill doubles as a three-part split bar (pay now / back in year 5 / net), with its assumptions printed beneath (Dwell).
3. **Say what happens in year 5, explicitly** (Quiklyz). Where unconfirmed, say "ask us" honestly instead of going quiet.
4. **Compare with what families already know**: cash, car loan with EMIs, ZenGcar. Qualitative rows only, each backed by a source (FINN, Dwell).
5. **Who holds what** (RC, insurance, maintenance, plate) comes first in the FAQ, answered the moment the client confirms (Maruti).
6. **The journey gets a HUD and an exit:** a Year counter rides with the car, plus a "Skip to your numbers" link (Ride to Rio, Eightythree).
7. **Model cards:** a native snap row with a peeking next card, "Pay ₹X once" / "₹Y back after 5 years" on cards with published amounts, and filter chips (Quiklyz).
8. **Mist, not cuts:** gradient veils between themed sections, never big blur filters on Android (Motorq, Serein).
9. **Trust stack:** real deliveries, named reviews with city, showroom photo, address, hours, WhatsApp with a human tone.

**Traps:** supercar darkness; WebGL stacks; category copy like "zero down" or "no hidden costs" (wrong for an upfront model and unverified); OEM logos implying tie-ups; preloaders; multi-screen pinned flows; tap targets under 44px.

**Motion we adopt from the board:** the lane-rail progress runs on CSS scroll-driven animation (`animation-timeline: scroll()`, no JS), with a ScrollTrigger fallback where unsupported. The digit reel is hand-rolled; NumberFlow was rejected as an extra dependency. The calm ease (.16,1,.3,1) at 700–1100 ms matches what the calmest references ship.
