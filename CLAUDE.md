@AGENTS.md

# ZenGcar demo homepage: working rules

A one-page demo for ZenGcar, Hisar: brand-new cars on a fixed 5-year lease against one payment, with 50% of that payment back when the car is returned. It is a pitch to win the full project.

## Truth rules (non-negotiable)
- ZenGcar leases brand-new cars for 5 years. Not daily rental, not used cars, not an exotic club.
- Never invent services, terms, stats, years, awards, partners, prices or reviews. Every fact lives in `src/content/` with a source (`src/content/sources.ts`).
- Unknowns are `// TODO(client): …` in content files and listed in `CLIENT_CHECKLIST.md`. On the page they become an invitation to ask on WhatsApp.
- zengcar.com is not a source of truth. Use only what another source backs.
- Every rupee figure is an illustration, labelled "Indicative. Final terms from ZenGcar." Format with `src/lib/format.ts` (en-IN grouping, lakh rounding in integer space).
- No customer faces until ZenGcar confirms consent. AI images are mood only.

## Design rules
`docs/DESIGN_DOCTRINE.md` is the checklist (layout, type, colour, imagery, components, motion, performance, accessibility, copy, bans). `docs/DESIGN.md` has the concept and tokens. Highlights:
- Royal is the only action colour on day; mist button on night. Azure at most once per viewport.
- Archivo only (width axis for expression), Anek Devanagari for the two verified Hindi lines.
- Motion: five signature moments plus the lane thread and control feedback. Animate transform, opacity, clip-path and stroke-dashoffset only. Reduced motion is calm but complete.
- Copy: verbs + objects on buttons, no em dashes, no exclamation marks, no banned words (see doctrine W5/W6).

## Engineering rules
- Next.js 16: read `node_modules/next/dist/docs/` before using an API. `priority` is gone (use `preload`, `loading="eager"`, `fetchPriority`).
- Sections are Server Components with complete HTML. Motion lives in lazy client enhancers under `src/components/motion/`; GSAP plugins load with `import()`.
- Budgets: first-load JS ≤ 180 KB gzip, Lighthouse mobile Perf ≥ 90 / A11y ≥ 95, LCP < 2.5 s, CLS < 0.05.
- Gates before every commit: `npm run check` and `npm run build` (homepage must stay ○ Static).
- Never commit `.env*`, `.design-skills/`, `_client-assets/`, `.claude/`, `.mcp.json`. Never force-push.

## Commands
`npm run dev` · `npm run build` · `npm run check` · `npm run e2e` · `npm run images` · `python scripts/fonts.py`
