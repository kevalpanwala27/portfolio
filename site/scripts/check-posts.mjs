#!/usr/bin/env node
// Checks that every blog post on the site says exactly what Keval wrote. Run after `npm run build`.
//
// For each post in src/content/posts it checks, in this order:
//   1. the data file has not been edited by hand (its fingerprint and its word count still match its own body),
//   2. the data equals the .md source in his blog folder, converted afresh, block for block,
//   3. the words of the .md, read a second and much cruder way, are the words of the data, in the same order,
//   4. the built page /blog/<slug> shows the title, the subtitle and every block, in order, with nothing changed,
//   5. the list src/content/posts/index.ts and the files beside it name the same posts, newest first.
//
// The blog folder is outside this repository. Where it is missing (a fresh clone, a build server) steps 2 and 3
// are skipped with a note, and step 1 still catches an edit to the data.
import fs from "node:fs";
import path from "node:path";
import { BLOG_DIR, POSTS_DIR, PostSourceError, SITE, blockText, countWords, crudeWords, minutesToRead, parsePost, postText, readAllPosts, textHash } from "./posts-lib.mjs";

const problems = [];
const notes = [];
const fail = (message) => problems.push(message);

const squash = (text) => text.replace(/\s+/g, " ").trim();
function decode(text) {
  return text
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(Number(dec)))
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&");
}
/**
 * The text of a built page, the way a reader gets it: no scripts, no tags, entities resolved.
 * The end of a block (a paragraph, a heading, a list item) reads as a space. An inline tag (<em>, <a>, <code>)
 * reads as nothing, so "word</em>," stays "word,".
 */
function pageText(html) {
  return decode(
    html
      .replace(/<!--[\s\S]*?-->/g, "")
      .replace(/<(script|style|template)\b[\s\S]*?<\/\1>/g, " ")
      .replace(/<\/(p|h[1-6]|li|blockquote|pre|ul|ol|div|section|header|footer|nav|article|aside|time)>|<br\s*\/?>/g, " ")
      .replace(/<[^>]+>/g, ""),
  );
}
/** The part of a built page between two marks, or null. */
function between(html, open, close) {
  const start = html.indexOf(open);
  if (start < 0) return null;
  const end = html.indexOf(close, start);
  return end < 0 ? null : html.slice(start, end);
}

const posts = readAllPosts();
if (posts.length === 0) fail("there is no post in src/content/posts");
const haveBlog = fs.existsSync(BLOG_DIR);
if (!haveBlog) notes.push(`the blog folder ${BLOG_DIR} is not here, so the posts were not compared with their .md sources`);

let blocks = 0;
for (const [fileName, post] of posts) {
  const name = `${fileName}:`;
  if (fileName !== `${post.slug}.ts`) fail(`${name} the file is not named after its slug "${post.slug}"`);

  // 1. the data file agrees with itself
  if (textHash(post) !== post.textHash) fail(`${name} the title, subtitle or body was edited by hand (the fingerprint no longer matches). Change the .md and run scripts/post-from-md.mjs.`);
  const words = countWords(postText(post));
  if (words !== post.words) fail(`${name} says ${post.words} words, the text has ${words}`);
  if (minutesToRead(words) !== post.minutes) fail(`${name} says ${post.minutes} min read, ${words} words make ${minutesToRead(words)}`);

  // 2 and 3. the data against the source
  const sourceFile = path.join(BLOG_DIR, post.source);
  if (haveBlog && !fs.existsSync(sourceFile)) fail(`${name} its source ${post.source} is not in ${BLOG_DIR}`);
  else if (haveBlog) {
    const markdown = fs.readFileSync(sourceFile, "utf8");
    try {
      const fresh = parsePost(markdown);
      if (fresh.title !== post.title) fail(`${name} title differs from ${post.source}`);
      if (fresh.subtitle !== post.subtitle) fail(`${name} subtitle differs from ${post.source}`);
      const length = Math.max(fresh.body.length, post.body.length);
      for (let i = 0; i < length; i++) {
        if (JSON.stringify(fresh.body[i]) === JSON.stringify(post.body[i])) continue;
        fail(`${name} block ${i + 1} differs from ${post.source}\n      source: ${JSON.stringify(fresh.body[i] ? blockText(fresh.body[i]) : null)}\n      site:   ${JSON.stringify(post.body[i] ? blockText(post.body[i]) : null)}`);
        break;
      }
    } catch (error) {
      if (!(error instanceof PostSourceError)) throw error;
      fail(`${name} ${post.source} can no longer be converted: ${error.message}`);
    }
    const theirs = crudeWords(markdown);
    const ours = crudeWords(postText(post));
    const at = theirs.findIndex((word, i) => word !== ours[i]);
    if (at >= 0 || theirs.length !== ours.length) {
      const i = at >= 0 ? at : Math.min(theirs.length, ours.length);
      fail(`${name} word ${i + 1} of ${post.source} is "${theirs[i] ?? "(nothing)"}", the site has "${ours[i] ?? "(nothing)"}" (after "${theirs.slice(Math.max(0, i - 5), i).join(" ")}")`);
    }
  }

  // 4. the built page
  const built = path.join(SITE, ".next/server/app/blog", `${post.slug}.html`);
  if (!fs.existsSync(built)) {
    fail(`${name} no built page at ${path.relative(SITE, built)}. Run \`npm run build\` first, and check the post is in src/content/posts/index.ts.`);
    continue;
  }
  const html = fs.readFileSync(built, "utf8");
  const page = squash(pageText(html));
  if (!squash(pageText(between(html, "<h1", "</h1>") ?? "")).endsWith(squash(post.title))) fail(`${name} the page's h1 is not the title`);
  if (!page.includes(squash(post.subtitle))) fail(`${name} the subtitle is not on the page`);
  const article = between(html, "<article", "</article>");
  if (article === null) {
    fail(`${name} the page has no <article>`);
    continue;
  }
  // every block, in order, and nothing else: the article's text is the body's text
  const shown = squash(pageText(article));
  const expected = squash(post.body.map((block) => squash(blockText(block))).join(" "));
  if (shown !== expected) {
    let i = 0;
    while (i < shown.length && shown[i] === expected[i]) i++;
    fail(`${name} the article on the page is not the body, from character ${i + 1}\n      body: ${JSON.stringify(expected.slice(Math.max(0, i - 40), i + 60))}\n      page: ${JSON.stringify(shown.slice(Math.max(0, i - 40), i + 60))}`);
  }
  // each block sits in an element of its own kind
  const tags = { heading: (block) => `h${block.level}`, paragraph: () => "p", quote: () => "blockquote", code: () => "pre", list: (block) => (block.ordered ? "ol" : "ul") };
  const counts = {};
  for (const block of post.body) counts[tags[block.type](block)] = (counts[tags[block.type](block)] ?? 0) + 1;
  for (const [tag, count] of Object.entries(counts)) {
    const found = [...article.matchAll(new RegExp(`<${tag}[\\s>]`, "g"))].length;
    if (found !== count) fail(`${name} the body has ${count} <${tag}>, the page has ${found}`);
  }
  if (post.mediumUrl && !html.includes(`rel="canonical" href="${post.mediumUrl}"`)) fail(`${name} the page's canonical address is not its Medium address`);
  if (post.mediumUrl && !html.includes(`<a href="${post.mediumUrl}"`)) fail(`${name} the page does not link to Medium`);
  blocks += post.body.length;
}

// 5. the list and the files
const index = fs.readFileSync(path.join(POSTS_DIR, "index.ts"), "utf8");
const imported = [...index.matchAll(/from "\.\/([a-z0-9-]+)";/g)].map((match) => match[1]).filter((name) => name !== "types");
const onDisk = posts.map(([, post]) => post.slug);
for (const slug of onDisk) if (!imported.includes(slug)) fail(`${slug}.ts is in src/content/posts but not in index.ts, so it is not on the site. Add it, or delete the file.`);
for (const slug of imported) if (!onDisk.includes(slug)) fail(`index.ts imports ./${slug}, which is not a post file`);
const listPage = path.join(SITE, ".next/server/app/blog.html");
if (!fs.existsSync(listPage)) fail("no built page at .next/server/app/blog.html");
else {
  const html = fs.readFileSync(listPage, "utf8");
  const order = [...html.matchAll(/<a[^>]* href="\/blog\/([a-z0-9-]+)"/g)].map((match) => match[1]).filter((slug, i, all) => all.indexOf(slug) === i);
  const newestFirst = [...posts].map(([, post]) => post).sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0)).map((post) => post.slug);
  if ([...order].sort().join() !== [...newestFirst].sort().join()) fail(`/blog lists ${order.join(", ") || "nothing"}; the posts are ${newestFirst.join(", ")}`);
  const dates = order.map((slug) => posts.find(([, post]) => post.slug === slug)?.[1].date ?? "");
  if (dates.some((date, i) => i > 0 && date > dates[i - 1])) fail(`/blog is not newest first: ${order.map((slug, i) => `${slug} (${dates[i]})`).join(", ")}`);
  const text = squash(pageText(html));
  for (const [, post] of posts) for (const value of [post.title, post.subtitle]) if (!text.includes(squash(value))) fail(`/blog does not show ${JSON.stringify(value)}`);
}

for (const note of notes) console.log(`check-posts: note: ${note}`);
if (problems.length) {
  console.error(`check-posts: ${problems.length} problem${problems.length === 1 ? "" : "s"}`);
  for (const problem of problems) console.error(`  - ${problem}`);
  process.exit(1);
}
console.log(`check-posts: ${posts.length} post${posts.length === 1 ? "" : "s"}, ${blocks} blocks, word for word the same as ${haveBlog ? "the .md sources and " : ""}the built pages`);
