import AxeBuilder from "@axe-core/playwright";
import { paletteNames, palettes } from "../../src/lib/palettes";
import { expect, open, still, test } from "./fixtures";

// The base colour is picked at random on each visit. These tests let the site choose.
test.use({ colour: null });

const rgb = (hex: string) => `rgb(${[1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(", ")})`;
/** A plain link, so the browser loads a whole new document. */
const follow = (page: import("@playwright/test").Page, to: string) =>
  page.evaluate((href) => {
    const link = document.createElement("a");
    link.href = href;
    document.body.appendChild(link);
    link.click();
  }, to);
const shown = (page: import("@playwright/test").Page) => page.evaluate(() => document.documentElement.getAttribute("data-kv-colour"));

test("there are ten colours and the first is the default", () => {
  expect(paletteNames).toHaveLength(10);
  expect(new Set(paletteNames).size).toBe(10);
  expect(new Set(palettes.map((palette) => palette.vars.primary)).size).toBe(10);
  expect(paletteNames[0]).toBe("indigo");
});

test("a fresh visit gets one of the ten colours, and a reload never repeats the last one", async ({ page }) => {
  await open(page, "/");
  const seen: string[] = [];
  for (let i = 0; i < 12; i++) {
    const name = await shown(page);
    expect(paletteNames).toContain(name);
    if (seen.length > 0) expect(name).not.toBe(seen[seen.length - 1]);
    seen.push(name as string);
    await page.reload({ waitUntil: "domcontentloaded" });
  }
  // Twelve loads that never repeat a neighbour show at least two colours; in practice many more.
  expect(new Set(seen).size).toBeGreaterThan(2);
});

test("the colour stays while moving between pages, and going back", async ({ page }) => {
  await open(page, "/");
  const name = await shown(page);
  await follow(page, "/work");
  await page.waitForURL("**/work");
  await page.waitForLoadState("domcontentloaded");
  expect(await shown(page)).toBe(name);
  await follow(page, "/resume");
  await page.waitForURL("**/resume");
  await page.waitForLoadState("domcontentloaded");
  expect(await shown(page)).toBe(name);
  await page.goBack({ waitUntil: "domcontentloaded" });
  expect(await shown(page)).toBe(name);
});

test("the colour is on the page before anything is drawn", async ({ page }) => {
  // Record the attribute at the moment <body> first exists, which is before anything can be painted.
  await page.addInitScript(() => {
    new MutationObserver((_, observer) => {
      if (!document.body) return;
      (window as unknown as { kvAtBody: string | null }).kvAtBody = document.documentElement.getAttribute("data-kv-colour");
      observer.disconnect();
    }).observe(document, { childList: true, subtree: true });
  });
  await page.goto("/");
  const atBody = await page.evaluate(() => (window as unknown as { kvAtBody: string | null }).kvAtBody);
  expect(paletteNames).toContain(atBody);
  expect(await shown(page)).toBe(atBody);
});

for (const palette of palettes) {
  test(`${palette.name}: ?colour shows it, the page uses it, and text contrast passes`, async ({ page }) => {
    await open(page, `/?colour=${palette.name}`);
    expect(await shown(page)).toBe(palette.name);
    const seen = await page.evaluate(() => ({
      header: getComputedStyle(document.querySelector("header") as HTMLElement).backgroundColor,
      hero: getComputedStyle(document.querySelector("main > section") as HTMLElement).backgroundColor,
      path: getComputedStyle(document.querySelector("#path") as HTMLElement).color,
      icon: getComputedStyle(document.querySelector("#about svg") as SVGElement).stroke,
      theme: document.querySelector('meta[name="theme-color"]')?.getAttribute("content"),
    }));
    expect(seen.header).toBe(rgb(palette.vars.primary));
    expect(seen.hero).toBe(rgb(palette.vars.primary));
    expect(seen.path).toBe(rgb(palette.vars.ink));
    expect(seen.icon).toBe(rgb(palette.vars.ink));
    expect(seen.theme).toBe(palette.vars.primary);
    // held still, so no block is read halfway through a fade (see `still`)
    const results = await still(page, () => new AxeBuilder({ page }).withRules(["color-contrast"]).analyze());
    expect(results.violations.flatMap((v) => v.nodes.map((node) => `${node.target.join(" ")}: ${node.failureSummary}`))).toEqual([]);
    expect(results.passes.find((rule) => rule.id === "color-contrast")?.nodes.length ?? 0).toBeGreaterThan(100);
  });
}
