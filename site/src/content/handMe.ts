// "What you can hand me": seven kinds of problem, each linked to its proof on this page.

export interface HandMeProblem {
  problem: string;
  proof: string;
  /** In-page anchor of the chapter that holds the proof. */
  href: string;
  color: string;
  shade: string;
}

export const handMeProblems: HandMeProblem[] = [
  {
    problem: "Build the feature, end to end.",
    proof: "Intermittent Fasting, across the app, the native code and the server.",
    href: "#shipped",
    color: "#B8E04A",
    shade: "#86AB1F",
  },
  {
    problem: "Make it fast.",
    proof: "AI chat: each database read cut from five round trips to three.",
    href: "#case-chat",
    color: "#B79CFF",
    shade: "#7F5FD6",
  },
  {
    problem: "Find the bug nobody can reproduce.",
    proof: "A date that vanished only for users in Sydney.",
    href: "#case-sydney",
    color: "#FF7EB0",
    shade: "#D24A80",
  },
  {
    problem: "Put AI in the product, and test it.",
    proof: "A merged fix in the official ElevenLabs Flutter SDK.",
    href: "#projects",
    color: "#FF8A3D",
    shade: "#C85A12",
  },
  {
    problem: "Answer a business question with data.",
    proof: "A revenue dashboard and an ads review, built from the production database.",
    href: "#reports",
    color: "#5CC8FF",
    shade: "#2291CC",
  },
  {
    problem: "Ship it.",
    proof: "100+ releases to two stores.",
    href: "#reports",
    color: "#FFD23F",
    shade: "#D19F0A",
  },
  {
    problem: "Check that it worked.",
    proof: 'Three A/B tests. One said "don\'t ship it".',
    href: "#reports",
    color: "#3DDBA5",
    shade: "#1BA277",
  },
];
