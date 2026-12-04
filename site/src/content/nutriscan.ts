// NutriScan chapter data: where the commits went, the water-widget process strip
// and the App library (the release notes of the year).

export interface CommitSplit {
  name: string;
  commits: number;
  color: string;
}

/** Commits per repository group. Counts only: the code is private. */
export const commitSplit: CommitSplit[] = [
  { name: "app", commits: 951, color: "var(--kv-primary)" },
  { name: "server", commits: 84, color: "#FF6B57" },
  { name: "chat API", commits: 48, color: "#1BA277" },
  { name: "cron", commits: 14, color: "#FF8A3D" },
  { name: "gallery", commits: 6, color: "#D24A80" },
  { name: "docs", commits: 6, color: "#7F5FD6" },
  { name: "workers", commits: 1, color: "var(--kv-ink)" },
];

export interface ProcessStep {
  name: string;
  tag: string;
  line: string;
  color: string;
}

/** "One tap, four layers": what happens to one tap on the water widget. */
export const waterTapSteps: ProcessStep[] = [
  { name: "Tap", tag: "Swift on iOS, Kotlin on Android", line: "A widget button on the home screen.", color: "#5CC8FF" },
  { name: "Queue", tag: "on the phone", line: "The tap is saved on the phone with a unique id, even with no network.", color: "#5CC8FF" },
  { name: "Drain", tag: "Dart", line: "When the app next runs, it sends each queued tap.", color: "#B8E04A" },
  { name: "Store once", tag: "Postgres", line: "The id becomes the database row id, so a tap sent twice is rejected.", color: "#FFD23F" },
  { name: "Mirror", tag: "Health", line: "The same sip is written to Apple Health or Health Connect.", color: "#3DDBA5" },
  { name: "Show", tag: "Widget", line: "The widget shows saved water plus taps still waiting.", color: "#FF7EB0" },
];

export interface LibraryItem {
  title: string;
  detail: string;
}

export interface LibraryGroup {
  /** Short name on the tab button. */
  tab: string;
  /** Full heading shown above the list. */
  title: string;
  color: string;
  shade: string;
  items: LibraryItem[];
}

export const libraryGroups: LibraryGroup[] = [
  {
    tab: "In the app",
    title: "In the app",
    color: "#B8E04A",
    shade: "#86AB1F",
    items: [
      { title: "Home 2.0", detail: "A home screen you can rearrange, with pinned macro widgets, a Today's Count gauge and a fibre trend." },
      { title: "Intermittent Fasting", detail: "End to end: timers, targets, streaks, weekly charts, a Live Activity on iOS and a foreground service on Android." },
      { title: "Water", detail: "Two-way sync with Apple Health and Health Connect, and custom amounts. A home-screen widget is in testing, not yet released." },
      { title: "Progress", detail: "Readiness score, micronutrient coverage, streaks, a BMI card and monthly comparisons." },
      { title: "Health monitoring", detail: "Heart rate, wrist temperature and other vitals, plus blood-glucose logging with consent." },
      { title: "Body measurements", detail: "Tracking, and a Units page for metric, imperial or a custom mix." },
      { title: "Vacation Mode", detail: "Pause auto-logging, with a calendar and a banner." },
      { title: "Onboarding v2", detail: "New flow with animations, a plan reveal and full-funnel analytics." },
      { title: "Paywall and subscriptions", detail: "Plan cards, exit offer, scratch-card offer, a real diet-plan preview for free users." },
      { title: "Cancel flow", detail: "A progress screen built from the user's own data, shown before they leave." },
      { title: "Referral", detail: "Codes, deep links, share messages in 12 languages." },
      { title: "Club", detail: "Weekly leaderboard screen, a \"vs\" comparison card, sharing, and a privacy toggle." },
      { title: "Meal scan", detail: "Cancel with confirmation, zoom controls and label autofocus on a teammate's camera screen, and Vegetable, Bakery and Microwave categories." },
      { title: "Meal tools", detail: "Copy a meal to up to 5 days at once, filters, favourites search, sodium and fibre tracking." },
      { title: "Health report", detail: "Weight journey chart, weekly trends, net calories." },
      { title: "Email sign-in", detail: "With a one-time code, with throwaway email addresses blocked." },
      { title: "Store rating prompt", detail: "It follows both stores' rules, with 27 tests." },
      { title: "Deep links", detail: "For 18+ paths, Siri suggestions, and notifications that open the right tab." },
      { title: "Themes and layouts", detail: "Light and dark theme, one shared family of bottom sheets, and layouts for tablets, small phones and normal phones." },
      { title: "Data export", detail: "A request screen, and a redesigned account-deletion flow." },
      { title: "Maintenance screen", detail: "It remembers visitors and tells them when the app is back." },
    ],
  },
  {
    tab: "Native",
    title: "On the phone itself (native)",
    color: "#5CC8FF",
    shade: "#2291CC",
    items: [
      { title: "Home-screen widgets", detail: "7 Android home-screen widgets in Kotlin and their iOS versions in Swift." },
      { title: "Live Activity", detail: "Fasting Live Activity on iOS." },
      { title: "Apple Watch", detail: "Extending a teammate's app: Today slide, voice meal logging, fasting screen, a launch-crash fix." },
      { title: "Crash fixes", detail: "Fixes for platform crashes on both systems." },
    ],
  },
  {
    tab: "AI chat",
    title: "In the AI chat (NutriBites)",
    color: "#B79CFF",
    shade: "#7F5FD6",
    items: [
      { title: "Chat history", detail: "With sessions, follow-up questions and attachments." },
      { title: "Background chat", detail: "A chat that keeps going when you switch apps." },
      { title: "Weekly limit", detail: "For free users, with an upgrade card." },
      { title: "Health answers", detail: "Answers about glucose, vitals, water, weight and body measurements." },
      { title: "Voice assistant", detail: "It no longer drops the call when the phone locks." },
    ],
  },
  {
    tab: "Servers",
    title: "On the servers",
    color: "#FFD23F",
    shade: "#D19F0A",
    items: [
      { title: "Meal data export", detail: "As a CSV file, sent by email." },
      { title: "Image uploads", detail: "Presigned uploads to Cloudflare R2, with server-side image compression." },
      { title: "Discovery engine", detail: "Written in SQL. It decides which card a user sees next, with rate limits and tests." },
      { title: "Notification scheduler", detail: "A fasting scheduler that respects each user's time zone, and a glucose check reminder." },
      { title: "Push templates", detail: "Push notification templates in 12 languages." },
      { title: "Error alerts", detail: "Across three services, then a pass to stop them flooding." },
      { title: "Rate limit", detail: "Per IP address, and tighter security on the public gallery." },
      { title: "Email check", detail: "A check that blocks throwaway email addresses." },
    ],
  },
  {
    tab: "Quality",
    title: "Quality",
    color: "#3DDBA5",
    shade: "#1BA277",
    items: [
      { title: "12 languages", detail: "Added Vietnamese and took the app to 12 languages, with a translation style guide and a check that fails the build when a language is missing a line." },
      { title: "Checks", detail: "A check before every commit, and a pipeline that runs the tests on every change." },
      { title: "Android SDK 36", detail: "Android updated to target SDK 36 for Play Store rules." },
      { title: "Releases", detail: "About 100 version bumps and store releases." },
      { title: "Developer docs", detail: "For deep links, remote config and onboarding." },
    ],
  },
];
