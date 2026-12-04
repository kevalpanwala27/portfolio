// Visual and interaction QA for the home page, driven through the installed Google Chrome.
// The other pages are covered by scripts/qa-pages.mjs. `npm run qa` runs both.
//
//   npm run build && npx next start -p 3210   (in another terminal)
//   node scripts/qa.mjs [--no-shots]
//
// Writes screenshots to .qa/ (gitignored) and prints one line per check.
// Exits 1 if any check fails, the page logs a console error, or the page scrolls sideways.
import path from "node:path";
import { OUT, SHOTS, check, checkLayout, finish, launch, openPage as open } from "./qa-lib.mjs";

const SHOT_WIDTHS = [1440, 390];
const OVERFLOW_WIDTHS = [360, 390, 768, 1024, 1440, 1920];

const browser = await launch();
const openPage = (width) => open(browser, "/", width);

// ---------- layout: no sideways scroll, nothing wider than the viewport ----------

for (const width of OVERFLOW_WIDTHS) {
  const { context, page, problems } = await openPage(width);
  await checkLayout(`${width}px`, page, problems);
  if (width < 560) {
    // The two wide charts reshape on a phone, so their tiles do not scroll sideways.
    const charts = await page.evaluate(() =>
      [".kv-months", ".kv-timeline"].map((selector) => {
        const tile = document.querySelector(selector)?.parentElement;
        return { selector, found: Boolean(tile), scrollWidth: tile?.scrollWidth ?? 0, clientWidth: tile?.clientWidth ?? 0 };
      }),
    );
    for (const chart of charts) check(`${width}px: ${chart.selector} fits its tile`, chart.found && chart.scrollWidth <= chart.clientWidth, `${chart.scrollWidth} in ${chart.clientWidth}`);
  }
  await context.close();
}

// ---------- screenshots ----------

if (SHOTS) {
  for (const width of SHOT_WIDTHS) {
    const { context, page } = await openPage(width);
    await page.screenshot({ path: path.join(OUT, `full-${width}.png`), fullPage: true });
    const sections = await page.evaluate(() =>
      [...document.querySelectorAll("#top > header, #top > main > section, #top footer")].map((el, i) => ({
        id: el.id || `part-${i}`,
        top: el.getBoundingClientRect().top + window.scrollY,
        height: el.getBoundingClientRect().height,
      })),
    );
    for (const [i, s] of sections.entries()) {
      // One viewport-sized shot per screenful of the chapter, so tall chapters are covered top to bottom.
      const step = 860;
      const count = Math.max(1, Math.ceil(s.height / step));
      for (let k = 0; k < count; k++) {
        await page.evaluate((y) => window.scrollTo(0, y), Math.round(s.top + k * step));
        await page.screenshot({ path: path.join(OUT, `${width}-${String(i + 1).padStart(2, "0")}-${s.id}-${k + 1}.png`) });
      }
    }
    console.log(`shots ${width}px: full page and ${sections.length} chapters`);
    await context.close();
  }
}

// ---------- interactions ----------

for (const width of SHOT_WIDTHS) {
  const { context, page, problems } = await openPage(width);
  const tag = `${width}px`;

  // Hero phone: open each of the eight apps from the home screen, then walk with "Next app".
  const phone = page.locator("#phone");
  const watch = page.locator("#phone + div");
  const phoneText = async () => (await phone.innerText()).replace(/\s+/g, " ");
  const appCount = await phone.getByRole("button").count();
  check(`${tag} hero: eight app icons`, appCount === 8, `${appCount} buttons`);
  check(`${tag} watch: starts at zero`, (await watch.innerText()).includes("Zero so far. Go on."));
  const openedScreens = new Set();
  for (let i = 0; i < 8; i++) {
    await phone.getByRole("button").nth(i).click();
    const screen = await phoneText();
    openedScreens.add(screen);
    check(`${tag} hero: app ${i + 1} opens`, screen.includes(`${i + 1} of 8`) && screen.includes("Next app"), screen.slice(0, 70));
    if (SHOTS) await phone.screenshot({ path: path.join(OUT, `${width}-app-${i + 1}.png`) });
    await phone.getByRole("button", { name: "Home" }).click();
    check(`${tag} hero: Home returns from app ${i + 1}`, (await phone.getByRole("button").count()) === 8);
  }
  check(`${tag} hero: eight different app screens`, openedScreens.size === 8);
  const watchText = (await watch.innerText()).replace(/\s+/g, " ");
  check(`${tag} watch: counts all eight apps`, /\b8\b/.test(watchText) && watchText.includes("All eight. Email me."), watchText.slice(0, 90));
  await phone.getByRole("button").first().click();
  for (let i = 2; i <= 8; i++) {
    await phone.getByRole("button", { name: "Next app" }).click();
    check(`${tag} hero: Next app reaches ${i} of 8`, (await phoneText()).includes(`${i} of 8`));
  }
  await phone.getByRole("button", { name: "Next app" }).click();
  check(`${tag} hero: Next app wraps to 1 of 8`, (await phoneText()).includes("1 of 8"));
  await phone.getByRole("button", { name: "Home" }).click();

  // App library tabs.
  const library = page.locator("#shipped");
  await library.scrollIntoViewIfNeeded();
  const tabs = library.getByRole("button");
  const tabCount = await tabs.count();
  check(`${tag} library: five tabs`, tabCount === 5, `${tabCount}`);
  const seenLists = new Set();
  for (let i = 0; i < tabCount; i++) {
    await tabs.nth(i).click();
    const pressed = await tabs.nth(i).getAttribute("aria-pressed");
    const visibleItems = await library.locator("ul:visible > li").allInnerTexts();
    seenLists.add(visibleItems.join("|"));
    check(`${tag} library: tab ${i + 1} shows its list`, pressed === "true" && visibleItems.length > 0, `${visibleItems.length} items`);
    if (SHOTS && i > 0) await library.screenshot({ path: path.join(OUT, `${width}-library-tab${i + 1}.png`) });
  }
  check(`${tag} library: each tab shows a different list`, seenLists.size === tabCount);
  await tabs.first().click();

  // Sydney toggle: old code loses a day, the fix does not.
  const sydney = page.locator("#case-sydney");
  await sydney.scrollIntoViewIfNeeded();
  const sydneyOld = await sydney.innerText();
  await sydney.getByRole("button").nth(1).click();
  const sydneyFixed = await sydney.innerText();
  check(`${tag} sydney: the fix changes the result`, sydneyOld !== sydneyFixed);
  if (SHOTS) await sydney.screenshot({ path: path.join(OUT, `${width}-sydney-fixed.png`) });
  await sydney.getByRole("button").nth(0).click();
  check(`${tag} sydney: old code goes back`, (await sydney.innerText()) === sydneyOld);

  // Water widget: taps while offline wait in the queue, going online sends them, undo takes one back.
  const water = page.locator("#case-water");
  await water.scrollIntoViewIfNeeded();
  const btn = (name) => water.getByRole("button", { name, exact: true });
  const state = async () => (await water.innerText()).replace(/\s+/g, " ");
  const start = await state();
  await btn("+250 ml").click();
  const onlineTap = await state();
  check(`${tag} water: a tap while online is counted`, onlineTap !== start);
  await btn("Offline").click();
  await btn("+500 ml").click();
  await btn("+250 ml").click();
  const offline = await state();
  check(`${tag} water: offline taps change the widget`, offline !== onlineTap);
  if (SHOTS) await water.screenshot({ path: path.join(OUT, `${width}-water-offline.png`) });
  await btn("Undo").click();
  const undone = await state();
  check(`${tag} water: undo takes the last tap back`, undone !== offline);
  await btn("Online").click();
  const back = await state();
  check(`${tag} water: going online sends the queue`, back !== undone);
  if (SHOTS) await water.screenshot({ path: path.join(OUT, `${width}-water-online.png`) });
  for (let i = 0; i < 4; i++) await btn("Undo").click();
  const empty = await state();
  check(`${tag} water: undo on an empty history explains itself`, empty.includes("Nothing left to undo. Undo goes back 20 sips."));

  // Lanes toggle.
  const lanes = page.locator("#case-sync");
  await lanes.scrollIntoViewIfNeeded();
  const lanesOld = await lanes.innerText();
  await lanes.getByRole("button").nth(1).click();
  check(`${tag} lanes: three lanes changes the picture`, (await lanes.innerText()) !== lanesOld);
  if (SHOTS) await lanes.screenshot({ path: path.join(OUT, `${width}-lanes-three.png`) });
  await lanes.getByRole("button").nth(0).click();
  check(`${tag} lanes: one queue goes back`, (await lanes.innerText()) === lanesOld);

  // The write switch that refuses to move.
  const ai = page.locator("#ai");
  await ai.scrollIntoViewIfNeeded();
  check(`${tag} guard: starts waiting`, (await ai.innerText()).includes("waiting. Try the write switch above."));
  await ai.getByRole("button").first().click();
  await ai.getByRole("button").first().click();
  const aiText = (await ai.innerText()).replace(/\s+/g, " ");
  check(`${tag} guard: counts refused attempts`, aiText.includes("Attempts from this page: 2"));
  if (SHOTS) await ai.screenshot({ path: path.join(OUT, `${width}-guard-refused.png`) });

  // In-page anchors land on their section; case study and resume links point at their pages.
  const anchors = await page.evaluate(() => [...new Set([...document.querySelectorAll('a[href^="#"]')].map((a) => a.getAttribute("href")))]);
  const dangling = await page.evaluate((list) => list.filter((h) => !document.getElementById(h.slice(1))), anchors);
  check(`${tag} anchors: ${anchors.length} in-page links all have a target`, dangling.length === 0, dangling.join(","));
  const stories = await page.locator('a[href^="/work/"]').evaluateAll((els) => els.map((a) => a.getAttribute("href")));
  check(`${tag} case studies: seven "Read the full story" links`, new Set(stories).size === 7 && stories.length === 7, stories.join(" "));
  const resume = await page.locator('a[href="/resume"]').count();
  check(`${tag} resume: three links to /resume`, resume === 3, `${resume}`);

  check(`${tag} interactions: console clean`, problems.length === 0, problems.join(" | "));
  await context.close();
}

await browser.close();
finish();
