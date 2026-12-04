import type { Page } from "@playwright/test";
import { PAGE_ROUTES, expect, open, test } from "./fixtures";

/** Everything that moves on the page right now. */
function motion(page: Page) {
  return page.evaluate(() => {
    const animated: string[] = [];
    const transitions: string[] = [];
    const smooth: string[] = [];
    for (const el of document.querySelectorAll<HTMLElement>("*")) {
      for (const pseudo of [null, "::before", "::after"]) {
        const style = getComputedStyle(el, pseudo);
        const name = `${el.tagName.toLowerCase()}${el.id ? `#${el.id}` : ""}${pseudo ?? ""}`;
        if (style.animationName !== "none") animated.push(`${name} ${style.animationName}`);
        if (style.transitionDuration.split(",").some((value) => parseFloat(value) > 0)) transitions.push(name);
        if (!pseudo && style.scrollBehavior !== "auto") smooth.push(name);
      }
    }
    return { running: document.getAnimations().length, animated, transitions, smooth };
  });
}

test.describe("with prefers-reduced-motion: reduce", () => {
  test.use({ reducedMotion: "reduce" });

  for (const route of PAGE_ROUTES) {
    test(`${route} has no animation, no transition and no smooth scrolling`, async ({ page }) => {
      await open(page, route);
      expect(await page.evaluate(() => matchMedia("(prefers-reduced-motion: reduce)").matches)).toBe(true);
      expect(await motion(page)).toEqual({ running: 0, animated: [], transitions: [], smooth: [] });
    });
  }

  test("/ stays still while the demos are used", async ({ page }) => {
    await open(page, "/");
    await page.locator("#phone").getByRole("button").first().click();
    await page.locator("#phone").getByRole("button", { name: "Next app" }).click();
    await page.locator("#case-sydney").getByRole("button", { name: "My fix: one calendar day" }).click();
    await page.locator("#case-water").getByRole("button", { name: "+250 ml" }).click();
    await page.locator("#case-sync").getByRole("button", { name: "New: three lanes" }).click();
    await page.locator("#shipped").getByRole("button").nth(1).click();
    await page.locator("#ai").getByRole("button").first().click();
    expect(await motion(page)).toEqual({ running: 0, animated: [], transitions: [], smooth: [] });
  });

  test("/ an in-page link jumps straight to its section", async ({ page }) => {
    await open(page, "/");
    // Read the position in the same task as the click: a smooth scroll would still be near the top.
    const gap = await page.evaluate(() => {
      document.querySelector<HTMLAnchorElement>('nav[aria-label="Chapters"] a[href="#about"]')?.click();
      const bar = document.querySelector("header")?.getBoundingClientRect().bottom ?? 0;
      return (document.getElementById("about")?.getBoundingClientRect().top ?? -1) - bar;
    });
    // the chapter lands flush under the pinned bar
    expect(gap).toBeGreaterThanOrEqual(-3);
    expect(gap).toBeLessThanOrEqual(0);
    expect(await page.evaluate(() => window.scrollY)).toBeGreaterThan(5000);
  });

  test("/ the hero phone resets to the top of each app without a smooth scroll", async ({ page }) => {
    await open(page, "/");
    const phone = page.locator("#phone");
    await phone.getByRole("button", { name: "NutriScan", exact: true }).click();
    const screen = phone.locator("> div > div");
    await screen.evaluate((el) => el.scrollTo({ top: 400, behavior: "instant" }));
    await phone.getByRole("button", { name: "Next app" }).click();
    await expect(phone.getByText("2 of 8", { exact: true })).toBeVisible();
    expect(await screen.evaluate((el) => el.scrollTop)).toBe(0);
  });
});

test.describe("without the setting (the check above is not vacuous)", () => {
  test.use({ reducedMotion: "no-preference" });

  test("/ runs its pulse animations and scrolls smoothly", async ({ page }) => {
    await open(page, "/");
    const result = await motion(page);
    expect(result.running).toBeGreaterThan(0);
    expect(result.animated.some((item) => item.includes("kvpulse"))).toBe(true);
    expect(result.animated.some((item) => item.includes("kvring"))).toBe(true);
    expect(result.smooth).toEqual(["html"]);
  });
});
