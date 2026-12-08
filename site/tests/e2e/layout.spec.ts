import type { Page } from "@playwright/test";
import { ALL_ROUTES, expect, open, test } from "./fixtures";

const WIDTHS = [360, 390, 768, 1024, 1440, 1920];

/** The document's scroll width, and any element that runs past the window without being inside a scroller. */
function measureOverflow(page: Page) {
  return page.evaluate(() => {
    const width = document.documentElement.clientWidth;
    const tooWide: string[] = [];
    for (const el of document.querySelectorAll("body *")) {
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) continue;
      if (rect.right <= width + 1 && rect.left >= -1) continue;
      // content inside a deliberate horizontal scroller or a clipping box may run past the edge
      let parent = el.parentElement;
      let clipped = false;
      while (parent && parent !== document.body) {
        const overflow = getComputedStyle(parent).overflowX;
        if (overflow === "auto" || overflow === "hidden" || overflow === "scroll") {
          const box = parent.getBoundingClientRect();
          if (box.right <= width + 1 && box.left >= -1) {
            clipped = true;
            break;
          }
          // a clipping box that is itself past the edge (an icon in a card of a sideways row): its own holder decides
        }
        parent = parent.parentElement;
      }
      if (!clipped) tooWide.push(`${el.tagName.toLowerCase()} "${(el.textContent ?? "").trim().slice(0, 40)}" ${Math.round(rect.left)}..${Math.round(rect.right)}`);
    }
    return { scrollWidth: document.documentElement.scrollWidth, // <body> is drawn smaller on wide screens (zoom), and reports its width in its own units
      bodyScrollWidth: Math.round(document.body.scrollWidth * (Number(getComputedStyle(document.body).zoom) || 1)), width, tooWide: tooWide.slice(0, 8) };
  });
}

for (const width of WIDTHS) {
  test.describe(`no horizontal scroll at ${width}px`, () => {
    test.use({ viewport: { width, height: 900 } });

    for (const route of ALL_ROUTES) {
      test(route, async ({ page }) => {
        await open(page, route);
        const result = await measureOverflow(page);
        expect(result.scrollWidth, "the page is no wider than the window").toBeLessThanOrEqual(result.width);
        expect(result.bodyScrollWidth, "the body is no wider than the window").toBeLessThanOrEqual(result.width);
        expect(result.tooWide, "nothing runs past the edge of the window").toEqual([]);
        // and the window cannot be scrolled sideways
        await page.evaluate(() => window.scrollTo({ left: 500, behavior: "instant" }));
        expect(await page.evaluate(() => window.scrollX)).toBe(0);
      });
    }

    if (width < 560) {
      test("the AI chat case page: the wide chart fits its tile", async ({ page }) => {
        // the stage timeline left the home page on 2026-12-08; the case page still draws it
        await open(page, "/work/ai-chat-latency");
        for (const selector of [".kv-timeline"]) {
          const tile = page.locator(selector).first().locator("xpath=..");
          const size = await tile.evaluate((el) => ({ scrollWidth: el.scrollWidth, clientWidth: el.clientWidth }));
          expect(size.scrollWidth, `${selector} fits its tile`).toBeLessThanOrEqual(size.clientWidth);
        }
      });

      test("/ the hero phone still works when its apps are open", async ({ page }) => {
        await open(page, "/");
        const phone = page.locator("#phone");
        await phone.getByRole("button").first().click();
        for (let i = 1; i <= 8; i++) {
          await expect(phone.getByText(`${i} of 8`, { exact: true })).toBeVisible();
          const result = await measureOverflow(page);
          expect(result.scrollWidth, `app ${i}`).toBeLessThanOrEqual(result.width);
          expect(result.tooWide, `app ${i}`).toEqual([]);
          await phone.getByRole("button", { name: "Next app" }).click();
        }
      });
    }
  });
}
