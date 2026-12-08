// Addresses used in more than one chapter.

export const links = {
  email: "mailto:kapanwala24@gmail.com",
  /**
   * Link to it with `prefetch={false}`. The resume is the only page with its own stylesheet, and a prefetch
   * preloads that stylesheet on a page that never uses it (Chrome then logs a "preloaded but not used" warning).
   */
  resume: "/resume",
  /** The list of all seven case studies. */
  work: "/work",
  /** The list of blog posts. */
  blog: "/blog",
  /** Where the posts are first published. */
  medium: "https://medium.com/@kapanwala24",
  linkedin: "https://www.linkedin.com/in/kevalpanwala",
  github: "https://github.com/kevalpanwala27",
  x: "https://x.com/PanwalaKeval",
  playStore: "https://play.google.com/store/apps/details?id=app.nutriscan",
  appStore: "https://apps.apple.com/in/app/nutriscan-calorie-diet-plan/id6479204257",
} as const;

/** Each case study has its own page under /work. The slugs match src/content/caseStudies. */
export const caseStudyPages = {
  sydney: "/work/sydney-missing-day",
  water: "/work/water-widget-offline-taps",
  healthSync: "/work/health-sync-speed",
  heartRate: "/work/heart-rate-crash",
  scanCancel: "/work/scan-cancel-across-instances",
  notion: "/work/notion-slowdown",
  aiChat: "/work/ai-chat-latency",
} as const;
