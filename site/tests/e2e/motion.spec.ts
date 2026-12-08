import AxeBuilder from "@axe-core/playwright";
import type { Locator, Page } from "@playwright/test";
import { CASE_ROUTES, DESKTOP, PAGE_ROUTES, PHONE, POST_ROUTES, expect, open, test } from "./fixtures";

const STILL = { running: 0, animated: [], transitions: [], smooth: [] };
/** Opacity and transform of an element that is where it belongs and fully drawn. */
const IN_PLACE = ["1", "none"];
const drawn = (locator: Locator) => locator.evaluate((el) => [getComputedStyle(el).opacity, getComputedStyle(el).transform]);
const transformOf = (locator: Locator) => locator.evaluate((el) => getComputedStyle(el).transform);

/**
 * Waits until every animation and transition that has an end has reached it. The pulsing dots never end, and the
 * two scroll-driven effects have no clock at all, so neither is waited for.
 */
const settled = (page: Page) =>
  page.waitForFunction(() =>
    document.getAnimations().every((a) => !(a.timeline instanceof DocumentTimeline) || !Number.isFinite(Number(a.effect?.getComputedTiming().endTime)) || a.playState === "finished"),
  );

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
      expect(await motion(page)).toEqual(STILL);
    });
  }

  test("/ stays still while the demos are used", async ({ page }) => {
    await open(page, "/");
    await page.locator("#phone").getByRole("button").first().click();
    await page.locator("#phone").getByRole("button", { name: "Next app" }).click();
    await page.locator("#phone").getByRole("button", { name: "Home" }).click();
    await page.locator("#case-sydney").getByRole("button", { name: "My fix: one calendar day" }).click();
    await page.locator("#case-water").getByRole("button", { name: "+250 ml" }).click();
    await page.locator("#case-sync").getByRole("button", { name: "New: three lanes" }).click();
    await page.locator("#shipped").getByRole("button").nth(1).click();
    await page.locator("#ai").getByRole("button").first().click();
    expect(await motion(page)).toEqual(STILL);
    // the copy button, the header mid-page with a chapter marked, and the footer
    await page.locator("#contact").getByRole("button").click();
    await expect(page.locator("#contact").getByRole("button")).not.toHaveText("Copy address");
    expect(await motion(page)).toEqual(STILL);
    await page.evaluate(() => window.scrollTo({ top: (document.getElementById("cases") as HTMLElement).offsetTop + 300, behavior: "instant" }));
    await expect(page.locator('.kv-topbar a[aria-current="location"]')).toHaveText("Case studies");
    expect(await motion(page)).toEqual(STILL);
    await page.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "instant" }));
    await expect(page.getByRole("contentinfo")).toBeInViewport();
    expect(await motion(page)).toEqual(STILL);
  });

  test("a case page that is moved to from another stays still, and draws no reading bar", async ({ page }) => {
    await open(page, CASE_ROUTES[0]);
    await page.getByRole("link", { name: /^Next case/ }).first().click();
    await page.waitForURL((url) => url.pathname === CASE_ROUTES[1]);
    // Next keeps the page that was left in the document, hidden, so that going back is instant: look at the one shown
    await expect(page.locator("h1:visible")).toHaveCount(1);
    expect(await motion(page)).toEqual(STILL);
    await expect(page.locator(".kv-read:visible")).toHaveCount(0);
    await page.locator("main:visible").getByRole("button").first().click();
    expect(await motion(page)).toEqual(STILL);
  });

  test("/ on a phone, a part that is opened from behind its button stays still", async ({ page }) => {
    await page.setViewportSize(PHONE);
    await open(page, "/");
    const more = page.locator("#path .kv-fold > .kv-fold-btn");
    await more.click();
    await expect(more).toHaveAttribute("aria-expanded", "true");
    expect(await motion(page)).toEqual(STILL);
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

// The six effects of globals.css ("Motion"), each checked for the one thing that must never go wrong with it:
// content that stays faded, shifted or hidden once the movement is over.
test.describe("with motion on", () => {
  test.use({ reducedMotion: "no-preference" });

  for (const [name, viewport] of [["desktop", DESKTOP], ["tablet", { width: 768, height: 1024 }], ["phone", PHONE]] as const) {
    test(`/ at ${name} width: every chapter block is fully there once it is inside the window`, async ({ page }) => {
      await page.setViewportSize(viewport);
      await open(page, "/");
      const result = await page.evaluate(async () => {
        const frame = () => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
        const zoom = Number(getComputedStyle(document.body).zoom) || 1;
        const band = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--kv-rise-band")) * zoom;
        const blocks = [...document.querySelectorAll<HTMLElement>(".kv-chapter > *")].filter((el) => el.getClientRects().length > 0);
        const state = (el: HTMLElement) => `${getComputedStyle(el).opacity} ${getComputedStyle(el).transform}`;
        const name = (el: HTMLElement, i: number) => `block ${i} of #${el.closest("section")?.id}`;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const wrong: string[] = [];

        // 1. Before any scrolling, a block further down the page is not waiting there transparent.
        blocks.forEach((el, i) => {
          if (el.getBoundingClientRect().top >= window.innerHeight && state(el) !== "1 none") wrong.push(`${name(el, i)} is ${state(el)} while still below the window`);
        });

        // 2. Each block, brought just past the band it fades in over, is opaque and in place.
        let checked = 0;
        for (const [i, el] of blocks.entries()) {
          const top = el.getBoundingClientRect().top + window.scrollY;
          window.scrollTo({ top: Math.min(max, Math.max(0, top - window.innerHeight + band + 24)), behavior: "instant" });
          await frame();
          const inside = window.innerHeight - el.getBoundingClientRect().top;
          if (inside < band + 8) continue; // the page ends before this block can come further in: see 4
          checked++;
          if (state(el) !== "1 none") wrong.push(`${name(el, i)} is ${state(el)} when ${Math.round(inside)}px inside the window`);
        }

        // 3. The check above is not vacuous: partway into the band, a block really is mid-fade.
        const sample = document.querySelector<HTMLElement>("#path .kv-chapter > *") as HTMLElement;
        window.scrollTo({ top: sample.getBoundingClientRect().top + window.scrollY - window.innerHeight + band / 6, behavior: "instant" });
        await frame();
        const midway = Number(getComputedStyle(sample).opacity);

        // 4. At the very end of the page nothing is left partway.
        window.scrollTo({ top: max, behavior: "instant" });
        await frame();
        blocks.forEach((el, i) => {
          if (state(el) !== "1 none") wrong.push(`${name(el, i)} is ${state(el)} at the end of the page`);
        });
        return { wrong, checked, blocks: blocks.length, midway, supported: CSS.supports("animation-timeline: view()") };
      });
      expect(result.wrong).toEqual([]);
      expect(result.blocks).toBeGreaterThan(25);
      expect(result.checked).toBeGreaterThan(result.blocks - 4);
      if (result.supported) {
        expect(result.midway).toBeGreaterThan(0);
        expect(result.midway).toBeLessThan(1);
      }
    });
  }

  test("/ an app on the hero phone grows out of the icon that was tapped, and focus moves as it always did", async ({ page }) => {
    await open(page, "/");
    const phone = page.locator("#phone");
    const screen = phone.locator("> div > div");
    // nothing plays when the page loads
    expect(await screen.locator("> div").evaluate((el) => [el.className, getComputedStyle(el).animationName])).toEqual(["", "none"]);

    const icon = phone.getByRole("button", { name: "Water", exact: true });
    const tile = (await icon.locator("> :first-child").boundingBox()) as { x: number; y: number; width: number; height: number };
    await icon.click();
    const app = screen.locator("> .kv-app-open");
    expect(await app.evaluate((el) => getComputedStyle(el).animationName)).toBe("kv-app-open");
    await expect(phone.getByRole("button", { name: "Home" })).toBeFocused();
    await settled(page);
    expect(await drawn(app)).toEqual(IN_PLACE);
    // where the growth started from, as a point on the page
    const origin = await app.evaluate((el: HTMLElement) => {
      const box = el.getBoundingClientRect();
      const [x, y] = getComputedStyle(el).transformOrigin.split(" ").map(parseFloat);
      const scale = box.width / el.offsetWidth;
      return { x: box.left + x * scale, y: box.top + y * scale };
    });
    expect(Math.abs(origin.x - (tile.x + tile.width / 2))).toBeLessThan(2);
    expect(Math.abs(origin.y - (tile.y + tile.height / 2))).toBeLessThan(2);

    // the next app replaces this one in place: the opening is not played again
    await phone.getByRole("button", { name: "Next app" }).click();
    await expect(phone.getByText("4 of 8", { exact: true })).toBeVisible();
    expect(await app.evaluate((el) => el.getAnimations().length)).toBe(0);

    // going home, the home screen settles in and focus returns to the icon of the app that was open
    await phone.getByRole("button", { name: "Home" }).click();
    await expect(phone.getByRole("button", { name: "Updates", exact: true })).toBeFocused();
    const home = screen.locator("> div");
    expect(await home.evaluate((el) => getComputedStyle(el).animationName)).toBe("kv-home-in");
    await settled(page);
    expect(await drawn(home)).toEqual(IN_PLACE);
    // neither movement gave the screen a sideways scroll
    expect(await screen.evaluate((el) => el.scrollWidth - el.clientWidth)).toBe(0);
  });

  test("/ a control gives under a press, a card that is a link lifts under the pointer, and a link's arrow moves", async ({ page }) => {
    await open(page, "/");
    expect(await page.evaluate(() => matchMedia("(hover: hover)").matches)).toBe(true);

    const tab = page.locator("#shipped").getByRole("button").nth(1);
    await tab.hover();
    await page.mouse.down();
    await expect.poll(() => transformOf(tab)).toBe("matrix(0.97, 0, 0, 0.97, 0, 0)");
    await page.mouse.up();
    await expect.poll(() => transformOf(tab)).toBe("none");

    const card = page.getByRole("navigation", { name: "Seven problems, each linked to its proof" }).getByRole("link").nth(1);
    await card.hover();
    await expect.poll(() => card.evaluate((el) => `${getComputedStyle(el).transform} ${getComputedStyle(el, "::after").opacity}`)).toBe("matrix(1, 0, 0, 1, 0, -2) 1");
    await page.mouse.move(2, 2);
    await expect.poll(() => card.evaluate((el) => `${getComputedStyle(el).transform} ${getComputedStyle(el, "::after").opacity}`)).toBe("none 0");

    const story = page.locator("#case-sydney").getByRole("link", { name: /Read the full story/ });
    await story.hover();
    await expect.poll(() => transformOf(story.locator("svg"))).toBe("matrix(1, 0, 0, 1, 3, 0)");
    await page.mouse.down();
    await expect.poll(() => transformOf(story)).toBe("matrix(0.97, 0, 0, 0.97, 0, 0)");
    // let go of it somewhere else, so the link is not followed
    await page.mouse.move(2, 2);
    await page.mouse.up();
    await expect(page).toHaveURL(/\/$/);
  });

  test.describe("on a touch screen", () => {
    test.use({ viewport: PHONE, hasTouch: true, isMobile: true });

    test("/ nothing lifts, and a control still gives under a finger", async ({ page }) => {
      await open(page, "/");
      expect(await page.evaluate(() => matchMedia("(hover: hover)").matches)).toBe(false);
      const card = page.getByRole("navigation", { name: "Seven problems, each linked to its proof" }).getByRole("link").first();
      expect(await card.evaluate((el) => getComputedStyle(el, "::after").content)).toBe("none");

      // a finger held on a tab for a little under half a second: long enough to see, too short to be a long press
      const tab = page.locator("#shipped").getByRole("button").nth(1);
      await tab.scrollIntoViewIfNeeded();
      const box = (await tab.boundingBox()) as { x: number; y: number; width: number; height: number };
      const client = await page.context().newCDPSession(page);
      const finger = client.send("Input.synthesizeTapGesture", { x: Math.round(box.x + box.width / 2), y: Math.round(box.y + box.height / 2), duration: 400, tapCount: 1, gestureSourceType: "touch" });
      await expect.poll(() => transformOf(tab), { intervals: [20], timeout: 5000 }).toMatch(/^matrix\(0\.9/);
      await finger;
      await expect(tab).toHaveAttribute("aria-pressed", "true");
      await expect.poll(() => transformOf(tab)).toBe("none");
    });
  });

  test("a sub-page arrives over a short slide and ends exactly in place; the home page and the 404 do not move", async ({ page }) => {
    for (const route of ["/work", CASE_ROUTES[0], "/blog", POST_ROUTES[0], "/resume"]) {
      await page.goto(route);
      const main = page.locator("main");
      expect(await main.evaluate((el) => getComputedStyle(el).animationName), route).toBe("kv-page-in");
      await settled(page);
      expect(await drawn(main), route).toEqual(IN_PLACE);
    }
    for (const route of ["/", "/nope"]) {
      await page.goto(route);
      expect(await page.locator("main").evaluate((el) => getComputedStyle(el).animationName), route).toBe("none");
    }
  });

  test("a case page plays its arrival again when it is reached from another case", async ({ page }) => {
    await open(page, CASE_ROUTES[0]);
    await settled(page);
    await page.getByRole("link", { name: /^Next case/ }).first().click();
    await page.waitForURL((url) => url.pathname === CASE_ROUTES[1]);
    // Next keeps the page that was left in the document, hidden: look at the one that is shown
    const main = page.locator("main:visible");
    await expect(main).toHaveCount(1);
    expect(await main.evaluate((el) => getComputedStyle(el).animationName)).toBe("kv-page-in");
    await settled(page);
    expect(await drawn(main)).toEqual(IN_PLACE);
    await expect(page.locator("h1:visible")).toBeInViewport();
  });

  for (const route of [CASE_ROUTES[0], POST_ROUTES[0]]) {
    test(`${route} has a reading bar under the pinned bar that follows the scroll position`, async ({ page }) => {
      await open(page, route);
      const bar = page.locator("header .kv-read");
      await expect(bar).toHaveCount(1);
      await expect(bar).toHaveAttribute("aria-hidden", "true");
      test.skip(!(await page.evaluate(() => CSS.supports("animation-timeline: scroll()"))), "this browser cannot tie an animation to the scroll position, so the bar is not drawn");
      const at = (part: number) =>
        page.evaluate(async (share) => {
          window.scrollTo({ top: (document.documentElement.scrollHeight - window.innerHeight) * share, behavior: "instant" });
          await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
          const bar = (document.querySelector("header .kv-read") as HTMLElement).getBoundingClientRect();
          const header = (document.querySelector("header") as HTMLElement).getBoundingClientRect();
          return { share: bar.width / document.documentElement.clientWidth, under: Math.abs(bar.top - header.bottom), height: bar.height };
        }, part);
      const start = await at(0);
      expect(start.share).toBeLessThan(0.005);
      const half = await at(0.5);
      expect(half.share).toBeGreaterThan(0.49);
      expect(half.share).toBeLessThan(0.51);
      expect(half.under).toBeLessThan(1);
      expect(half.height).toBeGreaterThan(1.5);
      expect((await at(1)).share).toBeGreaterThan(0.995);
    });
  }

  test("the pages that are not for reading top to bottom have no reading bar", async ({ page }) => {
    for (const route of ["/", "/work", "/blog", "/resume"]) {
      await page.goto(route);
      await expect(page.locator(".kv-read"), route).toHaveCount(0);
    }
  });

  test("with motion on and everything at rest, the home page, a case and a post pass axe", async ({ page }) => {
    for (const route of ["/", CASE_ROUTES[0], POST_ROUTES[0]]) {
      await open(page, route);
      await settled(page);
      const results = await new AxeBuilder({ page }).analyze();
      expect(results.violations.map((v) => `${route} ${v.impact} ${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(" | ")}`)).toEqual([]);
    }
  });

  test("/resume prints the same pages and the same words with motion on and off, and nothing on paper is faded or moved", async ({ page }) => {
    const pagesOf = (pdf: Buffer) => (pdf.toString("latin1").match(/\/Type\s*\/Page(?![a-zA-Z])/g) ?? []).length;
    const print = async (reducedMotion: "reduce" | "no-preference") => {
      await page.emulateMedia({ media: null, reducedMotion });
      // straight to the printer, while the page is still arriving on screen
      await page.goto("/resume", { waitUntil: "domcontentloaded" });
      const early = pagesOf(await page.pdf({ preferCSSPageSize: true, printBackground: false }));
      await page.evaluate(() => document.fonts.ready);
      await page.emulateMedia({ media: "print", reducedMotion });
      const paper = await page.evaluate(() => {
        const odd: string[] = [];
        for (const el of document.querySelectorAll<HTMLElement>("body *")) {
          if (el.getClientRects().length === 0) continue;
          const style = getComputedStyle(el);
          if (style.opacity !== "1" || style.transform !== "none" || style.animationName !== "none" || style.transitionDuration.split(",").some((value) => parseFloat(value) > 0)) odd.push(`${el.tagName.toLowerCase()}.${el.className}`);
        }
        return { odd, running: document.getAnimations().length, text: document.body.innerText };
      });
      const pages = pagesOf(await page.pdf({ preferCSSPageSize: true, printBackground: false }));
      return { early, pages, ...paper };
    };
    const moving = await print("no-preference");
    const still = await print("reduce");
    expect(moving.odd).toEqual([]);
    expect(moving.running).toBe(0);
    expect(moving.early).toBe(moving.pages);
    expect(moving.pages).toBe(still.pages);
    expect(moving.text).toBe(still.text);
    expect(moving.text).toContain("Keval Panwala");
  });
});
