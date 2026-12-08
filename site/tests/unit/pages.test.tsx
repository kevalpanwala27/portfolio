import type { ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { beforeAll, describe, expect, it, vi } from "vitest";
import { caseApps } from "@/components/cases/caseApps";
import { caseStudies } from "@/content/caseStudies";
import { handMeProblems } from "@/content/handMe";
import { placeholders } from "@/content/placeholders";
import { posts } from "@/content/posts";

// Renders the real pages to HTML in Node (no browser, no server) and checks the links and anchors in that HTML.
// Next's server-only pieces are stubbed, <Link> becomes a plain <a>, and fetch always fails, so the pages
// are built from the fallback numbers and nothing reaches the network.
vi.mock("server-only", () => ({}));
vi.mock("next/cache", () => ({ cacheLife: () => {} }));
vi.mock("next/link", () => ({
  // only what the checks below read: the address, the name and the content
  default: (props: { href: string; "aria-label"?: string; children?: ReactNode }) => (
    <a href={props.href} aria-label={props["aria-label"]}>{props.children}</a>
  ),
}));

const hrefs = (html: string) => [...html.matchAll(/<a\b[^>]*\shref="([^"]*)"/g)].map((match) => match[1].replace(/&amp;/g, "&"));
const ids = (html: string) => [...html.matchAll(/\sid="([^"]*)"/g)].map((match) => match[1]);
const text = (html: string) =>
  html
    .replace(/<script[\s\S]*?<\/script>/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&#x27;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ");

let home = "";
let work = "";
const casePages = new Map<string, string>();

beforeAll(async () => {
  vi.stubGlobal("fetch", async () => {
    throw new TypeError("no network in unit tests");
  });
  const { default: HomePage } = await import("@/app/page");
  home = renderToStaticMarkup(await HomePage());
  const { default: WorkPage } = await import("@/app/work/page");
  work = renderToStaticMarkup(<WorkPage />);
  const { default: CaseStudyPage } = await import("@/app/work/[slug]/page");
  for (const study of caseStudies) {
    casePages.set(study.slug, renderToStaticMarkup(await CaseStudyPage({ params: Promise.resolve({ slug: study.slug }), searchParams: Promise.resolve({}) })));
  }
});

describe("home page", () => {
  it("renders all ten chapters", () => {
    expect(home.length).toBeGreaterThan(100_000);
    // the hero has no id of its own; the other nine chapters are sections with one
    expect([...home.matchAll(/<section\b/g)]).toHaveLength(10);
    expect([...home.matchAll(/<section id="/g)]).toHaveLength(9);
    // the blog sits straight after the case studies
    const order = [...home.matchAll(/<section id="([a-z-]+)"/g)].map((match) => match[1]);
    expect(order.slice(order.indexOf("cases"), order.indexOf("cases") + 3)).toEqual(["cases", "blog", "projects"]);
    // the chapters that were merged on 2026-12-08 are still anchors inside the chapter that took them in
    for (const id of ["ostello", "path", "skills"]) expect(ids(home)).toContain(id);
  });

  it("every in-page anchor has a matching id", () => {
    const anchors = [...new Set(hrefs(home).filter((href) => href.startsWith("#")))];
    expect(anchors.length).toBeGreaterThan(10);
    const present = new Set(ids(home));
    expect(anchors.filter((href) => !present.has(href.slice(1)))).toEqual([]);
    // the skip link in the root layout points at #content
    expect(present.has("content")).toBe(true);
  });

  it("no id is used twice", () => {
    const all = ids(home);
    expect(all.filter((id, i) => all.indexOf(id) !== i)).toEqual([]);
  });

  it("links to each of the seven case pages exactly once, and to nothing under /work that does not exist", () => {
    const caseLinks = hrefs(home).filter((href) => href.startsWith("/work/"));
    expect([...caseLinks].sort()).toEqual(caseStudies.map((study) => `/work/${study.slug}`).sort());
  });

  it('the seven "What you can hand me" tiles point at sections that exist', () => {
    const present = new Set(ids(home));
    for (const item of handMeProblems) {
      expect(home, item.problem).toContain(`href="${item.href}"`);
      expect(present.has(item.href.slice(1)), `${item.problem} -> ${item.href}`).toBe(true);
    }
  });

  it("every case page's way back lands on that case's tile", () => {
    const present = new Set(ids(home));
    for (const [slug, app] of Object.entries(caseApps)) expect(present.has(app.anchor), `${slug} -> #${app.anchor}`).toBe(true);
  });

  it("internal links go only to pages that exist", () => {
    const known = new Set(["/", "/work", "/resume", "/blog", ...caseStudies.map((study) => `/work/${study.slug}`), ...posts.map((post) => `/blog/${post.slug}`)]);
    const internal = [...new Set(hrefs(home).filter((href) => href.startsWith("/")))];
    expect(internal.filter((href) => !known.has(href.split("#")[0]))).toEqual([]);
  });

  it("has one main landmark, one h1, a page header and a footer outside main", () => {
    expect([...home.matchAll(/<main\b/g)]).toHaveLength(1);
    // the skip link's target is the main landmark itself
    expect(home).toContain('<main id="content"');
    expect([...home.matchAll(/ id="content"/g)]).toHaveLength(1);
    expect([...home.matchAll(/<h1\b/g)]).toHaveLength(1);
    const main = home.slice(home.indexOf("<main"), home.indexOf("</main>"));
    expect(home.indexOf("<header")).toBeLessThan(home.indexOf("<main"));
    expect(main).not.toContain("<footer");
    expect(home.indexOf("<footer")).toBeGreaterThan(home.indexOf("</main>"));
  });

  it("headings never skip a level", () => {
    const levels = [...home.matchAll(/<h([1-6])\b/g)].map((match) => Number(match[1]));
    expect(levels[0]).toBe(1);
    levels.forEach((level, i) => {
      if (i > 0) expect(level - levels[i - 1], `heading ${i + 1} is h${level} after h${levels[i - 1]}`).toBeLessThanOrEqual(1);
    });
  });

  it("shows only the placeholders listed in src/content/placeholders.ts", () => {
    const allowed = new Set<string>(Object.values(placeholders));
    const shown = text(home).match(/\[[A-Z][A-Z0-9 :,.'/-]*\]/g) ?? [];
    expect(shown.filter((value) => !allowed.has(value))).toEqual([]);
    // and each one that is listed is on the page
    for (const value of allowed) expect(text(home), value).toContain(value);
  });

  it("the commit count is a fixed, dated figure and only the App Store values are called live", () => {
    const words = text(home);
    expect(words).toContain("from the App Store, checked hourly");
    expect(words).not.toContain("refresh every hour from GitHub");
    expect(words).not.toContain("GitHub's live count");
    expect(words).toContain("1,105");
    expect(words).toContain("commits, across 7 repositories");
    // the dates of that year are given once
    expect(words.split("6 Dec 2025 to 3 Dec 2026")).toHaveLength(2);
  });

  it("the lanes demo starts on the old build, which was not timed", () => {
    expect(text(home)).toContain("not timed");
    expect(text(home)).toContain("Old build. 9 data types, one after another.");
  });
});

describe("/work and the case pages", () => {
  it("/work links to all seven case pages", () => {
    const links = hrefs(work).filter((href) => href.startsWith("/work/"));
    expect([...links].sort()).toEqual(caseStudies.map((study) => `/work/${study.slug}`).sort());
  });

  it("each case page has its title as the h1, its headline, and a link to the next case", () => {
    for (const study of caseStudies) {
      const html = casePages.get(study.slug) ?? "";
      const words = text(html);
      expect([...html.matchAll(/<h1\b/g)], study.slug).toHaveLength(1);
      expect(text(html.slice(html.indexOf("<h1"), html.indexOf("</h1>"))).trim(), study.slug).toBe(study.title);
      expect(words, study.slug).toContain(study.headline.value);
      expect(words, study.slug).toContain(study.headline.label);
      expect(hrefs(html), study.slug).toContain(`/work/${study.next}`);
      expect(html.includes('id="demo"'), study.slug).toBe(study.demo !== null);
    }
  });

  it("on each case page every in-page anchor has a matching id, and no id is used twice", () => {
    for (const study of caseStudies) {
      const html = casePages.get(study.slug) ?? "";
      const all = ids(html);
      const present = new Set(all);
      const anchors = hrefs(html).filter((href) => href.startsWith("#"));
      expect(anchors.filter((href) => !present.has(href.slice(1))), study.slug).toEqual([]);
      expect(all.filter((id, i) => all.indexOf(id) !== i), study.slug).toEqual([]);
      // the way back to the home page names an anchor that the home page has; the footer adds its NutriScan link
      const back = hrefs(html).filter((href) => href.startsWith("/#"));
      expect(back, study.slug).toEqual([`/#${caseApps[study.slug].anchor}`, "/#nutriscan"]);
      expect(ids(home), study.slug).toContain("nutriscan");
    }
  });

  it("no case page and no list shows a placeholder", () => {
    for (const html of [work, ...casePages.values()]) expect(text(html)).not.toMatch(/\[[A-Z][A-Z0-9 :,.'/-]*\]/);
  });

  it("headings never skip a level on any of them", () => {
    for (const [name, html] of [["/work", work] as const, ...casePages]) {
      const levels = [...html.matchAll(/<h([1-6])\b/g)].map((match) => Number(match[1]));
      expect(levels[0], name).toBe(1);
      levels.forEach((level, i) => {
        if (i > 0) expect(level - levels[i - 1], `${name}: heading ${i + 1} is h${level} after h${levels[i - 1]}`).toBeLessThanOrEqual(1);
      });
    }
  });
});
