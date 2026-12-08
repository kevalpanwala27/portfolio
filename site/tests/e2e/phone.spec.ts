import { DESKTOP, PHONE, expect, open, test } from "./fixtures";

/**
 * The phone layout (globals.css, "The phone layout"): below 641px the home page is shorter and its display type
 * smaller. Cards become sideways rows and the long parts sit behind "show more" buttons. Wider screens are unchanged.
 */

test.describe("the phone layout at 390px", () => {
  test.use({ viewport: PHONE });

  test("the home page is about half as long as it was", async ({ page }) => {
    await open(page, "/");
    const screens = await page.evaluate(() => document.documentElement.scrollHeight / window.innerHeight);
    // it was 55 screens before the phone layout
    expect(screens).toBeLessThan(31);
  });

  test("headings are sized for a phone", async ({ page }) => {
    await open(page, "/");
    const sizes = await page.evaluate(() => [...document.querySelectorAll("h1, h2, h3")].map((el) => parseFloat(getComputedStyle(el).fontSize)));
    expect(sizes.length).toBeGreaterThan(20);
    expect(Math.max(...sizes)).toBeLessThanOrEqual(42);
    // body copy keeps its size
    expect(await page.locator(".kv-hero-copy p").first().evaluate((el) => parseFloat(getComputedStyle(el).fontSize))).toBeGreaterThanOrEqual(16);
  });

  test("a case study opens and closes from its button", async ({ page }) => {
    await open(page, "/");
    const crash = page.locator("#case-crash");
    const fix = crash.getByText("Summarise the readings per day", { exact: false });
    const button = crash.locator("> .kv-fold-btn");
    await expect(fix).toBeHidden();
    await expect(button).toHaveAttribute("aria-expanded", "false");
    await expect(button).toHaveText("What happened and the fix");
    // the number, the title and the link to the full story show without opening anything
    await expect(crash.getByRole("heading", { level: 3 })).toBeVisible();
    await expect(crash.getByRole("link", { name: /Read the full story/ })).toBeVisible();
    await button.click();
    await expect(fix).toBeVisible();
    await expect(button).toHaveAttribute("aria-expanded", "true");
    await expect(button).toHaveText("Hide the details");
    await button.click();
    await expect(fix).toBeHidden();
  });

  test("every case study, the version history, the app library and the skills have a working button", async ({ page }) => {
    await open(page, "/");
    const buttons = page.locator(".kv-fold-btn");
    expect(await buttons.count()).toBe(11);
    for (let i = 0; i < 11; i++) {
      const button = buttons.nth(i);
      const fold = button.locator("xpath=..");
      const hidden = await fold.locator(".kv-extra").evaluateAll((els) => els.filter((el) => el.getClientRects().length === 0 && getComputedStyle(el).display === "none").length);
      expect(hidden, `button ${i} hides something`).toBeGreaterThan(0);
      await button.click();
      // nothing in the fold is display:none once open, except the app library's unselected tabs, which are not "extra"
      expect(await fold.locator(".kv-extra").evaluateAll((els) => els.filter((el) => getComputedStyle(el).display === "none").length), `button ${i} opens`).toBe(0);
    }
  });

  test("the version history lists the newest first and opens to all of it", async ({ page }) => {
    await open(page, "/");
    const items = page.locator("#path .kv-path-list > li");
    const total = await items.count();
    expect(total).toBeGreaterThan(8);
    const shown = async () => items.evaluateAll((els) => els.filter((el) => el.getClientRects().length > 0).sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top).map((el) => el.textContent ?? ""));
    const first = await shown();
    expect(first).toHaveLength(4);
    expect(first[0]).toContain("NutriScan");
    await page.locator("#path .kv-fold-btn").click();
    expect(await shown()).toHaveLength(total);
  });

  test("an app library tab with five notes or fewer has no button", async ({ page }) => {
    await open(page, "/");
    const library = page.locator("#shipped");
    await expect(library.locator(".kv-fold-btn")).toHaveCount(1);
    await library.getByRole("button", { name: /Native/ }).click();
    await expect(library.locator(".kv-fold-btn")).toHaveCount(0);
  });

  test("card rows scroll sideways, can be reached from the keyboard, and never widen the page", async ({ page }) => {
    await open(page, "/");
    const rows = page.locator(".kv-swipe");
    const count = await rows.count();
    expect(count).toBe(13);
    for (let i = 0; i < count; i++) {
      const row = rows.nth(i);
      const size = await row.evaluate((el) => ({ scroll: el.scrollWidth, client: el.clientWidth, left: el.getBoundingClientRect().left, right: el.getBoundingClientRect().right }));
      expect(size.scroll, `row ${i} scrolls`).toBeGreaterThan(size.client);
      expect(size.left).toBeGreaterThanOrEqual(0);
      expect(size.right).toBeLessThanOrEqual(PHONE.width);
      await expect(row).toHaveAttribute("tabindex", "0");
      // the second card peeks in, so the row reads as a row
      const second = await row.evaluate((el) => {
        const cards = [...el.querySelectorAll<HTMLElement>(":scope > *, :scope.kv-swipe-rows > * > *")].filter((card) => card.getClientRects().length > 0 && !card.parentElement?.matches(".kv-swipe") === el.matches(".kv-swipe-rows"));
        return cards[1]?.getBoundingClientRect().left ?? 9999;
      });
      expect(second, `row ${i} shows the edge of its second card`).toBeLessThan(PHONE.width);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(PHONE.width);
  });

  test("every link inside the page lands on something that is drawn", async ({ page }) => {
    await open(page, "/");
    const dead = await page.evaluate(() =>
      [...new Set([...document.querySelectorAll('a[href^="#"], a[href^="/#"]')].map((a) => (a.getAttribute("href") ?? "").replace(/^\//, "")))]
        .filter((href) => href.length > 1)
        .filter((href) => (document.getElementById(href.slice(1))?.getClientRects().length ?? 0) === 0),
    );
    expect(dead).toEqual([]);
  });

  test("a link to a card in a sideways row brings that card into view", async ({ page }) => {
    await open(page, "/#case-cancel");
    const box = await page.locator("#case-cancel").boundingBox();
    expect(box?.x ?? -1).toBeGreaterThanOrEqual(0);
    expect((box?.x ?? 0) + (box?.width ?? 9999)).toBeLessThanOrEqual(PHONE.width + 1);
  });

  test("the top bar and the chapter links stay on screen while scrolling", async ({ page }) => {
    await open(page, "/");
    await page.evaluate(() => window.scrollTo({ top: 4000, behavior: "instant" }));
    const bar = await page.locator(".kv-topbar").boundingBox();
    const links = await page.locator(".kv-chapters-row").boundingBox();
    expect(bar?.y).toBe(0);
    expect(links?.y).toBe(52);
    expect((links?.y ?? 0) + (links?.height ?? 999)).toBeLessThanOrEqual(100);
    await expect(page.locator(".kv-chapters-row").getByRole("link", { name: "Case studies" })).toBeVisible();
  });

  test("the five chapter links fit the screen, and the links under the email button share one line", async ({ page }) => {
    await open(page, "/");
    // every chapter link is on screen without a sideways swipe: the last one ends before the screen does
    const row = page.locator(".kv-chapters-row");
    await expect(row.getByRole("link")).toHaveCount(5);
    expect(await row.evaluate((el) => el.scrollWidth - el.clientWidth)).toBeLessThanOrEqual(0);
    const about = await row.getByRole("link", { name: "About" }).boundingBox();
    expect((about?.x ?? 999) + (about?.width ?? 999)).toBeLessThanOrEqual(PHONE.width - 16);
    // "X" is not left alone on a second line
    const tops = await page.locator(".kv-contact-links a").evaluateAll((links) => links.map((a) => Math.round(a.getBoundingClientRect().top)));
    expect(tops).toHaveLength(4);
    expect(new Set(tops).size).toBe(1);
  });
});

test.describe("the phone layout without scripts", () => {
  test.use({ viewport: PHONE, javaScriptEnabled: false });

  test("nothing is folded away, because no button could open it", async ({ page, watch }) => {
    await page.goto("/");
    await expect(page.locator("#case-crash").getByText("Summarise the readings per day", { exact: false })).toBeVisible();
    expect(await page.locator(".kv-fold-btn").evaluateAll((els) => els.filter((el) => el.getClientRects().length > 0).length)).toBe(0);
    expect(await page.locator(".kv-extra").evaluateAll((els) => els.filter((el) => getComputedStyle(el).display === "none").length)).toBe(0);
    // with scripts off the browser reports each script file as a blocked request: that is this test's own doing
    const others = watch.problems.filter((problem) => !/\.js \(csp\)$/.test(problem));
    watch.problems.splice(0, watch.problems.length, ...others);
  });
});

for (const [name, viewport] of [["a tablet (820px)", { width: 820, height: 1180 }], ["a laptop (1440px)", DESKTOP]] as const) {
  test.describe(`the phone layout does not apply on ${name}`, () => {
    test.use({ viewport });

    test("no buttons, nothing hidden, no sideways rows, full-size type", async ({ page }) => {
      await open(page, "/");
      expect(await page.locator(".kv-fold-btn").evaluateAll((els) => els.filter((el) => el.getClientRects().length > 0).length)).toBe(0);
      expect(await page.locator(".kv-extra").evaluateAll((els) => els.filter((el) => getComputedStyle(el).display === "none").length)).toBe(0);
      expect(await page.locator(".kv-phone-hide").evaluateAll((els) => els.filter((el) => getComputedStyle(el).display === "none").length)).toBe(0);
      expect(await page.locator(".kv-phone-only").evaluateAll((els) => els.filter((el) => getComputedStyle(el).display !== "none").length)).toBe(0);
      expect(await page.locator(".kv-swipe[tabindex]").count()).toBe(0);
      expect(await page.locator(".kv-swipe").evaluateAll((els) => els.filter((el) => getComputedStyle(el).overflowX !== "visible").length)).toBe(0);
      expect(await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue("--kv-k").trim())).toBe("1");
    });
  });
}
