import { expect, test, type Page } from "@playwright/test";
import { photos } from "../src/data/site";
import { expectNoSeriousViolations } from "./axe";

const lastFrame = photos[photos.length - 1].id;

const shot = (name: string) => `${test.info().config.rootDir}/../.impeccable/review/${name}.png`;

function collectErrors(page: Page) {
  const errors: string[] = [];
  // The preview server has no /_vercel/* endpoints (Analytics, Speed Insights exist only on Vercel).
  page.on("console", (m) => m.type() === "error" && !m.location().url.includes("/_vercel/") && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push(e.message));
  return errors;
}

async function open(page: Page, frame = "") {
  await page.goto(frame ? `/photography/${frame}` : "/photography");
  await page.locator('astro-island[component-url*="PhotoRoom"]:not([ssr])').waitFor({ state: "attached" });
}

const thumbs = (page: Page) => page.getByRole("group", { name: "Frames" }).getByRole("button");
const activeTitle = (page: Page) => page.getByTestId("active-title");

async function swipeLeft(page: Page) {
  const box = await page.locator(".stage").boundingBox();
  if (!box) throw new Error("Photograph stage is not visible");
  const client = await page.context().newCDPSession(page);
  const y = Math.round(box.y + box.height / 2);
  try {
    await client.send("Input.dispatchTouchEvent", {
      type: "touchStart",
      touchPoints: [{ x: Math.round(box.x + box.width * 0.75), y, id: 1, force: 1 }],
    });
    await client.send("Input.dispatchTouchEvent", {
      type: "touchMove",
      touchPoints: [{ x: Math.round(box.x + box.width * 0.25), y, id: 1, force: 1 }],
    });
    // Rest the finger before lifting: an instant one-step move flings, and Chrome swallows the next
    // tap as "stop fling", so the thumb tap that follows never clicks.
    await new Promise((r) => setTimeout(r, 150));
    await client.send("Input.dispatchTouchEvent", {
      type: "touchMove",
      touchPoints: [{ x: Math.round(box.x + box.width * 0.25), y, id: 1, force: 1 }],
    });
    await client.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
  } finally {
    await client.detach();
  }
}

async function nextFrame(page: Page, mobile: boolean) {
  if (mobile) await swipeLeft(page);
  else await page.keyboard.press("ArrowRight");
}

async function settled(page: Page) {
  await page.evaluate(() => document.fonts.ready);
  // 15s, not the 5s default: rAF-starved CI runners may not paint the playhead easing within 5s.
  await expect
    .poll(
      () =>
        page.evaluate(async () => {
          const read = () => document.querySelector(".playhead")!.getAttribute("style");
          const a = read();
          await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
          return a === read();
        }),
      { timeout: 15_000 },
    )
    .toBe(true);
  await expect
    .poll(() => page.evaluate(() => [...document.querySelectorAll<HTMLImageElement>(".frame img")].every((i) => i.complete)), { timeout: 15_000 })
    .toBe(true);
}

async function noHorizontalOverflow(page: Page) {
  const [scroll, client] = await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]);
  expect(scroll).toBeLessThanOrEqual(client);
}

test("desktop strip lists every frame and moves the playhead to the next one", async ({ page }, info) => {
  test.skip(info.project.name === "mobile", "phones use a full-screen photo instead of the contact strip");
  const errors = collectErrors(page);
  await open(page);
  await expect(thumbs(page)).toHaveCount(photos.length);
  await expect(activeTitle(page)).toHaveText("Water Carrier");
  await nextFrame(page, false);
  await expect(activeTitle(page)).toHaveText("Big G, Empty Chairs");
  await expect(page).toHaveURL(/\/photography\/P-02$/, { timeout: 30_000 });
  await noHorizontalOverflow(page);
  expect(errors).toEqual([]);
});

test("desktop playhead and strip cursor share one x", async ({ page }, info) => {
  test.skip(info.project.name === "mobile", "phones hide the full-height playhead");
  for (const frame of ["P-01", "P-12", lastFrame]) {
    await open(page, frame);
    await settled(page);
    const [playhead, cursor] = await page.evaluate(() => [
      document.querySelector(".playhead")!.getBoundingClientRect().x,
      document.querySelector(".cursor")!.getBoundingClientRect().x,
    ]);
    expect(Math.abs(playhead - cursor), `${frame}: playhead ${playhead} vs cursor ${cursor}`).toBeLessThanOrEqual(1);
  }
});

test("mobile shows one full-screen photo and advances on a left swipe", async ({ page }, info) => {
  test.skip(info.project.name !== "mobile", "phone composition");
  const errors = collectErrors(page);
  await open(page);

  const image = page.locator(".mobile-frame").getByRole("img", { name: "Water Carrier" });
  await expect(image).toBeVisible();
  await expect(page.locator(".strip")).toBeVisible();
  await expect(thumbs(page)).toHaveCount(photos.length);
  await expect(page.getByRole("button", { name: "View frame" })).toBeHidden();
  await expect.poll(() => image.evaluate((i: HTMLImageElement) => i.naturalWidth), { timeout: 30_000 }).toBeGreaterThan(0);
  await expect(page.locator(".bar")).toContainText(`P-01 / ${photos.length} frames`);

  const portrait = await page.evaluate(() => {
    const stage = document.querySelector(".stage")!.getBoundingClientRect();
    return {
      x: stage.x,
      y: stage.y,
      width: stage.width,
      height: stage.height,
      viewportWidth: innerWidth,
      viewportHeight: innerHeight,
    };
  });
  expect(portrait).toEqual({
    x: 0,
    y: 0,
    width: portrait.viewportWidth,
    height: portrait.viewportHeight,
    viewportWidth: portrait.viewportWidth,
    viewportHeight: portrait.viewportHeight,
  });

  await swipeLeft(page);
  await expect(activeTitle(page)).toHaveText("Big G, Empty Chairs");
  await expect(page.locator(".mobile-frame").getByRole("img", { name: "Big G, Empty Chairs" })).toBeVisible();
  await expect(page).toHaveURL(/\/photography\/P-02$/, { timeout: 30_000 });
  await noHorizontalOverflow(page);

  await thumbs(page).nth(2).tap();
  await expect(activeTitle(page)).toHaveText("Tugu, Reflected");
  await expect(page).toHaveURL(/\/photography\/P-03$/, { timeout: 30_000 });

  await page.setViewportSize({ width: 844, height: 390 });
  await expect(page.locator(".mobile-frame").getByRole("img", { name: "Tugu, Reflected" })).toBeVisible();
  const landscape = await page.locator(".stage").boundingBox();
  expect(landscape).toMatchObject({ x: 0, y: 0, width: 844, height: 390 });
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

test("View frame opens the full photograph and Esc closes it", async ({ page }, info) => {
  test.skip(info.project.name === "mobile", "the mobile photo is already full-screen");
  const errors = collectErrors(page);
  await open(page);
  const view = page.getByRole("button", { name: "View frame" });
  await view.click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  const image = dialog.getByRole("img", { name: "Water Carrier" });
  await expect.poll(() => image.evaluate((i: HTMLImageElement) => i.naturalWidth), { timeout: 30_000 }).toBeGreaterThan(0);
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
  await expect(page).toHaveURL(/\/photography\/P-02$/, { timeout: 30_000 });
  expect(errors).toEqual([]);
});

test("neighbours overlap the active frame from beneath, even at the ends of the strip", async ({ page }, info) => {
  test.skip(info.project.name === "mobile", "the layered collage is the desktop composition");
  for (const frame of ["P-01", "P-12", "P-23", lastFrame]) {
    await open(page, frame);
    await settled(page);
    const overlaps = await page.evaluate((id) => {
      const active = document.getElementById(`frame-${id}`)!;
      const a = active.getBoundingClientRect();
      const z = Number(active.style.zIndex);
      return [...document.querySelectorAll<HTMLElement>(".collage .frame")]
        .filter((el) => el !== active && Number(el.style.opacity) > 0)
        .map((el) => ({ box: el.getBoundingClientRect(), z: Number(el.style.zIndex) }))
        .filter(({ box: b }) => Math.min(a.right, b.right) - Math.max(a.left, b.left) > 8 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 8)
        .map(({ z: nz }) => nz < z);
    }, frame);
    expect(overlaps.length, `${frame}: neighbours overlapping the active frame`).toBeGreaterThanOrEqual(2);
    expect(overlaps.every(Boolean), `${frame}: overlapping neighbours sit beneath it`).toBe(true);
  }
});

// Visible frames, clipped to the stage like the collage clips them.
const frameBoxes = (page: Page) =>
  page.evaluate(() => {
    const stage = document.querySelector(".collage")!.getBoundingClientRect();
    return [...document.querySelectorAll<HTMLElement>(".collage .frame")]
      .filter((el) => Number(el.style.opacity) > 0)
      .map((el) => {
        const b = el.getBoundingClientRect();
        const [left, right] = [Math.max(b.left, stage.left), Math.min(b.right, stage.right)];
        const [top, bottom] = [Math.max(b.top, stage.top), Math.min(b.bottom, stage.bottom)];
        return { left, top, right, bottom, area: (right - left) * (bottom - top) };
      });
  });

test("no neighbour hides mostly under the title plate", async ({ page }, info) => {
  test.skip(info.project.name === "mobile", "the title plate floats over the collage on desktop");
  for (const frame of ["P-01", "P-12", "P-23", lastFrame]) {
    await open(page, frame);
    await settled(page);
    const plate = await page.locator(".title").evaluate((el) => el.getBoundingClientRect().toJSON() as DOMRect);
    for (const b of await frameBoxes(page)) {
      const covered =
        Math.max(0, Math.min(b.right, plate.right) - Math.max(b.left, plate.left)) *
        Math.max(0, Math.min(b.bottom, plate.bottom) - Math.max(b.top, plate.top));
      expect(covered / b.area, `${frame}: frame at ${Math.round(b.left)},${Math.round(b.top)} under the plate`).toBeLessThanOrEqual(0.4);
    }
  }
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

test("photography has no serious axe violations", async ({ page }) => {
  await open(page);
  await settled(page);
  await expectNoSeriousViolations(page);
});

test("phones do not download the full-size photo for the closed viewer", async ({ page }, info) => {
  test.skip(info.project.name !== "mobile", "desktop shows the full-size photo in the collage");
  const requested: string[] = [];
  page.on("request", (r) => requested.push(new URL(r.url()).pathname));
  await open(page);
  await settled(page);
  await page.waitForLoadState("networkidle");
  const path = (selector: string) => page.locator(selector).evaluate((i: HTMLImageElement) => new URL(i.src).pathname);
  expect(requested).toContain(await path(".mobile-frame img"));
  expect(requested).not.toContain(await path(".viewer img"));
});
