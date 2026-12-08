import type { Page } from "@playwright/test";
import { POST_ROUTES, expect, open, test } from "./fixtures";

interface Stop {
  /** Tag, accessible name or text, and where it lives. */
  label: string;
  tag: string;
  href: string;
  /** Id of the nearest ancestor that has one. */
  within: string;
  focusVisible: boolean;
  /** The site's focus ring: a 3px ink outline and a 3px yellow ring inside it (globals.css). */
  outline: string;
  shadow: string;
  onScreen: boolean;
}

declare global {
  interface Window {
    /** The name a control is read out with: its aria-label, or its text without the decorative parts. */
    nameOf: (el: Element) => string;
  }
}

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    window.nameOf = (el) => {
      const label = el.getAttribute("aria-label");
      if (label) return label;
      const copy = el.cloneNode(true) as Element;
      for (const hidden of copy.querySelectorAll('[aria-hidden="true"]')) hidden.remove();
      return (copy.textContent ?? "").replace(/\s+/g, " ").trim();
    };
  });
});

/** What has keyboard focus right now. */
function focused(page: Page): Promise<Stop | null> {
  return page.evaluate(() => {
    const el = document.activeElement as HTMLElement | null;
    if (!el || el === document.body) return null;
    const style = getComputedStyle(el);
    const rect = el.getBoundingClientRect();
    // The site is drawn smaller on wide screens (zoom on <body>): report the ring at its size on screen.
    const zoom = Number(getComputedStyle(document.body).zoom) || 1;
    const onScreenPx = (value: string) => `${Math.round(parseFloat(value) * zoom * 10) / 10}px`;
    return {
      label: window.nameOf(el),
      tag: el.tagName.toLowerCase(),
      href: el.getAttribute("href") ?? "",
      within: el.closest("[id]")?.id ?? "",
      focusVisible: el.matches(":focus-visible"),
      outline: `${style.outlineStyle} ${onScreenPx(style.outlineWidth)} ${style.outlineColor}`,
      shadow: style.boxShadow.replace(/[\d.]+px/g, onScreenPx),
      onScreen: rect.width > 0 && rect.height > 0 && rect.bottom > 0 && rect.top < window.innerHeight && rect.right > 0 && rect.left < window.innerWidth,
    };
  });
}

/** Presses Tab until focus leaves the page or comes round again, and returns every stop in order. */
async function tabThrough(page: Page, limit = 400): Promise<Stop[]> {
  const stops: Stop[] = [];
  for (let i = 0; i < limit; i++) {
    await page.keyboard.press("Tab");
    const stop = await focused(page);
    if (!stop) break;
    if (stops.length > 0 && stop.tag === stops[0].tag && stop.label === stops[0].label && stop.href === stops[0].href) break;
    stops.push(stop);
  }
  return stops;
}

const RING_OUTLINE = "solid 3px rgb(26, 20, 70)";
const RING_SHADOW = /rgb\(255, 210, 63\) 0px 0px 0px 3px/;

function expectRing(stop: Stop) {
  const name = `${stop.tag} "${stop.label}" in #${stop.within}`;
  expect(stop.focusVisible, `${name} shows keyboard focus`).toBe(true);
  expect(stop.outline, `${name} has the focus outline`).toBe(RING_OUTLINE);
  expect(stop.shadow, `${name} has the inner yellow ring`).toMatch(RING_SHADOW);
  expect(stop.onScreen, `${name} is scrolled into view when focused`).toBe(true);
}

test.describe("keyboard only", () => {
  // With reduced motion the page jumps to a focused control at once. With smooth scrolling the same jump takes
  // a moment, and "is it on screen yet" would be a race. The focus order and the ring are the same either way.
  test.use({ reducedMotion: "reduce" });

  test("home: Tab reaches the skip link first, then the header and its navigation", async ({ page }) => {
    await open(page, "/");
    await page.keyboard.press("Tab");
    const skip = await focused(page);
    expect(skip).toMatchObject({ tag: "a", label: "Skip to content", href: "#content" });
    expectRing(skip as Stop);
    // the skip link is off screen until it has focus, then it sits at the top left
    const box = await page.locator(".skip-link").boundingBox();
    const zoom = await page.evaluate(() => Number(getComputedStyle(document.body).zoom) || 1);
    expect(box?.y).toBeCloseTo(12 * zoom, 0);
    expect(box?.x).toBeCloseTo(12 * zoom, 0);

    const next: Stop[] = [];
    for (let i = 0; i < 7; i++) {
      await page.keyboard.press("Tab");
      next.push((await focused(page)) as Stop);
    }
    expect(next.map((stop) => `${stop.label} ${stop.href}`)).toEqual([
      "Keval Panwala #top",
      "NutriScan #nutriscan",
      "Case studies #cases",
      "Blog #blog",
      "Working with AI #ai",
      "About #about",
      "Email me mailto:kapanwala24@gmail.com",
    ]);
    next.forEach(expectRing);
  });

  test("home: the skip link moves past the header to the content", async ({ page }) => {
    await open(page, "/");
    await page.keyboard.press("Tab");
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/#content$/);
    await page.keyboard.press("Tab");
    // the next stop is the first link of the content, not the header navigation again
    expect(await focused(page)).toMatchObject({ within: "content", label: "Email me" });
  });

  test("home: Tab reaches every demo control, each with a visible focus ring", async ({ page }) => {
    await open(page, "/");
    const stops = await tabThrough(page);
    stops.forEach(expectRing);

    // every link and button on the page is a stop, in page order, and nothing else is
    const expected = await page.evaluate(() =>
      [...document.querySelectorAll<HTMLElement>("a[href], button")]
        .filter((el) => el.getClientRects().length > 0)
        .map((el) => `${el.tagName.toLowerCase()} ${window.nameOf(el)}`),
    );
    expect(stops.map((stop) => `${stop.tag} ${stop.label}`)).toEqual(expected);

    const controls = (id: string) => stops.filter((stop) => stop.tag === "button" && stop.within === id).map((stop) => stop.label);
    expect(controls("phone")).toEqual(["NutriScan", "Lost Day", "Water", "Updates", "Habits", "Guards", "About", "Mail"]);
    // five groups, and the button that opens the list of release notes
    expect(controls("shipped")).toHaveLength(6);
    expect(controls("shipped")[5]).toBe("See all 60");
    expect(controls("case-sydney")).toEqual(["Old code: minus 24 hours", "My fix: one calendar day"]);
    expect(controls("case-water")).toEqual(["Offline", "Online", "+250 ml", "+500 ml", "Undo"]);
    expect(controls("case-sync")).toEqual(["Old: one queue", "New: three lanes"]);
    expect(controls("ai")).toEqual(["Try to switch on write access"]);
    // no button on the page is left out (the phone layout's "show more" buttons are not drawn at this width)
    expect(stops.filter((stop) => stop.tag === "button")).toHaveLength(await page.locator("button").locator("visible=true").count());
  });

  test("home: the focus ring can be seen on every demo control", async ({ page }) => {
    await open(page, "/");
    // Compare each control drawn with and without keyboard focus: the pixels around it must change.
    const controls = page.locator("#phone button, #shipped button, #case-sydney button, #case-water button, #case-sync button, #ai button").locator("visible=true");
    const count = await controls.count();
    expect(count).toBe(8 + 6 + 2 + 5 + 2 + 1);
    for (let i = 0; i < count; i++) {
      const control = controls.nth(i);
      // arrive by keyboard: focus the control before it, then Tab
      await control.evaluate((el) => {
        const all = [...document.querySelectorAll<HTMLElement>("a[href], button")].filter((item) => item.getClientRects().length > 0);
        all[all.indexOf(el as HTMLElement) - 1]?.focus();
      });
      await page.keyboard.press("Tab");
      await expect(control).toBeFocused();
      expect(await control.evaluate((el) => el.matches(":focus-visible"))).toBe(true);
      const box = await control.boundingBox();
      if (!box) throw new Error(`control ${i} has no box`);
      const clip = { x: Math.max(0, box.x - 10), y: Math.max(0, box.y - 10), width: box.width + 20, height: box.height + 20 };
      const ringed = await page.screenshot({ clip });
      // take the focus away without moving the page, and take the same picture again
      await control.evaluate((el) => (el as HTMLElement).blur());
      expect((await control.boundingBox())?.y, "the page did not move between the two pictures").toBe(box.y);
      const plain = await page.screenshot({ clip });
      expect(ringed.equals(plain), `control ${i} (${await control.innerText()}) looks different with focus`).toBe(false);
    }
  });

  test("home: the demos work from the keyboard", async ({ page }) => {
    await open(page, "/");
    // open an app with Enter, move on with Space, and go home
    await page.locator("#phone").getByRole("button", { name: "Lost Day" }).focus();
    await page.keyboard.press("Enter");
    await expect(page.locator("#phone").getByText("2 of 8", { exact: true })).toBeVisible();
    await page.locator("#phone").getByRole("button", { name: "Next app" }).focus();
    await page.keyboard.press("Space");
    await expect(page.locator("#phone").getByText("3 of 8", { exact: true })).toBeVisible();
    await expect(page.locator("#phone + div")).toContainText("Good. Keep going.");

    await page.locator("#case-sydney").getByRole("button", { name: "My fix: one calendar day" }).focus();
    await page.keyboard.press("Enter");
    await expect(page.locator("#case-sydney").getByText("Every day opens, including Sun 4 Oct.")).toBeVisible();

    const water = page.locator("#case-water");
    await water.getByRole("button", { name: "+500 ml" }).focus();
    await page.keyboard.press("Space");
    await page.keyboard.press("Tab");
    await expect(water.getByRole("button", { name: "Undo" })).toBeFocused();
    await expect(water.getByText("Offline. 1 tap is saved on the phone, with its own id.")).toBeVisible();
    await page.keyboard.press("Enter");
    await expect(water.getByText("Offline. The undo is queued like any tap. 2 waiting.")).toBeVisible();

    await page.locator("#case-sync").getByRole("button", { name: "New: three lanes" }).focus();
    await page.keyboard.press("Enter");
    await expect(page.locator("#case-sync").getByText("7.1 s", { exact: true })).toBeVisible();

    await page.locator("#shipped").getByRole("button").nth(2).focus();
    await page.keyboard.press("Enter");
    await expect(page.locator("#shipped").getByRole("button").nth(2)).toHaveAttribute("aria-pressed", "true");
  });

  test("home: focus stays in the phone when an app opens and when it closes", async ({ page }) => {
    await open(page, "/");
    const phone = page.locator("#phone");
    // open with the keyboard: the icon is gone, so focus moves to Home, with a ring
    await phone.getByRole("button", { name: "Guards", exact: true }).focus();
    await page.keyboard.press("Enter");
    await expect(phone.getByText("6 of 8", { exact: true })).toBeVisible();
    await expect(phone.getByRole("button", { name: "Home" })).toBeFocused();
    expectRing((await focused(page)) as Stop);
    // Next app stays on screen and keeps focus, so it can be pressed again and again
    await page.keyboard.press("Tab");
    await expect(phone.getByRole("button", { name: "Next app" })).toBeFocused();
    await page.keyboard.press("Enter");
    await page.keyboard.press("Enter");
    await expect(phone.getByText("8 of 8", { exact: true })).toBeVisible();
    await expect(phone.getByRole("button", { name: "Next app" })).toBeFocused();
    // go home: focus returns to the icon of the app that was open
    await page.keyboard.press("Shift+Tab");
    await page.keyboard.press("Enter");
    await expect(phone.getByRole("button", { name: "Mail", exact: true })).toBeFocused();
    expectRing((await focused(page)) as Stop);
  });

  test("home: opening an app with the mouse moves focus without drawing a ring or scrolling the page", async ({ page }) => {
    await open(page, "/");
    const phone = page.locator("#phone");
    const before = await page.evaluate(() => window.scrollY);
    await phone.getByRole("button", { name: "Water", exact: true }).click();
    const home = phone.getByRole("button", { name: "Home" });
    await expect(home).toBeFocused();
    expect(await home.evaluate((el) => el.matches(":focus-visible"))).toBe(false);
    expect(await home.evaluate((el) => getComputedStyle(el).outlineStyle)).toBe("none");
    await home.click();
    await expect(phone.getByRole("button", { name: "Water", exact: true })).toBeFocused();
    expect(await phone.getByRole("button", { name: "Water", exact: true }).evaluate((el) => el.matches(":focus-visible"))).toBe(false);
    expect(await page.evaluate(() => window.scrollY)).toBe(before);
  });

  for (const route of ["/work", "/work/sydney-missing-day", "/work/water-widget-offline-taps", "/work/health-sync-speed", "/blog", POST_ROUTES[0], "/resume", "/nope"]) {
    test(`${route}: skip link first, then every link and button in page order, each with a focus ring`, async ({ page }) => {
      await open(page, route);
      const stops = await tabThrough(page);
      expect(stops[0]).toMatchObject({ tag: "a", label: "Skip to content", href: "#content" });
      expect(stops[1]).toMatchObject({ tag: "a", label: "Keval Panwala", href: "/" });
      stops.forEach(expectRing);
      // a block of code in a post can be scrolled sideways, so it takes focus too
      const expected = await page.evaluate(() =>
        [...document.querySelectorAll<HTMLElement>("a[href], button, pre[tabindex]")]
          .filter((el) => el.getClientRects().length > 0)
          .map((el) => `${el.tagName.toLowerCase()} ${window.nameOf(el)}`),
      );
      // the skip link has no box until it is focused, so it is not in the list read from the page
      expect(stops.slice(1).map((stop) => `${stop.tag} ${stop.label}`)).toEqual(expected.filter((item) => item !== "a Skip to content"));
    });
  }
});
