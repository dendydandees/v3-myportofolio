import { expect, test } from "@playwright/test";
import { persona, photos } from "../src/data/site";

test("each frame page describes its photo as an ImageObject, the index does not", async ({ page }, info) => {
  test.skip(info.project.name === "mobile", "static head markup, same on every viewport");
  await page.goto("/404");
  // Parse the static HTML instead of opening all the pages; hydrating every photo room takes most of a minute.
  const schemas = (path: string) =>
    page.evaluate(async (url) => {
      const doc = new DOMParser().parseFromString(await (await fetch(url)).text(), "text/html");
      return [...doc.querySelectorAll('script[type="application/ld+json"]')].map((s) => JSON.parse(s.textContent!));
    }, path);
  expect((await schemas("/photography")).map((s) => s["@type"])).toEqual(["Person"]);

  for (const { id, title, place } of photos) {
    const [person, image, ...rest] = await schemas(`/photography/${id}`);
    expect(person["@type"]).toBe("Person");
    expect(rest).toEqual([]);
    const { contentUrl, width, height, ...fixed } = image;
    expect(fixed).toEqual({
      "@context": "https://schema.org",
      "@type": "ImageObject",
      caption: place ? `${title}, ${place}` : title,
      author: { "@type": "Person", name: persona.name },
      creator: { "@type": "Person", name: persona.name },
      creditText: persona.name,
      copyrightNotice: `© 2026 ${persona.name}. All rights reserved.`,
      license: "https://github.com/dendydandees/v3-myportofolio#copyright",
      acquireLicensePage: "https://dendydharmawan.thedev.id/",
    });
    expect(contentUrl).toMatch(/^https:\/\//);
    // The production host is absolute in the markup; load the same file from the build under test.
    const size = await page.evaluate(async (src) => {
      const img = new Image();
      img.src = src;
      await img.decode();
      return [img.naturalWidth, img.naturalHeight];
    }, new URL(contentUrl).pathname);
    expect([width, height], `${id} dimensions match the file`).toEqual(size);
  }
});
