"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { PhoneAppBar } from "@/components/hero/PhoneAppBar";
import { PhoneHome } from "@/components/hero/PhoneHome";
import { Watch } from "@/components/hero/Watch";
import { PHONE_APPS, usePhoneApps, type PhoneAppId } from "@/hooks/usePhoneApps";
import type { LiveData } from "@/lib/live";

interface HeroDevicesProps {
  /** Current version and release date for the home-screen widgets. */
  live: LiveData;
  /** The eight app screens, rendered on the server and shown one at a time. */
  screens: Record<PhoneAppId, ReactNode>;
}

/** The hero phone and the watch beside it. The watch counts how many different apps were opened. */
export function HeroDevices({ live, screens }: HeroDevicesProps) {
  const { open, seenCount, position, openApp, goHome, nextApp } = usePhoneApps();
  const screenRef = useRef<HTMLDivElement>(null);
  // Where on the screen the last tapped icon sits. The app that opens grows out of that point (globals.css, "Motion" 1).
  // Null until the first tap, so the home screen is still when the page loads and only settles in on a return.
  const [origin, setOrigin] = useState<string | null>(null);

  const previous = useRef<PhoneAppId | null>(null);

  const openFromIcon = (id: PhoneAppId) => {
    const home = screenRef.current?.firstElementChild;
    const icon = screenRef.current?.querySelectorAll("button")[PHONE_APPS.indexOf(id)]?.firstElementChild;
    if (home instanceof HTMLElement && icon) {
      // Measured as fractions of the home screen, so the scale the phone is drawn at does not matter.
      const box = home.getBoundingClientRect();
      const spot = icon.getBoundingClientRect();
      const x = ((spot.left + spot.width / 2 - box.left) / box.width) * 100;
      const y = ((spot.top + spot.height / 2 - box.top) / box.height) * home.offsetHeight;
      setOrigin(`${x.toFixed(1)}% ${y.toFixed(0)}px`);
    }
    openApp(id);
  };

  useEffect(() => {
    const screen = screenRef.current;
    const was = previous.current;
    previous.current = open;
    if (!screen) return;
    // each app starts at its top, like a real phone
    screen.scrollTo({ top: 0 });
    // Opening an app removes the icon that was pressed, and going home removes the Home button, so keyboard
    // focus would be dropped. Hand it to the matching control: Home in the open app, or the app's icon again.
    // "Next app" stays on screen and keeps its own focus.
    const buttons = screen.querySelectorAll<HTMLButtonElement>("button");
    if (was === null && open !== null) buttons[0]?.focus({ preventScroll: true });
    else if (was !== null && open === null) buttons[PHONE_APPS.indexOf(was)]?.focus({ preventScroll: true });
  }, [open]);

  return (
    <>
      <div id="phone" style={{ flex: "0 1 390px", minWidth: 0 }}>
        <div style={{ width: "100%", maxWidth: 390, height: 760, boxSizing: "border-box", background: "#FFD23F", borderRadius: 58, padding: 13, boxShadow: "0 10px 0 #CCA832, 0 44px 70px rgba(var(--kv-glow-rgb),0.55)" }}>
          <div ref={screenRef} style={{ height: 734, boxSizing: "border-box", background: "#FFF6E6", border: "3px solid var(--kv-ink)", borderRadius: 46, padding: 14, overflowX: "hidden", overflowY: "auto", color: "var(--kv-ink)", fontSize: 15, lineHeight: "22px" }}>
            {open === null ? (
              <div key="home" className={origin ? "kv-home-in" : undefined}>
                <PhoneHome live={live} onOpen={openFromIcon} intro={origin === null} />
              </div>
            ) : (
              <div key="app" className="kv-app-open" style={{ transformOrigin: origin ?? undefined }}>
                <PhoneAppBar position={position} onHome={goHome} onNext={nextApp} />
                {screens[open]}
              </div>
            )}
          </div>
        </div>
      </div>
      <Watch seenCount={seenCount} />
    </>
  );
}
