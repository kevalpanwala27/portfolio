import AxeBuilder from "@axe-core/playwright";
import type { Page, TestInfo } from "@playwright/test";
import { palettes } from "../../src/lib/palettes";
import { ALL_ROUTES, CASE_ROUTES, DESKTOP, PHONE, POST_ROUTES, expect, open, still, test } from "./fixtures";

/**
 * Runs axe with every rule switched on (WCAG A and AA plus axe's best practices) and fails on any violation,
 * whatever its impact. The site has none, so anything axe reports is new.
 * Checks that axe could not decide ("incomplete") are attached to the test as annotations for a person to look at.
 * The page is held still for the scan (see `still`): a block caught halfway through a fade is not what is judged.
 */
async function scan(page: Page, testInfo: TestInfo, include?: string) {
  let builder = new AxeBuilder({ page });
  if (include) builder = builder.include(include);
  const results = await still(page, () => builder.analyze());
  const describe = (v: (typeof results.violations)[number]) => `${v.impact} ${v.id}: ${v.help} [${v.nodes.map((n) => `${n.target.join(" ")} :: ${n.failureSummary?.replace(/\s+/g, " ").slice(0, 260)}`).join(" | ")}]`;
  for (const v of results.incomplete) testInfo.annotations.push({ type: "axe could not decide", description: `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(" | ")}` });
  expect(results.violations.filter((v) => v.impact === "serious" || v.impact === "critical").map(describe), "serious or critical axe violations").toEqual([]);
  expect(results.violations.map(describe), "moderate or minor axe violations").toEqual([]);
  // the scan really ran: a page of this site passes dozens of rules
  expect(results.passes.length).toBeGreaterThan(include ? 5 : 20);
}

for (const [name, viewport] of [["desktop", DESKTOP], ["phone", PHONE]] as const) {
  test.describe(`axe at ${name} width (${viewport.width}px)`, () => {
    test.use({ viewport });

    for (const route of ALL_ROUTES) {
      test(`${route} has no violation`, async ({ page }, testInfo) => {
        await open(page, route);
        await scan(page, testInfo);
      });
    }

    test("home: every hero phone app screen", async ({ page }, testInfo) => {
      await open(page, "/");
      const phone = page.locator("#phone");
      await phone.getByRole("button").first().click();
      for (let i = 1; i <= 8; i++) {
        await expect(phone).toContainText(`${i} of 8`);
        await scan(page, testInfo, "#phone");
        await phone.getByRole("button", { name: "Next app" }).click();
      }
    });

    test("axe itself is working: it reports a nameless button and unreadable text when they are put on the page", async ({ page }) => {
      await open(page, "/work");
      await page.evaluate(() => {
        const text = document.createElement("p");
        text.textContent = "text that is too faint to read";
        text.style.cssText = "color:#8F86E8;background:#3A2BD9;font-size:14px";
        const button = document.createElement("button");
        document.querySelector("main")?.prepend(text, button);
      });
      const results = await still(page, () => new AxeBuilder({ page }).analyze());
      expect(results.violations.map((v) => `${v.impact} ${v.id}`).sort()).toEqual(["critical button-name", "serious color-contrast"]);
    });

    test("home: the demos in their second state", async ({ page }, testInfo) => {
      await open(page, "/");
      // on a phone the three demos sit behind "Try the demo"
      for (const id of ["#case-sydney", "#case-water", "#case-sync"]) {
        const more = page.locator(`${id} > .kv-fold-btn`);
        if (await more.isVisible()) await more.click();
      }
      await page.locator("#case-sydney").getByRole("button", { name: "My fix: one calendar day" }).click();
      const water = page.locator("#case-water");
      await water.getByRole("button", { name: "+250 ml" }).click();
      await water.getByRole("button", { name: "Online", exact: true }).click();
      await page.locator("#case-sync").getByRole("button", { name: "New: three lanes" }).click();
      await page.locator("#ai").getByRole("button", { name: "Try to switch on write access" }).click();
      for (const id of ["#case-sydney", "#case-water", "#case-sync", "#ai"]) await scan(page, testInfo, id);
      const tabs = page.locator("#shipped").getByRole("button");
      for (let i = 1; i < (await tabs.count()); i++) {
        await tabs.nth(i).click();
        await scan(page, testInfo, "#shipped");
      }
    });
  });
}

// The base colour changes from visit to visit, so the same scan runs in the lightest, the darkest and a middle one,
// on one page of every kind. (colours.spec.ts checks text contrast on the home page in all ten.)
const brightness = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).reduce((sum, channel, i) => sum + channel * [0.2126, 0.7152, 0.0722][i], 0);
const byBrightness = [...palettes].sort((a, b) => brightness(a.vars.primary) - brightness(b.vars.primary));
const threeColours = [byBrightness[byBrightness.length - 1], byBrightness[Math.floor(byBrightness.length / 2)], byBrightness[0]];

for (const palette of threeColours) {
  test.describe(`axe in ${palette.name}`, () => {
    test.use({ colour: palette.name });

    for (const route of ["/", "/work", CASE_ROUTES[0], "/blog", POST_ROUTES[0], "/resume", "/nope"]) {
      test(`${route} has no violation`, async ({ page }, testInfo) => {
        await open(page, route);
        expect(await page.evaluate(() => document.documentElement.getAttribute("data-kv-colour"))).toBe(palette.name);
        await scan(page, testInfo);
      });
    }
  });
}
