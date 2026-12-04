// "What you can hand me": seven kinds of problem, each linked to its proof on this page.

export interface HandMeProblem {
  problem: string;
  proof: string;
  /** In-page anchor of the chapter that holds the proof. */
  href: string;
  where: string;
  color: string;
  shade: string;
}

export const handMeProblems: HandMeProblem[] = [
  {
    problem: "Build the feature, end to end.",
    proof: "Intermittent Fasting: the app screens, a Live Activity on iOS, a foreground service on Android and a notification scheduler on the server that respects time zones.",
    href: "#shipped",
    where: "Proof in App library",
    color: "#B8E04A",
    shade: "#86AB1F",
  },
  {
    problem: "Make it fast.",
    proof: "The AI chat's database reads went from 1.24 s to 0.04 s. Measured on my machine. 0.08 s with the safety check that ships.",
    href: "#case-chat",
    where: "Proof in Slow Answer",
    color: "#B79CFF",
    shade: "#7F5FD6",
  },
  {
    problem: "Find the bug nobody can reproduce.",
    proof: "A date that vanished only for users in Sydney.",
    href: "#case-sydney",
    where: "Proof in Lost Day",
    color: "#FF7EB0",
    shade: "#D24A80",
  },
  {
    problem: "Put AI in the product, and test it.",
    proof: "AI chat features, a merged fix in the official ElevenLabs Flutter SDK, and 1,800 replayed scan runs before one model change.",
    href: "#projects",
    where: "Proof in App drawer, more in Files",
    color: "#FF8A3D",
    shade: "#C85A12",
  },
  {
    problem: "Answer a business question with data.",
    proof: "A revenue sources dashboard and an ads review, built from the production database.",
    href: "#reports",
    where: "Proof in Files",
    color: "#5CC8FF",
    shade: "#2291CC",
  },
  {
    problem: "Ship it.",
    proof: "Builds 96 to 234 on two stores, with review rejections and over-the-air patches handled.",
    href: "#growth",
    where: "Proof in Megaphone",
    color: "#FFD23F",
    shade: "#D19F0A",
  },
  {
    problem: "Check that it worked.",
    proof: 'Three A/B tests. Two of them said "don\'t ship it".',
    href: "#growth",
    where: "Proof in Megaphone",
    color: "#3DDBA5",
    shade: "#1BA277",
  },
];
