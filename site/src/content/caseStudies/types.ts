// Shape of one case study page under /work. The text comes from docs/site-content/case-studies.json,
// which is fact-checked: change wording there first, then here.

/** The interactive piece from the home page that a case page shows again. */
export type CaseDemo = "sydney" | "water" | "lanes" | "chat-timeline";

export interface CaseNumber {
  value: string;
  label: string;
  /** The caveat that belongs to this number, shown in small text. */
  note?: string;
}

export interface CaseSection {
  heading: string;
  paragraphs: string[];
  /** A list that follows the paragraphs. */
  bullets?: string[];
}

export interface CaseStudy {
  /** The page is /work/<slug>. */
  slug: string;
  title: string;
  stack: string[];
  /** When it happened, as a sentence. */
  date: string;
  headline: { value: string; label: string };
  summary: string;
  numbers: CaseNumber[];
  sections: CaseSection[];
  /** Shown under "Limits of what I measured". */
  caveats: string[];
  demo: CaseDemo | null;
  /** Slug of the case the "Next case" link opens. */
  next: string;
}
