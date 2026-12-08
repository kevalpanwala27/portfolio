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
    proof: "Intermittent Fasting: the app screens, a Live Activity on iOS, a foreground service on Android and a fasting notification scheduler on the server that respects time zones.",
    href: "#shipped",
    where: "Proof in App library",
    color: "#B8E04A",
    shade: "#86AB1F",
  },
  {
    problem: "Make it fast.",
    proof: "AI chat answers took a minute because of a slow model endpoint and database reads that each made five network round trips. I fixed the endpoint and cut the round trips to three.",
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
    proof: "AI chat features, a merged fix in the official ElevenLabs Flutter SDK, and 1,800 replayed scan runs that showed a faster change got fewer hard cases right.",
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
    proof: "77 version bumps, builds 147 to 234, on two stores, with review rejections and over-the-air patches handled.",
    href: "#growth",
    where: "Proof in Megaphone",
    color: "#FFD23F",
    shade: "#D19F0A",
  },
  {
    problem: "Check that it worked.",
    proof: 'Three A/B tests. One said "don\'t ship it". One cost sign-ups and was too small to call.',
    href: "#growth",
    where: "Proof in Megaphone",
    color: "#3DDBA5",
    shade: "#1BA277",
  },
];
