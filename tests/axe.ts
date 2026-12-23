import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";

// Serious and critical violations fail; lesser ones are only logged. `incomplete` results
// (contrast over photos or texture that axe cannot decide) are not violations.
export async function expectNoSeriousViolations(page: Page) {
  const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
  const describe = (v: (typeof violations)[number]) => `${v.impact} ${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`;
  const blocking = violations.filter((v) => v.impact === "serious" || v.impact === "critical");
  for (const v of violations) if (!blocking.includes(v)) console.log(`axe (not blocking) ${describe(v)}`);
  expect(blocking.map(describe), "serious or critical axe violations").toEqual([]);
}
