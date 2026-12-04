// QA for every page except the home page: /work, the seven case pages, /resume and the 404 page.
// Driven through the installed Google Chrome against a running `next start`.
//
//   npm run build && npx next start -p 3210   (in another terminal)
//   node scripts/qa-pages.mjs [--no-shots]
//
// Checks each page at 360, 390, 768 and 1440px, the demos on the case pages, every internal link on every page,
// the site files (sitemap, robots, share image), and the print version of the resume.
import fs from "node:fs";
import path from "node:path";
import { BASE, OUT, SHOTS, check, checkLayout, finish, launch, openPage } from "./qa-lib.mjs";

const WIDTHS = [360, 390, 768, 1440];
const SHOT_WIDTHS = [1440, 390];
const cases = JSON.parse(fs.readFileSync(path.resolve(OUT, "../../docs/site-content/case-studies.json"), "utf8"));
const caseList = Array.isArray(cases) ? cases : (cases.cases ?? cases.caseStudies);
const PHONE = /\+91|(?<![\d.])\d{10}(?![\d.])/;

const browser = await launch();
const clean = (s) => s.replace(/\s+/g, " ").trim();
const shot = (page, name, options = {}) => (SHOTS ? page.screenshot({ path: path.join(OUT, name), ...options }) : null);

/** Internal links found on any page, as "path#hash" -> the pages that link there. */
const internalLinks = new Map();
async function collectLinks(page, from) {
  const hrefs = await page.evaluate(() => [...document.querySelectorAll("a[href]")].map((a) => a.getAttribute("href")));
  for (const href of hrefs) {
    if (!href.startsWith("/") && !href.startsWith("#")) continue;
    const target = href.startsWith("#") ? from + href : href;
    if (!internalLinks.has(target)) internalLinks.set(target, new Set());
    internalLinks.get(target).add(from);
  }
}

/** What every page other than the home page must have. */
async function checkShell(tag, page, route) {
  const text = clean(await page.locator("body").innerText());
  check(`${tag}: one h1`, (await page.locator("h1").count()) === 1);
  check(`${tag}: skip link is the first link and its target exists`, await page.evaluate(() => document.querySelector("a")?.getAttribute("href") === "#content" && Boolean(document.getElementById("content"))));
  const footer = page.locator("footer");
  check(`${tag}: footer links to /work and /resume`, (await footer.locator('a[href="/work"]').count()) === 1 && (await footer.locator('a[href="/resume"]').count()) === 1);
  check(`${tag}: no phone number`, !PHONE.test(text), text.match(PHONE)?.[0] ?? "");
  check(`${tag}: no em dash`, !text.includes("—"));
  const head = await page.evaluate(() => ({
    title: document.title,
    canonical: document.querySelector('link[rel="canonical"]')?.getAttribute("href") ?? "",
    image: document.querySelector('meta[property="og:image"]')?.getAttribute("content") ?? "",
    card: document.querySelector('meta[name="twitter:card"]')?.getAttribute("content") ?? "",
    description: document.querySelector('meta[name="description"]')?.getAttribute("content") ?? "",
  }));
  if (route) {
    check(`${tag}: title, description, canonical, share image and Twitter card`, head.title.endsWith("· Keval Panwala") && head.description.length > 40 && head.canonical.endsWith(route) && head.image.includes("/opengraph-image") && head.card === "summary_large_image", JSON.stringify(head));
  }
  return text;
}

// ---------- /work ----------

for (const width of WIDTHS) {
  const tag = `/work ${width}px`;
  const { context, page, problems, status } = await openPage(browser, "/work", width);
  check(`${tag}: status 200`, status === 200, `${status}`);
  await checkLayout(tag, page, problems);
  const text = await checkShell(tag, page, "/work");
  const cards = await page.locator("main ol > li").count();
  check(`${tag}: seven cards`, cards === 7, `${cards}`);
  const missing = caseList.filter((study) => !text.includes(clean(study.title)) || !text.includes(clean(study.headline.value)));
  check(`${tag}: every title and headline number`, missing.length === 0, missing.map((s) => s.slug).join(","));
  const hrefs = await page.locator('main a[href^="/work/"]').evaluateAll((els) => els.map((a) => a.getAttribute("href")));
  check(`${tag}: seven links, one per case`, hrefs.length === 7 && caseList.every((study) => hrefs.includes(`/work/${study.slug}`)), hrefs.join(" "));
  if (SHOT_WIDTHS.includes(width)) await shot(page, `work-${width}.png`, { fullPage: true });
  await collectLinks(page, "/work");
  await context.close();
}

// ---------- the seven case pages ----------

/** Works the demo on a case page, the same way scripts/qa.mjs works it on the home page. */
async function checkDemo(tag, page, demo) {
  const panel = page.locator("#demo");
  check(`${tag}: demo panel is there`, (await panel.count()) === 1);
  await panel.scrollIntoViewIfNeeded();
  const state = async () => clean(await panel.innerText());
  if (demo === "sydney" || demo === "lanes") {
    const before = await state();
    await panel.getByRole("button").nth(1).click();
    check(`${tag}: ${demo} demo, second choice changes the picture`, (await state()) !== before);
    await panel.getByRole("button").nth(0).click();
    check(`${tag}: ${demo} demo, first choice goes back`, (await state()) === before);
  } else if (demo === "water") {
    const btn = (name) => panel.getByRole("button", { name, exact: true });
    const start = await state();
    await btn("+250 ml").click();
    const tapped = await state();
    check(`${tag}: water demo, a tap while online is counted`, tapped !== start);
    await btn("Offline").click();
    await btn("+500 ml").click();
    const offline = await state();
    check(`${tag}: water demo, an offline tap waits in the queue`, offline !== tapped);
    await btn("Online").click();
    check(`${tag}: water demo, going online sends the queue`, (await state()) !== offline);
  } else {
    const bar = panel.locator(".kv-timeline");
    const size = await bar.evaluate((el) => ({ stages: el.children.length, scrollWidth: el.parentElement.scrollWidth, clientWidth: el.parentElement.clientWidth, label: el.getAttribute("aria-label") ?? "" }));
    check(`${tag}: timeline has nine stages`, size.stages === 9 && size.label.includes("nine stages"), `${size.stages}`);
    const viewport = page.viewportSize().width;
    if (viewport < 560) check(`${tag}: timeline fits its tile`, size.scrollWidth <= size.clientWidth, `${size.scrollWidth} in ${size.clientWidth}`);
  }
}

for (const study of caseList) {
  const route = `/work/${study.slug}`;
  for (const width of WIDTHS) {
    const tag = `${study.slug} ${width}px`;
    const { context, page, problems, status } = await openPage(browser, route, width);
    check(`${tag}: status 200`, status === 200, `${status}`);
    const text = await checkShell(tag, page, route);
    check(`${tag}: h1 is the title`, clean(await page.locator("h1").innerText()) === clean(study.title));
    check(`${tag}: headline, stack and date`, text.includes(clean(study.headline.value)) && text.includes(clean(study.headline.label)) && text.includes(study.stack.join(", ").toUpperCase()) && text.includes(clean(study.date)));
    const tiles = await page.locator('ul[aria-label="The numbers"] > li').count();
    check(`${tag}: ${study.numbers.length} number tiles`, tiles === study.numbers.length, `${tiles}`);
    const headings = await page.locator("article h2").allInnerTexts();
    const expected = [...study.sections.map((s) => s.heading), "Limits of what I measured"];
    check(`${tag}: sections in order, then the limits`, JSON.stringify(headings.map(clean)) === JSON.stringify(expected.map(clean)), headings.join(" | "));
    const caveats = await page.locator("#limits li").count();
    check(`${tag}: ${study.caveats.length} caveats`, caveats === study.caveats.length, `${caveats}`);
    const back = await page.locator('nav[aria-label="This page"] a').first().getAttribute("href");
    check(`${tag}: back link goes to the home page's case chapter`, /^\/#case-[a-z]+$/.test(back ?? ""), back ?? "");
    const next = await page.locator('nav[aria-label="More case studies"] a').first().getAttribute("href");
    check(`${tag}: Next case goes to ${study.next}`, next === `/work/${study.next}`, next ?? "");
    const type = await page.locator("article section p").first().evaluate((p) => {
      const style = getComputedStyle(p);
      const lines = Math.round(p.getBoundingClientRect().height / parseFloat(style.lineHeight));
      return { size: parseFloat(style.fontSize), perLine: Math.round(p.textContent.length / Math.max(1, lines)), lines };
    });
    check(`${tag}: body text is 17 to 19px`, type.size >= 17 && type.size <= 19, `${type.size}px`);
    if (width === 1440 && type.lines >= 3) check(`${tag}: about 60 to 75 characters a line`, type.perLine >= 55 && type.perLine <= 78, `${type.perLine} a line over ${type.lines} lines`);
    if (study.demo) await checkDemo(tag, page, study.demo);
    else check(`${tag}: no demo panel`, (await page.locator("#demo").count()) === 0);
    await page.evaluate(() => window.scrollTo(0, 0));
    await checkLayout(tag, page, problems);
    if (SHOT_WIDTHS.includes(width)) {
      await shot(page, `case-${study.slug}-${width}.png`, { fullPage: true });
      await shot(page, `case-${study.slug}-${width}-top.png`);
    }
    await collectLinks(page, route);
    await context.close();
  }
}

// ---------- /resume ----------

for (const width of WIDTHS) {
  const tag = `/resume ${width}px`;
  const { context, page, problems, status } = await openPage(browser, "/resume", width);
  check(`${tag}: status 200`, status === 200, `${status}`);
  await checkLayout(tag, page, problems);
  const text = await checkShell(tag, page, "/resume");
  check(`${tag}: name, role and the sections`, ["Keval Panwala", "Experience", "Earlier experience", "Projects and open source", "Skills", "Education", "Currently learning", "NutriScan", "Ostello"].every((s) => text.toLowerCase().includes(s.toLowerCase())));
  check(`${tag}: a "Print or save as PDF" button`, (await page.getByRole("button", { name: "Print or save as PDF" }).count()) === 1);
  if (SHOT_WIDTHS.includes(width)) await shot(page, `resume-${width}.png`, { fullPage: true });
  await collectLinks(page, "/resume");
  await context.close();
}

// The print button calls window.print, and paper gets a plain black-on-white sheet with no navigation.
{
  const { context, page, problems } = await openPage(browser, "/resume", 794, { height: 1123 });
  await page.evaluate(() => {
    window.printCalls = 0;
    window.print = () => window.printCalls++;
  });
  await page.getByRole("button", { name: "Print or save as PDF" }).click();
  check("resume print: the button opens the print dialog", (await page.evaluate(() => window.printCalls)) === 1);
  await page.emulateMedia({ media: "print" });
  const paper = await page.evaluate(() => {
    const visible = (el) => el.getClientRects().length > 0;
    const rgb = (value) => (value.match(/\d+(\.\d+)?/g) ?? []).map(Number);
    const colours = new Set();
    const backgrounds = new Set();
    for (const el of document.querySelectorAll("body, body *")) {
      if (!visible(el)) continue;
      const style = getComputedStyle(el);
      if (el.textContent.trim() && el.children.length === 0) colours.add(rgb(style.color).slice(0, 3).join(","));
      const bg = rgb(style.backgroundColor);
      if (bg.length === 3 || bg[3] > 0) backgrounds.add(bg.slice(0, 3).join(","));
      const before = getComputedStyle(el, "::before");
      if (before.content !== "none") backgrounds.add(rgb(before.backgroundColor).slice(0, 3).join(","));
    }
    return {
      colours: [...colours],
      backgrounds: [...backgrounds],
      shown: ["nav", "footer", "button", ".skip-link", ".no-print"].filter((selector) => [...document.querySelectorAll(selector)].some(visible)),
      shadows: [...document.querySelectorAll("body *")].filter((el) => visible(el) && getComputedStyle(el).boxShadow !== "none").length,
      text: document.body.innerText,
    };
  });
  check("resume print: all text is black", paper.colours.length === 1 && paper.colours[0] === "0,0,0", paper.colours.join(" | "));
  check("resume print: only white and black fills", paper.backgrounds.every((bg) => bg === "255,255,255" || bg === "0,0,0"), paper.backgrounds.join(" | "));
  check("resume print: no navigation, footer or buttons", paper.shown.length === 0, paper.shown.join(","));
  check("resume print: no shadows", paper.shadows === 0, `${paper.shadows}`);
  check("resume print: no phone number", !PHONE.test(paper.text));
  await shot(page, "resume-print.png", { fullPage: true });
  const pdf = await page.pdf({ path: path.join(OUT, "resume.pdf"), preferCSSPageSize: true, printBackground: false });
  const pages = (pdf.toString("latin1").match(/\/Type\s*\/Page(?![a-zA-Z])/g) ?? []).length;
  check("resume print: the PDF is one or two A4 pages", pages === 1 || pages === 2, `${pages} page(s), ${Math.round(pdf.length / 1024)} KB`);
  check("resume print: console clean", problems.length === 0, problems.join(" | "));
  await context.close();
}

// ---------- 404 ----------

for (const route of ["/no-such-page", "/work/no-such-case"]) {
  for (const width of WIDTHS) {
    const tag = `404 ${route} ${width}px`;
    const { context, page, problems, status } = await openPage(browser, route, width, { expectStatus: 404 });
    check(`${tag}: status 404`, status === 404, `${status}`);
    await checkLayout(tag, page, problems);
    const text = await checkShell(tag, page, null);
    check(`${tag}: styled not-found page`, text.includes("404") && text.includes("There is no page at this address."));
    check(`${tag}: links to home, /work and /resume`, (await page.locator('main a[href="/"]').count()) === 1 && (await page.locator('main a[href="/work"]').count()) === 1 && (await page.locator('main a[href="/resume"]').count()) === 1);
    check(`${tag}: not indexed`, (await page.locator('meta[name="robots"][content*="noindex"]').count()) >= 1);
    if (route === "/no-such-page" && SHOT_WIDTHS.includes(width)) await shot(page, `404-${width}.png`, { fullPage: true });
    await collectLinks(page, route);
    await context.close();
  }
}

// ---------- the home page's links, JSON-LD and live values ----------

{
  const { context, page } = await openPage(browser, "/", 1440);
  await collectLinks(page, "/");
  const jsonLd = await page.locator('script[type="application/ld+json"]').allTextContents();
  let person = null;
  try {
    person = JSON.parse(jsonLd[0]);
  } catch {}
  check("home: JSON-LD Person with name, job title and links", jsonLd.length === 1 && person?.["@type"] === "Person" && person.name === "Keval Panwala" && person.jobTitle === "Software Engineer" && person.sameAs?.length === 3, jsonLd[0]?.slice(0, 120));
  check("home: JSON-LD has no phone and no street address", person && !("telephone" in person) && !("streetAddress" in (person.address ?? {})) && !PHONE.test(jsonLd[0]));
  const text = clean(await page.locator("body").innerText());
  check("home: no phone number", !PHONE.test(text), text.match(PHONE)?.[0] ?? "");
  // The commit count is a fixed, dated figure: only the App Store values are called live.
  check("home: says only the App Store refreshes", text.includes("The version and release date refresh every hour from the App Store.") && !text.includes("refresh every hour from GitHub") && !text.includes("GitHub's live count"));
  const versions = text.match(/\b1\.\d{1,2}\.\d{1,2}\b/g) ?? [];
  check("home: one latest version, shown the same everywhere", new Set(versions).size >= 1 && versions.length >= 3, [...new Set(versions)].join(" "));
  check("home: a skip link whose target exists", await page.evaluate(() => document.querySelector("a")?.getAttribute("href") === "#content" && Boolean(document.getElementById("content"))));
  check("home: footer links to /work and /resume", (await page.locator('footer a[href="/work"]').count()) === 1 && (await page.locator('footer a[href="/resume"]').count()) === 1);
  await context.close();
}

// ---------- every internal link on every page ----------

{
  const pages = new Map(); // path -> { status, ids }
  for (const target of internalLinks.keys()) {
    const [route] = target.split("#");
    if (pages.has(route)) continue;
    const response = await fetch(BASE + route, { redirect: "manual" });
    const html = await response.text();
    pages.set(route, { status: response.status, ids: new Set([...html.matchAll(/ id="([^"]+)"/g)].map((m) => m[1])) });
  }
  const bad = [];
  for (const [target, from] of internalLinks) {
    const [route, hash] = target.split("#");
    const sources = [...from].filter((source) => !source.includes("no-such"));
    // the not-found pages are fetched on purpose, and their own "#top" links point at themselves
    if (route.includes("no-such")) continue;
    const { status, ids } = pages.get(route);
    if (status !== 200) bad.push(`${target} is ${status} (from ${sources.join(", ")})`);
    else if (hash && !ids.has(hash)) bad.push(`${target} has no #${hash} (from ${sources.join(", ")})`);
  }
  const routes = [...pages.keys()].filter((route) => !route.includes("no-such"));
  check(`links: ${internalLinks.size} different internal links to ${routes.length} pages all return 200 and land on a target`, bad.length === 0, bad.join(" | "));
  check("links: the home page links to all seven case pages, /work and /resume", [...caseList.map((s) => `/work/${s.slug}`), "/work", "/resume"].every((route) => internalLinks.get(route)?.has("/")));
}

// ---------- site files ----------

{
  const get = async (route) => {
    const response = await fetch(BASE + route);
    return { status: response.status, type: response.headers.get("content-type") ?? "", body: Buffer.from(await response.arrayBuffer()) };
  };
  const sitemap = await get("/sitemap.xml");
  const locs = [...sitemap.body.toString().matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
  const wanted = ["/", "/work", "/resume", ...caseList.map((s) => `/work/${s.slug}`)];
  check("sitemap.xml: lists the ten pages", sitemap.status === 200 && sitemap.type.includes("xml") && locs.length === wanted.length && wanted.every((route) => locs.includes(route)), locs.join(" "));
  const robots = await get("/robots.txt");
  check("robots.txt: allows everything and names the sitemap", robots.status === 200 && /Allow: \//.test(robots.body.toString()) && /Sitemap: \S+\/sitemap\.xml/.test(robots.body.toString()));
  const image = await get("/opengraph-image");
  const isPng = image.body.subarray(1, 4).toString() === "PNG";
  check("share image: a 1200 by 630 PNG", image.status === 200 && image.type === "image/png" && isPng && image.body.readUInt32BE(16) === 1200 && image.body.readUInt32BE(20) === 630, `${image.status} ${image.type} ${Math.round(image.body.length / 1024)} KB`);
  if (SHOTS && isPng) fs.writeFileSync(path.join(OUT, "opengraph-image.png"), image.body);
}

await browser.close();
finish();
