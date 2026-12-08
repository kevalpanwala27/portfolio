// NutriScan chapter data: where the commits went, the water-widget process strip
// and the App library (the release notes of the year).

export interface CommitSplit {
  name: string;
  commits: number;
  color: string;
}

/** Commits per repository group. Counts only: the code is private. */
export const commitSplit: CommitSplit[] = [
  { name: "app", commits: 948, color: "var(--kv-primary)" },
  { name: "server", commits: 82, color: "#FF6B57" },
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
      { title: "Intermittent Fasting", detail: "End to end: timers, targets, streaks, weekly charts, a Live Activity on iOS and a foreground service on Android." },
      { title: "Discovery cards", detail: "The app side of my discovery engine: suggestion cards in fixed spots on Home, the meal screen and Progress, and a report of each card shown, used or dismissed." },
      { title: "Cancel flow", detail: "A progress screen built from the user's own data, shown before they leave, then a reason step and an offer." },
      { title: "Paywall", detail: "Plan cards, a scratch-card offer, an exit offer started by a teammate, and a real diet-plan preview for free users." },
      { title: "Vacation Mode", detail: "Pause auto-logging, with a calendar and a banner." },
      { title: "Home 2.0", detail: "A home screen you can rearrange, with pinned macro widgets, a Today's Count gauge and a fibre trend." },
      { title: "Recommended calories", detail: "Rows on Home that suggest calories for each meal slot, with tap to log." },
      { title: "Onboarding v2", detail: "Co-built with a teammate, who wrote the first flow, its animations and the plan reveal. I built most of the paywall screens, reworked the flow and added about half of the funnel analytics." },
      { title: "Coach marks", detail: "A reusable spotlight and a first-scan hint that walk a new user to their first scan." },
      { title: "Progress", detail: "Co-built with a teammate. My parts: readiness score, micronutrient coverage, a BMI card, and weekly and monthly comparison cards." },
      { title: "Health monitoring", detail: "Co-built with a teammate. I rebuilt the vitals side (heart rate, HRV, blood oxygen, breathing rate and body temperature) to read Apple Health and Health Connect on demand, and built its shared chart." },
      { title: "Water", detail: "Two-way sync with Apple Health and Health Connect on a teammate's water tracker, and a quick-add button that remembers your last custom amount. A home-screen widget is in testing, not yet released." },
      { title: "Body measurements", detail: "Tracking, and a Units page for metric, imperial or a custom mix." },
      { title: "Memories", detail: "A daily \"Ask Yourself\" question card on Home that builds up a profile of the user." },
      { title: "Meal detail sheets", detail: "Meal feedback, edit macros, refresh meal, missing-item suggestions with units, and the short video shown while a scan runs." },
      { title: "Referral", detail: "On a teammate's referral system: the referral-code step in onboarding, share messages in 12 languages and the referral card." },
      { title: "Club", detail: "The weekly leaderboard screen, built on an earlier one by a teammate, a \"vs\" comparison card on Home, and a toggle to hide your profile from the ranking." },
      { title: "Meal scan", detail: "Cancel with confirmation, zoom controls and label autofocus on a teammate's camera screen, and Vegetable, Bakery and Microwave categories." },
      { title: "Meal tools", detail: "Copy a meal to up to 5 days at once, filters, favourites search, sodium and fibre tracking." },
      { title: "Health report", detail: "Weight journey chart and weekly trend tiles. Calories burned on the Home calorie ring." },
      { title: "Email sign-in", detail: "On phones: I took a teammate's web-only one-time-code flow and made it work on iOS and Android, with a switch between phone and email, and throwaway addresses blocked." },
      { title: "Store rating prompt", detail: "Built around both stores' rules, with 34 tests." },
      { title: "Deep links", detail: "A tested catalogue of 23 destinations, and notifications that open the right tab." },
      { title: "Themes and layouts", detail: "Light and dark theme (with a teammate), one shared way of opening bottom sheets across the app, and layouts for tablets, small phones and normal phones." },
      { title: "Account deletion", detail: "A dialog that explains why deletion is blocked, a billing reminder sheet and a reworked confirmation dialog, on a teammate's deletion page. I also polished a teammate's data-export request screen." },
      { title: "Maintenance screen", detail: "It remembers visitors and tells them when the app is back." },
      { title: "Feedback phone number", detail: "An optional phone number in feedback, with a country picker and validation." },
      { title: "A/B experiments", detail: "Three tests, built in the app: the new logging hub, a paywall before sign-in on Android, and the referral screen." },
    ],
  },
  {
    tab: "Native",
    title: "On the phone itself (native)",
    color: "#5CC8FF",
    shade: "#2291CC",
    items: [
      { title: "Home-screen widgets", detail: "On Android (Kotlin) and iOS (Swift). I wrote five of the six that are live and a teammate added the sixth, Quick Scan. A seventh, for water, is mine and in testing." },
      { title: "Live Activity", detail: "Fasting Live Activity on iOS, and the foreground service that keeps the fasting timer running on Android." },
      { title: "Health summaries", detail: "Per-day heart-rate and vitals summaries in Kotlin and Swift, so a month of raw readings never crosses to the app. 52% of the app's live Kotlin is mine, and 60% of the Health Connect bridge file." },
      { title: "Apple Watch", detail: "On a teammate's Apple Watch app: a launch-crash fix on watchOS 27, paid-access gating, a restyled Today slide and fasting screen, and fixes so a voice meal log is not lost or logged twice." },
      { title: "Crash fixes", detail: "Crash fixes in native code on both systems: an out-of-memory crash in the Health Connect reader, an Apple Watch launch crash, a dead camera shutter on iOS, and an Android guard for Health Connect and billing crashes." },
    ],
  },
  {
    tab: "AI chat",
    title: "In the AI chat (NutriBites)",
    color: "#B79CFF",
    shade: "#7F5FD6",
    items: [
      { title: "Chat history", detail: "With sessions, and a follow-up chip you can tap." },
      { title: "Background chat", detail: "A chat that keeps going when you switch apps." },
      { title: "Weekly limit", detail: "For free users, with an upgrade card." },
      { title: "Faster answers", detail: "Found that a slow model endpoint caused the minute-long answers and changed the default, then cut each database read from five network round trips to three." },
      { title: "Backup model", detail: "When the first model fails to start its answer, the chat now falls through to the backup model, with the cached system prompt restored." },
      { title: "Signed-in user only", detail: "The chat API takes the user from the verified sign-in token, so a request naming another user is refused. With tests." },
      { title: "Attachments", detail: "Moved chat attachment storage on the server from Firebase to Cloudflare R2, and fixed an out-of-memory crash when attaching files." },
      { title: "Health answers", detail: "Answers about glucose, vitals, water, weight and body measurements." },
      { title: "Voice assistant", detail: "12 of its 51 app tools. The screen now stays awake during a call, so auto-lock no longer cuts it off, and I fixed four other causes of dropped or silent calls." },
      { title: "Diet-plan evaluation", detail: "A live test that generates real plans for 48 profiles and checks each against targets worked out independently and against safety rules." },
    ],
  },
  {
    tab: "Servers",
    title: "On the servers",
    color: "#FFD23F",
    shade: "#D19F0A",
    items: [
      { title: "Discovery engine", detail: "Built in four layers: SQL rules, a server client, a rate-limited API endpoint and the app cards, with SQL and unit tests. 7,049 lines, all mine." },
      { title: "Cancel screen backend", detail: "The endpoint behind the cancel flow. It loads from one database call, because one new connection cost about 2.2 s on our servers." },
      { title: "Image uploads", detail: "Presigned uploads to Cloudflare R2, and image compression on the server for the photos it uploads." },
      { title: "Fasting notifications", detail: "A fasting notification scheduler with quiet hours in each user's time zone, and a glucose check reminder." },
      { title: "Maintenance recall", detail: "The server records who saw the maintenance screen, and a scheduled job tells them in 12 languages when the app is back." },
      { title: "Server SQL", detail: "Over a quarter of the live SQL in the main server is mine, in 27 files that are all mine." },
      { title: "Meal data export", detail: "The first version: the request handler, a one-a-day limit and the email flow. A teammate later rebuilt the file formats." },
      { title: "Push templates", detail: "Wrote the 12-language templates for the fasting, subscription, billing, referral, export, vacation, daily-summary and maintenance pushes." },
      { title: "Error alerts", detail: "Added error alerts at failure points across three services, then a pass to stop them flooding." },
      { title: "Rate limit", detail: "A per-IP rate limit on the public gallery endpoints, and tighter access checks there. A teammate hardened both the same day." },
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
      { title: "Maestro flows", detail: "Wrote 44 of the 68 end-to-end test flows, about three quarters of the flow lines." },
      { title: "Android SDK 36", detail: "Android updated to target SDK 36 for Play Store rules." },
      { title: "Releases", detail: "77 version bumps, builds 147 to 234." },
      { title: "Developer docs", detail: "For deep links and remote config." },
    ],
  },
];
