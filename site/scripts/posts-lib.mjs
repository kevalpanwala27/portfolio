// Shared by scripts/post-from-md.mjs (the converter) and scripts/check-posts.mjs (the check).
// Turns one of Keval's blog posts, a Markdown file, into the typed data in src/content/posts, and that data back
// into plain text. The converter never changes a word: it only sorts the text into headings, paragraphs, lists,
// quotes and code. Anything it does not understand stops it with a message. It never guesses.
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const SITE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
export const POSTS_DIR = path.join(SITE, "src/content/posts");
/** Keval's blog folder sits beside the repository, outside it. KEVAL_BLOG_DIR points somewhere else. */
export const BLOG_DIR = process.env.KEVAL_BLOG_DIR ? path.resolve(process.env.KEVAL_BLOG_DIR) : path.resolve(SITE, "../../blog");
/** Medium's reading speed, so the minutes here match the ones Medium shows. */
export const WORDS_PER_MINUTE = 265;

/** A problem in the source file, said in a way the writer can act on. */
export class PostSourceError extends Error {}

const fail = (message, line) => {
  throw new PostSourceError(line ? `line ${line}: ${message}` : message);
};

// ---------- inline text ----------

const INLINE = new RegExp(
  [
    "\\\\([\\\\`*_\\[\\]()#>~.!-])", // 1: an escaped character, kept as that character
    "`([^`\\n]+)`", // 2: `code`
    "\\*\\*(?!\\s)([^*\\n]+?)(?<!\\s)\\*\\*", // 3: **strong**
    "(?<![A-Za-z0-9])__(?!\\s)([^_\\n]+?)(?<!\\s)__(?![A-Za-z0-9])", // 4: __strong__
    "\\*(?![\\s*])([^*\\n]+?)(?<![\\s*])\\*(?!\\*)", // 5: *em*
    "(?<![A-Za-z0-9_])_(?![\\s_])([^_\\n]+?)(?<![\\s_])_(?![A-Za-z0-9_])", // 6: _em_, never inside a word such as user_data
    "(!?)\\[([^\\]\\n]+)\\]\\(([^()\\s]+)\\)", // 7, 8, 9: [text](address), or an image when it starts with "!"
    "<\\/?[A-Za-z][^>\\n]*>", // an HTML tag
  ].join("|"),
  "g",
);

/** Plain text inside emphasis or a link: escapes are resolved, and more formatting inside it is refused. */
function inner(text, line) {
  if (/[`*\[\]]|(?<![A-Za-z0-9])_|_(?![A-Za-z0-9])/.test(text.replace(/\\./g, ""))) fail(`formatting inside formatting is not supported: "${text}"`, line);
  return text.replace(/\\([\\`*_\[\]()#>~.!-])/g, "$1");
}

/** One line of text -> runs of plain text, emphasis, code and links. Characters that match nothing stay as they are. */
export function parseInline(text, line) {
  const spans = [];
  const push = (span) => {
    if (typeof span === "string" && typeof spans[spans.length - 1] === "string") spans[spans.length - 1] += span;
    else if (span !== "") spans.push(span);
  };
  // Text between two matches is plain. A "**" or a "`" left in it opened something that never closed,
  // or sits inside other formatting: both would reach the page as stray marks.
  const gap = (plainText) => {
    if (/\*\*|`/.test(plainText)) fail(`a "**" or a backtick is left over in "${plainText.trim()}": formatting inside formatting is not supported, and a mark that opens must close`, line);
    push(plainText);
  };
  let at = 0;
  for (const match of text.matchAll(INLINE)) {
    gap(text.slice(at, match.index));
    at = match.index + match[0].length;
    if (match[1] !== undefined) push(match[1]);
    else if (match[2] !== undefined) push({ code: match[2] });
    else if (match[3] !== undefined || match[4] !== undefined) push({ strong: inner(match[3] ?? match[4], line) });
    else if (match[5] !== undefined || match[6] !== undefined) push({ em: inner(match[5] ?? match[6], line) });
    else if (match[8] !== undefined) {
      if (match[7] === "!") fail("pictures are not supported yet. The site loads nothing from other hosts, so a picture needs a decision first.", line);
      if (!/^https:\/\/[^\s]+$/.test(match[9])) fail(`a link must be a full https address, got "${match[9]}"`, line);
      push({ link: inner(match[8], line), href: match[9] });
    } else fail(`HTML is not supported: ${match[0]}`, line);
  }
  gap(text.slice(at));
  return spans;
}

export function inlineText(span) {
  if (typeof span === "string") return span;
  return span.em ?? span.strong ?? span.code ?? span.link;
}
export const spansText = (spans) => spans.map(inlineText).join("");
export function blockText(block) {
  if (block.type === "code") return block.text;
  if (block.type === "list") return block.items.map(spansText).join("\n");
  return spansText(block.spans);
}

/** The same rule as headingId in src/lib/posts.ts. */
export const headingId = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

// ---------- blocks ----------

/** A title or subtitle is one run of plain text. */
function plain(text, what, line) {
  const spans = parseInline(text, line);
  if (spans.length !== 1 || typeof spans[0] !== "string") fail(`the ${what} must be plain text, with no formatting inside it`, line);
  return spans[0];
}

/**
 * Markdown -> { title, subtitle, body }.
 * The file starts with "# Title", then the subtitle as one line in *italics*, then the body.
 */
export function parsePost(markdown) {
  const text = markdown.replace(/\r\n/g, "\n");
  if (text.includes("\r")) fail("the file has old Mac line endings");
  const lines = text.split("\n");
  lines.forEach((line, i) => {
    if (line.includes("—")) fail("there is an em dash. The site's house rule (and its tests) allow none: the writer changes the sentence, not the converter.", i + 1);
  });

  // split into blocks at blank lines; a fenced block keeps its blank lines
  const blocks = []; // { start: line number, lines: string[] }
  let current = null;
  let fence = null;
  lines.forEach((line, i) => {
    if (fence) {
      current.lines.push(line);
      if (line.trim() === fence) {
        fence = null;
        current = null;
      }
      return;
    }
    const opening = /^(`{3,}|~{3,})/.exec(line);
    if (opening && !current) {
      fence = opening[1];
      current = { start: i + 1, lines: [line] };
      blocks.push(current);
      return;
    }
    if (line.trim() === "") {
      current = null;
      return;
    }
    if (line.includes("\t")) fail("there is a tab character outside a code block", i + 1);
    if (!current) {
      current = { start: i + 1, lines: [] };
      blocks.push(current);
    }
    current.lines.push(line);
  });
  if (fence) fail("a code block is opened and never closed", current.start);

  const first = blocks.shift();
  const titleMatch = first && first.lines.length === 1 ? /^# (.+)$/.exec(first.lines[0]) : null;
  if (!titleMatch) fail('the file must start with the title, as one line: "# Title"', first?.start ?? 1);
  const title = plain(titleMatch[1].trim(), "title", first.start);

  const second = blocks.shift();
  const joined = second ? second.lines.map((line) => line.trim()).join(" ") : "";
  const subtitleMatch = /^\*(?!\*)(.+)(?<!\*)\*$/.exec(joined) ?? /^_(?!_)(.+)(?<!_)_$/.exec(joined);
  if (!subtitleMatch) fail("after the title comes the subtitle, as one paragraph in *italics*. The list of posts shows it under the title.", second?.start ?? first.start + 1);
  const subtitle = plain(subtitleMatch[1], "subtitle", second.start);

  const body = blocks.map((block) => parseBlock(block));
  if (body.length === 0) fail("the post has no body");

  const ids = new Map();
  for (const block of body) {
    if (block.type !== "heading") continue;
    const id = headingId(spansText(block.spans));
    if (!id) fail(`a heading has no letters or digits: "${spansText(block.spans)}"`);
    if (ids.has(id)) fail(`two headings would get the same link on the page: "${spansText(block.spans)}"`);
    ids.set(id, true);
  }
  return { title, subtitle, body };
}

function parseBlock({ start, lines }) {
  const head = lines[0];

  const fenceMatch = /^(`{3,}|~{3,})\s*([A-Za-z0-9+#.-]*)\s*$/.exec(head);
  if (fenceMatch) return { type: "code", lang: fenceMatch[2], text: lines.slice(1, -1).join("\n") };
  if (/^(`{3,}|~{3,})/.test(head)) fail("the opening line of a code block can hold only the language name", start);

  const heading = /^(#{1,6}) +(.+?)\s*$/.exec(head);
  if (heading) {
    if (lines.length > 1) fail("a heading is one line, with a blank line after it", start);
    if (heading[1].length === 1) fail('only the title is written with one "#". Use "##" for headings inside the post.', start);
    if (heading[1].length > 3) fail('headings go down to "###" only', start);
    return { type: "heading", level: heading[1].length, spans: parseInline(heading[2], start) };
  }
  if (/^#/.test(head)) fail('a heading needs a space after its "#" marks', start);

  if (/^(-{3,}|\*{3,}|_{3,})\s*$/.test(head) && lines.length === 1) fail("a separator line is not supported yet", start);
  if (/^\|/.test(head)) fail("tables are not supported yet", start);
  if (/^ {4,}\S/.test(head)) fail("an indented line starts a block. Code goes between ``` lines.", start);

  if (/^>/.test(head)) {
    const parts = lines.map((line, i) => {
      const match = /^> ?(.*)$/.exec(line);
      if (!match) fail('every line of a quote starts with ">"', start + i);
      if (match[1].trim() === "") fail("a quote with an empty line inside it is not supported. Write two quotes with a blank line between them.", start + i);
      return match[1].trim();
    });
    return { type: "quote", spans: parseInline(parts.join(" "), start) };
  }

  const bullet = /^[-*+] +(.*)$/;
  const numbered = /^(\d+)[.)] +(.*)$/;
  if (bullet.test(head) || numbered.test(head)) {
    const ordered = numbered.test(head);
    const items = [];
    lines.forEach((line, i) => {
      const item = ordered ? numbered.exec(line) : bullet.exec(line);
      if (item) {
        if (ordered && Number(item[1]) !== items.length + 1) fail(`a numbered list counts 1, 2, 3. Item ${items.length + 1} is numbered ${item[1]}.`, start + i);
        items.push({ line: start + i, text: (ordered ? item[2] : item[1]).trim() });
      } else if (/^ {2,}\S/.test(line) && !/^ +([-*+]|\d+[.)]) /.test(line)) {
        items[items.length - 1].text += ` ${line.trim()}`;
      } else fail("a list inside a list, or a line that is not part of the list, is not supported", start + i);
    });
    return { type: "list", ordered, items: items.map((item) => parseInline(item.text, item.line)) };
  }

  const parts = lines.map((line, i) => {
    if (/( {2,}|\\)$/.test(line)) fail("a forced line break (two spaces or a backslash at the end of a line) is not supported", start + i);
    return line.trim();
  });
  return { type: "paragraph", spans: parseInline(parts.join(" "), start) };
}

// ---------- the post as plain text, its length and its fingerprint ----------

/** Title, subtitle and body as the reader sees them, one block a line. */
export function postText({ title, subtitle, body }) {
  return [title, subtitle, ...body.map(blockText)].join("\n");
}

export function countWords(text) {
  return text.split(/\s+/).filter((word) => /[\p{L}\p{N}]/u.test(word)).length;
}

export function minutesToRead(words) {
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

/** Changes when a single character of the title, subtitle or body changes, or when a block changes its kind. */
export function textHash({ title, subtitle, body }) {
  return crypto.createHash("sha256").update(JSON.stringify([title, subtitle, body])).digest("hex");
}

/**
 * The words of a source file, read in the crudest way that works: drop the Markdown marks, split at spaces.
 * It shares no code with parsePost, so the check can compare the two and catch a bug in either.
 */
export function crudeWords(text) {
  return text
    .replace(/\r\n/g, "\n")
    .split("\n")
    .filter((line) => !/^(`{3,}|~{3,})/.test(line))
    .map((line) => line.replace(/^\s*(#{1,6} +|> ?|[-*+] +|\d+[.)] +)/, "").replace(/\]\([^()\s]+\)/g, "]"))
    .join(" ")
    .replace(/[*_`\[\]\\]/g, "")
    .split(/\s+/)
    .filter(Boolean);
}

// ---------- the data file ----------

const HEADER = (source) =>
  `// Generated by scripts/post-from-md.mjs from ${source} in Keval's blog folder. Do not edit by hand.\n` +
  "// The words are his, kept exactly as he wrote them. To change them, change the .md and run the script again:\n" +
  "// `npm run check:posts` fails while this file and the .md differ.\n";

export function renderPostFile(post) {
  return `${HEADER(post.source)}import type { Post } from "./types";\n\nexport const post: Post = ${JSON.stringify(post, null, 2)};\n`;
}

export function readPostFile(source) {
  const match = /export const post: Post = (\{[\s\S]*\});\s*$/.exec(source);
  if (!match) throw new Error("not a post file written by scripts/post-from-md.mjs");
  return JSON.parse(match[1]);
}

/** Every post file in src/content/posts, as [file name, post]. */
export function readAllPosts(dir = POSTS_DIR) {
  return fs
    .readdirSync(dir)
    .filter((name) => name.endsWith(".ts") && name !== "index.ts" && name !== "types.ts")
    .sort()
    .map((name) => [name, readPostFile(fs.readFileSync(path.join(dir, name), "utf8"))]);
}

/** Source text plus the details that are not in it -> the whole Post. */
export function buildPost(markdown, details) {
  const parsed = parsePost(markdown);
  const words = countWords(postText(parsed));
  return {
    slug: details.slug,
    source: details.source,
    title: parsed.title,
    subtitle: parsed.subtitle,
    date: details.date,
    words,
    minutes: minutesToRead(words),
    topics: details.topics,
    mediumUrl: details.mediumUrl,
    relatedCase: details.relatedCase,
    body: parsed.body,
    textHash: textHash(parsed),
  };
}
