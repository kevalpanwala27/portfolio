// The /resume page. Built from design/CONTENT.md under the rules in docs/site-content/resume-page.md.
// No phone number, here or anywhere on the site. Machine learning is listed as learning, never as a skill.
import { learningDone, learningPath, learningRule } from "./learning";
import { careerPath } from "./path";

export const resumeSummary =
  "Software engineer who builds the whole product: the app, the native code, the backend and the AI. Targeting AI Engineer and Forward Deployed Engineer roles.";

/** Shown as text, so they also read on paper. */
export const resumeContacts = [
  { label: "kapanwala24@gmail.com", href: "mailto:kapanwala24@gmail.com" },
  { label: "linkedin.com/in/kevalpanwala", href: "https://www.linkedin.com/in/kevalpanwala" },
  { label: "github.com/kevalpanwala27", href: "https://github.com/kevalpanwala27" },
  { label: "medium.com/@kapanwala24", href: "https://medium.com/@kapanwala24" },
  { label: "x.com/PanwalaKeval", href: "https://x.com/PanwalaKeval" },
];

export interface ResumeJob {
  company: string;
  role: string;
  when: string;
  where: string;
  bullets: string[];
}

export const resumeJobs: ResumeJob[] = [
  {
    company: "NutriScan",
    role: "Software Engineer",
    when: "Dec 2025 to now",
    where: "Bengaluru (hybrid)",
    bullets: [
      "Core engineer on a live AI nutrition-tracking app on iOS and Android in 12 languages: 1,105 commits across 7 repositories and 77 version bumps (builds 147 to 234) in 12 months, mainly in the Flutter app, native Kotlin and Swift code, and three FastAPI services. Over 40% of the app code written since I joined is mine, measured with git blame on the released code, tests and generated files left out.",
      "Made the text-to-SQL AI chat faster: found a plain production database read averaging 13 s because every table's schema was re-read before each query, and removed that; cut each read from five network round trips to three, keeping the connection read-only; switched the default model endpoint to one measured at 2 to 4 s per call against 6 to 28 s.",
      "Made the chat safer and more reliable: the API takes the user from the verified sign-in token and refuses requests naming another user (tested); if the first model fails to start its answer, the request falls through to the backup model with the cached system prompt restored. Built chat history, background answers and the free-tier limit.",
      "LLM evaluations: a live test that generates diet plans for 48 profiles and checks each against independently computed calorie and protein targets, safety rules and a prompt injection; a replay of 300 stored meal scans, 3 times each on two model settings (1,800 runs): the faster setting passed 41 of the team's 51 hard cases against 46 and did not ship.",
      "Built end to end: Intermittent Fasting (Kotlin service, Swift Live Activity, time-zone-aware pushes); the discovery engine (SQL rules, rate-limited API, in-app cards, tests); the cancel flow; the paywall; 5 of the 6 live Android home-screen widgets in Kotlin and their iOS WidgetKit versions; Vacation Mode; Home 2.0; a faster first health sync.",
      "Experiments and audits: built all three A/B tests (in one, the old logging button beat the new hub: 34.3% of new users logged a meal against 29.8%); audited the ad tracking and found Google and Apple sign-ups, 64% of all sign-ups, never sent the sign-up event, then fixed it; removed about 2.6M redundant analytics events a month (audit estimate); fixed native crashes on both platforms, including an out-of-memory crash on heart-rate data.",
      "Also: about half of the app's live Kotlin and over a quarter of the main server's live SQL; presigned upload endpoints for Cloudflare R2; 44 of the app's 68 end-to-end test flows (Maestro); two-way water sync with Apple Health and Health Connect; on a teammate's watch app: launch-crash fix, paid access, reliable voice meal logs.",
    ],
  },
  {
    company: "Ostello",
    role: "Flutter Developer Intern",
    when: "Jun to Sep 2025",
    where: "remote",
    bullets: [
      "The only developer on Ostello's AI learning app. Built it and shipped it to the Play Store and the App Store.",
      "Downloads went from 10K to 17K during the internship, after advising on a business-model change.",
      "4 payment paths (Razorpay, Cashfree, Google Play Billing, Apple In-App Purchases), 4 languages (English, Hindi, Bahasa Indonesia and Arabic, which reads right to left), AI voice chat and an \"AI Practice\" mode. Flutter 3.27.4 to 3.32.4, and networking moved from Retrofit to Dio.",
    ],
  },
];

const internships = ["Bharti Soft Tech", "Zidio Development", "atQor", "Aasma Technology Solutions", "Brindley Technologies"];

/** Newest first. The internships come from the home page's path data, so the wording stays the same. */
export const resumeEarlier = [
  ...careerPath
    .filter((entry) => entry.what === "CarriBiz" || internships.includes(entry.what))
    .reverse()
    .map((entry) => ({ name: entry.what, when: entry.when, line: entry.line })),
];

export interface ResumeProject {
  name: string;
  status: string;
  lines: string[];
  link?: { label: string; href: string };
}

export const resumeProjects: ResumeProject[] = [
  {
    name: "Fix merged into the official ElevenLabs Flutter SDK",
    status: "open source",
    lines: [
      "Pull request 36, merged 1 Jun 2026. I also filed the bug report it closes.",
      "It fixes two crashes that happened when a voice session ended. 68 lines added, 23 removed, 56 tests passing.",
    ],
    link: { label: "github.com/elevenlabs/elevenlabs-flutter/pull/36", href: "https://github.com/elevenlabs/elevenlabs-flutter/pull/36" },
  },
  {
    name: "Thirteen seconds of our AI chat had nothing to do with AI",
    status: "writing, on Medium",
    lines: [
      "The story of the 13 s database read behind the AI chat, and how I found it.",
    ],
    link: {
      label: "medium.com/@kapanwala24",
      href: "https://medium.com/@kapanwala24/thirteen-seconds-of-our-ai-chat-had-nothing-to-do-with-ai-29bab074a163",
    },
  },
  {
    name: "untold",
    status: "in development",
    lines: [
      "An anonymous mental-health support app: journal, mood tracking, an AI listener, an anonymous wall and encrypted peer chat. 12 languages. Flutter, FastAPI, Supabase.",
      "How it is built: I'm the product owner. Claude writes most of the code under my direction, and I run every build and every database change myself. Two other developers have written part of the app.",
    ],
  },
  {
    name: "Headtalk",
    status: "not launched yet",
    lines: [
      "A calm self-help app: AI chat, mood check-ins, calming exercises, and a safety layer with helplines for each country.",
      "Its chat service has a 224-case evaluation suite: crisis, not-crisis, everyday, adversarial and language cases.",
      "Flutter app, FastAPI services, Supabase, Next.js website. 224 commits so far.",
    ],
  },
  {
    name: "learning-dashboard",
    status: "public on GitHub",
    lines: [
      "An Android app in Kotlin and Jetpack Compose that keeps working offline.",
      "14 commits in one evening, 7 Oct 2026. Version 1.0 is a download on GitHub.",
    ],
  },
];

export const resumeEarlierBuilds =
  "Mend-Ai, an AI couples-therapy app in Flutter (2025) · PropertyPro, a property listing web app in React and Node (2024) · OnlyNews, a news reader in Flutter (2023).";

export const resumeEducation = "B.Tech, Computer Science and Engineering, Pandit Deendayal Energy University, 2021 to 2025, CGPA 8.65.";

export const resumeLearning = {
  path: learningPath,
  progress: learningDone,
  rule: learningRule,
};
