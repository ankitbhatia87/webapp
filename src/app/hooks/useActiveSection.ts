"use client";

import { useEffect, useState } from "react";

/** A thin band across the middle of the viewport: a section is active while it crosses it. */
const MIDDLE_BAND = "-50% 0px -50% 0px";

/**
 * Scroll-spy: the id of the listed section that crosses the middle of the
 * viewport. Between two listed sections (e.g. over an unlisted band) the
 * last one is kept, so the highlight never blinks off. Null until the first
 * section crosses; ids that aren't on the page are ignored.
 */
const useActiveSection = (ids: readonly string[]): string | null => {
  const [activeId, setActiveId] = useState<string | null>(null);
  // Re-observe only when the list itself changes, not on every new array.
  const key = ids.join(",");

  useEffect(() => {
    const sections = key
      .split(",")
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const crossing = entries.filter((entry) => entry.isIntersecting).at(-1);
        if (crossing) setActiveId(crossing.target.id);
      },
      { rootMargin: MIDDLE_BAND }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [key]);

  return activeId;
};

export default useActiveSection;
