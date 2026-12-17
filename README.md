# Matheus Motta — portfolio

The **Cover story** design built with Astro 7 on Vite 8. The home page ships zero JavaScript; React is wired in for interactive case-study demos later.

## Stack

Astro 7.5 · Vite 8 · React 19.3 (islands) · Tailwind CSS 4.3 · Bun 1.4 · Vitest 5 · Playwright 1.66 + axe · Oxlint

## Run it

```bash
bun install
bun run dev          # http://localhost:4321
```

## Checks

```bash
bun run lint         # oxlint
bun run check        # astro check (TypeScript 6 until astro check supports TS 7)
bun run test         # vitest unit tests
bunx playwright install chromium   # first time only
bun run e2e          # sections, anchors, zero-JS, no overflow, axe (desktop + mobile)
bun run build        # static site in dist/
```

## Where things live

- `src/styles/global.css` — design tokens from the mockup (`@theme`)
- `src/data/site.ts` — name, links, skills, stats (confirm the TODOs before launch)
- `src/content/features/*.md` — the three case studies (home cards + `/work/<slug>/` pages); search for `TODO(Matheus)` before launch
- `src/data/site.ts` `experience` — the Experience timeline on the home page
- `src/components/islands/` — React demos (wizard state machine, funnel), loaded only when scrolled into view
- `src/lib/onboarding-machine.ts` — the wizard's state machine, unit-tested
- `src/components/` — one component per section; `art/` holds the card illustrations
- `public/fonts/` — self-hosted Anton, Instrument Serif, Inter Tight, JetBrains Mono (OFL, see LICENSES.txt)
