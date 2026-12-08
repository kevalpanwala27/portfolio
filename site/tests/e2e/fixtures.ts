import { test as base, expect, type Page } from "@playwright/test";
import { caseStudies } from "../../src/content/caseStudies";
import { posts } from "../../src/content/posts";

export { expect };

/** Every page of the site. */
export const CASE_ROUTES = caseStudies.map((study) => `/work/${study.slug}`);
/** The blog: its list, then each post, newest first. */
export const POST_ROUTES = posts.map((post) => `/blog/${post.slug}`);
export const PAGE_ROUTES = ["/", "/work", ...CASE_ROUTES, "/blog", ...POST_ROUTES, "/resume"];
/** Three addresses with no page: an unknown top-level path, an unknown case and an unknown post. */
export const MISSING_ROUTES = ["/nope", "/work/x", "/blog/x"];
export const ALL_ROUTES = [...PAGE_ROUTES, ...MISSING_ROUTES];

export const DESKTOP = { width: 1440, height: 900 };
export const PHONE = { width: 390, height: 844 };

interface Watch {
  /** Console errors and warnings, page errors, failed requests, bad statuses and requests to another host. */
  problems: string[];
}

/**
 * Every test gets a page that records what should never happen, and fails at the end if anything did.
 * A 404 for the document itself is allowed only on the three addresses that are meant to be missing.
 */
export const test = base.extend<{ watch: Watch; colour: string | null }>({
  /**
   * The site picks one of ten base colours at random on each visit. Tests hold it to the default so that colour
   * checks mean the same thing on every run. `test.use({ colour: null })` lets the site choose.
   */
  colour: ["indigo", { option: true }],
  watch: [
    async ({ page, baseURL, colour }, use) => {
      const origin = baseURL ?? "";
      if (colour) {
        await page.addInitScript((name) => {
          // A blank page has no storage to write to.
          try { localStorage.setItem("kv-colour-pin", name); } catch {}
        }, colour);
      }
      const problems: string[] = [];
      const missing = new Set(MISSING_ROUTES.map((route) => origin + route));
      page.on("console", (msg) => {
        if (msg.type() !== "error" && msg.type() !== "warning") return;
        // Chrome logs a document's own 404 as a console error. On a not-found test that is the expected answer.
        if (msg.text().includes("404") && missing.has(msg.location().url)) return;
        // Known and left alone: next/font preloads every font file of the layout on every page. A 404 answer carries
        // those preloads as tags, not headers, so Chrome notices that the 404 page never draws DM Mono Medium and
        // says so a few seconds after load. Not preloading it would make that weight flash on the home page.
        if (msg.type() === "warning" && missing.has(page.url()) && /\/_next\/static\/media\/\S+\.woff2 was preloaded using link preload but not used/.test(msg.text())) return;
        problems.push(`console ${msg.type()}: ${msg.text()}`);
      });
      page.on("pageerror", (error) => problems.push(`page error: ${error.message}`));
      page.on("requestfailed", (request) => {
        // A prefetch that is cancelled because the test moved to another page is not a failure.
        if (request.failure()?.errorText === "net::ERR_ABORTED") return;
        problems.push(`request failed: ${request.url()} (${request.failure()?.errorText ?? "unknown"})`);
      });
      page.on("response", (response) => {
        if (response.status() < 400) return;
        if (response.status() === 404 && missing.has(response.url().split("?")[0])) return;
        problems.push(`${response.status()} ${response.url()}`);
      });
      // The site must not call out to anyone else.
      page.on("request", (request) => {
        const url = request.url();
        if (!url.startsWith(origin) && !url.startsWith("data:") && !url.startsWith("blob:")) problems.push(`outside request: ${url}`);
      });
      await use({ problems });
      expect(problems, "console errors, failed requests or requests to another host").toEqual([]);
    },
    { auto: true },
  ],
});

/**
 * Opens a route and waits until it can be used: network quiet, fonts loaded, and React attached to the buttons
 * (a click before hydration would be lost).
 */
export async function open(page: Page, route: string) {
  const response = await page.goto(route, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForFunction(() => {
    const button = document.querySelector("button");
    return !button || Object.keys(button).some((key) => key.startsWith("__reactProps"));
  });
  return response;
}

/**
 * Holds the page still while `measure` runs, then lets it move again.
 * The site fades things in: an app on the hero phone, a page that has just opened, a chapter block as it crosses
 * the bottom of the window. A colour or contrast reading taken in the middle of a fade would be a reading of the
 * fade, and would change from run to run. Asking for reduced motion removes every animation and transition at
 * once (globals.css), so the reading is of the design. motion.spec.ts proves separately that, with motion on,
 * everything ends fully opaque and in place.
 */
export async function still<T>(page: Page, measure: () => Promise<T>): Promise<T> {
  const moving = await page.evaluate(() => matchMedia("(prefers-reduced-motion: no-preference)").matches);
  await page.emulateMedia({ reducedMotion: "reduce" });
  try {
    return await measure();
  } finally {
    if (moving) await page.emulateMedia({ reducedMotion: "no-preference" });
  }
}

/** Text of a locator with runs of whitespace squashed to one space. */
export const squash = (text: string) => text.replace(/\s+/g, " ").trim();
