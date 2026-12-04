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
      "Core engineer on a live AI nutrition app on iOS, Android and Apple Watch in 12 languages: 1,110 commits across 7 repositories and builds 96 to 234 in 12 months, across the Flutter app, three FastAPI services and the native code.",
      "Built Intermittent Fasting end to end, Onboarding v2, Home 2.0, Progress, Vacation Mode, health monitoring, body measurements, and the paywall, referral and cancel flows.",
      "Wrote native code beyond Flutter: 7 Android home-screen widgets in Kotlin with their iOS versions in Swift, a fasting Live Activity, two-way water sync with Apple Health and Health Connect, and voice meal logging on the Apple Watch app (extending a teammate's app).",
      "Built backend features across services: meal-scan cancellation, presigned image uploads to Cloudflare R2, a discovery engine in SQL, a time-zone-aware notification scheduler, push templates in 12 languages and error alerting.",
      "Made the AI chat backend faster and safer: database reads from 1.24 s to 0.04 s, timeouts with a backup model, and a database connection that can only read. Measured on my machine. 0.08 s with the safety check that ships.",
      "Measured and fixed: first health sync cut to 7.1 s on one Android test phone (12.4 s in my first version), found and removed the cause of about 2.6M redundant analytics events a month (estimate from the audit), 1,209 lint fixes with a check before every commit, crash triage every release.",
      "Beyond code: ran Meta ad campaigns, audited the ad tracking, read A/B tests, and handled App Store and Play Store releases.",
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
    name: "untold",
    status: "in development",
    lines: [
      "An anonymous mental-health support app: journal, mood tracking, an AI listener, an anonymous wall and encrypted peer chat. 12 languages. Flutter, FastAPI, Supabase.",
      "How it is built: I'm the product owner. Claude writes most of the code under my direction, and I run every build and every database change myself.",
    ],
  },
  {
    name: "Headtalk",
    status: "not launched yet",
    lines: [
      "A calm self-help app: AI chat, mood check-ins, calming exercises, and a safety layer with helplines for each country.",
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
