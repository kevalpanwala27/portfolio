import AxeBuilder from "@axe-core/playwright";
import { caseStudies } from "../../src/content/caseStudies";
import { posts } from "../../src/content/posts";
import { paletteNames } from "../../src/lib/palettes";
import { blockText, formatPostDate, postHeadings, readingTime } from "../../src/lib/posts";
import { PHONE, POST_ROUTES, expect, open, squash, still, test } from "./fixtures";

/**
 * The blog: the chapter on the home page, the list at /blog and one page per post.
 * Every test here also runs under the `watch` fixture, which fails on a console error, a failed request,
 * a bad status or a request to another host.
 */

const newest = posts[0];
const when = (post: (typeof posts)[number]) => `${formatPostDate(post.date)} · ${readingTime(post.minutes)}`;

test.describe("/blog", () => {
  test("lists every post, newest first, each with its date, title, subtitle, topics and a way in", async ({ page }) => {
    const response = await open(page, "/blog");
    expect(response?.status()).toBe(200);
    await expect(page).toHaveTitle("Blog · Keval Panwala");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Notes from my work.");
    await expect(page.getByText(posts.length === 1 ? "1 post" : `${posts.length} posts`, { exact: true })).toBeVisible();

    const cards = page.locator("main ol > li > article");
    await expect(cards).toHaveCount(posts.length);
    for (const [i, post] of posts.entries()) {
      const card = cards.nth(i);
      await expect(card.getByRole("heading", { level: 2 })).toHaveText(post.title);
      await expect(card.getByText(when(post), { exact: true })).toBeVisible();
      await expect(card.getByText(post.subtitle, { exact: true })).toBeVisible();
      await expect(card.getByRole("list", { name: "Topics" }).getByRole("listitem")).toHaveText(post.topics);
      await expect(card.getByRole("link", { name: `Read the post: ${post.title}` })).toHaveAttribute("href", `/blog/${post.slug}`);
      if (post.mediumUrl) await expect(card.getByRole("link", { name: `Also on Medium: ${post.title}` })).toHaveAttribute("href", post.mediumUrl);
    }
    // the dates on the page run from new to old
    expect(posts.map((post) => post.date)).toEqual(posts.map((post) => post.date).sort().reverse());
    await expect(page.getByRole("navigation", { name: "This page" }).getByRole("link", { name: "Home" })).toHaveAttribute("href", "/#blog");
  });

  test("a card opens its post, and the post's back link returns to the list", async ({ page }) => {
    await open(page, "/blog");
    await page.getByRole("link", { name: `Read the post: ${newest.title}` }).click();
    await expect(page).toHaveURL(new RegExp(`/blog/${newest.slug}$`));
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(newest.title);
    await page.getByRole("navigation", { name: "This page" }).getByRole("link", { name: "Blog", exact: true }).click();
    await expect(page).toHaveURL(/\/blog$/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Notes from my work.");
  });
});

test.describe("a post's page", () => {
  for (const post of posts) {
    test(`/blog/${post.slug} shows the post in full, word for word`, async ({ page }) => {
      const response = await open(page, `/blog/${post.slug}`);
      expect(response?.status()).toBe(200);
      await expect(page).toHaveTitle(`${post.title} · Keval Panwala`);
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(post.title);
      const header = page.locator("main > header");
      await expect(header.getByText(post.subtitle, { exact: true })).toBeVisible();
      await expect(header.locator("time")).toHaveAttribute("datetime", post.date);
      await expect(header.locator("time")).toHaveText(formatPostDate(post.date));
      await expect(header).toContainText(readingTime(post.minutes));

      // one article, holding every block of the post in order and nothing else
      const article = page.locator("main article");
      await expect(article).toHaveCount(1);
      const blocks = await article.locator("> *").evaluateAll((els) => els.map((el) => ({ tag: el.tagName.toLowerCase(), text: (el.textContent ?? "").replace(/\s+/g, " ").trim() })));
      const tagOf = (block: (typeof post.body)[number]) => (block.type === "heading" ? `h${block.level}` : block.type === "paragraph" ? "p" : block.type === "quote" ? "blockquote" : block.type === "code" ? "pre" : block.ordered ? "ol" : "ul");
      expect(blocks.map((block) => block.tag)).toEqual(post.body.map(tagOf));
      // a list's items are joined with a line break in the data and sit side by side in the page's text
      const words = (text: string) => squash(text).replace(/\s/g, "");
      expect(blocks.map((block) => words(block.text))).toEqual(post.body.map((block) => words(blockText(block))));
      await expect(article.locator("> *").first()).toBeVisible();
      await expect(article.locator("> *").last()).toBeVisible();
    });

    test(`/blog/${post.slug} names its original, its date and its author for search engines`, async ({ page }) => {
      await open(page, `/blog/${post.slug}`);
      const head = await page.evaluate(() => ({
        canonical: document.querySelector('link[rel="canonical"]')?.getAttribute("href") ?? "",
        ogType: document.querySelector('meta[property="og:type"]')?.getAttribute("content") ?? "",
        ogUrl: document.querySelector('meta[property="og:url"]')?.getAttribute("content") ?? "",
        published: document.querySelector('meta[property="article:published_time"]')?.getAttribute("content") ?? "",
        description: document.querySelector('meta[name="description"]')?.getAttribute("content") ?? "",
        robots: document.querySelector('meta[name="robots"]')?.getAttribute("content") ?? "",
      }));
      // first published on Medium: Medium is the original. Otherwise the page is its own original.
      if (post.mediumUrl) expect(head.canonical).toBe(post.mediumUrl);
      else expect(new URL(head.canonical).pathname).toBe(`/blog/${post.slug}`);
      expect(head.ogType).toBe("article");
      expect(new URL(head.ogUrl).pathname).toBe(`/blog/${post.slug}`);
      expect(head.published).toContain(post.date);
      expect(head.description).toBe(post.subtitle);
      expect(head.robots).not.toContain("noindex");

      const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
      expect(blocks).toHaveLength(1);
      const json = JSON.parse(blocks[0]);
      expect(json).toMatchObject({ "@context": "https://schema.org", "@type": "BlogPosting", headline: post.title, description: post.subtitle, datePublished: post.date, wordCount: post.words, inLanguage: "en" });
      expect(json.author).toMatchObject({ "@type": "Person", name: "Keval Panwala" });
      expect(json.author).not.toHaveProperty("telephone");
      expect(new URL(json.url).pathname).toBe(`/blog/${post.slug}`);
      if (post.mediumUrl) expect(json.sameAs).toEqual([post.mediumUrl]);
    });

    test(`/blog/${post.slug} links to Medium, to its case study and to every part of itself`, async ({ page }) => {
      await open(page, `/blog/${post.slug}`);
      const main = page.getByRole("main");
      if (post.mediumUrl) {
        // in the bar at the top, and again after the last line
        await expect(page.getByRole("navigation", { name: "This page" }).getByRole("link", { name: "Also on Medium" })).toHaveAttribute("href", post.mediumUrl);
        await expect(main.getByText(`First published on Medium on ${formatPostDate(post.date)}.`)).toBeVisible();
        await expect(main.getByRole("link", { name: "Read it on Medium" })).toHaveAttribute("href", post.mediumUrl);
      } else {
        await expect(main.getByRole("link", { name: /Medium/ })).toHaveCount(0);
      }

      const study = caseStudies.find((entry) => entry.slug === post.relatedCase);
      if (study) {
        const link = main.getByRole("link").filter({ hasText: "The case study behind this post" }).filter({ hasText: study.title });
        await expect(link).toHaveAttribute("href", `/work/${study.slug}`);
        await expect(link).toContainText(study.headline.value);
      }

      // the contents list: one link per heading, each landing on its heading just under the pinned bar
      const headings = postHeadings(post);
      const contents = page.getByRole("navigation", { name: "On this page" });
      if (headings.length > 1) {
        await expect(contents.getByRole("link")).toHaveText(headings.map((heading) => heading.text));
        for (const heading of [headings[0], headings[headings.length - 1]]) {
          await contents.getByRole("link", { name: heading.text, exact: true }).click();
          await expect(page).toHaveURL(new RegExp(`#${heading.id}$`));
          const target = page.locator(`#${heading.id}`);
          await expect(target).toBeInViewport();
          await expect(target).toHaveText(heading.text);
          const gap = await page.evaluate((id) => (document.getElementById(id)?.getBoundingClientRect().top ?? 0) - (document.querySelector("header")?.getBoundingClientRect().bottom ?? 0), heading.id);
          expect(gap, `${heading.id} is not under the pinned bar`).toBeGreaterThanOrEqual(0);
        }
      } else {
        await expect(contents).toHaveCount(0);
      }
    });
  }

  test("the case study behind a post links to the post, and the post links back", async ({ page }) => {
    const post = posts.find((entry) => entry.relatedCase !== null);
    test.skip(!post, "no post has a case study");
    if (!post) return;
    const study = caseStudies.find((entry) => entry.slug === post.relatedCase)!;
    await open(page, `/work/${study.slug}`);
    await page.getByRole("link").filter({ hasText: "On the blog" }).filter({ hasText: post.title }).click();
    await expect(page).toHaveURL(new RegExp(`/blog/${post.slug}$`));
    await page.getByRole("link").filter({ hasText: "The case study behind this post" }).filter({ hasText: study.title }).click();
    await expect(page).toHaveURL(new RegExp(`/work/${study.slug}$`));
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(study.title);
  });

  test("stays quiet from the first line to the last: no console error, no failed request, no request to another host", async ({ page, watch }) => {
    await open(page, POST_ROUTES[0]);
    const height = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < height; y += 800) await page.evaluate((top) => window.scrollTo({ top, behavior: "instant" }), y);
    await expect(page.getByRole("contentinfo")).toBeInViewport();
    await page.waitForLoadState("networkidle");
    // Chrome reports an unused preload a few seconds after the page has loaded
    await page.waitForTimeout(4500);
    expect(watch.problems).toEqual([]);
  });
});

test.describe("the blog on the home page", () => {
  test("the chapter sits straight after the case studies and shows the newest post", async ({ page }) => {
    await open(page, "/");
    const order = await page.locator("main > section[id]").evaluateAll((els) => els.map((el) => el.id));
    expect(order.slice(order.indexOf("cases"), order.indexOf("cases") + 2)).toEqual(["cases", "blog"]);

    const chapter = page.locator("#blog");
    await expect(chapter.getByRole("heading", { level: 2 })).toHaveText("I write up the fixes, including the parts that went wrong.");
    const card = chapter.locator("article");
    await expect(card).toHaveCount(1);
    await expect(card.getByRole("heading", { level: 3 })).toHaveText(newest.title);
    await expect(card.getByText(when(newest), { exact: true })).toBeVisible();
    await expect(card.getByText(newest.subtitle, { exact: true })).toBeVisible();
    // the home card is a teaser: the post's own headings are listed on the blog page, not here
    for (const heading of postHeadings(newest)) await expect(card.getByRole("link", { name: heading.text, exact: true })).toHaveCount(0);
    // earlier posts and the way to all of them appear only once there is more than one post
    await expect(chapter.getByRole("list", { name: "Earlier posts" }).getByRole("listitem")).toHaveCount(Math.min(3, posts.length - 1));
    await expect(chapter.getByRole("link", { name: `All ${posts.length} posts` })).toHaveCount(posts.length > 1 ? 1 : 0);

    await card.getByRole("link", { name: `Read the post: ${newest.title}` }).click();
    await expect(page).toHaveURL(new RegExp(`/blog/${newest.slug}$`));
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(newest.title);
  });

  test("a link to one part of a post opens the post at that part", async ({ page }) => {
    const headings = postHeadings(newest);
    test.skip(headings.length < 2, "the newest post has no contents list");
    const heading = headings[headings.length - 1];
    // the list of a post's parts is on the blog page's card; the home page card leaves it out
    await open(page, "/blog");
    await page.locator("article").filter({ hasText: newest.title }).first().getByRole("link", { name: heading.text, exact: true }).click();
    await expect(page).toHaveURL(new RegExp(`/blog/${newest.slug}#${heading.id}$`));
    await expect(page.locator(`#${heading.id}`)).toBeInViewport();
  });

  test("the header, the footer and the phone's home screen all lead to the blog", async ({ page }) => {
    await open(page, "/");
    await page.getByRole("navigation", { name: "Chapters" }).getByRole("link", { name: "Blog", exact: true }).click();
    await expect(page).toHaveURL(/#blog$/);
    await expect(page.locator("#blog").getByRole("heading", { level: 2 })).toBeInViewport();

    await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    const shortcut = page.locator("#phone").getByRole("link", { name: "Notes", exact: true });
    await expect(shortcut).toBeVisible();
    await expect(shortcut).toHaveAttribute("href", "#blog");
    await shortcut.click();
    await expect(page.locator("#blog").getByRole("heading", { level: 2 })).toBeInViewport();

    const footer = page.getByRole("contentinfo").getByRole("link", { name: "Blog", exact: true });
    await expect(footer).toHaveAttribute("href", "/blog");
    await footer.click();
    await expect(page).toHaveURL(/\/blog$/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Notes from my work.");
  });

  for (const route of ["/work", "/resume", POST_ROUTES[0]]) {
    test(`the footer of ${route} links to the blog`, async ({ page }) => {
      await open(page, route);
      await expect(page.getByRole("contentinfo").getByRole("link", { name: "Blog", exact: true })).toHaveAttribute("href", "/blog");
    });
  }
});

test.describe("the blog on a phone (390px)", () => {
  test.use({ viewport: PHONE });

  test("the home page chapter is the card alone: its contents list is left out, and nothing is cut off", async ({ page }) => {
    await open(page, "/");
    const chapter = page.locator("#blog");
    await chapter.scrollIntoViewIfNeeded();
    const card = chapter.locator("article");
    await expect(card.getByRole("heading", { level: 3 })).toBeVisible();
    await expect(card.getByRole("link", { name: `Read the post: ${newest.title}` })).toBeVisible();
    await expect(card.getByText("In this post")).toBeHidden();
    // the card and everything drawn in it sit inside the screen
    const edges = await card.evaluate((el) => [el, ...el.querySelectorAll("*")].filter((node) => node.getClientRects().length > 0).map((node) => node.getBoundingClientRect()).map((rect) => [rect.left, rect.right]));
    for (const [left, right] of edges) {
      expect(left).toBeGreaterThanOrEqual(0);
      expect(right).toBeLessThanOrEqual(PHONE.width);
    }
    // the chapter is short: a card, not a wall
    const box = await chapter.boundingBox();
    expect((box?.height ?? 9999) / PHONE.height).toBeLessThan(1.5);
    // the link in the pinned row of chapter links brings it up
    await page.locator(".kv-chapters-row").getByRole("link", { name: "Blog", exact: true }).click();
    await expect(page).toHaveURL(/#blog$/);
    await expect(chapter.getByRole("heading", { level: 2 })).toBeInViewport();
  });

  test("the phone's home screen keeps its three shortcuts on one line", async ({ page }) => {
    await open(page, "/");
    const tops = await page.locator("#phone").getByRole("link").evaluateAll((els) => els.filter((el) => ["Notes", "Files", "Settings"].includes((el.textContent ?? "").trim())).map((el) => Math.round(el.getBoundingClientRect().top)));
    expect(tops).toHaveLength(3);
    expect(new Set(tops).size).toBe(1);
  });

  test("the list reads as a column of cards, with tap targets a thumb can hit", async ({ page }) => {
    await open(page, "/blog");
    const card = page.locator("main ol > li > article").first();
    await expect(card.getByRole("heading", { level: 2 })).toBeVisible();
    await expect(card.getByText("In this post")).toBeHidden();
    const read = await card.getByRole("link", { name: `Read the post: ${newest.title}` }).boundingBox();
    expect(read?.height ?? 0).toBeGreaterThanOrEqual(44);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(PHONE.width);
  });

  test("a post starts on the first screen, in type sized for reading, and fits the screen", async ({ page }) => {
    await open(page, POST_ROUTES[0]);
    // no contents list between the title and the first line
    await expect(page.getByRole("navigation", { name: "On this page" })).toBeHidden();
    const article = page.locator("main article");
    const type = await article.locator("p").first().evaluate((el) => ({ size: parseFloat(getComputedStyle(el).fontSize), line: parseFloat(getComputedStyle(el).lineHeight), width: el.getBoundingClientRect().width }));
    expect(type.size).toBeGreaterThanOrEqual(17);
    expect(type.line / type.size).toBeGreaterThanOrEqual(1.5);
    expect(type.width).toBeGreaterThan(PHONE.width * 0.8);
    const title = await page.getByRole("heading", { level: 1 }).evaluate((el) => ({ size: parseFloat(getComputedStyle(el).fontSize), right: el.getBoundingClientRect().right }));
    expect(title.size).toBeLessThanOrEqual(42);
    expect(title.right).toBeLessThanOrEqual(PHONE.width);
    // nothing in the post is wider than the screen, and the page cannot be pushed sideways
    const widest = await article.locator("> *").evaluateAll((els) => Math.max(...els.map((el) => el.getBoundingClientRect().right)));
    expect(widest).toBeLessThanOrEqual(PHONE.width);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(PHONE.width);
    // both ways out are within reach: back to the list at the top, Medium and the case study at the end
    await expect(page.getByRole("navigation", { name: "This page" }).getByRole("link", { name: "Blog", exact: true })).toBeVisible();
    if (newest.mediumUrl) {
      const medium = page.getByRole("main").getByRole("link", { name: "Read it on Medium" });
      await medium.scrollIntoViewIfNeeded();
      await expect(medium).toBeVisible();
      expect((await medium.boundingBox())?.height ?? 0).toBeGreaterThanOrEqual(40);
    }
  });
});

test.describe("the blog in every colour", () => {
  for (const name of paletteNames) {
    test(`${name}: the list and a post pass text contrast`, async ({ page }) => {
      for (const route of ["/blog", POST_ROUTES[0]]) {
        await open(page, `${route}?colour=${name}`);
        expect(await page.evaluate(() => document.documentElement.getAttribute("data-kv-colour"))).toBe(name);
        const results = await still(page, () => new AxeBuilder({ page }).withRules(["color-contrast"]).analyze());
        expect(results.violations.flatMap((v) => v.nodes.map((node) => `${route} ${node.target.join(" ")}: ${node.failureSummary}`))).toEqual([]);
        expect(results.passes.find((rule) => rule.id === "color-contrast")?.nodes.length ?? 0).toBeGreaterThan(10);
      }
    });
  }
});
