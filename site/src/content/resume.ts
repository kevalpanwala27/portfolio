// The /resume page. Built from design/CONTENT.md under the rules in docs/site-content/resume-page.md.
// No phone number, here or anywhere on the site. Machine learning is listed as learning, never as a skill.
import { learningDone, learningPath, learningRule } from "./learning";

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
      "Core engineer on a live AI nutrition-tracking app (iOS, Android, 12 languages): 1,100+ commits across 100+ releases in 12 months, in seven repositories. Over 40% of the app code written since I joined is mine (tests and generated files left out).",
      "Helped grow it from an early app into a full product: downloads from about 50K to 160K+ across iOS and Android, paid subscriptions from 400 to 1,500+, about $6,000 MRR, and over $5,000 in revenue every month from January to October 2026.",
      "AI chat speed: found and removed a schema re-read that made a plain production database read average 13 s, and cut each read from five network round trips to three.",
      "AI chat safety: the API takes the user from the verified sign-in token and refuses requests naming another user; a backup model answers if the first one fails to start.",
      "LLM evaluations: a live test that checks generated diet plans for 48 profiles against independently computed targets; a 1,800-run replay of stored meal scans, where a faster model setting passed 41 of the team's 51 hard cases against 46 and did not ship.",
      "Built end to end: Intermittent Fasting (Kotlin service, Swift Live Activity), the discovery engine, the cancel flow, the paywall, and 5 of the 6 live Android home-screen widgets with their iOS WidgetKit versions.",
      "Measurement: built all three A/B tests; found that Google and Apple sign-ups, 64% of all sign-ups, never sent the sign-up event, and fixed it; wrote 44 of the app's 68 end-to-end test flows (Maestro).",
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

/** One sentence, as on the one-page resume. */
export const resumeEarlier =
  "CarriBiz (part-time Flutter developer, Dec 2025 to Jan 2026); intern at Bharti Soft Tech, Zidio Development, atQor and Aasma Technology Solutions (2024 to 2025); trainee at Brindley Technologies (2022).";

export interface ResumeProject {
  label: string;
  /** Text before the link, the link, and text after it. */
  before: string;
  link?: { label: string; href: string };
  after: string;
}

/** Three short lines, as on the one-page resume. */
export const resumeProjects: ResumeProject[] = [
  {
    label: "Official ElevenLabs Flutter SDK:",
    before: "fixed two voice-session crashes; ",
    link: { label: "pull request 36", href: "https://github.com/elevenlabs/elevenlabs-flutter/pull/36" },
    after: " merged 1 Jun 2026.",
  },
  {
    label: "Headtalk (own project, not launched):",
    before: "self-help AI chat app with a safety layer and a 224-case evaluation suite.",
    after: "",
  },
  {
    label: "Writing:",
    before: "",
    link: {
      label: "\u201cThirteen seconds of our AI chat had nothing to do with AI\u201d",
      href: "https://medium.com/@kapanwala24/thirteen-seconds-of-our-ai-chat-had-nothing-to-do-with-ai-29bab074a163",
    },
    after: " (Medium), the story of the 13 s read above.",
  },
];

/** The skill rows of the one-page resume. The home page has its own, longer list in skills.ts. AI coding tools have their own row since 2026-12-09. */
export const resumeSkills = [
  { label: "Languages", items: ["Dart", "Kotlin", "Swift", "Python", "SQL"] },
  { label: "Mobile", items: ["Flutter (BLoC, Provider)", "WidgetKit", "Live Activities", "Platform Channels"] },
  { label: "Backend", items: ["FastAPI", "PostgreSQL (Supabase)", "Firebase", "Cloudflare R2/Workers", "Google Cloud Run"] },
  { label: "AI", items: ["OpenAI", "Gemini", "LLM agents", "LLM evaluation", "ElevenLabs voice agents"] },
  { label: "AI coding tools", items: ["Claude Code", "Cursor", "GitHub Copilot", "Codex"] },
  { label: "Tools", items: ["Git", "Xcode", "Android Studio", "Docker", "Maestro", "PostHog", "RevenueCat", "Shorebird"] },
];

export const resumeEducation = "B.Tech, Computer Science and Engineering, Pandit Deendayal Energy University, 2021 to 2025, CGPA 8.65.";

export const resumeLearning = {
  path: learningPath,
  progress: learningDone,
  rule: learningRule,
};
