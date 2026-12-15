// Bakes the paper overlay shader into two static layers, so the site ships CSS backgrounds instead of
// a full-viewport WebGL pass (Lighthouse TBT ~3 s on load, ~2 fps on scroll before):
// - facets: the smooth crumple shading, baked once at quarter resolution and stretched over the viewport
//   (it repeats visibly if tiled);
// - grain: roughness + fiber noise, which tiles invisibly, as one seamless tile.
// Run after changing PAPER: `node scripts/bake-paper.mjs`, then commit src/assets/paper/*.png.
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dev } from "astro";
import { chromium } from "playwright";
import sharp from "sharp";

const PAPER = { preset: "paper", color: "#ECECE8", shadow: "#8F8F82", strength: 0.65, tint: 0.08, roughness: 0.5, fiber: 0.55, wrinkles: 0.35 };
const FACETS_CSS = { width: 2560, height: 1600 };
const TILE = 256; // device px at 2x: a 128 CSS px grain tile

const LAYERS = {
  facets: { props: { ...PAPER, roughness: 0, fiber: 0 }, viewport: FACETS_CSS, dpr: 1 },
  grain: { props: { ...PAPER, wrinkles: 0, tint: 0 }, viewport: { width: TILE, height: TILE }, dpr: 2 },
};

const root = new URL("..", import.meta.url);
const out = new URL("src/assets/paper/", root);
mkdirSync(out, { recursive: true });

// One temporary page per layer: static-mode Astro drops query strings in dev, so props go in the source.
const pages = Object.entries(LAYERS).map(([name, { props }]) => {
  const file = new URL(`src/pages/bake-paper-${name}.astro`, root);
  writeFileSync(
    file,
    `---\nimport Canvas from "../components/canvasui/Canvas.svelte";\nconst props = ${JSON.stringify(props)};\n---\n` +
      `<html><body style="margin:0;background:transparent"><Canvas client:load fixed layer="foreground" interactive={false} {...props} /></body></html>\n`,
  );
  return file;
});

async function shoot(browser, name) {
  const { viewport, dpr } = LAYERS[name];
  const tab = await browser.newPage({ viewport, deviceScaleFactor: dpr });
  await tab.addInitScript(() => {
    window.__draws = 0;
    const draw = WebGL2RenderingContext.prototype.drawArrays;
    WebGL2RenderingContext.prototype.drawArrays = function (...args) {
      window.__draws++;
      return draw.apply(this, args);
    };
  });
  await tab.goto(`http://localhost:4399/bake-paper-${name}`);
  await tab.waitForFunction(() => window.__draws > 0, null, { timeout: 120_000 });
  await tab.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
  const png = await tab.screenshot({ omitBackground: true });
  await tab.close();
  return png;
}

// Variance-preserving wrap blend: each pixel mixes the block with its wrapped neighbours so opposite
// edges meet, and cos/sin weights keep the noise contrast even across the tile.
async function seamless(png, T) {
  const { data, info } = await sharp(png).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  if (info.width < 2 * T || info.height < 2 * T) throw new Error(`grain source ${info.width}x${info.height} < ${2 * T}`);
  const at = (x, y, c) => data[(y * info.width + x) * 4 + c];
  const mean = [0, 1, 2, 3].map((c) => {
    let sum = 0;
    for (let y = 0; y < 2 * T; y++) for (let x = 0; x < 2 * T; x++) sum += at(x, y, c);
    return sum / (4 * T * T);
  });
  const tile = Buffer.alloc(T * T * 4);
  for (let y = 0; y < T; y++) {
    for (let x = 0; x < T; x++) {
      const ax = (x / T) * (Math.PI / 2), ay = (y / T) * (Math.PI / 2);
      const [cx, sx, cy, sy] = [Math.cos(ax), Math.sin(ax), Math.cos(ay), Math.sin(ay)];
      for (let c = 0; c < 4; c++) {
        const m = mean[c];
        const v = m + cx * cy * (at(T + x, T + y, c) - m) + sx * cy * (at(x, T + y, c) - m)
          + cx * sy * (at(T + x, y, c) - m) + sx * sy * (at(x, y, c) - m);
        tile[(y * T + x) * 4 + c] = Math.max(0, Math.min(255, Math.round(v)));
      }
    }
  }
  // Self-check: stepping across the wrap seam must look like stepping between any two neighbours.
  const step = (x0, x1) => {
    let d = 0;
    for (let y = 0; y < T; y++) for (let c = 0; c < 4; c++) d += Math.abs(tile[(y * T + x0) * 4 + c] - tile[(y * T + x1) * 4 + c]);
    return d;
  };
  const seam = step(T - 1, 0), inner = step(T / 2 - 1, T / 2);
  if (seam > inner * 1.5) throw new Error(`grain tile seam ${seam} vs interior ${inner}`);
  return sharp(tile, { raw: { width: T, height: T, channels: 4 } }).png().toBuffer();
}

const server = await dev({ root, logLevel: "error", server: { port: 4399 } });
const browser = await chromium.launch();
try {
  const facets = await shoot(browser, "facets");
  await sharp(facets).resize(FACETS_CSS.width / 4).png().toFile(new URL("facets.png", out).pathname);
  const grain = await shoot(browser, "grain");
  await sharp(await seamless(grain, TILE)).toFile(new URL("grain.png", out).pathname);
  console.log("baked facets.png and grain.png");
} finally {
  await browser.close();
  await server.stop();
  for (const file of pages) rmSync(file);
}
