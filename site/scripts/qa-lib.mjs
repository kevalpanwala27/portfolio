// Shared by scripts/qa.mjs (the home page) and scripts/qa-pages.mjs (every other page).
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";

export const BASE = process.env.QA_URL ?? "http://localhost:3210";
export const OUT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../.qa");
export const SHOTS = !process.argv.includes("--no-shots");

fs.mkdirSync(OUT, { recursive: true });

let failures = 0;
let checks = 0;
export function check(name, ok, detail = "") {
  checks++;
  if (!ok) failures++;
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${detail ? ` (${detail})` : ""}`);
}

/** Prints the totals and ends the process: exit code 1 if any check failed. */
export function finish() {
  console.log(failures ? `\n${failures} of ${checks} checks failed.` : `\nAll ${checks} checks passed.`);
  process.exit(failures ? 1 : 0);
}

/** The installed Google Chrome, headless. */
export const launch = () => chromium.launch({ channel: "chrome" });

/**
 * Opens one page and records everything that should not happen: console errors and warnings, page errors,
 * failed requests, responses of 400 and up, and requests to any other host.
 * `expectStatus` is the status the document itself should have (404 for the not-found checks).
 */
export async function openPage(browser, route, width, { height = 900, expectStatus = 200 } = {}) {
  const context = await browser.newContext({ viewport: { width, height }, reducedMotion: "reduce" });
  const page = await context.newPage();
  const problems = [];
  const url = BASE + route;
  page.on("console", (msg) => {
    if (msg.type() !== "error" && msg.type() !== "warning") return;
    // Chrome logs the document's own 404 as a console error. On a not-found check that is the expected answer.
    if (expectStatus === 404 && msg.text().includes("404") && msg.location().url === url) return;
    problems.push(`${msg.type()}: ${msg.text()}`);
  });
  page.on("pageerror", (err) => problems.push(`pageerror: ${err.message}`));
  page.on("requestfailed", (req) => problems.push(`request failed: ${req.url()}`));
  page.on("response", (res) => {
    if (res.status() >= 400 && !(res.url() === url && res.status() === expectStatus)) problems.push(`${res.status()} ${res.url()}`);
  });
  // The page must not call out to anyone else.
  page.on("request", (req) => {
    if (!req.url().startsWith(BASE) && !req.url().startsWith("data:")) problems.push(`external request: ${req.url()}`);
  });
  const response = await page.goto(url, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  return { context, page, problems, status: response?.status() ?? 0 };
}

/** Measures sideways overflow: the document's scroll width, and any element that runs past the viewport. */
export function measureOverflow(page) {
  return page.evaluate(() => {
    const vw = document.documentElement.clientWidth;
    const tooWide = [];
    for (const el of document.querySelectorAll("body *")) {
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) continue;
      if (r.right <= vw + 1 && r.left >= -1) continue;
      // Content inside a deliberate horizontal scroller is allowed to run past the edge.
      let p = el.parentElement;
      let clipped = false;
      while (p && p !== document.body) {
        const o = getComputedStyle(p).overflowX;
        if (o === "auto" || o === "hidden" || o === "scroll") {
          const pr = p.getBoundingClientRect();
          if (pr.right <= vw + 1 && pr.left >= -1) clipped = true;
          break;
        }
        p = p.parentElement;
      }
      if (!clipped) tooWide.push(`${el.tagName.toLowerCase()} "${(el.textContent ?? "").trim().slice(0, 40)}" ${Math.round(r.left)}..${Math.round(r.right)}`);
    }
    return { scrollWidth: document.documentElement.scrollWidth, vw, tooWide: tooWide.slice(0, 8) };
  });
}

/** Runs the three layout checks every page gets at every width. */
export async function checkLayout(name, page, problems) {
  const result = await measureOverflow(page);
  check(`${name}: no horizontal scroll`, result.scrollWidth <= result.vw, `scrollWidth ${result.scrollWidth}, viewport ${result.vw}`);
  check(`${name}: nothing wider than the viewport`, result.tooWide.length === 0, result.tooWide.join(" | "));
  check(`${name}: console clean, no failed requests`, problems.length === 0, problems.join(" | "));
}
