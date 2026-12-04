import { caseStudies } from "../../src/content/caseStudies";
import { checkLanesDemo, checkSydneyDemo, checkWaterDemo } from "./demos";
import { expect, open, test } from "./fixtures";

test.describe("/work", () => {
  test("lists the seven case studies, each with its headline and a link to its page", async ({ page }) => {
    const response = await open(page, "/work");
    expect(response?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Seven case studies.");
    const cards = page.locator("main ol > li");
    await expect(cards).toHaveCount(7);
    for (const [i, study] of caseStudies.entries()) {
      const card = cards.nth(i);
      await expect(card.getByRole("heading", { level: 2 })).toHaveText(study.title);
      await expect(card).toContainText(study.headline.value);
      await expect(card).toContainText(study.headline.label);
      await expect(card.getByRole("link", { name: `Read the full story: ${study.title}` })).toHaveAttribute("href", `/work/${study.slug}`);
    }
  });
});

test.describe("case pages", () => {
  for (const [i, study] of caseStudies.entries()) {
    test(`/work/${study.slug} renders its title, headline and demo`, async ({ page }) => {
      const response = await open(page, `/work/${study.slug}`);
      expect(response?.status()).toBe(200);
      await expect(page).toHaveTitle(`${study.title} · Keval Panwala`);
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(study.title);

      const header = page.locator("main > header");
      await expect(header.getByText(study.headline.value, { exact: true })).toBeVisible();
      await expect(header.getByText(study.headline.label, { exact: true })).toBeVisible();
      await expect(header.getByText(study.summary, { exact: true })).toBeVisible();
      await expect(header.getByText(`${i + 1} of 7`, { exact: true })).toBeVisible();

      await expect(page.getByRole("list", { name: "The numbers" }).getByRole("listitem")).toHaveCount(study.numbers.length);
      const headings = await page.locator("article h2").allInnerTexts();
      expect(headings).toEqual([...study.sections.map((section) => section.heading), "Limits of what I measured"]);
      await expect(page.locator("#limits li")).toHaveCount(study.caveats.length);

      const demo = page.locator("#demo");
      if (study.demo === null) {
        await expect(demo).toHaveCount(0);
      } else {
        await expect(demo).toBeVisible();
        if (study.demo === "sydney") await checkSydneyDemo(demo);
        if (study.demo === "water") await checkWaterDemo(demo);
        if (study.demo === "lanes") await checkLanesDemo(demo);
        if (study.demo === "chat-timeline") {
          const timeline = demo.getByRole("img", { name: /^Timeline of one 54 second answer in nine stages/ });
          await expect(timeline).toBeVisible();
          await expect(timeline.locator("> div")).toHaveCount(9);
        }
      }

      // the two ways on, and the way back to this case's tile on the home page
      await expect(page.getByRole("navigation", { name: "This page" }).getByRole("link", { name: `Next case: ${caseStudies[(i + 1) % 7].title}` })).toHaveAttribute("href", `/work/${study.next}`);
      await expect(page.getByRole("navigation", { name: "This page" }).getByRole("link", { name: "Case studies" })).toHaveAttribute("href", /^\/#case-[a-z]+$/);
    });
  }

  test("the big next-case links walk the whole loop of seven and come back", async ({ page }) => {
    const start = caseStudies[0];
    await open(page, `/work/${start.slug}`);
    const visited: string[] = [];
    for (let step = 0; step < 7; step++) {
      const slug = new URL(page.url()).pathname.replace("/work/", "");
      visited.push(slug);
      const study = caseStudies.find((item) => item.slug === slug);
      expect(study, `a case page for ${slug}`).toBeDefined();
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(study?.title ?? "");
      const next = page.getByRole("navigation", { name: "More case studies" }).getByRole("link").first();
      await expect(next).toContainText("Next case");
      await next.click();
      await expect(page).not.toHaveURL(new RegExp(`/work/${slug}$`));
    }
    expect(visited).toEqual(caseStudies.map((study) => study.slug));
    await expect(page).toHaveURL(new RegExp(`/work/${start.slug}$`));
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(start.title);
  });

  test('the "Next case" link in the app bar walks the same loop', async ({ page }) => {
    await open(page, `/work/${caseStudies[3].slug}`);
    const visited = new Set<string>();
    for (let step = 0; step < 7; step++) {
      const path = new URL(page.url()).pathname;
      visited.add(path);
      await page.getByRole("navigation", { name: "This page" }).getByRole("link", { name: /^Next case:/ }).click();
      await expect(page).not.toHaveURL(new RegExp(`${path}$`));
    }
    expect(visited.size).toBe(7);
    await expect(page).toHaveURL(new RegExp(`/work/${caseStudies[3].slug}$`));
  });

  test("the back link returns to the case's tile on the home page", async ({ page }) => {
    await open(page, "/work/water-widget-offline-taps");
    await page.getByRole("navigation", { name: "This page" }).getByRole("link", { name: "Case studies" }).click();
    await expect(page).toHaveURL(/\/#case-water$/);
    await expect(page.locator("#case-water")).toBeInViewport();
  });

  test('each "Read the full story" link on the home page opens its case', async ({ page }) => {
    await open(page, "/");
    for (const study of caseStudies) {
      await page.getByRole("link", { name: `Read the full story: ${study.title}` }).click();
      await expect(page).toHaveURL(new RegExp(`/work/${study.slug}$`));
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(study.title);
      await page.goBack();
      await expect(page.getByRole("heading", { level: 1 })).toHaveText("Hand me the problem.");
    }
  });
});
