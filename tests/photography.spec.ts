import { expect, test, type Page } from "@playwright/test";

const shot = (name: string) => `${test.info().config.rootDir}/../.impeccable/review/${name}.png`;

function collectErrors(page: Page) {
  const errors: string[] = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push(e.message));
  return errors;
}

async function open(page: Page, frame = "") {
  await page.goto(frame ? `/photography/${frame}` : "/photography");
  await page.locator("astro-island:not([ssr])").waitFor({ state: "attached" });
}

const thumbs = (page: Page) => page.getByRole("group", { name: "Frames" }).getByRole("button");
const activeTitle = (page: Page) => page.getByTestId("active-title");

async function nextFrame(page: Page, mobile: boolean) {
  if (mobile) await thumbs(page).nth(1).tap();
  else await page.keyboard.press("ArrowRight");
}

async function settled(page: Page) {
  await page.evaluate(() => document.fonts.ready);
  await expect
    .poll(() =>
      page.evaluate(async () => {
        const read = () => document.querySelector(".playhead")!.getAttribute("style");
        const a = read();
        await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
        return a === read();
      }),
    )
    .toBe(true);
  await expect
    .poll(() => page.evaluate(() => [...document.querySelectorAll<HTMLImageElement>(".frame img")].every((i) => i.complete)))
    .toBe(true);
}

async function noHorizontalOverflow(page: Page) {
  const [scroll, client] = await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]);
  expect(scroll).toBeLessThanOrEqual(client);
}

test("strip lists every frame and moves the playhead to the next one", async ({ page }, info) => {
  const errors = collectErrors(page);
  await open(page);
  await expect(thumbs(page)).toHaveCount(45);
  await expect(activeTitle(page)).toHaveText("Water Carrier");
  await nextFrame(page, info.project.name === "mobile");
  await expect(activeTitle(page)).toHaveText("Big G, Empty Chairs");
  await expect(page).toHaveURL(/\/photography\/P-02$/);
  await noHorizontalOverflow(page);
  expect(errors).toEqual([]);
});

test("deep link starts on the requested frame", async ({ page, request }) => {
  const html = await (await request.get("/photography/P-12")).text();
  expect(html, "static HTML already shows P-12 for the view transition").toContain("view-transition-name: frame-P-12");
  const errors = collectErrors(page);
  await open(page, "P-12");
  await expect(activeTitle(page)).toHaveText("Sulfur Baskets");
  await expect(page.locator('[style*="view-transition-name: frame-P-12"]')).toHaveCount(1);
  expect(errors).toEqual([]);
});

test("View frame opens the full photograph and Esc closes it", async ({ page }) => {
  const errors = collectErrors(page);
  await open(page);
  const view = page.getByRole("button", { name: "View frame" });
  await view.click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  const image = dialog.getByRole("img", { name: "Water Carrier" });
  await expect.poll(() => image.evaluate((i: HTMLImageElement) => i.naturalWidth)).toBeGreaterThan(0);
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(view).toBeFocused();
  expect(errors).toEqual([]);
});

test("reduced motion still navigates", async ({ page }, info) => {
  const errors = collectErrors(page);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await open(page);
  await nextFrame(page, info.project.name === "mobile");
  await expect(activeTitle(page)).toHaveText("Big G, Empty Chairs");
  await expect(page).toHaveURL(/\/photography\/P-02$/);
  expect(errors).toEqual([]);
});

test("screenshots", async ({ page }, info) => {
  await open(page);
  await settled(page);
  if (info.project.name === "mobile") {
    await page.screenshot({ path: shot("photography-mobile") });
    return;
  }
  await page.screenshot({ path: shot("photography-desktop") });
  await open(page, "P-23");
  await settled(page);
  await page.screenshot({ path: shot("photography-desktop-mid") });
});
