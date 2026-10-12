import { expect, test, type Page } from "@playwright/test";
import { persona } from "../src/data/site";

const EMAIL = "dendydharmawanq@gmail.com";

function collectErrors(page: Page) {
  const errors: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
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
  await expect(page.locator("[data-archive-row]")).toHaveCount(9);
  await expect(page.locator("[data-work-entry]").first()).toContainText("Oct 2024 to now");
  await expect(page.locator("[data-work-entry]").nth(1)).toContainText("Jul 2024 to Oct 2024");
  await expect(page.locator("[data-work-entry]").nth(4)).toContainText("Sep 2021 to Dec 2021");

  const mail = page.locator(`a[href="mailto:${EMAIL}"]`).first();
  if (info.project.name === "desktop") await expect(mail).toBeInViewport({ ratio: 1 });
  await expect(page.locator(`footer a[href="mailto:${EMAIL}"]`)).toBeVisible();

  const clock = page.locator("[data-clock-there]");
  await expect(clock).toHaveText(/^\d\d:\d\d:\d\d$/);
  const first = await clock.textContent();
  await expect(clock).not.toHaveText(first!, { timeout: 2000 });

  const row = page.locator("[data-archive-row]").first();
  const rowInfo = row.locator(".info");
  await expect(rowInfo).toBeHidden();
  await row.locator("summary").click();
  await expect(rowInfo).toBeVisible();
  await row.locator("summary").click();

  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow, "no horizontal overflow").toBeLessThanOrEqual(0);

  await page.locator(".doorway").scrollIntoViewIfNeeded();
  await expect(page.locator(".frame[data-ready]"), "dither rendered").toBeAttached({ timeout: 15000 });
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.mouse.move(0, 0);
  await page.waitForTimeout(800);
  await settle(page);
  await page.screenshot({ path: `.impeccable/review/home-${info.project.name}.png`, fullPage: true });

  expect(errors, "console and page errors").toEqual([]);
});

test("intro scrambles in while assistive tech reads the real text", async ({ page }) => {
  const errors = collectErrors(page);
  const reveal = page.locator(".intro .reveal");
  const readable = persona.intro.map((line) => `- paragraph: ${line}`).join("\n");

  await page.goto("/", { waitUntil: "domcontentloaded" });
  expect(await reveal.ariaSnapshot(), "real text from first paint").toBe(readable);

  const cipher = reveal.locator('[aria-hidden="true"]');
  await expect(cipher.first(), "scramble runs without html-in-canvas").toBeAttached();
  expect(await cipher.first().textContent(), "cipher is showing").not.toBe(persona.intro[0]);
  expect(await reveal.ariaSnapshot(), "cipher stays out of the accessibility tree").toBe(readable);
  const height = () => reveal.evaluate((el) => el.getBoundingClientRect().height);
  const scrambledHeight = await height();

  await page.waitForTimeout(1500);
  await expect(cipher).toHaveCount(0);
  await expect(reveal.locator("p")).toHaveText([...persona.intro]);
  expect(await height(), "cipher wraps exactly like the real text").toBe(scrambledHeight);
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
