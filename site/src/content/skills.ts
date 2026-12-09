// "Skills and education". Machine learning is listed under learning, never here.

export interface SkillGroup {
  label: string;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  { label: "Languages", items: ["Dart", "Kotlin", "Swift", "Python", "Java", "C/C++", "JavaScript"] },
  { label: "Mobile", items: ["Flutter (BLoC, Provider, Riverpod)", "WidgetKit", "Live Activities", "watchOS", "platform channels"] },
  { label: "Backend and cloud", items: ["FastAPI", "WebSockets", "PostgreSQL (Supabase)", "Firebase", "Cloudflare R2 and Workers", "Node.js"] },
  { label: "AI and analytics", items: ["OpenAI", "Gemini", "LLM agents", "RevenueCat", "PostHog", "A/B testing", "localisation in 12 languages"] },
  { label: "Tools", items: ["Git", "Xcode", "Android Studio", "Shorebird", "Postman", "Claude Code", "Cursor", "GitHub Copilot", "Codex"] },
  { label: "Cloud and operations", items: ["Google Cloud Run", "Docker", "Linux servers over SSH", "Infisical for secrets"] },
  { label: "Watching production", items: ["SigNoz (OpenTelemetry traces and logs)", "Crashlytics", "PostHog"] },
  { label: "Health and platform", items: ["HealthKit", "Health Connect", "WidgetKit", "ActivityKit", "WatchConnectivity"] },
  { label: "AI tooling", items: ["ElevenLabs voice agents", "Claude Code, Cursor, GitHub Copilot and Codex, with MCP servers"] },
  { label: "Testing", items: ["unit and SQL tests", "Argent (an agent that tests on simulators)", "Maestro"] },
  { label: "Growth", items: ["Meta Ads Manager", "Meta Events Manager", "A/B testing"] },
];
