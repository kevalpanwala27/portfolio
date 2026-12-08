// The footer of every page: who this is, where else to go, the colour of this visit, and the name drawn large.

export const footerCopy = {
  identity: "Keval Panwala · Software Engineer · Bengaluru",
  /** Read as one sentence with the colour's name between the two parts: "This visit is painted in Plum. Reload for another." */
  visitBefore: "This visit is painted in",
  visitAfter: "Reload for another.",
  top: "Back to top",
  groups: {
    site: "This site",
    elsewhere: "Elsewhere",
    contact: "Contact",
  },
  site: {
    home: "Home",
    nutriscan: "NutriScan",
    work: "Case studies",
    blog: "Blog",
    resume: "Resume",
  },
  /** Decoration: the same name is in `identity`, in text a screen reader is given. */
  wordmark: "Keval Panwala",
} as const;
