import { useState } from "react";

/** The eight apps on the hero phone, in the order "Next app" walks through them. */
export const PHONE_APPS = ["nutri", "lost", "water", "updates", "habits", "guards", "about", "mail"] as const;

export type PhoneAppId = (typeof PHONE_APPS)[number];

/** Which app is open on the hero phone, and how many different apps have been opened so far. */
export function usePhoneApps() {
  const [open, setOpen] = useState<PhoneAppId | null>(null);
  const [seen, setSeen] = useState<ReadonlySet<PhoneAppId>>(new Set());

  function openApp(id: PhoneAppId) {
    setOpen(id);
    setSeen((prev) => new Set(prev).add(id));
  }

  return {
    open,
    seenCount: seen.size,
    /** "3 of 8" for the open app, empty on the home screen. */
    position: open === null ? "" : `${PHONE_APPS.indexOf(open) + 1} of ${PHONE_APPS.length}`,
    openApp,
    goHome: () => setOpen(null),
    nextApp: () => openApp(PHONE_APPS[(open === null ? 0 : PHONE_APPS.indexOf(open) + 1) % PHONE_APPS.length]),
  };
}
