import { posts } from "../../src/content/posts";
import { CASE_ROUTES, PAGE_ROUTES, POST_ROUTES, expect, open, squash, test } from "./fixtures";

test.describe("every page", () => {
  for (const route of PAGE_ROUTES) {
    test(`${route} has one h1, a title, a description, a canonical address and a share image`, async ({ page }) => {
      const response = await open(page, route);
      expect(response?.status()).toBe(200);
      await expect(page.locator("html")).toHaveAttribute("lang", "en");
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page.getByRole("main")).toHaveCount(1);
      await expect(page.getByRole("banner")).toHaveCount(1);
      await expect(page.getByRole("contentinfo")).toHaveCount(1);
      await expect(page.locator("#content")).toHaveCount(1);
      const head = await page.evaluate(() => ({
        title: document.title,
        description: document.querySelector('meta[name="description"]')?.getAttribute("content") ?? "",
        canonical: document.querySelector('link[rel="canonical"]')?.getAttribute("href") ?? "",
        image: document.querySelector('meta[property="og:image"]')?.getAttribute("content") ?? "",
        card: document.querySelector('meta[name="twitter:card"]')?.getAttribute("content") ?? "",
      }));
      expect(head.title).toContain("Keval Panwala");
      expect(head.description.length).toBeGreaterThan(40);
      // A post that was published on Medium first names Medium as the original. Every other page names itself.
      const original = posts.find((post) => `/blog/${post.slug}` === route)?.mediumUrl;
      if (original) expect(head.canonical).toBe(original);
      else expect(new URL(head.canonical).pathname).toBe(route);
      expect(head.image).toContain("/opengraph-image");
      expect(head.card).toBe("summary_large_image");
      // house rules for the text: no em dash, no phone number
      const text = squash(await page.locator("body").innerText());
      expect(text).not.toContain("\u2014");
      expect(text).not.toMatch(/\+91|(?<![\d.])\d{10}(?![\d.])/);
    });
  }

  for (const route of ["/work", CASE_ROUTES[0], "/blog", POST_ROUTES[0], "/resume", "/nope"]) {
    test(`${route} stays quiet: nothing is logged, even seconds after the footer comes into view`, async ({ page, watch }) => {
      await open(page, route);
      await page.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "instant" }));
      await expect(page.getByRole("contentinfo")).toBeInViewport();
      await page.waitForLoadState("networkidle");
      // Chrome reports an unused preload a few seconds after the page has loaded
      await page.waitForTimeout(4500);
      expect(watch.problems).toEqual([]);
    });
  }
});

test.describe("links", () => {
  test("every internal link on every page answers 200 and lands on an id that exists", async ({ request }) => {
    const pages = new Map<string, { status: number; ids: Set<string>; hrefs: string[] }>();
    const load = async (route: string) => {
      if (!pages.has(route)) {
        const response = await request.get(route);
        const html = await response.text();
        pages.set(route, {
          status: response.status(),
          ids: new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1])),
          hrefs: [...html.matchAll(/<a\b[^>]*\shref="([^"]+)"/g)].map((match) => match[1].replace(/&amp;/g, "&")),
        });
      }
      return pages.get(route)!;
    };
    const bad: string[] = [];
    let checked = 0;
    for (const from of PAGE_ROUTES) {
      const { hrefs } = await load(from);
      for (const href of new Set(hrefs)) {
        if (!href.startsWith("/") && !href.startsWith("#")) continue;
        const [path, hash] = (href.startsWith("#") ? from + href : href).split("#");
        const target = await load(path);
        checked++;
        if (target.status !== 200) bad.push(`${from} -> ${href} is ${target.status}`);
        else if (hash && !target.ids.has(hash)) bad.push(`${from} -> ${href} has no #${hash}`);
      }
    }
    expect(bad).toEqual([]);
    expect(checked).toBeGreaterThan(80);
  });

  test("outside links are https and go to the six known places", async ({ request }) => {
    const outside = new Set<string>();
    for (const route of PAGE_ROUTES) {
      const html = await (await request.get(route)).text();
      for (const match of html.matchAll(/<a\b[^>]*\shref="(https?:[^"]+)"/g)) outside.add(new URL(match[1]).host);
      expect(html, `${route} has no http:// link`).not.toMatch(/<a\b[^>]*\shref="http:\/\//);
    }
    expect([...outside].sort()).toEqual(["apps.apple.com", "github.com", "medium.com", "play.google.com", "www.linkedin.com", "x.com"]);
  });
});

test.describe("site files", () => {
  test("sitemap.xml lists every page whose canonical address is on this site, and nothing else", async ({ request }) => {
    const response = await request.get("/sitemap.xml");
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toContain("xml");
    const paths = [...(await response.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => new URL(match[1]).pathname);
    expect(PAGE_ROUTES).toHaveLength(10 + 1 + posts.length);
    // a post first published on Medium names Medium as its canonical address, so it is not in the sitemap
    const elsewhere = new Set(posts.filter((post) => post.mediumUrl).map((post) => `/blog/${post.slug}`));
    expect([...paths].sort()).toEqual(PAGE_ROUTES.filter((route) => !elsewhere.has(route)).sort());
    expect(paths).toContain("/blog");
  });

  test("the sitemap holds each page's canonical address, and leaves a page out only when that address is on another site", async ({ page, request }) => {
    const trim = (url: string) => url.replace(/\/$/, "");
    const locs = [...(await (await request.get("/sitemap.xml")).text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => trim(match[1]));
    const host = new URL(locs[0]).host;
    for (const route of PAGE_ROUTES) {
      await page.goto(route, { waitUntil: "domcontentloaded" });
      const canonical = trim((await page.locator('link[rel="canonical"]').getAttribute("href")) ?? "");
      if (new URL(canonical).host === host) expect(locs, route).toContain(canonical);
      else expect(locs.map((loc) => new URL(loc).pathname), route).not.toContain(route);
    }
  });

  test("robots.txt allows everything and names the sitemap", async ({ request }) => {
    const response = await request.get("/robots.txt");
    expect(response.status()).toBe(200);
    const text = await response.text();
    expect(text).toMatch(/User-Agent: \*/i);
    expect(text).toMatch(/Allow: \//);
    expect(text).toMatch(/Sitemap: \S+\/sitemap\.xml/);
    expect(text).not.toMatch(/Disallow: \/\s*$/m);
  });

  test("the share image is a 1200 by 630 PNG, and the icon is an image", async ({ request }) => {
    const image = await request.get("/opengraph-image");
    expect(image.status()).toBe(200);
    expect(image.headers()["content-type"]).toBe("image/png");
    const body = await image.body();
    expect(body.subarray(1, 4).toString()).toBe("PNG");
    expect([body.readUInt32BE(16), body.readUInt32BE(20)]).toEqual([1200, 630]);
    const icon = await request.get("/icon");
    expect(icon.status()).toBe(200);
    expect(icon.headers()["content-type"]).toMatch(/^image\//);
  });

  test("the home page carries a JSON-LD Person with no phone number", async ({ page }) => {
    await open(page, "/");
    const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
    expect(blocks).toHaveLength(1);
    const person = JSON.parse(blocks[0]);
    expect(person).toMatchObject({ "@type": "Person", name: "Keval Panwala", jobTitle: "Software Engineer" });
    expect(person.sameAs).toHaveLength(3);
    expect(person).not.toHaveProperty("telephone");
    expect(person.address).not.toHaveProperty("streetAddress");
  });
});

test.describe("weight", () => {
  test("the home page stays inside its budget, and the chapter copy is not shipped twice as JavaScript", async ({ page, context }) => {
    // Bytes on the wire (compressed), measured by Chrome itself with the cache off.
    const cdp = await context.newCDPSession(page);
    await cdp.send("Network.enable");
    await cdp.send("Network.setCacheDisabled", { cacheDisabled: true });
    const requests = new Map<string, { url: string; type: string; bytes: number }>();
    cdp.on("Network.responseReceived", (event) => requests.set(event.requestId, { url: event.response.url, type: event.type, bytes: 0 }));
    cdp.on("Network.loadingFinished", (event) => {
      const entry = requests.get(event.requestId);
      if (entry) entry.bytes = event.encodedDataLength;
    });
    await open(page, "/");
    await page.waitForTimeout(500);

    const kb = (type: string) => Math.round([...requests.values()].filter((entry) => entry.type === type).reduce((total, entry) => total + entry.bytes, 0) / 1024);
    const scripts = [...requests.values()].filter((entry) => entry.type === "Script");
    test.info().annotations.push({ type: "weight", description: `HTML ${kb("Document")} KB, JS ${kb("Script")} KB in ${scripts.length} files, fonts ${kb("Font")} KB, CSS ${kb("Stylesheet")} KB (compressed)` });
    // Measured on 4 Dec 2026: HTML 82 KB, JS 151 KB in 8 files, fonts 113 KB, CSS 2 KB.
    expect(kb("Document")).toBeLessThan(120);
    expect(kb("Script")).toBeLessThan(200);
    expect(kb("Font")).toBeLessThan(150);
    expect(scripts.length).toBeLessThanOrEqual(12);

    // Chapters are server components: their text is in the HTML and must not also be in a script file.
    // The text of the interactive pieces is expected there.
    let js = "";
    for (const script of scripts) js += await (await page.request.get(script.url)).text();
    for (const serverOnly of ["Hand me the problem.", "What you can", "Beyond the code:", "Hiring an AI or Forward Deployed Engineer?", "Seven kinds of problem."]) {
      expect(js.includes(serverOnly), `"${serverOnly}" is not in the JavaScript`).toBe(false);
    }
    for (const interactive of ["Offline. Tap the widget: it still counts.", "Zero so far. Go on.", "Old code: minus 24 hours"]) {
      expect(js.includes(interactive), `"${interactive}" is in the JavaScript`).toBe(true);
    }
  });
});
