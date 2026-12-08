import fs from "node:fs";
import path from "node:path";
import type { ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { BLOG_DIR, PostSourceError, buildPost, countWords, crudeWords, headingId as scriptHeadingId, minutesToRead, parseInline, parsePost, postText, readAllPosts, readPostFile, renderPostFile, textHash } from "../../scripts/posts-lib.mjs";
import { PostBody } from "@/components/blog/PostBody";
import { Notes } from "@/components/chapters/Notes";
import { caseStudies } from "@/content/caseStudies";
import { getPost, posts, type Post } from "@/content/posts";
import { blockText, formatPostDate, headingId, postHeadings, postOutsideLinks, readingTime } from "@/lib/posts";

// The blog: the converter (scripts/post-from-md.mjs and its library), the post data, and the pages drawn from it.
// <Link> becomes a plain <a>, as in pages.test.tsx.
vi.mock("next/link", () => ({
  default: (props: { href: string; "aria-label"?: string; children?: ReactNode }) => (
    <a href={props.href} aria-label={props["aria-label"]}>{props.children}</a>
  ),
}));

const hrefs = (html: string) => [...html.matchAll(/<a\b[^>]*\shref="([^"]*)"/g)].map((match) => match[1].replace(/&amp;/g, "&"));
const text = (html: string) =>
  html
    .replace(/<script[\s\S]*?<\/script>/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&#x27;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();

/** The words of a piece of page: block ends become a space, inline tags (<em>, <a>, <code>) vanish. */
const words = (html: string) => text(html.replace(/<\/(p|h2|h3|li|blockquote|pre)>/g, " ").replace(/<\/?(em|strong|code|a|span)\b[^>]*>/g, "").replace(/<[^>]+>/g, " "));

const SAMPLE = `# A title with 3 numbers, and a comma

*The line under the title, which
runs over two lines.*

An opening paragraph that is
written on two lines.

## The first heading

Text with *soft words*, **loud words**, \`user_data.id\` and a [link to the docs](https://example.com/docs?a=1).
A name like user_data or two_part_name is not italic, and 2 * 3 * 4 is arithmetic.

> active = total so far − BMR × (hours passed ÷ 24)

- first item
- second item, with \`code\`
  that carries on
- third item

### A smaller heading

1. one
2. two

\`\`\`sql
select *
from meals

where user_id = $1;  -- two spaces kept
\`\`\`

A closing line with an escaped \\* star.
`;

describe("the converter: Markdown to post data", () => {
  const parsed = parsePost(SAMPLE);

  it("takes the title from the first line and the subtitle from the italic line under it", () => {
    expect(parsed.title).toBe("A title with 3 numbers, and a comma");
    expect(parsed.subtitle).toBe("The line under the title, which runs over two lines.");
  });

  it("sorts the body into paragraphs, headings, a quote, lists and code, in order", () => {
    expect(parsed.body.map((block) => block.type)).toEqual(["paragraph", "heading", "paragraph", "quote", "list", "heading", "list", "code", "paragraph"]);
    expect(parsed.body[0]).toEqual({ type: "paragraph", spans: ["An opening paragraph that is written on two lines."] });
    expect(parsed.body[1]).toEqual({ type: "heading", level: 2, spans: ["The first heading"] });
    expect(parsed.body[5]).toEqual({ type: "heading", level: 3, spans: ["A smaller heading"] });
  });

  it("keeps emphasis, code and links as marked runs, and leaves snake_case and arithmetic alone", () => {
    expect(parsed.body[2]).toEqual({
      type: "paragraph",
      spans: [
        "Text with ",
        { em: "soft words" },
        ", ",
        { strong: "loud words" },
        ", ",
        { code: "user_data.id" },
        " and a ",
        { link: "link to the docs", href: "https://example.com/docs?a=1" },
        ". A name like user_data or two_part_name is not italic, and 2 * 3 * 4 is arithmetic.",
      ],
    });
  });

  it("keeps a quote's symbols exactly", () => {
    expect(parsed.body[3]).toEqual({ type: "quote", spans: ["active = total so far − BMR × (hours passed ÷ 24)"] });
  });

  it("reads bullet and numbered lists, joining an item that runs over two lines", () => {
    expect(parsed.body[4]).toEqual({ type: "list", ordered: false, items: [["first item"], ["second item, with ", { code: "code" }, " that carries on"], ["third item"]] });
    expect(parsed.body[6]).toEqual({ type: "list", ordered: true, items: [["one"], ["two"]] });
  });

  it("keeps a code block character for character, blank lines and trailing comment included", () => {
    expect(parsed.body[7]).toEqual({ type: "code", lang: "sql", text: "select *\nfrom meals\n\nwhere user_id = $1;  -- two spaces kept" });
  });

  it("turns an escaped character into that character", () => {
    expect(parsed.body[8]).toEqual({ type: "paragraph", spans: ["A closing line with an escaped * star."] });
    expect(parseInline("a \\_b\\_ c", 1)).toEqual(["a _b_ c"]);
  });

  it("changes no word: the words of the source, read the crude way, are the words of the result", () => {
    expect(crudeWords(postText(parsed))).toEqual(crudeWords(SAMPLE));
  });

  it("counts words and minutes the way Medium does", () => {
    expect(countWords("one two, three. 4 - five")).toBe(5);
    expect(minutesToRead(1)).toBe(1);
    expect(minutesToRead(1257)).toBe(5);
    expect(minutesToRead(1460)).toBe(6);
  });

  it("gives a fingerprint that changes with one character, and with a block's kind", () => {
    const hash = textHash(parsed);
    expect(hash).toMatch(/^[0-9a-f]{64}$/);
    expect(textHash(parsePost(SAMPLE))).toBe(hash);
    expect(textHash(parsePost(SAMPLE.replace("third item", "third itme")))).not.toBe(hash);
    expect(textHash(parsePost(SAMPLE.replace("### A smaller heading", "## A smaller heading")))).not.toBe(hash);
  });

  it("writes a data file that reads back to the same post", () => {
    const post = buildPost(SAMPLE, { slug: "sample", source: "09-sample.md", date: "2026-12-07", topics: ["One"], mediumUrl: null, relatedCase: null });
    expect(post.words).toBe(countWords(postText(parsed)));
    expect(readPostFile(renderPostFile(post))).toEqual(post);
    expect(renderPostFile(post)).toContain('import type { Post } from "./types";');
  });

  const refuses = (markdown: string, message: RegExp) => {
    expect(() => parsePost(markdown)).toThrow(PostSourceError);
    expect(() => parsePost(markdown)).toThrow(message);
  };
  const withBody = (body: string) => `# Title\n\n*Subtitle.*\n\n${body}\n`;

  it("stops, with the line number, at anything it does not understand", () => {
    refuses("No title here\n\n*Sub.*\n\nBody.\n", /must start with the title/);
    refuses("# Title\n\nNo italic line.\n\nBody.\n", /subtitle/);
    refuses("# Title\n\n*Subtitle.*\n", /no body/);
    refuses(withBody("A paragraph with an em dash — here."), /line 5: there is an em dash/);
    refuses(withBody("![a picture](https://example.com/a.png)"), /pictures are not supported/);
    refuses(withBody("A <b>tag</b>."), /HTML is not supported/);
    refuses(withBody("A [link](/relative)."), /full https address/);
    refuses(withBody("- one\n  - nested"), /list inside a list/);
    refuses(withBody("# Second title"), /only the title/i);
    refuses(withBody("#### Too deep"), /down to "###"/);
    refuses(withBody("## Same\n\nText.\n\n## Same\n\nText."), /same link/);
    refuses(withBody("| a | b |"), /tables/);
    refuses(withBody("---"), /separator/);
    refuses(withBody("```\nnever closed"), /never closed/);
    refuses(withBody("1. one\n3. three"), /counts 1, 2, 3/);
    refuses(withBody("A line with a\ttab."), /tab character/);
    refuses(withBody("Bold **with *italic* inside**."), /formatting inside formatting/);
    refuses(withBody("Bold **with `code` inside**."), /formatting inside formatting/);
    refuses(withBody("An `unclosed code mark."), /left over/);
  });

  it("names a heading's anchor the same way the site does", () => {
    for (const heading of ["What I'm still not sure about", "My clever fix, and the simple one", "5 round trips to 3", "  Spaces  "]) {
      expect(scriptHeadingId(heading)).toBe(headingId(heading));
    }
    expect(headingId("What I'm still not sure about")).toBe("what-i-m-still-not-sure-about");
  });
});

describe("the posts on the site", () => {
  it("there is at least one, the slugs differ, and the list is newest first", () => {
    expect(posts.length).toBeGreaterThan(0);
    expect(new Set(posts.map((post) => post.slug)).size).toBe(posts.length);
    const dates = posts.map((post) => post.date);
    expect(dates).toEqual([...dates].sort().reverse());
    for (const post of posts) expect(getPost(post.slug)).toBe(post);
    expect(getPost("no-such-post")).toBeUndefined();
  });

  it("the list and the data files beside it name the same posts", () => {
    const files = readAllPosts().map(([file, post]) => [file, post.slug]);
    expect(files.map(([file, slug]) => file === `${slug}.ts`)).not.toContain(false);
    expect(files.map(([, slug]) => slug).sort()).toEqual(posts.map((post) => post.slug).sort());
  });

  it("each has the details its pages need", () => {
    const cases = new Set(caseStudies.map((study) => study.slug));
    for (const post of posts) {
      expect(post.slug, post.slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
      expect(post.source, post.slug).toMatch(/^\d+-[a-z0-9-]+\.md$/);
      expect(post.source, `${post.slug} is not a backup copy`).not.toMatch(/\.v\d+\./);
      expect(post.title.trim(), post.slug).not.toBe("");
      expect(post.subtitle.length, post.slug).toBeGreaterThan(40);
      expect(post.date, post.slug).toMatch(/^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/);
      expect(formatPostDate(post.date), post.slug).toMatch(/^\d{1,2} [A-Z][a-z]{2} \d{4}$/);
      expect(post.topics.length, post.slug).toBeGreaterThan(0);
      expect(post.topics.length, post.slug).toBeLessThanOrEqual(4);
      expect(new Set(post.topics).size, post.slug).toBe(post.topics.length);
      if (post.mediumUrl !== null) expect(post.mediumUrl, post.slug).toMatch(/^https:\/\/([a-z0-9-]+\.)?medium\.com\/\S+$/);
      if (post.relatedCase !== null) expect(cases.has(post.relatedCase), `${post.slug} -> ${post.relatedCase}`).toBe(true);
      for (const href of postOutsideLinks(post)) expect(href, post.slug).toMatch(/^https:\/\//);
      expect(post.body.length, post.slug).toBeGreaterThan(3);
      for (const block of post.body) expect(blockText(block).trim(), post.slug).not.toBe("");
    }
  });

  it("no post's words were edited after it was converted", () => {
    for (const post of posts) {
      expect(textHash(post), `${post.slug}: fingerprint`).toBe(post.textHash);
      expect(countWords(postText(post)), `${post.slug}: words`).toBe(post.words);
      expect(minutesToRead(post.words), `${post.slug}: minutes`).toBe(post.minutes);
    }
  });

  it("each heading has an anchor of its own", () => {
    for (const post of posts) {
      const anchors = postHeadings(post).map((heading) => heading.id);
      expect(new Set(anchors).size, post.slug).toBe(anchors.length);
      for (const anchor of anchors) expect(anchor, post.slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
    }
  });

  // The blog folder is outside the repository. Where it is present (Keval's Mac), every post must equal its source.
  it.skipIf(!fs.existsSync(BLOG_DIR))("each equals its .md source, converted afresh, word for word", () => {
    for (const post of posts) {
      const source = path.join(BLOG_DIR, post.source);
      expect(fs.existsSync(source), `${post.source} is in the blog folder`).toBe(true);
      const fresh = buildPost(fs.readFileSync(source, "utf8"), { slug: post.slug, source: post.source, date: post.date, topics: post.topics, mediumUrl: post.mediumUrl, relatedCase: post.relatedCase });
      expect(fresh).toEqual(post);
      expect(crudeWords(postText(post))).toEqual(crudeWords(fs.readFileSync(source, "utf8")));
    }
  });

  it("dates and reading times are written the site's way", () => {
    expect(formatPostDate("2026-12-07")).toBe("7 Dec 2026");
    expect(formatPostDate("2027-01-31")).toBe("31 Jan 2027");
    expect(formatPostDate("soon")).toBe("soon");
    expect(readingTime(5)).toBe("5 min read");
  });
});

describe("the blog's pages", () => {
  it("/blog lists every post once, newest first, with its title, subtitle, date, minutes and topics", async () => {
    const { default: BlogPage } = await import("@/app/blog/page");
    const html = renderToStaticMarkup(<BlogPage />);
    const shown = text(html);
    expect([...html.matchAll(/<h1\b/g)]).toHaveLength(1);
    expect([...html.matchAll(/<article\b/g)]).toHaveLength(posts.length);
    expect(hrefs(html).filter((href) => /^\/blog\/[a-z0-9-]+$/.test(href))).toEqual(posts.map((post) => `/blog/${post.slug}`));
    for (const post of posts) {
      expect(shown).toContain(post.title);
      expect(shown).toContain(post.subtitle);
      expect(shown).toContain(`${formatPostDate(post.date)} · ${readingTime(post.minutes)}`);
      for (const topic of post.topics) expect(shown).toContain(topic);
      if (post.mediumUrl) expect(hrefs(html)).toContain(post.mediumUrl);
    }
    expect(shown).toContain(posts.length === 1 ? "1 post" : `${posts.length} posts`);
    // headings never skip a level
    const levels = [...html.matchAll(/<h([1-6])\b/g)].map((match) => Number(match[1]));
    levels.forEach((level, i) => {
      if (i > 0) expect(level - levels[i - 1]).toBeLessThanOrEqual(1);
    });
  });

  it("each post page shows the post in full, links to Medium and to its case study, and marks up the post for search engines", async () => {
    const { default: BlogPostPage, generateMetadata, generateStaticParams } = await import("@/app/blog/[slug]/page");
    expect(generateStaticParams()).toEqual(posts.map((post) => ({ slug: post.slug })));
    for (const post of posts) {
      const props = { params: Promise.resolve({ slug: post.slug }), searchParams: Promise.resolve({}) };
      const html = renderToStaticMarkup(await BlogPostPage(props));
      expect([...html.matchAll(/<h1\b/g)], post.slug).toHaveLength(1);
      expect(text(html.slice(html.indexOf("<h1"), html.indexOf("</h1>"))), post.slug).toBe(post.title);
      // the article is the body and nothing else
      const article = html.slice(html.indexOf("<article"), html.indexOf("</article>"));
      expect(words(article), post.slug).toBe(post.body.map((block) => blockText(block).replace(/\s+/g, " ").trim()).join(" "));
      // every heading in the contents list has its target
      const present = new Set([...html.matchAll(/\sid="([^"]*)"/g)].map((match) => match[1]));
      const anchors = hrefs(html).filter((href) => href.startsWith("#"));
      expect(anchors.filter((href) => !present.has(href.slice(1))), post.slug).toEqual([]);
      for (const heading of postHeadings(post)) expect(anchors, post.slug).toContain(`#${heading.id}`);
      expect(hrefs(html), post.slug).toContain("/blog");
      if (post.mediumUrl) expect(hrefs(html).filter((href) => href === post.mediumUrl).length, post.slug).toBeGreaterThanOrEqual(2);
      if (post.relatedCase) expect(hrefs(html), post.slug).toContain(`/work/${post.relatedCase}`);

      const json = JSON.parse(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/.exec(html)?.[1] ?? "{}");
      expect(json, post.slug).toMatchObject({ "@type": "BlogPosting", headline: post.title, description: post.subtitle, datePublished: post.date, wordCount: post.words, author: { "@type": "Person", name: "Keval Panwala" } });
      expect(json).not.toHaveProperty("author.telephone");

      const metadata = await generateMetadata(props);
      expect(metadata.title, post.slug).toBe(post.title);
      expect(metadata.description, post.slug).toBe(post.subtitle);
      // first published on Medium: Medium is the original. Otherwise the page itself is.
      expect(metadata.alternates?.canonical, post.slug).toBe(post.mediumUrl ?? `/blog/${post.slug}`);
      expect(metadata.openGraph, post.slug).toMatchObject({ type: "article", url: `/blog/${post.slug}`, publishedTime: post.date, tags: post.topics });
    }
  });

  it("an unknown slug has no page", async () => {
    const { default: BlogPostPage, generateMetadata } = await import("@/app/blog/[slug]/page");
    const props = { params: Promise.resolve({ slug: "no-such-post" }), searchParams: Promise.resolve({}) };
    expect(await generateMetadata(props)).toEqual({ title: "Page not found" });
    await expect(BlogPostPage(props)).rejects.toThrow();
  });

  it("the case study a post grew out of links back to the post", async () => {
    const { default: CaseStudyPage } = await import("@/app/work/[slug]/page");
    for (const study of caseStudies) {
      const html = renderToStaticMarkup(await CaseStudyPage({ params: Promise.resolve({ slug: study.slug }), searchParams: Promise.resolve({}) }));
      const expected = posts.filter((post) => post.relatedCase === study.slug).map((post) => `/blog/${post.slug}`);
      expect(hrefs(html).filter((href) => href.startsWith("/blog/")), study.slug).toEqual(expected.slice(0, 1));
    }
  });
});

describe("the home page chapter", () => {
  const copy = (n: number): Post => ({ ...posts[0], slug: `post-${n}`, title: `Post number ${n}`, subtitle: `The line under post number ${n}, long enough to be a real one.`, date: `2026-0${n}-15`, mediumUrl: null });
  const six = [posts[0], copy(5), copy(4), copy(3), copy(2), copy(1)];

  it("with one post it is that post's card, with nothing under it", () => {
    const html = renderToStaticMarkup(<Notes posts={[posts[0]]} />);
    expect(html).toContain('<section id="blog"');
    expect([...html.matchAll(/<article\b/g)]).toHaveLength(1);
    expect(text(html)).toContain(posts[0].title);
    expect(text(html)).toContain(posts[0].subtitle);
    expect(hrefs(html)).toContain(`/blog/${posts[0].slug}`);
    expect(hrefs(html)).not.toContain("/blog");
    expect(text(html)).not.toMatch(/All \d+ posts/);
    // the home page card is a teaser: the post's own headings are left to the blog page
    for (const heading of postHeadings(posts[0])) expect(hrefs(html)).not.toContain(`/blog/${posts[0].slug}#${heading.id}`);
    // one h2 for the chapter, one h3 for the card
    expect([...html.matchAll(/<h([1-6])\b/g)].map((match) => match[1])).toEqual(["2", "3"]);
  });

  it("with six posts it shows the newest, three earlier ones and the way to all six", () => {
    const html = renderToStaticMarkup(<Notes posts={six} />);
    expect([...html.matchAll(/<article\b/g)]).toHaveLength(1);
    const links = hrefs(html).filter((href) => /^\/blog\/[a-z0-9-]+$/.test(href));
    expect(links).toEqual([`/blog/${posts[0].slug}`, "/blog/post-5", "/blog/post-4", "/blog/post-3"]);
    expect(text(html)).toContain("Post number 5");
    expect(text(html)).toContain("15 May 2026");
    expect(text(html)).not.toContain("Post number 2");
    expect(text(html)).toContain("All 6 posts");
    expect(hrefs(html)).toContain("/blog");
  });

  it("with no post it draws nothing", () => {
    expect(renderToStaticMarkup(<Notes posts={[]} />)).toBe("");
  });
});

describe("drawing a post's body", () => {
  it("draws every kind of block in its own element, with the words unchanged", () => {
    const post = buildPost(SAMPLE, { slug: "sample", source: "09-sample.md", date: "2026-12-07", topics: ["One"], mediumUrl: null, relatedCase: null }) as Post;
    const html = renderToStaticMarkup(<PostBody post={post} />);
    const article = html.slice(html.indexOf("<article"), html.indexOf("</article>"));
    const count = (tag: string) => [...article.matchAll(new RegExp(`<${tag}[\\s>]`, "g"))].length;
    expect({ p: count("p"), h2: count("h2"), h3: count("h3"), blockquote: count("blockquote"), ul: count("ul"), ol: count("ol"), pre: count("pre"), li: count("li") }).toEqual({ p: 3, h2: 1, h3: 1, blockquote: 1, ul: 1, ol: 1, pre: 1, li: 5 });
    expect(article).toContain("<em>soft words</em>");
    expect(article).toContain(">loud words</strong>");
    expect(article).toContain(">user_data.id</code>");
    expect(article).toContain('<a href="https://example.com/docs?a=1"');
    expect(article).toContain('id="the-first-heading"');
    expect(article).toContain('id="a-smaller-heading"');
    // code keeps its line breaks
    expect(article).toContain("select *\nfrom meals\n\nwhere user_id = $1;  -- two spaces kept");
    expect(words(article)).toBe(post.body.map((block) => blockText(block).replace(/\s+/g, " ").trim()).join(" "));
    // one heading of level 2 only: no contents list
    expect(html).not.toContain("On this page");
  });
});
