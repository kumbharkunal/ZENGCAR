# ZenGcar demo homepage

A demo homepage for ZenGcar, a new-car leasing business in Hisar, Haryana: pay once, drive a brand-new car for five years, return it, and get 50% of what you paid back.

Live: https://zengcar.vercel.app

## Stack

Next.js 16 (App Router, Turbopack, static prerender) · React 19 · TypeScript (strict) · Tailwind CSS 4 · GSAP 3 with ScrollTrigger · Lenis (desktop pointers only) · self-hosted Archivo and Anek Devanagari.

## Commands

```bash
npm install
npm run dev          # local dev server
npm run build        # production build (the homepage must stay ○ Static)
npm run check        # typecheck + lint + unit tests
npm run e2e          # Playwright (needs `npx playwright install chromium webkit`)
npm run images       # optimise public/images/raw/* into web masters
python scripts/fonts.py          # rebuild the font subsets (pip install -r scripts/requirements-dev.txt)
python scripts/logo_mark.py      # re-trace the logo mark from the client JPEG
python scripts/logo_wordmark.py  # rebuild the wordmark geometry
```

## Where things live

- `src/content/`: every business fact, figure and line of copy, each with its source. Unconfirmed facts are marked `TODO(client)` and listed in `CLIENT_CHECKLIST.md`.
- `src/lib/`: calculator maths, Indian number formatting, price parsing, WhatsApp links (unit-tested in `tests/unit`).
- `src/components/`: sections, navigation, motion enhancers, brand SVG.
- `docs/`: the plan, design system, doctrine, image prompts, asset sources, Lighthouse reports and screenshots.

All figures on the page are illustrations: indicative, with final terms from ZenGcar.
