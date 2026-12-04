# Keval Panwala: portfolio

The code and design for my portfolio site, [kevalpanwala.vercel.app](https://kevalpanwala.vercel.app).

The idea: the site is a phone. The first screen is a working home screen with eight small apps, and the long page
below is the same content laid out as chapters. The base colour is one of ten, picked at random on each visit.

## What is here

- `site/` the website. Next.js, TypeScript, no UI or animation libraries. How to run it: [site/README.md](site/README.md).
- `design/` the design the site was built from: the page (`project/PhoneOS.dc.html`), its script
  (`CONTENT.md`), and the tools that generate the ten colour options.
- `docs/site-content/case-studies.json` the text of the seven case studies. The site's checks compare the built
  pages against it.

## Checks

From `site/`, `npm run check` runs lint, type checking, a production build, two content checks (the built pages
must contain every line of the design and of the case studies), the unit tests and the browser tests.

## Rules I kept

- My work at NutriScan is in private repositories, so the site shows counts and results, never code, repository
  names or commit messages.
- Every number on the site has a source and a date.
- No secrets in git.
