/** The blog drawn as one more app on the phone: Notes. Its colour, the darker edge, and its icon on a 24 by 24 grid. */
export const notesApp = {
  name: "Notes",
  color: "#FFD23F",
  shade: "#D19F0A",
  icon: (
    <>
      <rect x="5" y="3" width="14" height="18" rx="2.5" />
      <path d="M9 8h6" />
      <path d="M9 12h6" />
      <path d="M9 16h3" />
    </>
  ),
} as const;
