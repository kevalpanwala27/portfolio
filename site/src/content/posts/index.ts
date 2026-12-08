// The blog posts on the site. A post is on the site only when it is in this list.
//
// To add one: run `npm run post -- <file.md> --date ... --topics ...` (it writes the data file next to this one),
// then add one import and one entry here, in any order. The full steps are in site/README.md, "Adding a blog post".
import { post as readOnlyAiSql } from "./read-only-ai-sql";
import type { Post } from "./types";

export type { Post, PostBlock, PostInline } from "./types";

const all: Post[] = [readOnlyAiSql];

/** Newest first, whatever the order above. */
export const posts: Post[] = [...all].sort((a, b) => b.date.localeCompare(a.date));

export function getPost(slug: string): Post | undefined {
  return posts.find((post) => post.slug === slug);
}
