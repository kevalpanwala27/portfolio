// Shape of one blog post under /blog. The words are Keval's and come from a .md file in his blog folder,
// which is outside this repository. scripts/post-from-md.mjs turns that file into this shape, and
// `npm run check:posts` fails if the two ever differ. Never edit a post's words here.

/** A run of text inside a block: plain, or with one kind of emphasis. */
export type PostInline = string | { em: string } | { strong: string } | { code: string } | { link: string; href: string };

export type PostBlock =
  /** "## A heading" in the source (level 2), or "### A heading" (level 3). */
  | { type: "heading"; level: 2 | 3; spans: PostInline[] }
  | { type: "paragraph"; spans: PostInline[] }
  /** "- item" or "1. item" lines. */
  | { type: "list"; ordered: boolean; items: PostInline[][] }
  /** "> a quoted line". */
  | { type: "quote"; spans: PostInline[] }
  /** A fenced block. `lang` is the word after the opening fence, or "". */
  | { type: "code"; lang: string; text: string };

export interface Post {
  /** The page is /blog/<slug>. */
  slug: string;
  /** File name of the source in the blog folder, such as "02-read-only-ai-sql.md". */
  source: string;
  title: string;
  /** The line in italics under the title. Also the blurb in the list and the page description. */
  subtitle: string;
  /** Day it was first published, as "2026-12-07". */
  date: string;
  /** Words in the title, subtitle and body. */
  words: number;
  minutes: number;
  topics: string[];
  /** Where it was first published, when that was Medium. The page's canonical address then points there. */
  mediumUrl: string | null;
  /** Slug of the case study on this site that the post grew out of, if there is one. */
  relatedCase: string | null;
  body: PostBlock[];
  /** Fingerprint of the title, subtitle and body as converted. The check uses it to notice a hand edit. */
  textHash: string;
}
