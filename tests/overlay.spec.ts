import { expect, test } from "@playwright/test";

// The paper overlay used to be a live full-viewport WebGL shader: ~3 s Lighthouse TBT on load and
// ~2 fps on scroll. It must stay two baked images (scripts/bake-paper.mjs) with no canvas island.
for (const path of ["/", "/photography"]) {
  test(`paper overlay is baked images, not a WebGL island (${path})`, async ({ page }) => {
    await page.goto(path);
    const paper = page.locator(".paper");
    await expect(paper).toHaveCSS("position", "fixed");
    await expect(paper).toHaveCSS("background-image", /url\(.+\.avif"?\), url\(.+\.avif"?\)/);
    await expect(page.locator('astro-island[component-url*="Canvas"]')).toHaveCount(0);
    const loaded = await page.evaluate(() =>
      Promise.all(
        [...getComputedStyle(document.querySelector(".paper")!).backgroundImage.matchAll(/url\("?([^")]+)"?\)/g)].map(
          ([, src]) => fetch(src).then((r) => r.ok && r.headers.get("content-type") === "image/avif"),
        ),
      ),
    );
    expect(loaded).toEqual([true, true]);
  });
}
