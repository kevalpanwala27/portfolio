"use client";

import { useEffect } from "react";

/**
 * Keeps the home page's header in step with the scroll position. It draws nothing itself.
 * - The chapter link whose chapter crosses a line 40% down the window gets `aria-current="location"`.
 *   Chapters without a link of their own leave every link unmarked.
 * - Once the hero has gone under the pinned bar, <html> gets `data-kv-past-hero` and the bar turns a shade darker.
 * Both are styled in globals.css ("Finding your way").
 */
export function HeaderSpy() {
  useEffect(() => {
    const root = document.documentElement;
    const anchors = [...document.querySelectorAll<HTMLAnchorElement>('nav[aria-label="Chapters"] a[href^="#"]')];
    const chapters = [...new Set(anchors.map((anchor) => anchor.hash.slice(1)))]
      .map((id) => document.getElementById(id))
      .filter((chapter): chapter is HTMLElement => chapter !== null);
    const crossing = new Set<string>();

    const reading = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) crossing.add(entry.target.id);
          else crossing.delete(entry.target.id);
        }
        // where one chapter ends exactly as the next begins, the later one counts
        const current = chapters.filter((chapter) => crossing.has(chapter.id)).pop()?.id;
        for (const anchor of anchors) {
          if (anchor.hash.slice(1) !== current) {
            anchor.removeAttribute("aria-current");
            continue;
          }
          anchor.setAttribute("aria-current", "location");
          // on a very narrow phone the row of links scrolls sideways: keep the marked one in sight
          const row = anchor.parentElement;
          if (row && row.scrollWidth > row.clientWidth) row.scrollLeft = anchor.offsetLeft - 16;
        }
      },
      { rootMargin: "-40% 0px -60% 0px" },
    );
    chapters.forEach((chapter) => reading.observe(chapter));

    const hero = document.querySelector(".kv-hero");
    const leaving = new IntersectionObserver(([entry]) => root.toggleAttribute("data-kv-past-hero", !entry.isIntersecting), { rootMargin: "-60px 0px 0px 0px" });
    if (hero) leaving.observe(hero);

    return () => {
      reading.disconnect();
      leaving.disconnect();
      root.removeAttribute("data-kv-past-hero");
      anchors.forEach((anchor) => anchor.removeAttribute("aria-current"));
    };
  }, []);

  return null;
}
