// Small helpers for drawing blog posts.
// Relative paths, so the end-to-end tests can load this file too.
import type { Post, PostBlock, PostInline } from "../content/posts/types";
import { slugify } from "./site";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "2026-12-07" -> "7 Dec 2026", the way dates are written everywhere on the site. No Date object, so no time zone. */
export function formatPostDate(iso: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!match) return iso;
  const month = MONTHS[Number(match[2]) - 1];
  return month ? `${Number(match[3])} ${month} ${match[1]}` : iso;
}

/** "5 min read" */
export function readingTime(minutes: number): string {
  return `${minutes} min read`;
}

/** The text of one inline run, without its emphasis. */
export function inlineText(span: PostInline): string {
  if (typeof span === "string") return span;
  if ("em" in span) return span.em;
  if ("strong" in span) return span.strong;
  if ("code" in span) return span.code;
  return span.link;
}

export function spansText(spans: PostInline[]): string {
  return spans.map(inlineText).join("");
}

/** Everything a reader sees in one block, as plain text. List items are joined with a line break. */
export function blockText(block: PostBlock): string {
  if (block.type === "code") return block.text;
  if (block.type === "list") return block.items.map(spansText).join("\n");
  return spansText(block.spans);
}

/** The anchor of a heading inside a post: "The line I deleted" -> "the-line-i-deleted". */
export const headingId = slugify;

/** The level-2 headings of a post, in order: the contents list of its page and of the home page card. */
export function postHeadings(post: Post): { text: string; id: string }[] {
  return post.body.flatMap((block) => {
    if (block.type !== "heading" || block.level !== 2) return [];
    const text = spansText(block.spans);
    return [{ text, id: headingId(text) }];
  });
}

/** Every outside address a post links to: where it was first published, and the links in its text. */
export function postOutsideLinks(post: Post): string[] {
  const found: string[] = post.mediumUrl ? [post.mediumUrl] : [];
  const scan = (spans: PostInline[]) => {
    for (const span of spans) if (typeof span !== "string" && "link" in span) found.push(span.href);
  };
  for (const block of post.body) {
    if (block.type === "code") continue;
    if (block.type === "list") block.items.forEach(scan);
    else scan(block.spans);
  }
  return found;
}
