# Keval Panwala: portfolio site

Next.js (App Router, TypeScript, no Tailwind, no UI or animation libraries). The home page is a port of
`../design/project/PhoneOS.dc.html`; its copy and numbers come from `../design/CONTENT.md` and must not be reworded.

## How to run

```bash
npm install
npm run dev                        # http://localhost:3000, reloads as you edit
npm run build && npm run start     # the production build, also on http://localhost:3000
```

Node 20.9 or newer (built and tested here on Node 26). No settings are needed (see Settings below).

## Pages

- `/` the home page, thirteen chapters.
- `/work` the seven case studies, and `/work/<slug>` one page each. The text comes from
  `../docs/site-content/case-studies.json` and must not be reworded.
- `/resume` the resume. On paper it is a plain black-on-white A4 sheet (the page has a "Print or save as PDF" button).
- `sitemap.xml`, `robots.txt`, a share image drawn in code (`/opengraph-image`) and a styled 404 page.

## Settings

Copy `.env.example` to `.env.local`. The one value in it is optional.

- `NEXT_PUBLIC_SITE_URL` where the site is served. Without it the site uses the host's own production address
  (`VERCEL_PROJECT_PRODUCTION_URL`, which Vercel sets, with `https://` in front), and without that
  `http://localhost:3000`.

## Live values

`src/lib/live/` reads one outside source on the server, cached for one hour with `"use cache"` and
`cacheLife("hours")`, with a 4 second timeout, falling back to the constants in `src/content/live.ts`.

- App Store lookup: the latest version and its release date. Nothing else is taken from the answer.

The commit numbers are not live. They are fixed figures counted from git, 6 Dec 2025 to 3 Dec 2026, in
`src/content/live.ts`. The hero says so: "from the App Store, checked hourly".

## How to check

```bash
npm run check
```

That one command runs everything below in this order and stops at the first failure. It takes about two minutes
and passes from a clean checkout (`rm -rf .next` first if you want to be sure).

```bash
npm run lint
npm run typecheck
npm run build
npm run check:parity     # every string of the design is in the built home page
npm run check:cases      # every string of case-studies.json is on its built page
npm test                 # unit tests (Vitest), under a second
npm run test:e2e         # end-to-end tests (Playwright), builds and serves the site itself
```

- **Unit tests** are in `tests/unit/`. They cover the water queue (offline taps, the flush, undo and its 20-sip limit),
  the Sydney date lists against the real time zone rules, the App Store source and its fallbacks against a mocked
  fetch, date and number formatting, the content (seven cases, one loop of "next" links, every
  anchor has a target, placeholders only in `placeholders.ts`) and which files are client components.
  `npm run test:watch` reruns them as you edit.
- **End-to-end tests** are in `tests/e2e/`. They run in the installed Google Chrome (Playwright's own browsers are not
  downloaded) against a production build that Playwright builds and starts on port 3210, then stops. They cover every
  demo, every page, the 404 page, keyboard use, sideways scroll at six widths, reduced motion, page weight and an
  axe accessibility scan of every page at desktop and phone width. The port must be free.
  One file: `npx playwright test tests/e2e/home.spec.ts`. One test: add `-g "water demo"`.
- Test output goes to `test-results/`, which is not committed. A failed end-to-end test leaves a trace there:
  `npx playwright show-trace test-results/<folder>/trace.zip`.

Two older scripts still work. `npm run test:live` is the first version of the live-source tests, in plain Node
(22.18 or newer).
`npm run qa` takes screenshots of every page into `.qa/` and clicks through the site; it needs a server that is
already running: `npx next start -p 3210 & npm run qa`.

## Where things are

- `src/app/` layout (fonts, default metadata, the skip link), global styles, the generated icon and share image,
  `sitemap.ts`, `robots.ts`, `not-found.tsx`, and one folder per page.
- `src/proxy.ts` gives an unknown `/work/<slug>` a real 404 status.
- `src/components/chapters/` one file per home page chapter, in page order. Server components.
  `Hero.tsx` also holds the page header, which sits before `<main>`.
- `src/components/hero|nutriscan|cases|ai/` the parts of a chapter that are large or interactive.
  Client components: `HeroDevices`, `AppLibrary`, `SydneyDemo`, `WaterDemo`, `LanesDemo`, `PermissionsPanel`.
  The case pages reuse the three demos and `ChatTimeline` from `cases/`.
- `src/components/shell/` the frame of every page but the home page: status bar strip, app bar, footer.
- `src/components/work/` the parts of a case page.
- `src/components/ui/` small shared pieces (chapter shell, icon, eyebrow, fact row).
- `src/hooks/` `usePhoneApps` (hero phone) and `useWaterQueue` (the water widget queue).
- `src/content/` typed data. `live.ts` holds the App Store fallback and the fixed commit counts, `caseStudies/` one file per
  case, `resume.ts` the resume, `placeholders.ts` every `[PLACEHOLDER]` still waiting for Keval, `links.ts` the
  shared addresses.
- `src/lib/` `live/` (see above), `site.ts` (site address and name), `metadata.ts` (the tags of one page).
- `src/assets/fonts/` two font files for the share image (Bricolage Grotesque and Figtree, SIL Open Font License).
- `tests/unit/` and `tests/e2e/` the tests, with `vitest.config.mts` and `playwright.config.ts` beside `package.json`.

Styling is inline, element by element, exactly as in the design. `globals.css` holds what cannot be inline, and the
resume has a CSS module because it has a second look for paper. Fonts are loaded with `next/font` and reach the
styles as `var(--font-display)`, `var(--font-body)` and `var(--font-mono)`.

## Base colour

The site shows one of ten base colours, picked at random on each visit by a short script in `<head>`
(`src/lib/palettes.ts`). In components, use the variables (`var(--kv-ink)`, `var(--kv-primary)` and the rest), never the
indigo hex values. To add or change a colour, edit `../design/tools/palettes.py`, then from `../design` run
`python3 -I tools/export_site_palettes.py` and `python3 -I tools/make_colour_boards.py`. Add `?colour=navy` to an address
to see one colour on purpose. Tests always run in indigo, except `tests/e2e/colours.spec.ts`.
