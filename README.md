# v3-myportofolio

Personal site of Dendy Dharmawan, software engineer in Jember, Indonesia: work history on the home page, photographs in a room of their own.

**Live:** https://dendydharmawan.thedev.id

![Home page: introduction, contact links and work history on a paper background](assets/home-screenshot.jpg)

![Photography page: one photograph in front, its neighbours behind it, and a filmstrip below](assets/photography-screenshot.jpg)

A static [Astro](https://astro.build) site with [Svelte](https://svelte.dev) islands for the interactive parts. There is no backend, CMS or environment variable to set up.

## Run it locally

You need Node.js 22.12 or newer.

```sh
git clone https://github.com/dendydandees/v3-myportofolio.git
cd v3-myportofolio
npm ci
npm run dev
```

The site opens at http://localhost:4321.

## Change the content

- **Text, work history, archive and links:** edit `src/data/site.ts`.
- **Photographs:** put the `.webp` file in `src/assets/photos/`, then add an entry to `photos` in `src/data/site.ts`. The order of that list is the order on the page. Keep `P-12`, which the home page opens with, and update the frame count (45) in `tests/photography.spec.ts`.
- **Paper background:** change `PAPER` in `scripts/bake-paper.mjs`, run `node scripts/bake-paper.mjs`, and commit the images it writes to `src/assets/paper/`. It needs the Chromium install described under Test.

## Test

```sh
npx playwright install chromium   # first time only
npm run check
npm test
```

`npm test` builds the site and tests that production build. If something is already running on port 4321, it tests that instead, so stop the dev server first.

## Deploy

Vercel deploys every push to `main`. CI runs the same checks but does not block the deploy, so run the tests before pushing.

## Good to know

- The paper background is two baked images because the live WebGL version made loading and scrolling slow.
- Some effects in `src/components/canvasui/` use html-in-canvas, an experimental Chrome API. Other browsers show plain HTML.

Design rules are in [`DESIGN.md`](DESIGN.md), and the product brief is in [`PRODUCT.md`](PRODUCT.md).

## Copyright

© 2026 Dendy Dharmawan. All rights reserved: the copy, the code in this repository, and the photographs may not be reused without permission. Third-party material under `src/components/canvasui/` remains under its upstream licences; see [`NOTICE`](NOTICE).
