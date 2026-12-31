import { AxeBuilder } from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const A11Y_AUDIT_ROUTES = [
  "/",
  "/de",
  "/work",
  "/de/work",
  "/work/axiom-auth",
  "/work/james-systems",
  "/work/james-systems-v2",
  "/process",
  "/notes",
  "/about",
  "/contact",
  "/privacy",
  "/imprint",
  "/?theme=dark",
  "/work?theme=dark",
  "/work/james-systems-v2?theme=dark",
  "/notes?theme=dark",
  "/contact?theme=dark",
] as const;

test.describe("WCAG 2.2 AA Automated Accessibility Gate", () => {
  for (const route of A11Y_AUDIT_ROUTES) {
    test(`Route "${route}" satisfies WCAG 2.2 AA with zero critical or serious axe violations`, async ({
      page,
    }) => {
      await page.emulateMedia({ reducedMotion: "reduce" });
      let response = await page.goto(route, { waitUntil: "load" });
      if (response?.status() === 503) {
        await page.waitForTimeout(1500);
        response = await page.goto(route, { waitUntil: "load" });
      }
      expect(response?.status(), `Expected HTTP 200 on "${route}"`).toBe(200);
      await page.waitForTimeout(700);
      const stylesheetCount = await page.evaluate(() => document.styleSheets.length);
      expect(stylesheetCount, `Expected loaded stylesheets on "${route}"`).toBeGreaterThan(0);

      const axeResults = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();

      const severeViolations = axeResults.violations.filter(
        (violation) => violation.impact === "critical" || violation.impact === "serious",
      );

      expect(
        severeViolations,
        `Severe axe violations found on "${route}":\n${JSON.stringify(severeViolations, null, 2)}`,
      ).toHaveLength(0);
    });
  }
});
