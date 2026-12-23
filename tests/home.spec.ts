import { expect, test, type Page } from "@playwright/test";
import { persona } from "../src/data/site";
import { expectNoSeriousViolations } from "./axe";

const EMAIL = "dendydharmawanq@gmail.com";

function collectErrors(page: Page) {
  const errors: string[] = [];
  page.on("console", (message) => {
    // The preview server has no /_vercel/* endpoints (Analytics, Speed Insights exist only on Vercel).
    if (message.type() === "error" && !message.location().url.includes("/_vercel/")) errors.push(message.text());
  });
  page.on("pageerror", (error) => errors.push(error.message));
  return errors;
}

const settle = (page: Page) =>
  page.evaluate(() => Promise.all(document.getAnimations().map((animation) => animation.finished.catch(() => null))));

test("home renders the record, the clock and the contact path", async ({ page }, info) => {
  const errors = collectErrors(page);
  await page.goto("/");

  await expect(page.locator("h1")).toHaveText("Dendy Dharmawan");
  await expect(page.locator("[data-work-entry]")).toHaveCount(6);
  await expect(page.locator("[data-archive-row]")).toHaveCount(13);
  await expect(page.locator("[data-work-entry]").first()).toContainText("Oct 2024 to now");
  await expect(page.locator("[data-work-entry]").nth(1)).toContainText("Jul 2024 to Oct 2024");
  await expect(page.locator("[data-work-entry]").nth(4)).toContainText("Sep 2021 to Dec 2021");

  const mail = page.locator(`a[href="mailto:${EMAIL}"]`).first();
  if (info.project.name === "desktop") await expect(mail).toBeInViewport({ ratio: 1 });
  await expect(page.locator(`footer a[href="mailto:${EMAIL}"]`)).toBeVisible();

  const clock = page.locator("[data-clock-there]");
  await expect(clock).toHaveText(/^\d\d:\d\d$/);

  const row = page.locator("[data-archive-row]").first();
  const rowInfo = row.locator(".info");
  await expect(rowInfo).toBeHidden();
  await row.locator("summary").click();
  // The info unfolds via a content-visibility/grid transition, which starved CI runners may not paint within the 5s default.
  await expect(rowInfo).toBeVisible({ timeout: 15_000 });
  await row.locator("summary").click();

  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow, "no horizontal overflow").toBeLessThanOrEqual(0);

  await page.locator(".doorway").scrollIntoViewIfNeeded();
  if (info.project.name === "desktop") {
    await expect(page.locator(".frame[data-ready]"), "dither rendered").toBeAttached({ timeout: 15000 });
  } else {
    // Phones skip the three.js dither chunk; the plain grayscale photo is the doorway there.
    await expect(page.locator(".doorway img"), "plain doorway photo on phones").toBeVisible();
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.mouse.move(0, 0);
  await page.waitForTimeout(800);
  await settle(page);
  await page.screenshot({ path: `.impeccable/review/home-${info.project.name}.png`, fullPage: true });

  expect(errors, "console and page errors").toEqual([]);
});

test("intro scrambles in while assistive tech reads the real text", async ({ page }) => {
  const errors = collectErrors(page);
  // Force the DOM fallback this test is about (current Chromium takes the html-in-canvas path),
  // and record the cipher the moment it appears: the 900ms scramble ends before a locator poll can catch it.
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext as (this: HTMLCanvasElement, type: string, ...args: unknown[]) => { drawElementImage?: unknown } | null;
    HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement, type: string, ...args: unknown[]) {
      const ctx = original.call(this, type, ...args);
      if (ctx && type === "2d") ctx.drawElementImage = undefined;
      return ctx;
    } as typeof HTMLCanvasElement.prototype.getContext;
    const w = window as unknown as { cipher?: { text: string | null; wrapDelta: number } };
    const observer = new MutationObserver(() => {
      const cipher = document.querySelector('.intro .reveal [aria-hidden="true"]');
      const reveal = document.querySelector(".intro .reveal");
      if (cipher && reveal && !w.cipher) {
        // Compare against the always-present real-text sizer in the same grid cell, so a webfont
        // swap between capture and settle cannot fake a height difference.
        const revealHeight = reveal.getBoundingClientRect().height;
        const sizerHeight = document.querySelector(".intro .sizer")?.getBoundingClientRect().height ?? revealHeight;
        w.cipher = { text: cipher.textContent, wrapDelta: revealHeight - sizerHeight };
        observer.disconnect();
      }
    });
    observer.observe(document, { childList: true, subtree: true, characterData: true });
  });
  const reveal = page.locator(".intro .reveal");
  const readable = persona.intro.map((line) => `- paragraph: ${line}`).join("\n");

  await page.goto("/", { waitUntil: "domcontentloaded" });
  expect(await reveal.ariaSnapshot(), "real text from first paint").toBe(readable);

  await page.waitForFunction(() => (window as unknown as { cipher?: unknown }).cipher !== undefined, undefined, { timeout: 15000 });
  const captured = await page.evaluate(() => (window as unknown as { cipher?: { text: string | null; wrapDelta: number } }).cipher);
  expect(captured?.text, "cipher is showing").toBeTruthy();
  expect(captured?.text, "scramble runs without html-in-canvas").not.toBe(persona.intro[0]);
  expect(await reveal.ariaSnapshot(), "cipher stays out of the accessibility tree").toBe(readable);

  await page.waitForTimeout(1500);
  await expect(reveal.locator('[aria-hidden="true"]')).toHaveCount(0);
  await expect(reveal.locator("p")).toHaveText([...persona.intro]);
  expect(captured!.wrapDelta, "cipher wraps exactly like the real text").toBe(0);
  expect(errors, "console and page errors").toEqual([]);
});

test.describe("reduced motion", () => {
  test.use({ reducedMotion: "reduce" });

  test("all content is visible without the load sequence", async ({ page }) => {
    const errors = collectErrors(page);
    await page.addInitScript(() => {
      new MutationObserver(() => {
        if (document.querySelector(".intro .reveal [aria-hidden]")) (window as { cipherSeen?: boolean }).cipherSeen = true;
      }).observe(document, { childList: true, subtree: true });
    });
    await page.goto("/");

    const animated = page.locator(".in");
    for (const element of await animated.all()) {
      await expect(element).toBeVisible();
      await expect(element).toHaveCSS("animation-name", "none");
      await expect(element).toHaveCSS("opacity", "1");
    }
    for (const line of await page.locator(".intro .reveal p").all()) await expect(line).toBeVisible();
    await page.locator("astro-island:not([ssr]) .intro").waitFor({ state: "attached" });
    expect(await page.evaluate(() => (window as { cipherSeen?: boolean }).cipherSeen), "no scramble under reduced motion").toBeUndefined();
    for (const entry of await page.locator("[data-work-entry], [data-archive-row]").all()) {
      await entry.scrollIntoViewIfNeeded();
      await expect(entry).toBeVisible();
    }
    await expect(page.locator(".tick")).toHaveCSS("animation-name", "none");
    expect(errors, "console and page errors").toEqual([]);
  });
});

test("home has no serious axe violations", async ({ page }) => {
  await page.goto("/");
  // Entries, rows and footer lines stay hidden until scrolled into view, and axe skips hidden content.
  for (const element of await page.locator("[data-work-entry], [data-archive-row], [data-footer-line]").all()) {
    // Centred, because the reveal ignores the bottom 8% of the viewport.
    await element.evaluate((el) => el.scrollIntoView({ block: "center" }));
    await expect(element).toHaveClass(/is-in/, { timeout: 15_000 });
  }
  // Both ciphers are done; the enhanced intro's aria-hidden canvas is permanent, so only look inside its paragraphs.
  await page.locator("astro-island:not([ssr]) .intro").waitFor({ state: "attached" });
  await expect(page.locator('.intro .reveal p [aria-hidden="true"]')).toHaveCount(0, { timeout: 15_000 });
  await page.waitForFunction(() =>
    [...document.querySelectorAll<HTMLElement>("[data-scramble]")].every(
      (el) => el.querySelector("[data-scramble-shown]")?.textContent === el.dataset.scramble,
    ),
  );
  await settle(page);
  await expectNoSeriousViolations(page);
});
