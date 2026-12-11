# ZenGcar demo homepage: plan

> Status: complete, for your approval. Research agents: A (business, from Instagram), B (skills → doctrine) and C (references). The calls I made against the brief are in 2.2, each with its reason.
>
> **Questions: none blocking.** The defaults I'll use:
> - Push to your existing public repo; you can make it private any time.
> - No customer faces in the public demo until ZenGcar confirms consent.
> - Their October 2026 rupee amounts appear as "Indicative" with a source label.

## 0. Context

ZenGcar leases brand-new cars in Hisar for a fixed 5-year term against a one-time payment that is a fraction of the price. Their current site (zengcar.com) is a client-rendered template with filler (fake address, "Since 2009", supercar copy, "₹435K/mo"). We build a demo homepage that explains the offer in seconds, proves they're real, and feels like the calmest, most premium car-leasing site anywhere, while loading fast on a mid-range Android on 4G. Goal: win the full project.

### Environment facts (checked in plan mode)
| Item | Finding |
|---|---|
| Workspace | `C:\Users\kumbh\OneDrive\Desktop\PERSONAL\ZENGCAR`: only `_client-assets/logo.jpg` (547×547 JPEG, lockup centred on white, content bbox about x18–522, y226–320). No `.design-skills/`, `.claude/`, `.mcp.json` yet. |
| Toolchain | Node 26.14, npm 11.21, git 2.46, Python 3.12 (`py`), Bun 1.4.5, Claude Code CLI 2.1.340, Vercel CLI 68 (logged in as `kumbharkunaldaulat-3945`, team "Kunal's projects", Hobby). **No `gh`**, no vtracer/potrace/ImageMagick/ffmpeg, no PIL. |
| GitHub | `kumbharkunal/ZENGCAR` **exists, is public, and is empty** (created 10 Dec 2026, default branch `main`). Global git identity is already set (kunal / account email), so there's nothing to configure. |
| Vercel | No `zengcar` project yet. `https://zengcar.vercel.app` returns `404 DEPLOYMENT_NOT_FOUND`, so the name looks free. |
| Latest stable (npm, 11 Dec 2026) | next 16.5.1 · react/react-dom 19.3.1 · tailwindcss 4.3.5 · eslint 10.16 · eslint-config-next 16.5.1 · gsap 3.15.1 · @gsap/react 2.1.2 · lenis 1.3.30 · motion 15.0.2 · sharp 0.35.6 · vitest 5.1.2 · @playwright/test 1.66 · @axe-core/playwright 4.14.1 · lighthouse 13.8 · @phosphor-icons/react 2.1.10 · @thesvg/cli 0.8.5. TypeScript `latest` is 7.0.2 (the native Go port), but **create-next-app 16.5.1 pins `typescript: "^5"`** (5.9.x) and Tailwind 4.3.3. We keep its TS pin and bump Tailwind to 4.3.5. |
| PageSpeed API | Keyless quota is 0 (HTTP 429), so before/after numbers come from pagespeed.web.dev in Chrome and local Lighthouse 13. |
| Next 16 specifics | `priority` on next/image is deprecated: use `preload` + `loading="eager"` + `fetchPriority="high"`. `images.qualities` is required. `next lint` is gone, so we run `eslint .`. Turbopack is the default. Version-matched docs live in `node_modules/next/dist/docs/`; read the relevant page before writing each feature. |

### Logo colours sampled from `_client-assets/logo.jpg` (median core pixels)
| Element | Sampled | Token we'll use |
|---|---|---|
| Wordmark charcoal | #474849 | `charcoal-600 #45484D` |
| Ribbon greys | #555658 to #959799 | `grey` ramp |
| Royal ribbon core / deepest | #215F9C / #1A508E | `royal-600 #1E4F92` (JPEG mutes saturation; restored) |
| Azure ribbon core | #319ECA | `azure-500 #1A9AD3` |
| "G" letter core | #247FB3 to #1F95CB | the G uses `azure-500`, with `azure-300 #6CC4EA` as its glow on dark |

## 1. The business, verified

**Sources:**
- Agent A read the Instagram profile, the captions of the latest 48 posts (12 Sep to 10 Dec 2026), 4 reels frame by frame, and the Stock highlight, on 12 Dec 2026.
- I resolved the Maps pin on 12 Dec 2026.
- Everything else comes from your dossier.

**Still unchecked:** the Delivery highlight, Facebook, the Justdial page (it renders its rating client-side), Google reviews, zengcar.com and Threads. These get a read-only Chrome check in Phase 1, and their findings only feed CLIENT_CHECKLIST: no section depends on them.

Permalinks are `instagram.com/reel/<code>/`.

### 1.1 The offer: the 50% plan leads
| Part | What they publish (verbatim) | Source |
|---|---|---|
| Pay | "Pay just 50% of the original car price and enjoy it for 5 years." Paid once: "बस Cash Payment करें" | Df3t9_BTzgz (18 Nov); also DdVnWNmzXrp (16 Sep), DetNHWDz70W (20 Oct), DgU6V6FzYmk (29 Nov); DfEtHhWzYKU |
| Back | "5 years baad car return karne par aapko paid amount ka 50% wapas milega.*" The asterisk has no published footnote | Df3t9_BTzgz |
| Year 5 | The car goes back: bio "Drive today, Return tomorrow"; street banner "Drive Today, Return After 5 Y…"; "5 साल बाद वापिस दे 50% वापिस ले" | Bio; DfFEvmqn7jU 1:48; DfFOpE6SAvD |
| Choice | "Har segment mein brand-new cars available hain"; Facebook bio "All branded cars are available here." | Df3t9_BTzgz; dossier |
| Real amounts (Diwali offer, "valid till 01 November 2026") | Aura CNG ₹3.70 L · Nexon CNG ₹4.20 L ("₹10.40 लाख की नई Tata Nexon") · Grand Vitara CNG ₹5.70 L ("₹13 लाख की") | DfEtHhWzYKU; GroundPost collab DfFEvmqn7jU (29 Oct) |
| December | "FLAT ₹21,000 EXTRA OFF" on cars in stock, "only in December" ("up to ₹21,000" on 4 Dec) | DgU6V6FzYmk subtitles; Dgg9VDCOf9o |
| Insurance | "साथ में 5 साल का इंश्योरेंस", but only for the Aura offer, stated by a news collab | DfFOpE6SAvD |

**What the numbers say.** Quoted amounts are 38–44% of the stated price, not 50%. Take the Nexon:
- ₹4.20 L paid, ₹2.10 L back, so the net is ₹2.10 L.
- ₹2.10 L is **20% of ₹10.40 L**. That is exactly the bio and side-board claim, "Use the car for 5 years at just 20% of on-road price".

So "20%" reads as the net cost of the same plan, not a second plan. That's an inference, and question 1 on the checklist.

Nothing published covers:
- whose name is on the RC
- km limits, maintenance, documents
- early exit, deposit
- what the asterisk covers

**How the page says it:**
- **The hero** states only what every source agrees on: pay once, drive a brand-new car for five years, return it, get 50% of what you paid back.
- **The money** is shown in their own rupee examples, Nexon CNG first.
- **The "50% of the price" rule** appears only in the calculator's "Enter a price" mode, as their stated rule and an upper bound. It never understates the cost.
- **No 20% plan.** The offer fill lands on a 20% net for the Nexon by itself, so the page agrees with their board without asserting a rule.
- **One label everywhere** for every figure: "Indicative. Final terms from ZenGcar."

### 1.2 Conflicts (all go to CLIENT_CHECKLIST, worded neutrally)
| Topic | Sources say | The page does |
|---|---|---|
| Upfront share | "50% of the original price" vs quotes at 38–44% of the stated price | Published rupee amounts; 50% only as the upper-bound estimate |
| "20% of on-road price" | Bio and side board only; no mechanics | No 20% plan (config keeps it as `claim-only`, hidden) |
| Year 5 | Return (bio, banner, captions) vs "gaadi aapki", "खरीदें", "Drive Today, Own Tomorrow" | Says "return" |
| Address | Justdial "Shop No 1, Opposite Water Works, Kamiri Road, Azad Nagar" vs **the Maps pin "ZenGcar, Kaimri–Mangali Rd, near Detailing Mafia, Patel Nagar, Hisar, Haryana 125001"**, which ~20 Instagram captions and WhatsApp Business match | Uses the pin |
| Phone | +91 74044 06692 (captions, lot banner) vs 98125 51555 (collab captions, and the car-wash board next door) vs +91 94666 96692 (zengcar.com) | 74044 06692 only |
| Email | zengcar50@gmail.com (Facebook, dossier) vs concierge@zengcar.com (website) | The Gmail address, confirmed on Facebook in Phase 1 |
| Hours | 09:00 / 24 hours / Mon–Sat 9–8 | No hours; "Message us to fix a time" |
| What they sell | Shop sign "ZenGcar \| RENTAL \| LEASE \| TOUR & TRAVELS"; Justdial "self driven" | Leasing only (your brief) |
| Age | zengcar.com "Since 2009", "15+ years" vs Justdial "1 year" | No age claimed |
| zengcar.com filler | 123 Luxury Lane, Rolls-Royce/Ferrari copy, 50+ vehicles, 500+ clients, "₹435K/mo", Swift as an SUV | None used |
| Insurance, RC, km, maintenance, documents, early exit, the asterisk | Unpublished | WhatsApp invitations; `TODO(client)` in content |

### 1.3 Facts the page uses
- **Name:** ZenGcar.
- **Phone and WhatsApp:** +91 74044 06692 → `tel:+917404406692` and `https://wa.me/917404406692`.
- **Address:** as on the pin. **Directions:** https://maps.app.goo.gl/rtt5RuJQFyF6D9xv7.
- **Landmarks for the stylised map:**
  - Kaimri–Mangali Road and Patel Nagar (pin)
  - the railway crossing (WhatsApp address)
  - The Detailing Mafia next door (pin, reels)
  - the big lot hoarding (reels)
- **Profiles:**
  - Instagram https://www.instagram.com/zengcar/
  - Threads @zengcar
  - Facebook https://www.facebook.com/profile.php?id=61586363727615
  - Justdial (4.9★ from 66 ratings, from the dossier; re-checked in Phase 1)
- **Taglines:** "Drive More. Worry Less." (poster) and "Drive today, Return tomorrow" (bio).
- **Hindi, verbatim from the lot banner:**
  - Hero: "अब कार खरीदें नहीं, स्मार्ट तरीके से चलाएं।" The words are read by agent A; the "।" comes from your brief's partial reading.
  - Offer section: "आज चलाएं, 5 साल बाद पाएं अपनी रकम का हिस्सा वापस" (fully readable).
  - Not used: "सपनों की कार, समझदारी भरा फैसला!" ("dream car" is a banned phrase) and "50% छूट पर पाएं नई गाड़ी" (it frames the lease as a discount).
- **Social proof:**
  - their "Customer Review" reels (e.g. DgNQVHrTFGi, 26 Nov)
  - a repeat customer with "5+ cars in just 4–5 months" (DdrLyArTY5w)
  
  These are linked, never paraphrased into quotes.

### 1.4 Fleet (cards and calculator)
| Model | Segment | Fuel | Lease amount | Stated price | Source (date) |
|---|---|---|---|---|---|
| Tata Nexon CNG | SUV | CNG | ₹4.20 L | ₹10.40 L | DfEtHhWzYKU, DfFEvmqn7jU (Oct offer) |
| Maruti Suzuki Grand Vitara CNG | SUV | CNG | ₹5.70 L | ₹13 L | same; "ready to lease" DgwiXuNTt25 (10 Dec) |
| Hyundai Aura CNG | Sedan | CNG | ₹3.70 L | — | DfEtHhWzYKU, DfFOpE6SAvD (Oct offer) |
| Mahindra Scorpio-N | SUV | — | on request | — | Dft90SGzZqp (14 Nov, "Ready To Lease") |
| Mahindra Bolero | SUV | — | on request | — | DfrmctJTmDB (13 Nov) |
| Mahindra Scorpio Classic S11 | SUV | — | on request | — | DetNHWDz70W (20 Oct) |
| Mahindra Thar ROXX | SUV | — | on request | — | De9FIScz-H_ (26 Oct, delivered) |
| Tata Nexon EV | SUV | Electric | on request | — | DdinGA9zVO9 (21 Sep) |
| MG Hector | SUV | — | on request | — | Ddgx9YhzMsF (20 Sep) |
| Wagon R · Tiago CNG · Punch CNG · Swift · Fortuner 4×2 MT | Hatchback · Hatchback · SUV · Hatchback · SUV | as named | ₹4 L · ₹4.25 L · ₹4.35 L · ₹4.5 L · ₹23 L | — | zengcar.com (dossier). Kept only if still listed in Phase 1, and labelled "Listed on zengcar.com" |

- **Labels:** every amount carries its source as a quiet label ("October 2026 offer", "Listed on zengcar.com"). Cars without an amount say "Ask for today's price".
- **Chips:** filter chips exist only for segments that have cars (Hatchback, Sedan, SUV). Nobody has shown an MUV.
- **Stock:** the Stock highlight is 17–21 weeks old, so it isn't treated as current stock.

### 1.5 Media
- **Logo:** only the 547×547 JPEG, the same file as their profile picture. I'll trace it and hand-draw the ribbons, and ask them for the original.
- **Photos:** reel frames only, 9:16.
  - Usable without faces:
    - the shopfront and side board (DfFEvmqn7jU 1:51/1:53, a GroundPost collab, so rights are shared)
    - the lot banner (DgU6V6FzYmk 0:09)
    - the Grand Vitara, Scorpio-N and Bolero on the lot (DgwiXuNTt25, Dft90SGzZqp, DfrmctJTmDB)
  - Every delivery frame shows customers' faces (Dgu6QcBTzgh, DgKazR8TdzP, DfymBfRTwD5, DfmA5-6zRjE, DfhCv2sTUSG).
- **Policy:** no identifiable faces in the public demo until ZenGcar confirms consent. Delivery tiles crop to the car and ribbon, or fall back to a dated entry with a segment silhouette.
- **Capture (Phase 1):** Claude in Chrome saves post images and reel files from their own posts. Playwright grabs exact frames from the local video file. If Instagram blocks this, cards use silhouettes, the deliveries section becomes a dated log of reel links, and CLIENT_CHECKLIST asks for originals.

### 1.6 Open questions for ZenGcar (CLIENT_CHECKLIST, not blocking)
1. What exactly is the upfront share and its base: ex-showroom or on-road?
2. Is "20% of on-road price" the net cost?
3. What does the refund "*" cover, and when is the refund paid?
4. Must the car be returned at year 5, or can the customer keep or buy it?
5. What about the RC holder, insurance (and its type), maintenance, km limits, documents, early exit and deposit?
6. Which address, phone, email and hours are correct?
7. Do they still offer rental and tours?
8. What are today's amounts, and does the ₹21,000 offer end on 31 Dec?
9. Can we have a vector logo and original photos, with customer consent, and use the collab reels?

## 2. Skills, MCPs and the Design Doctrine

Agent B read all 21 sources: local plugin caches, GitHub raw files, the getdesign MCP and the theSVG API. Nothing was installed or run.

Some of these skills execute code once installed:
- taste-skill adds a Stop hook that runs `node gate.mjs`.
- impeccable ships a detector binary.
- jury, awwwards and hairline install Playwright.
- scroll-craft spends KIE credits.
- ui-ux-pro-max runs Python.

Part 0 still installs everything you listed. Right after the installs, I read each plugin's hooks and scripts and switch off any hook that does more than a local check, logging it in PROGRESS.md. Paid generation is never invoked.

### 2.1 Sources and what each contributes
| Source | What we take | Where it's used |
|---|---|---|
| taste-skill | Hero entrance timing (lines 700 ms, 80 ms apart); one hard fact on screen 1; buttons are a verb + object; the copy-tells list | Hero, copy pass |
| impeccable | The "Persuade" opening (offer + working action + proof); craft floor (contrast, 65–75ch measure, display ≤ 6rem); bans (eyebrows, hero-metric template, gradient text, decorative glass) | Tokens; polish runs `critique` → `audit` → `polish` → `quieter` |
| ui-ux-pro-max | Targets 44/48 px, tap feedback < 100 ms, tabular prices, form rules | Calculator, nav |
| frontend-design | Two passes (plan → genericness review → build); five AI-look clusters to avoid | Before tokens, again in polish |
| emilkowalski/skills | The should-it-animate test, curves, durations, press scale, CSS transitions for interruptible UI | Nav, hero; `/emil:review-animations` in polish |
| gsap-skills | `useGSAP` + `contextSafe`, `matchMedia`, trigger order and refresh, SplitText `autoSplit`, DrawSVG on strokes | Every enhancer |
| scroll-craft | One engineered peak in a 4–7 beat journey; a separate phone composition; no scroll cues or invented counters | Section rhythm (the peak is the 5-year road) |
| agent-skills (Addy Osmani) | Core Web Vitals budgets, font subsetting, `content-visibility` | `/webperf`, `/a11y` in QA |
| hairline | Distance-based stagger; drawer curve (.32,.72,0,1); loops sleep offscreen | Reading only (its pointer-driven figures don't suit phones) |
| gstack | 80-item design checklist, motion table, Persuade-page review, worst-case values (₹12,34,567) | Read-only (per the brief); applied by hand in QA |
| awesome-design-md + getdesign MCP | Lessons from Apple, BMW, Renault, Tesla, Revolut and Wise (2.4) | `docs/DESIGN.md` in Phase 1 |
| web-design (xiaopu-ai) | DESIGN.md before code; red lines (≤ 1 WebGL scene, blur ≤ 14 px, ≤ 2 pins) | Tokens |
| 21st (plugin, skill, MCP) | Structural references for the nav sheet and calculator; `check` on finished UI | `find` for structure only and `check` after each UI phase. `create` is never used (it spends credits) |
| Awwwards MCP + awwwards-skills | Evidence (motion DNA, scroll maps); `audit_url` | Research (done); production audit |
| juliobsz `awwwards`, `jury` | Concept card and genericness test; jury weights (Design 40, Usability 30, Creativity 20, Content 10) | A blind-critic subagent scores our own Playwright screenshots (its Playwright installer isn't run) |
| stop-slop | Five-dimension score; revise anything under 35/50 | Every string in `src/content/` |
| theSVG | Official social marks (2.6) | Phase 1 |
| vercel-plugin | React/Next performance rules; the Next 16 docs in `node_modules`; deploy and status | Scaffold, deploy |

### 2.2 Conflicts, and my calls
The brief's order decides: truth → speed and accessibility → mobile parity → brand fit → anti-slop → motion craft → the rest. The brief's own explicit asks beat any skill rule.

| Conflict | Call | Reason |
|---|---|---|
| Doctrine: "one authored moment". Brief: 3–5 signature moments | The brief's five, each tied to a meaning (brand, money, time, calm, sign-off). Nothing else moves except feedback | The brief is explicit. The doctrine's real target is decoration (fade-ups, loops, count-ups), and that stays banned |
| Lenis (brief) vs taste-skill's smooth-scroll ban | Lenis on fine pointers only; touch stays native; off under reduced motion | Phones keep native momentum; the desktop wheel gets the calm glide |
| Pinned horizontal cars track + drag cursor (brief proposal) vs doctrine (≤ 1 pin, no carousels, no custom cursor) | One native scroll-snap row at every width: paddles on desktop, a peeking card and lane-line progress on phones. No pin, no custom cursor | The same component everywhere (parity). Keyboard focus scrolls cards into view natively. No iOS pin jank. The offer's sticky stage stays the page's only held moment |
| Marquee (offered by the brief) | A still wall of their dated handovers | The brief offered "wall or marquee". A wall shows every delivery at once and never moves |
| Glass (impeccable bans it) | The nav pill only | The brief asks for it, and it keeps text legible over moving content |
| Radius (doctrine: 4/8 px, no pills) | Pills for what you press (nav, buttons, chips, segmented control); 12 px for what you look at (cards, photos, inputs); 20 px panels | The brief's pill nav sets the shape language. Two clear levels avoid "uniform bubbly" |
| Motion library (brief: "for component state only") | Not installed. The sheet, FAB and toggles run on CSS transitions; the sheet uses the drawer curve (.32,.72,0,1) | Saves ~20 KB. CSS transitions are interruptible, and the doctrine bars Motion's layout animations anyway |
| Hero visual (doctrine: brand SVG, no stock) | The brief's blue-hour mood photo; the ribbons draw in the intro | The brief is explicit |
| WhatsApp button (doctrine: royal fill) | The official green mark | The brief is explicit, and people in Hisar recognise it instantly |
| One language per page (BMW), a separate `/hi` route | Two verified lines from their own lot banner, `lang="hi"`: the brand line in the hero and the mechanic line in the offer section. A full Hindi page becomes a phase-2 item | Their own marketing mixes Hindi and English; a full page needs a native reviewer |
| Unknowns shown as "[Needs business input]" | On the page: an invitation to ask on WhatsApp. `TODO(client)` lives only in content files | Brief rule 2 |
| Darkest colour (doctrine: charcoal #3D4046) | Graphite #121519 for night, ink #0A0C0F for the footer | The brief names graphite for night, and the headlight moment needs darkness |
| Maker logos | None in the demo; each card names its make in text | Logos imply dealer tie-ups (agent C's trap) |
| Eyebrows, all-caps labels, count-ups, idle loops, pulsing pins | None | impeccable, frontend-design, Emil |
| Section order (brief: proposal) | "Lease or buy" moves up before the calculator; the nav follows page order (How it works · Calculator · Cars · Reviews · Visit) | Answer "why not just buy?" before showing numbers; read top to bottom, the nav matches the page |

### 2.3 The doctrine (final rules; copied to `docs/DESIGN_DOCTRINE.md` in Phase 1)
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

### 2.4 Lessons from design.md systems
- **Tesla:** blue only on the primary action → royal is our only action colour.
- **BMW:** a light canvas with dark bands, never the same surface twice in a row → the blue-hour rhythm. Weights ≥ 400 on phones and Devanagari.
- **Renault:** copy below photos, not on them → only the hero and final CTA set text over imagery.
- **Apple:** one blue for links, CTAs and focus; the colour change between bands is the divider.
- **Revolut:** on a dark band the CTA is the brightest pixel → the mist button on night.
- **Wise:** real money right next to the headline → the offer section shows rupees immediately after the hero, and "Get my quote" sits in the hero.

### 2.5 Skill → phase map
| Phase | Skills and MCP used |
|---|---|
| 1 Scaffold + tokens | frontend-design two passes; impeccable craft floor and typeset; getdesign `get_design_md` (apple, bmw, revolut, wise) for DESIGN.md; vercel:react-best-practices; the Next 16 docs in `node_modules`; gsap-react and gsap-frameworks |
| 3 Navbar | 21st `find` (structure) and `check`; Emil (sheet curve, origin-aware motion); taste-skill timings; theSVG whatsapp |
| 4 Intro + hero | frontend-design hero rule; impeccable Persuade mode; `/emil:choreograph`; gsap DrawSVG and SplitText |
| 5 Offer, road, calculator | gstack Persuade review (proof, objections, state table), by hand; ui-ux-pro-max form rules; gstack worst-case values; gsap ScrollTrigger and MotionPath |
| 6 Other sections | scroll-craft feeling curve (one peak: the road); impeccable layout; gsap Flip for the cars filter |
| 7 Polish | `/emil:review-animations`; gstack motion review; gsap-performance; `/impeccable critique` → `audit` → `polish` → `quieter`; stop-slop and taste-skill copy tells on every string |
| 8 QA | `/webperf` and `/a11y`; gstack QA checklist (read); 21st `check`; Awwwards `audit_url`; the blind critic; Lighthouse |
| 9 Deploy | `/vercel:deploy prod`, `/vercel:status`; Lighthouse and the critic again on the live URL |

### 2.6 theSVG marks
- **Social:** official colours, inlined from `npx @thesvg/cli add <slug>`, never recoloured.
  - `whatsapp` default (green) on every background.
  - `instagram` default (gradient).
  - `facebook` default (#0866FF).
  - `threads`: `light` on day, `dark` on night.
- **Car makers:** none (2.2). If the client later wants a "makes we lease" strip, the slugs are `suzuki` (for Maruti Suzuki), `tata`, `toyota` and `mahindra`, all mono. Check Mahindra's twin-peaks badge first.

## 3. Reference board (agent C: Awwwards MCP and direct fetches; synthesized, never cloned)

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

## 4. Concept: "Drive Calm", built on the Calm Lane system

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

## 5. Section-by-section spec

Every section is a server component with complete content and no JS needed. Motion = enhancer (desktop | phone | reduced). Copy shown is a draft (stop-slop pass in Phase 7). Every fact traces to section 1.

| # | Section · theme | Content (source) | Desktop | Phone | Motion (desktop / phone / reduced) | CTA |
|---|---|---|---|---|---|---|
| 1 | **Intro** (overlay) | Ribbon mark + wordmark (logo) | Centred mark at 220px | 160px | Signature 1 in CSS / same / skipped | — |
| 2 | **Hero** `#top` · dusk | Draft h1 "Brand-new cars on a five-year lease in Hisar" (3 lines at 390). Lead: "Pay once. Drive it for five years, return it, and get 50% of what you paid back." Hindi: "अब कार खरीदें नहीं, स्मार्ट तरीके से चलाएं।" (`lang="hi"`). Trust chip "4.9★ from 66 ratings on Justdial" (link; re-checked in Phase 1) | 100svh full-bleed `hero-desktop`; text in columns 1–6 over the sky; two mist layers (≤ 40 KB, loaded after LCP); the lane line leaves from the bottom-left | 100svh `hero-mobile`; headline in the upper half; CTAs stacked at the bottom over dark asphalt | Entrance (CSS, from first paint): lines rise 14px with opacity, 700 ms each, 80 ms apart; the image settles 1.05→1 over 1.1 s (never an opacity change); lead and CTAs follow 60 ms apart. Scroll (GSAP): image push-in and parallax (≤ 8%), mist drifts at two rates, headline lines mask out upward / half amplitude, words, scrub .3 / static | `Get my quote` → #calculator · `See how it works` → #how · WhatsApp chip |
| 3 | **The offer in one glance** `#offer` · day | h2 "Drive More. Worry Less." (their poster line; no kicker), with their mechanic line "आज चलाएं, 5 साल बाद पाएं अपनी रकम का हिस्सा वापस" beneath. The worked example is their own published offer: a ₹10.40 lakh Tata Nexon CNG for ₹4.20 lakh (DfEtHhWzYKU, DfFEvmqn7jU), labelled "October 2026 offer. Indicative. Final terms from ZenGcar." | A sticky stage (CSS `position: sticky`, no GSAP pin, so no iOS pin jank) holds a ~900px hairline car silhouette. Three step texts scroll past and scrub the fill: (a) outline = "A new Tata Nexon CNG ₹10,40,000"; (b) azure fills to 40% = "You pay ₹4,20,000, once"; (c) the right half of that fill turns into dashes = "₹2,10,000 comes back after 5 years", leaving 20% solid = "Five years of driving for ₹2,10,000". Odometers roll at each step | Same sticky stage at full width (the stage stays ≤ 150% of the viewport); steps are shorter cards under it | Scrubbed clip-path fill + dash shift + odometer / same, with step thresholds instead of a continuous scrub / final state with all four numbers shown | Three short lines, a real sequence: Pay once. Drive five years. Get 50% of it back. Then "See your numbers" → #calculator |
| 4 | **The 5-year road** `#how` · day | 1 Choose your car ("Har segment mein brand-new cars available hain", Df3t9_BTzgz) · 2 Pay once (cash, DfEtHhWzYKU) · 3 Drive it home (a face-free frame of a car on their lot, 1.5) · 4 Drive it for five years · 5 Return it and get 50% of what you paid back (Df3t9_BTzgz). Unconfirmed sub-points (documents, insurance, maintenance, end-of-term options) appear as "Ask us" chips that open WhatsApp with the question prefilled | The logo's road as a two-lane SVG with a dashed centre, S-curving down a centre column, steps alternating left and right | The road runs down the left edge with a gentle sway; steps sit to its right | The road draws (DrawSVG); a small top-down car rides it with MotionPath (`autoRotate`, scrubbed); five milestone stones (white body, royal cap, "Year 1" to "Year 5") light as the car passes; a small sticky HUD counts "Year 0 → 5" beside the road (after Ride to Rio) / simpler path, same ride, HUD pinned to the road's top / road drawn, car parked at Year 5, all stones lit | "Get my quote", plus a "Skip to your numbers" link at the top of the section (accessibility and impatience) |
| 5 | **Lease or buy** `#compare` · day (moved up: answer "why not just buy?" before the numbers) | Qualitative rows only, each backed by a source. Money up front: ZenGcar is one cash payment. Loans: buying usually means a loan and EMIs ("no EMIs" isn't claimed until confirmed). Year 5: you return it and 50% of what you paid comes back. Choice: brand-new cars in every segment. Paperwork stays out until confirmed. The heading avoids "honestly" (a W5 word) | Two columns: Buying (charcoal hairline) vs Leasing with ZenGcar (royal hairline frame) | A segmented toggle "Buying \| Leasing" that crossfades the rows (CSS) | The royal frame's lane line draws once (part of the thread) / same / drawn | "Ask about your car" (WhatsApp) |
| 6 | **Your numbers (calculator)** `#calculator` · night | Section 7 spec; fleet and amounts from 1.4 | Instrument-cluster panel over a dimmed `interior-dusk`; inputs in 5 columns, odometer results in 7 | Inputs stacked, then results; a full-width WhatsApp button | Odometer digits roll on each change; the slider track fills as a lane line / same / values swap with a 150 ms crossfade | "Send me this quote on WhatsApp" |
| 7 | **Ready to lease** `#cars` · night | The fleet in 1.4. Each card has: name; make (text); correct segment; fuel, only where a source states it; and either the amount ("Pay ₹4.20 lakh once" / "₹2.10 lakh back after 5 years") with its quiet source label, or "Ask for today's price". Images are face-free frames of their own cars (1.5), otherwise an in-house segment silhouette. During December a note reads "₹21,000 off cars in stock this December"; a date check hides it after 31 Dec | One native scroll-snap row (~3.4 cards visible), prev/next paddles, segment chips (only segments that have cars: Hatchback, Sedan, SUV) that filter with GSAP Flip, and lane-line progress under the row. No pin, no custom cursor | The same row: cards at 82vw with the next one peeking; chips scroll sideways | Flip reflow on filter (400 ms `--ease-move`); progress is CSS scroll-driven / same / the filter swaps instantly and progress steps | "Enquire on WhatsApp" per card (prefilled with the model) |
| 8 | **Drive today** `#deliveries` · dawn | Their handovers, newest first: 9 Dec (Dgu6QcBTzgh); 25 Nov, two cars (DgKazR8TdzP); 16 Nov, unveiling (DfymBfRTwD5); 11 Nov (DfmA5-6zRjE); 9 Nov (DfhCv2sTUSG); 26 Oct, Thar ROXX (De9FIScz-H_). Each tile has a face-free crop or a silhouette (1.5), the date and "Watch on Instagram". Then "Follow @zengcar" with the official Instagram mark | A wall of 6 tiles in a 3-column grid, each linking to its reel | 2 columns, 6 tiles, then the follow link | None: photos lazy-load behind a blur placeholder / same / same | Instagram profile |
| 9 | **Proof** `#reviews` · dawn | Justdial 4.9★ from 66 ratings (link; re-checked in Phase 1), plus Google's rating and count if Phase 1 finds them. Quotes appear only if Phase 1 finds named, dated reviews; otherwise links to their "Customer Review" reels (DgNQVHrTFGi, DdrLyArTY5w). The shopfront frame (DfFEvmqn7jU 1:51) | A big static rating figure, quotes and the photo across 12 columns | Stacked | None (no count-up) | Justdial link |
| 10 | **FAQ** `#faq` · dawn | RC and ownership, insurance, maintenance, km limits, documents, after 5 years, ending early. Verified answers only; the rest read "We'll walk you through it on WhatsApp." with a prefilled question | Native `<details>` list in an 8-column measure | Full width | The answer fades in over 200 ms; no height animation / same / instant | Per-question WhatsApp |
| 11 | **Visit us** `#visit` · dawn | The pin's address (1.3). No hours yet: "Message us to fix a time" (TODO(client)). Call · WhatsApp · Directions (pin URL). A stylised SVG map with the 1.3 landmarks, traced from OpenStreetMap in Phase 6. The shopfront frame | Map 7 columns + details 5 | Map, then details | The lane line's last stretch draws as a dashed route to the pin, once, scrubbed. The pin doesn't pulse / same / drawn | Call · WhatsApp · Directions |
| 12 | **Final CTA** · dawn | The closing line, set in the copy pass (working draft: "Ready to drive calm?") over `final-road` | Centred over the sky | Centre 9:16 crop | Static | WhatsApp · Call |
| 13 | **Footer** · night (ink) | Oversized wordmark; address, phone, email (hours once confirmed), original social marks, quick links, © 2026 ZenGcar, Hisar; "Figures are indicative. Final terms from ZenGcar." | Full-bleed wordmark | Wordmark at 100vw | Signature 5 / same / G already lit | — |

**Global elements**
- **WhatsApp FAB:** official mark, 56px, bottom-right with safe-area inset. It appears after the hero (IntersectionObserver plus a CSS transition: opacity and an 8px rise, 200 ms) and hides while the menu is open. `aria-label="Chat with ZenGcar on WhatsApp"`.
- **Lane rail** (desktop only): a fixed 2px dashed line in the left margin whose solid azure fill tracks page progress. It runs on CSS `animation-timeline: scroll()` (zero JS) inside `@supports`, with a ScrollTrigger fallback. On phones, progress moves to the nav pill's bottom hairline, using the same technique.
- **Mist veils:** gradient veils between themed sections (dusk→day, day→night, night→dawn), not hard cuts and never big blur filters.
- **Custom scrollbar:** `::-webkit-scrollbar` 10px with a royal→azure gradient thumb, radius 999, on a graphite or mist track that follows `html[data-tint]`. Firefox gets `scrollbar-color` through `@supports not selector(::-webkit-scrollbar)`, because Chrome 121+ would otherwise ignore the gradient styles.
- **No custom cursor.** The brief made it optional "only if it earns its place", and it doesn't: the cars row uses the native grab cursor and paddles.
- **Head:** title "ZenGcar · New cars on a 5-year lease in Hisar"; description from verified copy; icons from the mark; `opengraph-image.tsx` (1200×630) with the hero crop, the light lockup, the headline and "Hisar, Haryana". The WhatsApp preview is checked by fetching the OG URL.

## 6. Floating glass pill navbar (built and tested first)

**Structure.** `<header>` is fixed and centred, `top: max(16px, env(safe-area-inset-top))`. It has three layers: (1) a background pill (glass), (2) the content row, (3) the active indicator. Sections carry `data-theme="dusk|day|night|dawn"`; one IntersectionObserver (rootMargin `-40px 0px -95% 0px`) reads the section under the nav and sets `data-tint` on the header, and CSS variables do the rest.

| Tint | Fill | Border / highlight | Text |
|---|---|---|---|
| dusk/night | `rgba(14,18,24,.42)` | 1px `rgba(255,255,255,.14)`, inset top `rgba(255,255,255,.10)` | mist |
| day/dawn | `rgba(245,247,249,.62)` | 1px `rgba(21,24,28,.08)`, inset top `rgba(255,255,255,.7)` | ink |
| All | `backdrop-filter: blur(16px) saturate(160%)`, shadow `0 8px 32px -8px rgba(10,12,15,.25)` | | |
| No support (`@supports not (backdrop-filter…)`) | the same fill at 0.94 alpha | | |
| "Get my quote" inside the pill | royal fill, white label on day/dawn; mist fill, ink label on dusk/night (Revolut lesson: the CTA is the brightest pixel) | | |

**Desktop (≥1024px).** Order, matching the page: mark + wordmark · How it works · Calculator · Cars · Reviews · Visit · `Get my quote` · WhatsApp mark (official, 20px). The active indicator is one full-width pill behind the links, clipped with `clip-path: inset(0 R 0 L round 999px)` to the active link's box. It glides between links with a CSS transition, 300 ms `--ease-move`. That gives the layoutId look with no Motion `domMax` (~25 KB saved) and no border-radius distortion.

| State | Trigger | Animation (transform/opacity/clip-path only) |
|---|---|---|
| Top | `scrollY < 80` | full size |
| Compact | `scrollY ≥ 80` | background clip-path insets 4px top/bottom, logo `scale(.92)`, 300 ms `--ease-out` |
| Hidden | scrolling down, past the hero, delta > 8px | `translateY(-140%)`, 240 ms `--ease-out` |
| Shown | scrolling up (delta < -8px), at the top, focus inside, or menu open | `translateY(0)`, 320 ms `--ease-out` |
| Tint change | the section under the nav changes | background-color/border-color/color, 200 ms (paint only, small element) |

**Mobile and tablet (<1024px).** The pill (inset 12px, height 56px) holds the mark + wordmark, a 44×44 WhatsApp button and a 44×44 menu button. The burger's two lines rotate ±45° into an X (240 ms `--ease-out`; a crossfade under reduced motion). A lane-dash hairline along the pill's bottom edge doubles as the scroll progress bar (`scaleX`).

| Phase | Timeline |
|---|---|
| Open | The sheet (always full size, `position: fixed; inset: 8px`, radius 20px, mostly opaque graphite `rgba(16,19,23,.96)`, **no backdrop blur**) animates `clip-path` from the pill's rect to `inset(0 round 20px)` with a CSS transition: 380 ms `--ease-sheet`. It is interruptible, so a quick close reverses from wherever it is. The dimmer fades to `rgba(10,12,15,.5)` over 200 ms. Links (Archivo wdth 116, 40px) rise 16px→0 with opacity, 300 ms `--ease-out`, 40 ms apart starting at 100 ms (`transition-delay: calc(var(--i) * 40ms + 100ms)`). Quick actions (Call · WhatsApp · Directions) and the official social marks follow in the same cadence. Focus moves to the first link at once, not after the animation. |
| Open state | `lenis?.stop()` plus `html { overflow: hidden }` with `scrollbar-gutter: stable` (no layout shift), `inert` on `<main>`/`<footer>` (focus trap and screen-reader isolation), focus moves to the first link, `Esc` closes, `aria-expanded`/`aria-controls` on the button, `overscroll-behavior: contain` on the sheet, and the WhatsApp FAB hides. |
| Close | The items fade out together in 120 ms (exits don't stagger), the clip-path returns to the pill in 280 ms, the dimmer fades out, and focus returns to the menu button. A link tap closes the menu, then smooth-scrolls to the section with a nav offset (`lenis.scrollTo(el, {offset:-88})`; native `scroll-margin-top: 88px` on touch). |
| Landscape / short screens | The sheet scrolls internally; below 520px of height, links drop to a 2-column grid at 28px. |

Targets: every tap target ≥ 44px; 60 fps on a 4× CPU-throttled Pixel 7 profile (checked in a DevTools performance trace). Tested at 360, 390, 414, 768, 1024, 1440 and 1920px.

## 7. Lease calculator spec

**One published plan, two ways in.** ZenGcar publishes one mechanic (1.1), so there is no plan switcher. A segmented control offers two modes:
- **Pick a car:** their published amounts.
- **Enter a price:** their stated "50% of the price" rule, shown as an upper bound.

The 20% claim stays in the config, hidden, until the client explains it. Every term lives in typed content files, so the real terms drop in without touching the UI:
```ts
// src/content/plans.ts
export interface PlanRule {
  id: 'half-back' | 'twenty';
  status: 'published' | 'claim-only';       // claim-only = headline known, mechanics unknown → hidden in the UI
  upfrontShareOfPrice: number | null;       // 0.5 = "Pay just 50% of the original car price" (base unconfirmed)
  refundShareOfUpfront: number | null;      // 0.5 = "paid amount ka 50% wapas" (verified)
  termYears: 5;
  endOfTerm: 'return' | 'keep' | 'unknown'; // 'return': bio, banner, captions
  payment: 'one-time';                      // "Cash Payment"
  sources: { label: string; url: string; seen: string }[];
  todo?: string;                            // TODO(client): …
}
// src/content/fleet.ts
export interface FleetCar {
  id: string; make: string; model: string;
  segment: 'Hatchback' | 'Sedan' | 'SUV';
  fuel?: 'CNG' | 'Petrol' | 'Diesel' | 'Electric'; // only where a source states it
  leaseAmount?: number;   // published one-time amount (₹)
  statedPrice?: number;   // the price ZenGcar stated next to it (₹), if any
  amountLabel?: string;   // "October 2026 offer" | "Listed on zengcar.com"
  image?: string;         // a face-free client frame, else a segment silhouette
  sources: { label: string; url: string; seen: string }[];
}
// src/content/offers.ts: { text, validFrom, validUntil, source }. An inline date check hides it after validUntil (no layout shift).
```
**Inputs**
1. Mode: "Pick a car" | "Enter a price" (a pill segmented control).
2. Pick a car: a listbox of fleet cars, Nexon CNG first (as in the offer section). Cars without an amount are listed too; picking one turns the result into "Ask for today's price" with its WhatsApp message.
3. Enter a price: a slider from ₹5 L to ₹50 L (step ₹10,000), synced with a text field that formats live in en-IN and accepts `870000`, `8,70,000`, `8.7 lakh` and `8.7L`. Helper text: "Use the price ZenGcar quotes for your car."

**Outputs**, in odometer digits. These are CSS translateY digit strips with a right-to-left stagger in tabular Archivo. Results sit in `aria-live="polite"` (debounced 400 ms); the odometers are `aria-hidden`, with the full value visually hidden for screen readers.
- **Pay now:** the published amount (car mode), or price × 0.5 (price mode). Price mode carries the note "ZenGcar's stated rule: 50% of the car's price. Recent offers came in lower."
- **Comes back after 5 years:** pay now × 0.5.
- **Your net for 5 years:** pay now − refund. When a price is known it also shows its share, e.g. "about 20% of ₹10.40 lakh" for the Nexon.
- **≈ per month:** net ÷ 60, rounded to ₹10. Footnote: "Shown monthly only to compare. Leaves out fuel, insurance and the interest your money could have earned."
- **Labels:** the amount's source ("October 2026 offer"), and under everything **"Indicative. Final terms from ZenGcar."**
- **In December:** a quiet note, "₹21,000 off cars in stock this December. Ask us." It stays out of the math, because nobody has said how it interacts with the refund.

**Edge cases:**
- Empty or zero shows "—"; junk input is ignored.
- Above ₹50 L clamps with "Above ₹50 lakh? Ask us."; below ₹5 L clamps with a hint.
- Full format ₹4,20,000. Short format ₹4.20 lakh, with two decimals as in their posts, and whole lakhs as "₹13 lakh".
- Per month rounds to the nearest ₹10.

**WhatsApp:** `buildQuoteMessage()` → `https://wa.me/917404406692?text=<encodeURIComponent>`.
- Car mode: *"Hi ZenGcar, I'd like the 5-year lease on a Tata Nexon CNG. Your October offer showed ₹4.20 lakh, with 50% back after 5 years. What's the price today?"*
- Price mode: *"Hi ZenGcar, I'm looking at a car priced around ₹12 lakh. How much would the 5-year lease be?"*
- A car without an amount: *"Hi ZenGcar, what's today's 5-year lease price on the Mahindra Scorpio-N?"*

**Unit tests (Vitest):**
- Both modes' math. Nexon: ₹4,20,000 → ₹2,10,000 back → ₹2,10,000 net → ₹3,500 a month → 20% of ₹10,40,000.
- Rounding.
- `formatINR` and `formatLakh`: ₹4,20,000, "₹4.20 lakh", "₹13 lakh", "₹46 lakh", and **₹2,17,500 → "₹2.18 lakh"**. `formatLakh` rounds in integer space (`Math.round(n/1000)/100`), because Intl would turn the double 2.175 into "2.17".
- `parsePrice` for every accepted form, plus junk.
- The WhatsApp URL: ₹ → `%E2%82%B9`, newlines → `%0A`, the right number.
- Clamping, and the offer's date check.

## 8. Architecture

**Principle: HTML/CSS first, motion enhancers lazy.** Every section is a server component that renders complete, readable content without JS. The intro and hero entrance are pure CSS (they start at first paint, before hydration, and never touch LCP). Scroll and timeline motion lives in small client "enhancer" modules. One `"use client"` loader (`components/motion/Enhancers.tsx`) imports them with `next/dynamic(..., { ssr:false })`, because Next 16 allows `ssr:false` only inside Client Components. They load after hydration and only then pull in GSAP. Below-the-fold reveal states only apply under `html.motion-ok` and fall back to visible after 3 s if an enhancer never loads. Lenis loads only on `(hover:hover) and (pointer:fine)`; phones use native scroll with ScrollTrigger.

**Packages (pinned at scaffold):** next 16.5.1 · react/react-dom 19.3.1 · typescript ^5 (5.9.x, create-next-app's pin) · tailwindcss/@tailwindcss/postcss 4.3.5 · eslint 10 + eslint-config-next 16.5.1 · gsap 3.15.1 + @gsap/react 2.1.2 (ScrollTrigger, SplitText, DrawSVG, MotionPath, Flip, CustomEase, all in the free `gsap` package) · lenis 1.3.30 (no Motion library; see 2.2) · @phosphor-icons/react 2.1.10 (Light weight, imported per icon from `/dist/ssr`) · dev: sharp 0.35.6, vitest 5.1.2, @playwright/test 1.66, @axe-core/playwright 4.14.1, lighthouse 13.8. Python dev tools, installed with pip after approval and never shipped: `fonttools brotli` (font instancing and subsetting) and `vtracer` (logo trace).

**Fonts:** Archivo (variable wdth 62–125 × wght 100–900, OFL) and Anek Devanagari (variable wdth 75–125, OFL), both self-hosted via `next/font/local` from files we instance and subset ourselves (`scripts/fonts.py`). Archivo is clamped to wdth 100–125 × wght 400–650 and Latin + ₹ (target ≤ 60 KB). Anek covers only the glyphs of our Hindi lines (target ≤ 20 KB). Size-adjusted fallbacks (`adjustFontFallback`) mean no font CLS. Static Archivo TTF instances go to next/og, because Satori can't read variable fonts.

**Folder tree**
```
ZENGCAR/
├─ .design-skills/ _client-assets/ .claude/ .mcp.json      (gitignored)
├─ CLAUDE.md  DECISIONS.md  PROGRESS.md  CLIENT_CHECKLIST.md  README.md
├─ docs/  PLAN.md (this plan) · DESIGN.md · DESIGN_DOCTRINE.md · IMAGE_PROMPTS.md · ASSET_SOURCES.md · lighthouse/ · screenshots/
├─ public/
│  ├─ images/raw/ (AI + client originals; committed, excluded from deploys by .vercelignore)
│  ├─ images/{hero,mood,client}/  (script outputs: cropped AVIF/WebP masters)
│  └─ brand/  logo-lockup(.png/.webp, light + dark) · mark.svg · wordmark.svg
├─ scripts/ optimize-images.mjs · logo.mjs · mist.mjs (procedural fog textures) · fonts.py · measure-js.mjs
├─ src/
│  ├─ app/ layout.tsx · page.tsx · globals.css · icon.png · apple-icon.png · favicon.ico · opengraph-image.tsx · manifest.ts
│  ├─ styles/ tokens.css (Tailwind v4 @theme: colour, type, space, radius, ease, duration)
│  ├─ content/ site.ts · plans.ts · fleet.ts · offers.ts · faq.ts · copy.ts · reviews.ts · media.generated.ts   ← every TODO(client) lives here
│  ├─ lib/ calc.ts · format.ts · whatsapp.ts · parse.ts
│  ├─ components/
│  │  ├─ brand/ LogoMark (SVG ribbons) · Wordmark · LaneLine · Milestone · CarSilhouette · SegmentSilhouette · SocialMark (theSVG originals)
│  │  ├─ nav/ NavBar · MobileSheet · useSectionTheme · useScrollDirection
│  │  ├─ motion/ MotionRoot (Lenis+GSAP ticker, lazy) · enhancers/*.tsx (one per section) · reduced-motion helpers
│  │  ├─ sections/ Intro · Hero · Offer · Road · LeaseVsBuy · Calculator · Cars · DriveToday · Proof · Faq · Visit · FinalCta · Footer
│  │  └─ ui/ Button · Chip · Accordion (native details) · Odometer · WhatsAppFab · CarRow (scroll-snap row + paddles)
├─ tests/ unit/*.test.ts · e2e/*.spec.ts
└─ next.config.ts · eslint.config.mjs · vitest.config.ts · playwright.config.ts · .vercelignore · .gitignore
```

**Lenis + GSAP wiring** (in MotionRoot, desktop only): `<ReactLenis root options={{ autoRaf:false, lerp:.1 }}>`; `gsap.ticker.add(t => lenis.raf(t*1000))`; `gsap.ticker.lagSmoothing(0)`; `lenis.on('scroll', ScrollTrigger.update)`; `ScrollTrigger.config({ ignoreMobileResize:true })`; `ScrollTrigger.refresh()` after `document.fonts.ready` and the hero image `load`. All responsive and reduced-motion branches use `gsap.matchMedia()` with conditions `{isDesktop, isMobile, reduce}`. Every enhancer cleans up through `useGSAP` scope/revert.

**Budgets (measured, reported):**

| Metric | Budget | How it's measured |
|---|---|---|
| Initial JS (scripts before/at hydration) | ≤ 180 KB gzip, target ~120 KB | `scripts/measure-js.mjs` (Playwright sums script transfer sizes before `load`) |
| All JS after idle | ≤ 300 KB gzip | same script |
| Hero LCP image | AVIF ≤ 200 KB desktop / ≤ 120 KB mobile | |
| Fonts | ≤ 80 KB total | |
| Third-party scripts | 0 | |
| Lighthouse mobile (production) | Perf ≥ 90, A11y ≥ 95, LCP < 2.5 s, CLS < 0.05, TBT < 150 ms (INP proxy) | |

## 9. Image prompts (AI images are mood only)

There are four images (doctrine I4 bans AI-generated people, so the key-handover shot is gone: their own handover reels do that job; the lane-macro texture had no place left in the day/night rhythm), each generated in a new ChatGPT chat, saved to `public/images/raw/<filename>`, then `npm run images`. None shows ZenGcar's showroom, team, customers or a specific model. Alt text stays generic ("An empty highway at blue hour"). Until they arrive, the page ships on-brand placeholders: CSS blue-hour gradients plus procedural mist (`scripts/mist.mjs`).

**1 · `hero-desktop.png` · 2560×1440 (16:9) · Hero at ≥768px (the LCP image) and the OG card background**
```
Create a photorealistic, cinematic landscape photograph for a website hero.

Final size: 2560 × 1440 pixels. Aspect ratio: 16:9 (landscape). Format: PNG.

Scene: blue hour, about 20 minutes after sunset, on a straight, empty two-lane highway crossing the flat farmland of Haryana, North India, in winter. Dense, soft ground mist lies over young green wheat fields on both sides. A thin line of tall eucalyptus trees fades into the fog far away. One clean white modern compact SUV of generic design (no badge, no logo, no grille emblem, number plate blank and unreadable) drives toward the camera in its own lane with its headlights on; the warm white beams glow softly through the mist and reflect faintly on the asphalt. The road has a dashed white centre line.

Composition: the horizon sits low, at about 62% of the image height, so the sky fills most of the frame. The road enters from the bottom edge between 55% and 95% of the width and runs to a vanishing point about 72% across and 60% down. The SUV is small, about 12% of the image width, in the right third, centred near 70% across and 66% down. Keep the left 55% of the frame, from 10% to 85% of the height, calm and low in detail (sky gradient, mist and distant fog only), because a headline and buttons will sit there. Keep the top 10% clean for a floating navigation bar. Nothing important within 4% of any edge.

Camera: full-frame camera, 35 mm lens, eye level about 1.5 m above the road, f/5.6, tripod, sharp focus on the SUV, natural perspective, no tilt.

Light and colour: cool blue-hour ambient light. Sky graded from deep navy #0E1A2E at the top through steel blue #3A5A80 to a pale cool glow #A9C1DD at the horizon, with only a faint warm sliver #E9B98F right on the horizon line. Shadows in graphite #121519, never crushed to pure black. The only warm light is the headlights (#FFF1DC). The overall palette harmonises with royal blue #1E4F92 and azure #1A9AD3.

Mood and style: calm, quiet, premium, unhurried; editorial automotive photography; subtle natural film grain; realistic layered mist with depth; high dynamic range without HDR halos.

Avoid: any text, letters, numbers, logos, badges, emblems, watermarks or signatures; readable number plates; road signs, billboards, buildings, power lines, people, animals or other vehicles; extra or warped wheels, distorted body panels, duplicated cars; lens-flare streaks, oversaturated colours, heavy vignetting, motion blur on the car, a cartoon or CGI look.

Save as: hero-desktop.png

Generate the image now without asking me questions. If you can't render this exact size, render the closest size you support at the same aspect ratio and keep the subject inside the central 80% so it survives a crop.
```

**2 · `hero-mobile.png` · 1440×2560 (9:16) · Hero below 768px (the LCP image on phones)**
```
Create a photorealistic, cinematic portrait photograph for a mobile website hero.

Final size: 1440 × 2560 pixels. Aspect ratio: 9:16 (portrait). Format: PNG.

Scene: blue hour, about 20 minutes after sunset, on a straight, empty two-lane highway crossing the flat farmland of Haryana, North India, in winter. Dense, soft ground mist lies over young green wheat fields on both sides. A thin line of tall eucalyptus trees fades into the fog far away. One clean white modern compact SUV of generic design (no badge, no logo, no grille emblem, number plate blank and unreadable) drives toward the camera in its own lane with its headlights on; the warm white beams glow softly through the mist and reflect faintly on the asphalt. The road has a dashed white centre line.

Composition: the horizon sits at about 55% of the image height. Keep everything from 8% to 50% of the height calm and low in detail (sky gradient and soft mist only), because a large headline sits there. Keep the top 8% clean for a navigation bar. The road enters from the bottom edge across the middle 70% of the width and runs straight to a vanishing point at the horizon, about 52% across. The SUV is small, about 22% of the image width, centred near 55% across and 63% down. The foreground road from 75% to 100% of the height is dark asphalt with gentle texture, because buttons sit there. Nothing important within 5% of the left and right edges.

Camera: full-frame camera, 28 mm lens, eye level about 1.5 m above the road, f/5.6, tripod, sharp focus on the SUV, natural perspective, no tilt.

Light and colour: cool blue-hour ambient light. Sky graded from deep navy #0E1A2E at the top through steel blue #3A5A80 to a pale cool glow #A9C1DD at the horizon, with only a faint warm sliver #E9B98F right on the horizon line. Shadows in graphite #121519, never crushed to pure black. The only warm light is the headlights (#FFF1DC). The overall palette harmonises with royal blue #1E4F92 and azure #1A9AD3.

Mood and style: calm, quiet, premium, unhurried; editorial automotive photography; subtle natural film grain; realistic layered mist with depth; high dynamic range without HDR halos.

Avoid: any text, letters, numbers, logos, badges, emblems, watermarks or signatures; readable number plates; road signs, billboards, buildings, power lines, people, animals or other vehicles; extra or warped wheels, distorted body panels, duplicated cars; lens-flare streaks, oversaturated colours, heavy vignetting, motion blur on the car, a cartoon or CGI look.

Save as: hero-mobile.png

Generate the image now without asking me questions. If you can't render this exact size, render the closest size you support at the same aspect ratio and keep the subject inside the central 80% so it survives a crop.
```

**3 · `interior-dusk.png` · 2400×1350 (16:9) · Calculator ("your numbers") night background, darkened about 70%**
```
Create a photorealistic photograph of a calm car interior at dusk, for a website background.

Final size: 2400 × 1350 pixels. Aspect ratio: 16:9 (landscape). Format: PNG.

Subject: the view from the centre of the rear seat of a modern, generic car parked on the shoulder of an empty country road at blue hour. We see the backs of the two empty front seats, a plain steering wheel with no logo, and a clean dashboard with a thin strip of soft cool ambient light. Through the windshield: a straight road disappearing into soft mist across flat fields under a deep-blue sky. Any screens are dark or show only a soft abstract glow, with no interface, text or numbers.

Composition: the windshield view sits in the upper middle of the frame; the dashboard runs across the lower third. Keep the centre and the right third low in detail and dark enough for light text over them. Nothing important within 5% of any edge.

Camera: full-frame camera, 24 mm lens, f/4, focus on the dashboard edge, the road outside slightly soft.

Light and colour: cool blue-hour light outside (#0E1A2E to #3A5A80, horizon glow #A9C1DD); the interior in deep graphite #121519 and charcoal #2A2F36; the ambient strip in azure #1A9AD3 with a faint royal-blue #1E4F92 spill. No warm light.

Mood and style: quiet, safe, unhurried, premium; cinematic automotive photography; subtle natural grain; deep but not crushed shadows.

Avoid: any text, letters, numbers, gauge markings, logos, badges, emblems, watermarks, signatures; people, hands, faces; readable screens or user interfaces; other cars, road signs, buildings; a warped steering wheel, duplicated seats, distorted geometry; oversaturation, lens flare, a CGI look.

Save as: interior-dusk.png

Generate the image now without asking me questions. If you can't render this exact size, render the closest size you support at the same aspect ratio and keep the subject inside the central 80% so it survives a crop.
```

**4 · `final-road.png` · 2560×1440 (16:9) · Final CTA "Ready to drive calm?"; mobile uses the centre 9:16 crop**
```
Create a photorealistic landscape photograph of a misty open road at dawn, for a website's closing section.

Final size: 2560 × 1440 pixels. Aspect ratio: 16:9 (landscape). Format: PNG.

Scene: first light on a quiet two-lane country road through the flat farmland of Haryana, North India, in winter. The road is empty, with a dashed white centre line, and runs straight away from the camera before a gentle curve near the horizon. Low mist lies over young wheat fields on both sides; a few eucalyptus trees stand as soft silhouettes in the fog. The sun is not visible yet; the sky is just beginning to glow.

Composition: central and symmetric. The road starts at the bottom centre and its vanishing point sits exactly at the horizontal centre, at about 60% of the image height. The sky fills the top 55% and stays calm and smooth, because a centred headline sits there. All important content stays inside the central 30% of the width, so a tall 9:16 crop from the centre still shows the road. Nothing important within 5% of any edge.

Camera: full-frame camera, 35 mm lens, eye level about 1.5 m above the road, f/8, sharp from foreground to horizon, natural perspective, no tilt.

Light and colour: soft pre-sunrise light. Sky graded from pale blue #A9C1DD at the top to mist #E8EEF5, with a gentle warm peach glow #F2D3B8 at the horizon. Fields in muted sage, mist in soft white, asphalt in graphite #2A2F36. Overall cool and calm, with only a whisper of warmth.

Mood and style: hopeful, calm, open, premium; editorial landscape photography; subtle natural grain; airy and bright, with detail kept in the highlights.

Avoid: any text, letters, numbers, logos, watermarks, signatures; road signs, billboards, power lines, buildings; people, animals, vehicles; a visible sun disc, lens flare, oversaturated colours, heavy vignetting, an illustrated or CGI look.

Save as: final-road.png

Generate the image now without asking me questions. If you can't render this exact size, render the closest size you support at the same aspect ratio and keep the subject inside the central 80% so it survives a crop.
```

**Pipeline:** `scripts/optimize-images.mjs` (sharp) reads `public/images/raw/*`, crops to target ratios with attention-based positioning (with per-image focal overrides), and writes AVIF + WebP masters plus a 16px blur placeholder to `src/content/media.generated.ts`. next/image (Vercel optimizer, `qualities: [55, 70, 82]`) serves per-width AVIF/WebP. The hero uses `getImageProps()` + `<picture>` art direction (portrait below 768px), with `preload`, `loading="eager"` and `fetchPriority="high"` on that image only. QA per image: no text or logos, no warped car, correct framing. Otherwise one fix request in the same chat.

## 10. Verification and deploy checklist

**Static gates (every phase):** `npm run typecheck` (tsc --noEmit) · `npm run lint` (eslint .) · `npm run build` (the homepage must report ○ Static) · `npm test` (Vitest).

**Playwright** (`npm run e2e` against `next build && next start`):
- Projects: iPhone 14 (WebKit, isMobile + hasTouch), Pixel 7 (Chromium, isMobile + hasTouch), Desktop 1440, Desktop 1920, and Pixel 7 with `reducedMotion: 'reduce'`.
- Fail on any console error or hydration warning.
- Screenshots at 0/20/40/60/80/100% scroll and per section, saved to `docs/screenshots/`.
- Mobile menu sequence at 0/150/300/600 ms: open, Tab cycles inside, Esc closes, focus returns, a link tap lands on its section below the nav, no layout shift.
- No horizontal overflow at 360/390/414/768/1024/1440/1920 (`scrollWidth === innerWidth`).
- Every ScrollTrigger reaches its end state: enhancers set `data-anim="done"` in `onLeave`/`onComplete`, and the test scrolls slowly to the bottom and asserts them.
- Reduced motion: all content visible, nothing stuck mid-transform.
- The intro never blocks:
  - In a fresh session, a tap at 200 ms reaches the hero CTA and ends the intro.
  - A repeat visit never shows it.
- With the clock mocked to 1 Jan 2027, the December offer note is gone and nothing shifts.
- The FAQ and the cars row work with JavaScript disabled (server-rendered content).
- Links: each `wa.me` URL decodes to the expected text and number; `tel:+917404406692`; the Maps pin; Instagram, Facebook, Threads and Justdial URLs. External URLs are also checked with `curl -sIL` (expect 200/3xx).
- axe (`@axe-core/playwright`): zero serious or critical issues.

**Performance:** `scripts/measure-js.mjs` checks initial and idle JS against budget. Lighthouse 13 runs on the **production URL**: mobile three times (median reported) plus desktop, after one warm-up load so Vercel's image cache is hot. Reports go to `docs/lighthouse/`. Targets: Perf ≥ 90, A11y ≥ 95, LCP < 2.5 s, CLS < 0.05, TBT < 150 ms.

**Real devices via Claude in Chrome:** production at 360×800, 390×844 and 1440×900: hero, menu, calculator, cars row, and WhatsApp links (open only, never send).

**Design gates:** doctrine Q4–Q6:
- the gstack checklist, by hand
- the impeccable audit
- a blind critic subagent using the jury weights
- stop-slop on every string
- 21st `check`

**Independent review:** a fresh subagent checks the live site against the brief and this plan. Gaps in correctness, honesty, performance, mobile or the brief get fixed; style nitpicks don't.

**Deploy:**
1. `git init -b main` with a `.gitignore` covering `node_modules .next .env* .vercel .design-skills/ _client-assets/ .claude/ .mcp.json test-results playwright-report`. Remote `origin = https://github.com/kumbharkunal/ZENGCAR.git` (exists, empty, public): fetch, then `push -u origin main`. Git Credential Manager may open a GitHub sign-in once. Never force-push. Commit and push after every phase.
2. Vercel CLI (already logged in): `vercel link --yes --project zengcar` (team "Kunal's projects", framework Next.js), then `vercel git connect` so pushes deploy. If the Vercel GitHub app lacks access to the repo, the fallback is vercel.com/new import in Chrome, with you granting repo access. **Deploy the skeleton in Phase 1 to claim `zengcar.vercel.app` early.** If Vercel assigns another domain, `vercel alias set … zengcar.vercel.app`; if the name is taken, I report the closest free one instead of renaming silently.
3. Live checks: a logged-out `curl -sI https://zengcar.vercel.app` returns 200 (Deployment Protection only affects previews), plus every check above on production.

## 11. Execution after approval (each phase ends with commit + push + PROGRESS.md update)
0. **Part 0.** Clone the 21 repos into `.design-skills/` (read-only reading copies), add the project-scope plugin marketplaces and installs (`claude` CLI 2.1.340 is on PATH), run the `npx skills add …` set, copy `web-design` into `.claude/skills/`, and add the awwwards MCP to `.mcp.json` (`MSYS_NO_PATHCONV=1`). Failures go in PROGRESS.md and the fallback is used. gstack stays read-only. Two follow-ups:
   - Audit the plugin hooks (section 12).
   - Delete the four scrap files written during planning: `/tmp/lsr_err`, `/tmp/ignore_body`, and `psi_mobile.json` and `maps_pin.html` in the session scratchpad.
1. **Scaffold.** `create-next-app zengcar` in a temp dir (`--ts --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm --yes`), then merge into the workspace without clobbering. Install deps. Set up tokens, fonts (`scripts/fonts.py`), icons, theSVG social marks, brand assets (trim the logo, alpha cut-out, a light version for dark sections like their WhatsApp picture, a vtracer trace compared at 4×, hand-drawn ribbon paths for animation, favicon/app icons), content files with TODO(client) markers, `docs/DESIGN.md` (frontend-design pass 1 and its genericness review, getdesign references) and `docs/DESIGN_DOCTRINE.md` (2.3), `docs/IMAGE_PROMPTS.md`, CLAUDE.md, DECISIONS.md, CLIENT_CHECKLIST.md, `docs/ASSET_SOURCES.md`. Then:
   - **Finish the research read-only in Chrome.** Check:
     - the Delivery highlight
     - Facebook (email, cover line)
     - Justdial (rating, count, named reviews)
     - Google reviews
     - zengcar.com: amounts, `/terms`, filler and UX notes, plus a Lighthouse mobile run as the "before" numbers
     - Threads
     
     Results go to CLIENT_CHECKLIST.md and `src/content/`.
   - **Capture face-free frames** from their own posts (1.5) into `public/images/raw/client/`, logged in `docs/ASSET_SOURCES.md`.
   - **Git:** init and push.
   - **Vercel:** link, then a skeleton deploy.
2. **Images.** Generate the four in ChatGPT via Claude in Chrome, one at a time, then `npm run images` and a visual check of each.
3. **Motion infrastructure + scrollbar + navbar** (desktop and mobile), then Playwright mobile emulation and a manual check in Chrome before moving on.
4. **Intro + hero.**
5. **Offer explainer, 5-year road, calculator** (+ Vitest).
6. **Remaining sections.**
7. **Polish.** Emil's animation review, impeccable critique → audit → polish, the blind critic (jury weights); then stop-slop on every string in `src/content/`.
8. **QA** (section 10) and fixes.
9. **Deploy**, verify live, post the section-13 report.

## 12. Risks and mitigations
| Risk | Mitigation |
|---|---|
| Dependency drift (TS 7 is `latest`, ESLint 10) | Keep create-next-app's pins (`typescript ^5`, `eslint ^10` + matching `eslint-config-next`); never bump majors mid-build. |
| OneDrive locks (EPERM/EBUSY) during `npm i` / `.next` | Retry once; if it persists, a one-line ask to pause OneDrive while I continue other work. |
| Instagram blocks saving, or signed links expire | Capture frames in Phase 1 from the permalinks in 1.5. If that fails: segment silhouettes and dated reel links, and CLIENT_CHECKLIST asks for originals. |
| ChatGPT limits or captcha | Placeholders stay; I list the missing images; you paste the prompts and run `npm run images`. |
| GitHub push auth / Vercel GitHub app access | Done in Phase 1 while you're likely at the computer; exact clicks given if needed. |
| iOS scroll jank | No GSAP pins (the offer stage is CSS sticky), `ignoreMobileResize`, svh units; tested on Playwright WebKit and real Chrome. |
| Logo source is a 547px JPEG | Trace and hand-redraw the ribbons; ask for a sharper original in the final report. Phase 1 checks zengcar.com and Facebook for a better file. |
| Public repo shows pitch notes | CLIENT_CHECKLIST stays neutral ("to confirm", not "fake"). You can flip the repo to private any time; Vercel Hobby deploys private repos too. |
| Installed plugins run third-party code (taste-skill's Stop hook, impeccable's detector) | Right after Part 0, read each plugin's `hooks.json` and the scripts it calls. Keep a hook only if it is a local, read-only check; otherwise disable it in `.claude/settings.json` and use the skill as reading material. Log every call in PROGRESS.md |
| The research-quality skills want their own Playwright installs (jury, awwwards) | Not run. The same checks run on the project's own Playwright and axe, and the critic is a fresh subagent working only from our screenshots |
