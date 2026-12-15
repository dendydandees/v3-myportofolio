# v3-myportofolio

Personal site of Dendy Dharmawan. Astro + Svelte islands, static output.

Live at https://dendydharmawan.thedev.id.

![Home page](assets/home-screenshot.jpg)

- `npm run dev` starts the dev server.
- `npm run build` writes the static site to `dist/`.
- Content lives in `src/data/site.ts`; photographs in `src/assets/photos/`.
- `src/components/canvasui/` holds Canvas UI effects copied from its registry (canvasui.dev). Effects built on html-in-canvas run only in supporting Chrome builds and fall back to plain HTML.
- The paper overlay is the Canvas paper shader baked into `src/assets/paper/` by `node scripts/bake-paper.mjs`; rerun it after changing the paper parameters there.

## Copyright

© 2026 Dendy Dharmawan. All rights reserved: the copy, the code in this repository, and the photographs may not be reused without permission. Third-party material under `src/components/canvasui/` remains under its upstream licenses — see `NOTICE`.
