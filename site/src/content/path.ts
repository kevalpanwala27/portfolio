// "My path": the timeline, oldest first. The version numbers are a joke. The dates are not.
// Dates for the internships are from the LinkedIn profile, read 2026-12-04.

export interface PathEntry {
  version: string;
  when: string;
  what: string;
  line: string;
  /** The job title, for the compact timeline on the home page. Empty for the two education rows. */
  role?: string;
  /** The one line the home page keeps. Only the two jobs a reader should stop at have one. */
  detail?: string;
}

const entries: PathEntry[] = [
  { version: "0.1", when: "Oct 2021", what: "Pandit Deendayal Energy University", line: "Started B.Tech in Computer Science." },
  { version: "0.2", when: "Jul 2022", what: "Brindley Technologies", line: "Trainee. Front-end work on a CRM built with Django.", role: "Trainee" },
  { version: "0.3", when: "May to Jul 2024", what: "Aasma Technology Solutions", line: "Software developer intern. Built a community app in Flutter.", role: "Software developer intern" },
  { version: "0.4", when: "Jun to Aug 2024", what: "atQor", line: "Software engineer intern. Worked on an HR system with Azure DevOps.", role: "Software engineer intern" },
  { version: "0.5", when: "Aug to Nov 2024", what: "Zidio Development", line: "Mobile developer intern. Led 7 developers on a video-calling and chat app.", role: "Mobile developer intern" },
  { version: "0.6", when: "Jan to Apr 2025", what: "Bharti Soft Tech", line: "Software developer intern. Built a Flutter app for requesting and comparing supplier quotes.", role: "Software developer intern" },
  { version: "0.7", when: "May 2025", what: "Graduated", line: "B.Tech, CGPA 8.65." },
  { version: "0.8", when: "Jun to Sep 2025", what: "Ostello", line: "Built and shipped an AI learning app alone. Downloads went from 10K to 17K.", role: "Intern, remote", detail: "Built and shipped an AI learning app alone. Downloads went from 10K to 17K." },
  { version: "0.9", when: "Dec 2025 to Jan 2026", what: "CarriBiz", line: "Flutter developer, part-time.", role: "Flutter developer, part-time" },
  { version: "1.0", when: "Dec 2025 to now", what: "NutriScan", line: "Software Engineer. Core engineer across app, native, backend and AI.", role: "Software Engineer", detail: "Core engineer across app, native, backend and AI." },
];

/** The last entry is the current job and is drawn as the installed version. */
export const careerPath = entries.map((entry, i) => ({ ...entry, isCurrent: i === entries.length - 1 }));

/** The one-line "Where I've worked" strip under the hero, newest first. Roles and dates are in the timeline above. */
export const workplaces = [
  "NutriScan",
  "CarriBiz",
  "Ostello",
  "Bharti Soft Tech",
  "Zidio Development",
  "atQor",
  "Aasma Technology Solutions",
  "Brindley Technologies",
];

/** The home page's compact timeline: the eight workplaces, newest first. The two education rows are in the education tile. */
export const workTimeline = careerPath.filter((entry) => entry.role).reverse();
