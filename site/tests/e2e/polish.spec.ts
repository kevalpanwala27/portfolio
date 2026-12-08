import type { Page } from "@playwright/test";
import { copyEmail, emailAddress } from "../../src/content/contact";
import { footerCopy } from "../../src/content/footer";
import { links } from "../../src/content/links";
import { palettes } from "../../src/lib/palettes";
import { CASE_ROUTES, DESKTOP, PHONE, POST_ROUTES, expect, open, squash, test } from "./fixtures";

// The footer, the header's sense of place, the hero phone's first moment and the "copy the address" button.

const EVERY_KIND_OF_PAGE = ["/", "/work", CASE_ROUTES[0], "/blog", POST_ROUTES[0], "/resume", "/nope"];
const rgb = (hex: string) => `rgb(${[1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(", ")})`;
const finished = (page: Page) =>
  page.waitForFunction(() => document.getAnimations().every((a) => !(a.timeline instanceof DocumentTimeline) || !Number.isFinite(Number(a.effect?.getComputedTiming().endTime)) || a.playState === "finished"));

test.describe("the footer", () => {
  for (const route of EVERY_KIND_OF_PAGE) {
    test(`${route}: who this is, three lists of links, the way back up and the name drawn large`, async ({ page }) => {
      await open(page, route);
      const home = route === "/";
      const footer = page.getByRole("contentinfo");
      await expect(footer).toHaveCount(1);
      await expect(footer.getByText(footerCopy.identity, { exact: true })).toBeVisible();

      const nav = footer.getByRole("navigation", { name: "Footer" });
      const list = async (label: string) => (await nav.getByRole("list", { name: label }).getByRole("link").all()).map(async (link) => `${await link.innerText()} -> ${await link.getAttribute("href")}`);
      expect(await Promise.all(await list(footerCopy.groups.site))).toEqual([
        ...(home ? [] : ["Home -> /"]),
        `NutriScan -> ${home ? "#nutriscan" : "/#nutriscan"}`,
        `Case studies -> ${links.work}`,
        `Blog -> ${links.blog}`,
        `Resume -> ${links.resume}`,
      ]);
      expect(await Promise.all(await list(footerCopy.groups.elsewhere))).toEqual([`LinkedIn -> ${links.linkedin}`, `GitHub -> ${links.github}`, `X -> ${links.x}`, `Medium -> ${links.medium}`]);
      expect(await Promise.all(await list(footerCopy.groups.contact))).toEqual([`${emailAddress} -> ${links.email}`]);

      // the large name is decoration: the same words are in the line above it
      const wordmark = footer.locator(".kv-wordmark");
      await expect(wordmark).toHaveText(footerCopy.wordmark);
      await expect(wordmark).toHaveAttribute("aria-hidden", "true");

      await page.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "instant" }));
      await footer.getByRole("link", { name: footerCopy.top }).click();
      await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
    });
  }

  for (const [name, viewport] of [["phone", PHONE], ["tablet", { width: 768, height: 1024 }], ["desktop", DESKTOP]] as const) {
    test(`at ${name} width the footer fits the page: no sideways scroll, and the large name is whole`, async ({ page }) => {
      await page.setViewportSize(viewport);
      for (const route of ["/", CASE_ROUTES[0]]) {
        await open(page, route);
        const fit = await page.evaluate(() => {
          const footer = document.querySelector("footer") as HTMLElement;
          const name = footer.querySelector(".kv-wordmark") as HTMLElement;
          const range = document.createRange();
          range.selectNodeContents(name);
          const text = range.getBoundingClientRect();
          const box = footer.getBoundingClientRect();
          const pad = parseFloat(getComputedStyle(footer).paddingLeft) * (box.width / footer.offsetWidth);
          // the letters stand on a line about a fifth of the type size above the bottom of the text's box
          const baseline = text.bottom - 0.18 * parseFloat(getComputedStyle(name).fontSize) * (box.width / footer.offsetWidth);
          return { sideways: document.documentElement.scrollWidth - document.documentElement.clientWidth, left: text.left - (box.left + pad), spare: box.right - pad - text.right, share: text.width / (box.width - pad * 2), below: box.bottom - baseline };
        });
        expect(fit.sideways, route).toBe(0);
        expect(fit.left, route).toBeGreaterThanOrEqual(-1);
        expect(fit.spare, `${route}: room to the right of the name`).toBeGreaterThanOrEqual(0);
        expect(fit.share, `${route}: the name spans most of the width`).toBeGreaterThan(0.85);
        expect(fit.below, `${route}: the letters stand clear of the bottom edge`).toBeGreaterThan(2);
      }
    });
  }

  test.describe("the colour of this visit", () => {
    test.use({ colour: null });

    for (const palette of [palettes[0], palettes[4], palettes[9]]) {
      test(`${palette.name}: the footer names it`, async ({ page }) => {
        await open(page, `/?colour=${palette.name}`);
        const footer = page.getByRole("contentinfo");
        await expect(footer.locator(".kv-colour-name")).toHaveCount(palettes.length);
        await expect(footer.locator(".kv-colour-name:visible")).toHaveText([palette.label]);
        expect(squash(await footer.locator("p", { has: page.locator(".kv-colour-name") }).innerText())).toBe(`${footerCopy.visitBefore} ${palette.label}. ${footerCopy.visitAfter}`);
        // the swatch beside the sentence is that colour
        expect(await footer.locator("p:has(.kv-colour-name) > span[aria-hidden]").evaluate((el) => getComputedStyle(el).backgroundColor)).toBe(rgb(palette.vars.primary));
        // and the name is right before React has touched the page: it is chosen by CSS alone
        expect(await page.evaluate(() => (document.querySelector("footer .kv-colour-name") as HTMLElement).style.display)).toBe("");
      });
    }

    test.describe("with JavaScript off", () => {
      test.use({ javaScriptEnabled: false });

      test("the page is indigo, says so, and does not promise another colour on reload", async ({ page, watch }) => {
        await page.goto("/");
        const footer = page.getByRole("contentinfo");
        await expect(footer.locator(".kv-colour-name:visible")).toHaveText([palettes[0].label]);
        await expect(footer.getByText(footerCopy.visitAfter)).toBeHidden();
        // with scripts off the browser reports each script file as a blocked request: that is this test's own doing
        const others = watch.problems.filter((problem) => !/\.js \(csp\)$/.test(problem));
        watch.problems.splice(0, watch.problems.length, ...others);
      });
    });
  });
});

test.describe("the home page's header knows where the reader is", () => {
  const place = (page: Page, id: string) =>
    page.evaluate(async (target) => {
      const el = document.getElementById(target) as HTMLElement;
      window.scrollTo({ top: target === "top" ? 0 : el.getBoundingClientRect().top + window.scrollY + 120, behavior: "instant" });
      await new Promise((done) => setTimeout(done, 250));
      const current = [...document.querySelectorAll<HTMLAnchorElement>('nav[aria-label="Chapters"] a[aria-current]')];
      const shown = current.filter((a) => a.getClientRects().length > 0);
      const bar = document.querySelector(".kv-topbar") as HTMLElement;
      return {
        current: [...new Set(current.map((a) => `${a.textContent} ${a.getAttribute("aria-current")}`))],
        underline: shown.map((a) => `${getComputedStyle(a).textDecorationLine} ${getComputedStyle(a).textDecorationColor}`),
        pastHero: document.documentElement.hasAttribute("data-kv-past-hero"),
        bar: getComputedStyle(bar).backgroundColor,
      };
    }, id);

  for (const [name, viewport] of [["desktop", DESKTOP], ["phone", PHONE]] as const) {
    test(`at ${name} width: the link of the chapter being read is marked, and the bar darkens after the hero`, async ({ page }) => {
      await page.setViewportSize(viewport);
      await open(page, "/");
      const indigo = palettes[0].vars;

      const top = await place(page, "top");
      expect(top.current).toEqual([]);
      expect(top.pastHero).toBe(false);
      expect(top.bar).toBe(rgb(indigo.primary));

      for (const [id, label] of [["nutriscan", "NutriScan"], ["cases", "Case studies"], ["blog", "Blog"], ["ai", "Working with AI"], ["about", "About"]]) {
        const here = await place(page, id);
        expect(here.current, id).toEqual([`${label} location`]);
        expect(here.underline, id).toEqual(["underline rgb(255, 210, 63)"]);
        expect(here.pastHero, id).toBe(true);
      }
      await finished(page);
      expect((await place(page, "about")).bar).toBe(rgb(indigo.deep));

      // a chapter with no link of its own leaves every link unmarked
      for (const id of ["handme", "ostello", "contact"]) expect((await place(page, id)).current, id).toEqual([]);

      const back = await place(page, "top");
      expect(back.current).toEqual([]);
      expect(back.pastHero).toBe(false);
    });
  }

  test("the mark is gone again on a page that has no chapters", async ({ page }) => {
    await open(page, "/");
    await place(page, "cases");
    await page.getByRole("contentinfo").getByRole("link", { name: "Blog", exact: true }).click();
    await page.waitForURL((url) => url.pathname === "/blog");
    expect(await page.evaluate(() => document.documentElement.hasAttribute("data-kv-past-hero"))).toBe(false);
  });
});

test.describe("plain links share one hover, and every control shares one focus ring", () => {
  test("/ a link in the header, under the email button and in the footer is underlined the same way under the pointer", async ({ page }) => {
    await open(page, "/");
    const under = async (link: ReturnType<Page["locator"]>) => {
      await link.scrollIntoViewIfNeeded();
      await link.hover();
      return link.evaluate((el) => `${getComputedStyle(el).textDecorationLine} ${getComputedStyle(el).textDecorationThickness}`);
    };
    expect(await under(page.locator(".kv-topbar").getByRole("link", { name: "About" }))).toBe("underline 2px");
    expect(await under(page.locator("#contact").getByRole("link", { name: "GitHub" }))).toBe("underline 2px");
    expect(await under(page.getByRole("contentinfo").getByRole("link", { name: "Medium" }))).toBe("underline 2px");
  });

  // lightest, darkest and one from the middle, by how bright the base colour is
  const brightness = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).reduce((sum, channel, i) => sum + channel * [0.2126, 0.7152, 0.0722][i], 0);
  const byBrightness = [...palettes].sort((a, b) => brightness(a.vars.primary) - brightness(b.vars.primary));
  const three = [byBrightness[byBrightness.length - 1], byBrightness[Math.floor(byBrightness.length / 2)], byBrightness[0]];

  for (const palette of three) {
    test.describe(`in ${palette.name}`, () => {
      test.use({ colour: palette.name });

      test("every link and button on every kind of page shows the same two-colour ring when it has keyboard focus", async ({ page }) => {
        for (const route of EVERY_KIND_OF_PAGE) {
          await open(page, route);
          // one real key press, so the browser treats focus that follows as keyboard focus
          await page.keyboard.press("Tab");
          const result = await page.evaluate(() => {
            const odd: string[] = [];
            let checked = 0;
            for (const el of document.querySelectorAll<HTMLElement>("a[href], button, [tabindex]")) {
              if (el.getClientRects().length === 0) continue;
              el.focus({ preventScroll: true });
              if (document.activeElement !== el) continue;
              checked++;
              const style = getComputedStyle(el);
              const ok = el.matches(":focus-visible") && style.outlineStyle === "solid" && parseFloat(style.outlineWidth) >= 3 && style.boxShadow.includes("rgb(255, 210, 63)");
              if (!ok) odd.push(`${el.tagName.toLowerCase()} "${(el.textContent ?? "").trim().slice(0, 30)}": ${style.outlineStyle} ${style.outlineWidth} / ${style.boxShadow.slice(0, 60)}`);
            }
            const ring = getComputedStyle(document.activeElement as HTMLElement).outlineColor;
            return { odd, checked, ring };
          });
          expect(result.odd, route).toEqual([]);
          expect(result.checked, route).toBeGreaterThan(8);
          expect(result.ring, route).toBe(rgb(palette.vars.ink));
        }
      });
    });
  }
});

test.describe("the hero phone's first moment", () => {
  test("the icons, the bars and the meter settle in once, in under half a second, and the headline is left alone", async ({ page }) => {
    await open(page, "/");
    const phone = page.locator("#phone");
    const intro = await page.evaluate(() => {
      const names = (selector: string) => [...new Set([...document.querySelectorAll<HTMLElement>(selector)].map((el) => getComputedStyle(el).animationName))];
      const ends = [...document.querySelectorAll<HTMLElement>(".kv-intro .kv-intro-icons > *, .kv-intro .kv-intro-bars > *, .kv-intro .kv-intro-meter")].map((el) => parseFloat(getComputedStyle(el).animationDelay) + parseFloat(getComputedStyle(el).animationDuration));
      const h1 = document.querySelector("h1") as HTMLElement;
      const upTheTree: string[] = [];
      for (let el: HTMLElement | null = h1; el; el = el.parentElement) upTheTree.push(getComputedStyle(el).animationName, getComputedStyle(el).opacity, getComputedStyle(el).transform);
      return { icons: names(".kv-intro-icons > *"), bars: names(".kv-intro-bars > *"), meter: names(".kv-intro-meter"), count: ends.length, longest: Math.max(...ends), headline: [...new Set(upTheTree)] };
    });
    expect(intro.icons).toEqual(["kv-icon-in"]);
    expect(intro.bars).toEqual(["kv-bar-in"]);
    expect(intro.meter).toEqual(["kv-meter-in"]);
    expect(intro.count).toBe(8 + 13 + 1);
    expect(intro.longest).toBeLessThanOrEqual(0.5);
    // nothing on the headline or on anything it sits in
    expect(intro.headline.sort()).toEqual(["1", "none"]);

    await finished(page);
    for (const part of await page.locator(".kv-intro-icons > *, .kv-intro-bars > *, .kv-intro-meter").all()) {
      expect(await part.evaluate((el) => `${getComputedStyle(el).opacity} ${getComputedStyle(el).transform}`)).toBe("1 none");
    }

    // once only: after an app has been opened, the home screen comes back without it
    await phone.getByRole("button", { name: "Water", exact: true }).click();
    await phone.getByRole("button", { name: "Home" }).click();
    await expect(phone.getByRole("button", { name: "Water", exact: true })).toBeVisible();
    await expect(page.locator(".kv-intro")).toHaveCount(0);
  });

  test("the watch's number rolls in each time an app is opened for the first time", async ({ page }) => {
    await open(page, "/");
    const phone = page.locator("#phone");
    const digit = page.locator(".kv-watch [aria-live] span").filter({ hasText: /^\d$/ });
    await expect(digit).toHaveText("0");
    expect(await digit.evaluate((el) => getComputedStyle(el).animationName)).toBe("none");
    await phone.getByRole("button", { name: "Water", exact: true }).click();
    await expect(digit).toHaveText("1");
    expect(await digit.evaluate((el) => getComputedStyle(el).animationName)).toBe("kv-tick");
    await finished(page);
    expect(await digit.evaluate((el) => `${getComputedStyle(el).opacity} ${getComputedStyle(el).transform}`)).toBe("1 none");
    await phone.getByRole("button", { name: "Next app" }).click();
    await expect(digit).toHaveText("2");
  });

  test("the ring around the call icon is running, slowly", async ({ page }) => {
    await open(page, "/");
    const rings = await page.evaluate(() => document.getAnimations().filter((a) => (a as CSSAnimation).animationName === "kvring").map((a) => `${a.playState} ${a.effect?.getComputedTiming().duration}ms`));
    expect(rings).toEqual(["running 1800ms"]);
  });
});

test.describe("copying the email address", () => {
  test.use({ permissions: ["clipboard-read", "clipboard-write"] });

  test("the button copies it, says so, tells a screen reader, and goes back; the mail button is still there", async ({ page }) => {
    await open(page, "/");
    const contact = page.locator("#contact");
    await expect(contact.getByRole("link", { name: emailAddress })).toHaveAttribute("href", links.email);
    const button = contact.getByRole("button");
    const said = contact.locator('[aria-live="polite"]');
    await expect(button).toHaveText(copyEmail.idle);
    await expect(said).toHaveText("");
    const before = (await button.boundingBox())?.width;

    await button.click();
    await expect(button).toHaveText(copyEmail.copied);
    await expect(said).toHaveText(copyEmail.copiedSaid);
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(emailAddress);
    // the button keeps its size, so nothing beside it moves
    await finished(page);
    await page.mouse.move(2, 2);
    expect((await button.boundingBox())?.width).toBe(before);

    await expect(button).toHaveText(copyEmail.idle, { timeout: 5000 });
    await expect(said).toHaveText("");
  });

  test("when the browser refuses, the button says so and the address is read out instead", async ({ page }) => {
    await open(page, "/");
    await page.evaluate(() => {
      Object.defineProperty(navigator, "clipboard", { value: { writeText: () => Promise.reject(new Error("refused")) }, configurable: true });
    });
    const contact = page.locator("#contact");
    await contact.getByRole("button").click();
    await expect(contact.getByRole("button")).toHaveText(copyEmail.failed);
    await expect(contact.locator('[aria-live="polite"]')).toHaveText(`${copyEmail.failedSaid} ${emailAddress}.`);
  });
});
