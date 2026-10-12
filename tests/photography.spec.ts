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
  if (info.project.name === "mobile") {
    await settled(page);
    await expect(page.locator(".bar")).toContainText("P-01 / 45 frames");
    const gap = await page.evaluate(
      () => document.getElementById("frame-P-01")!.getBoundingClientRect().top - document.querySelector(".title")!.getBoundingClientRect().bottom,
    );
    expect(gap, "active frame sits directly under the title").toBeGreaterThanOrEqual(0);
    expect(gap, "active frame sits directly under the title").toBeLessThanOrEqual(16);
  }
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

test("neighbours overlap the active frame from beneath, even at the ends of the strip", async ({ page }, info) => {
  test.skip(info.project.name === "mobile", "the layered collage is the desktop composition");
  for (const frame of ["P-01", "P-12", "P-23", "P-45"]) {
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

test("on phones the collage fills the room from the title down to the strip", async ({ page }, info) => {
  test.skip(info.project.name !== "mobile", "phone composition");
  for (const frame of ["P-01", "P-12", "P-23", "P-45"]) {
    await open(page, frame);
    await settled(page);
    const top = await page.locator(".title").evaluate((el) => el.getBoundingClientRect().bottom);
    const bottom = await page.locator(".strip").evaluate((el) => el.getBoundingClientRect().top);
    const spans = (await frameBoxes(page)).map((b) => [b.top, b.bottom]).sort((p, q) => p[0] - q[0]);
    let reached = top;
    let gap = 0;
    for (const [from, to] of spans) {
      gap = Math.max(gap, from - reached);
      reached = Math.max(reached, to);
    }
    gap = Math.max(gap, bottom - reached);
    expect(gap, `${frame}: largest empty band between title and strip`).toBeLessThanOrEqual(24);
  }
});

test("no neighbour hides mostly under the title plate", async ({ page }, info) => {
  test.skip(info.project.name === "mobile", "the title plate floats over the collage on desktop");
  for (const frame of ["P-01", "P-12", "P-23", "P-45"]) {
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
