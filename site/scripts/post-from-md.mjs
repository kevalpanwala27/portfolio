#!/usr/bin/env node
// Turns one of Keval's blog posts (a Markdown file in his blog folder) into the typed data the site draws.
//
//   node scripts/post-from-md.mjs 02-read-only-ai-sql.md \
//     --date 2026-12-07 --medium https://medium.com/@.../... --case ai-chat-latency --topics "AI chat, Postgres"
//
// The file is looked for in the blog folder (../../blog from here, or KEVAL_BLOG_DIR), or given as a full path.
// It writes src/content/posts/<slug>.ts. The slug is the file name without its number: 02-read-only-ai-sql.md
// becomes /blog/read-only-ai-sql. --slug overrides it.
//
// Run again on a post that is already on the site and only the words are refreshed: date, topics, Medium address
// and related case stay as they are unless you pass the flag again.
//
// A NEW post needs one more step by hand: add it to src/content/posts/index.ts (one import, one list entry).
// The steps are in site/README.md under "Adding a blog post".
import fs from "node:fs";
import path from "node:path";
import { BLOG_DIR, POSTS_DIR, PostSourceError, SITE, buildPost, readPostFile, renderPostFile } from "./posts-lib.mjs";

const USAGE = `usage: node scripts/post-from-md.mjs <file.md> --date YYYY-MM-DD [--medium <https address> | --no-medium]
       [--case <case study slug> | --no-case] [--topics "One, Two, Three"] [--slug <slug>]`;

function stop(message) {
  console.error(`post-from-md: ${message}`);
  process.exit(1);
}

const args = process.argv.slice(2);
const flags = {};
const files = [];
for (let i = 0; i < args.length; i++) {
  const arg = args[i];
  if (arg === "--no-medium") flags.medium = null;
  else if (arg === "--no-case") flags.case = null;
  else if (["--date", "--medium", "--case", "--topics", "--slug"].includes(arg)) {
    const value = args[++i];
    if (value === undefined || value.startsWith("--")) stop(`${arg} needs a value\n${USAGE}`);
    flags[arg.slice(2)] = value;
  } else if (arg.startsWith("--")) stop(`unknown option ${arg}\n${USAGE}`);
  else files.push(arg);
}
if (files.length !== 1) stop(`give one .md file\n${USAGE}`);

const file = path.isAbsolute(files[0]) || fs.existsSync(files[0]) ? path.resolve(files[0]) : path.join(BLOG_DIR, files[0]);
if (!fs.existsSync(file)) stop(`cannot find ${file}`);
const source = path.basename(file);
if (!source.endsWith(".md")) stop("the source must be a .md file");
if (/\.v\d+\./.test(source)) stop(`${source} is a backup copy (.v1. and the like). Convert the post itself.`);

const slug = flags.slug ?? source.replace(/\.md$/, "").replace(/^\d+-/, "");
if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) stop(`"${slug}" cannot be a page address. Use small letters, digits and hyphens, or pass --slug.`);

const out = path.join(POSTS_DIR, `${slug}.ts`);
const before = fs.existsSync(out) ? readPostFile(fs.readFileSync(out, "utf8")) : null;

const date = flags.date ?? before?.date;
if (!date) stop(`a new post needs --date, the day it was first published\n${USAGE}`);
if (!/^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(date)) stop(`--date must look like 2026-12-07, got "${date}"`);

const mediumUrl = "medium" in flags ? flags.medium : (before?.mediumUrl ?? null);
if (mediumUrl !== null && !/^https:\/\/([a-z0-9-]+\.)?medium\.com\/\S+$/.test(mediumUrl)) stop(`--medium must be a full https://medium.com/... address, got "${mediumUrl}"`);

const relatedCase = "case" in flags ? flags.case : (before?.relatedCase ?? null);
if (relatedCase !== null && !fs.existsSync(path.join(SITE, "src/content/caseStudies", `${relatedCase}.ts`))) stop(`--case "${relatedCase}" is not a case study on the site (no src/content/caseStudies/${relatedCase}.ts)`);

const topics = "topics" in flags ? flags.topics.split(",").map((topic) => topic.trim()).filter(Boolean) : (before?.topics ?? []);
if (topics.length === 0) stop('a post needs at least one topic: --topics "AI chat, Postgres"');
if (topics.length > 4) stop("four topics at most, so they fit on one line of a phone");

let post;
try {
  post = buildPost(fs.readFileSync(file, "utf8"), { slug, source, date, topics, mediumUrl, relatedCase });
} catch (error) {
  if (error instanceof PostSourceError) stop(`${source}, ${error.message}`);
  throw error;
}

fs.writeFileSync(out, renderPostFile(post));
const kinds = post.body.reduce((count, block) => ({ ...count, [block.type]: (count[block.type] ?? 0) + 1 }), {});
console.log(`${before ? "updated" : "wrote"} ${path.relative(SITE, out)}`);
console.log(`  /blog/${slug} · ${post.words} words · ${post.minutes} min read · ${Object.entries(kinds).map(([kind, n]) => `${n} ${kind}`).join(", ")}`);
if (before && before.textHash !== post.textHash) console.log("  the words changed since the last run");
if (!before) console.log(`  new post: now add it to src/content/posts/index.ts (see "Adding a blog post" in README.md)`);
