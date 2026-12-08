import { libraryGroups } from "../../src/content/nutriscan";
import { checkLanesDemo, checkSydneyDemo, checkWaterDemo } from "./demos";
import type { Page } from "@playwright/test";
import { expect, open, squash, test } from "./fixtures";

/**
 * True when the target sits right under the pinned top bar.
 * A whole chapter lands flush against the bar, so nothing of the chapter above shows between them.
 * A card inside a chapter stops a little below it.
 * Sizes are read from the page, so this holds at any scale the site is drawn at.
 */
async function gapUnderBar(page: Page, hash: string): Promise<boolean> {
  return page.evaluate((id) => {
    const bar = document.querySelector("header")?.getBoundingClientRect();
    const target = document.getElementById(id);
    if (!bar || !target) return false;
    const gap = target.getBoundingClientRect().top - bar.bottom;
    const isChapter = target.matches("main > section");
    return bar.top === 0 && (isChapter ? gap >= -3 && gap <= 0 : gap >= 8 && gap <= 32);
  }, hash.slice(1));
}


test.describe("home page", () => {
  test("loads with no console errors, no failed requests and no request to another host", async ({ page, watch }) => {
    const response = await open(page, "/");
    expect(response?.status()).toBe(200);
    await expect(page).toHaveTitle("Keval Panwala · Software Engineer");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Hand me the problem.");
    await expect(page.locator("main > section")).toHaveCount(10);
    // Walk down the whole page so everything that loads on scroll has loaded, then give late warnings
    // (Chrome reports an unused preload a few seconds after the page loads) time to arrive.
    const height = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < height; y += 800) await page.evaluate((top) => window.scrollTo({ top, behavior: "instant" }), y);
    await page.waitForLoadState("networkidle");
    await page.waitForTimeout(4500);
    expect(watch.problems).toEqual([]);
  });

  test("each of the eight hero phone apps opens, and the watch counts to 8 of 8", async ({ page }) => {
    await open(page, "/");
    const phone = page.locator("#phone");
    const watch = page.locator("#phone + div");
    const watchFace = async () => squash(await watch.locator('[aria-live="polite"]').innerText());
    const apps = ["NutriScan", "Lost Day", "Water", "Updates", "Habits", "Guards", "About", "Mail"];

    await expect(phone.getByRole("button")).toHaveCount(8);
    expect(await watchFace()).toBe("apps opened 0 / 8 Zero so far. Go on.");

    const screens = new Set<string>();
    for (const [i, name] of apps.entries()) {
      await phone.getByRole("button", { name, exact: true }).click();
      await expect(phone.getByText(`${i + 1} of 8`, { exact: true })).toBeVisible();
      await expect(phone.getByRole("button", { name: "Next app" })).toBeVisible();
      const screen = squash(await phone.innerText());
      expect(screen.length, `${name} has a screen of its own`).toBeGreaterThan(80);
      screens.add(screen);
      const line = i + 1 > 7 ? "All eight. Email me." : i + 1 > 3 ? "Past halfway. Nosy." : "Good. Keep going.";
      expect(await watchFace()).toBe(`apps opened ${i + 1} / 8 ${line}`);
      await phone.getByRole("button", { name: "Home" }).click();
      await expect(phone.getByRole("button")).toHaveCount(8);
    }
    expect(screens.size).toBe(8);
    expect(await watchFace()).toBe("apps opened 8 / 8 All eight. Email me.");

    // opening an app again does not count twice
    await phone.getByRole("button", { name: "Water", exact: true }).click();
    expect(await watchFace()).toBe("apps opened 8 / 8 All eight. Email me.");
    await phone.getByRole("button", { name: "Home" }).click();
  });

  test('"Next app" walks all eight apps in order and wraps, counting as it goes', async ({ page }) => {
    await open(page, "/");
    const phone = page.locator("#phone");
    const count = page.locator("#phone + div").locator('[aria-live="polite"]');
    await phone.getByRole("button", { name: "NutriScan", exact: true }).click();
    for (let i = 1; i <= 8; i++) {
      await expect(phone.getByText(`${i} of 8`, { exact: true })).toBeVisible();
      await expect(count).toContainText(`${i}/ 8`);
      await phone.getByRole("button", { name: "Next app" }).click();
    }
    await expect(phone.getByText("1 of 8", { exact: true })).toBeVisible();
    await expect(count).toContainText("All eight. Email me.");
  });

  test("Sydney toggle shows the two exact date lists", async ({ page }) => {
    await open(page, "/");
    await checkSydneyDemo(page.locator("#case-sydney"));
  });

  test("water demo: offline taps queue, going online sends them once, undo works both ways", async ({ page }) => {
    await open(page, "/");
    await checkWaterDemo(page.locator("#case-water"));
  });

  test("water demo: undo stops after 20 sips", async ({ page }) => {
    await open(page, "/");
    const water = page.locator("#case-water");
    const total = water.locator('[aria-live="polite"]').first();
    await water.getByRole("button", { name: "Online", exact: true }).click();
    for (let i = 0; i < 23; i++) await water.getByRole("button", { name: "+250 ml" }).click();
    await expect(total).toHaveText("5,750ml");
    for (let i = 0; i < 20; i++) await water.getByRole("button", { name: "Undo" }).click();
    await expect(total).toHaveText("750ml");
    await expect(water.getByText("Online. The undo reached the database too.")).toBeVisible();
    await water.getByRole("button", { name: "Undo" }).click();
    await expect(total).toHaveText("750ml");
    await expect(water.getByText("Nothing left to undo. Undo goes back 20 sips.")).toBeVisible();
  });

  test("lanes toggle moves nine blocks between one queue and three lanes", async ({ page }) => {
    await open(page, "/");
    await checkLanesDemo(page.locator("#case-sync"));
  });

  test("App library: each tab shows its own list", async ({ page }) => {
    await open(page, "/");
    const library = page.locator("#shipped");
    const tabs = library.getByRole("group", { name: "Choose a group of release notes" }).getByRole("button");
    await expect(tabs).toHaveCount(libraryGroups.length);
    expect(libraryGroups).toHaveLength(5);

    for (const [i, group] of libraryGroups.entries()) {
      await tabs.nth(i).click();
      await expect(tabs.nth(i)).toHaveAttribute("aria-pressed", "true");
      await expect(tabs.nth(i)).toHaveText(`${group.tab}${group.items.length}`);
      await expect(library.locator('[aria-pressed="true"]')).toHaveCount(1);
      await expect(library.getByText(`${group.items.length} release notes`, { exact: true })).toBeVisible();
      await expect(library.locator("ul:visible")).toHaveCount(1);
      const items = library.locator("ul:visible > li");
      await expect(items).toHaveCount(group.items.length);
      await expect(items.first()).toContainText(group.items[0].title);
      await expect(items.last()).toContainText(group.items.at(-1)?.title ?? "");
    }
    // every list stays in the page, hidden, so its text is there without a tap
    await expect(library.locator("ul")).toHaveCount(libraryGroups.length);
  });

  test("the permissions switch refuses: it counts attempts and never moves", async ({ page }) => {
    await open(page, "/");
    const ai = page.locator("#ai");
    const toggle = ai.getByRole("button", { name: "Try to switch on write access" });
    const log = ai.locator('[aria-live="polite"]');
    /** Where the knob sits inside the switch, in px from its left edge. Clicking scrolls the page, so the window position is no use. */
    const knobOffset = () =>
      toggle.evaluate((button) => {
        const knob = button.querySelector("span > span");
        return knob ? Math.round(knob.getBoundingClientRect().left - button.getBoundingClientRect().left) : null;
      });

    await expect(log).toHaveText("> waiting. Try the write switch above.");
    const before = await knobOffset();
    expect(before).not.toBeNull();
    const colour = await toggle.locator("> span").evaluate((el) => getComputedStyle(el).backgroundColor);

    for (let attempt = 1; attempt <= 3; attempt++) {
      await toggle.click();
      await expect(log).toHaveText(`> write refused. The switch does not move. Attempts from this page: ${attempt}`);
    }
    expect(await knobOffset()).toBe(before);
    expect(await toggle.locator("> span").evaluate((el) => getComputedStyle(el).backgroundColor)).toBe(colour);
    // the row still reads "blocked", and nothing claims to be switched on
    await expect(ai.getByText("Write to production").locator("xpath=../following-sibling::span[1]")).toHaveText("blocked");
    await expect(toggle).not.toHaveAttribute("aria-pressed");
    await expect(toggle).not.toHaveAttribute("aria-checked");

    // the keyboard is refused the same way
    await toggle.focus();
    await page.keyboard.press("Enter");
    await page.keyboard.press("Space");
    await expect(log).toHaveText("> write refused. The switch does not move. Attempts from this page: 5");
    expect(await knobOffset()).toBe(before);
  });

  test('the seven "What you can hand me" tiles scroll to sections that exist', async ({ page }) => {
    await open(page, "/");
    const tiles = page.getByRole("navigation", { name: "Seven problems, each linked to its proof" }).getByRole("link");
    await expect(tiles).toHaveCount(7);
    const targets = await tiles.evaluateAll((links) => links.map((link) => link.getAttribute("href") ?? ""));
    expect(targets).toEqual(["#shipped", "#case-chat", "#case-sydney", "#projects", "#reports", "#reports", "#reports"]);

    for (const [i, hash] of targets.entries()) {
      await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
      await tiles.nth(i).scrollIntoViewIfNeeded();
      await tiles.nth(i).click();
      await expect(page).toHaveURL(new RegExp(`${hash}$`));
      const target = page.locator(hash);
      await expect(target).toHaveCount(1);
      // the section stops just below the pinned bar, once the smooth scroll has ended
      await expect.poll(async () => gapUnderBar(page, hash), { message: `${hash} sits just under the pinned bar` }).toBe(true);
      await expect(target).toBeInViewport();
    }
  });

  test("header links jump to their chapters, and the page links to /work and /resume", async ({ page }) => {
    await open(page, "/");
    const nav = page.getByRole("navigation", { name: "Chapters" });
    for (const [name, hash] of [["NutriScan", "#nutriscan"], ["Case studies", "#cases"], ["Blog", "#blog"], ["Working with AI", "#ai"], ["About", "#about"]] as const) {
      await nav.getByRole("link", { name, exact: true }).click();
      await expect(page).toHaveURL(new RegExp(`${hash}$`));
      await expect.poll(async () => gapUnderBar(page, hash)).toBe(true);
    }
    await expect(page.getByRole("banner").getByRole("link", { name: "Email me" })).toHaveAttribute("href", "mailto:kapanwala24@gmail.com");
    await expect(page.locator('a[href^="/work/"]')).toHaveCount(7);
    await expect(page.locator('a[href="/resume"]')).toHaveCount(4);
    await expect(page.locator('footer a[href="/work"]')).toHaveCount(1);
  });
});
