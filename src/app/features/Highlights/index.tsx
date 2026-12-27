"use client";

import { FC, ReactElement, useState } from "react";
import Marquee from "@/app/components/Marquee";
import Tag from "@/app/components/Tag";
import { TagSize, TagTone } from "@/app/components/Tag/enum";
import { CRAFT, STATEMENTS } from "./data";

const HEADING_ID = "highlights-heading";

/**
 * Outlined text. The muted-ink stroke keeps large text above 3:1 on the
 * subtle page colour in both themes.
 * The row uses static Poppins Bold, not the Outfit variable font: variable
 * glyphs are built from overlapping contours, which a text stroke draws too.
 */
const OUTLINED = "text-transparent [-webkit-text-stroke:1.5px_var(--color-ink-muted)]";

/**
 * "At a glance": two marquee rows between Skills and Milestones. Statements in
 * large display type run one way, the craft as pills runs the other.
 *
 * Moving content must be stoppable (WCAG 2.2.2), so a quiet icon button in the
 * top right corner pauses and resumes both rows. It has no fill or border so it
 * doesn't compete with the text; the muted-ink icon still clears 3:1 on
 * the subtle page colour, and the 36px hit area stays for touch. It comes first in the markup so
 * keyboard and screen-reader users reach it before the moving text; its
 * accessible name says what it will do next. Each row also pauses while the
 * pointer is over it. The heading is for screen readers only; sighted visitors
 * read the band as a break between sections. Reduced-motion visitors get both
 * rows static and wrapped, so the button is hidden for them.
 */
const Highlights: FC = (): ReactElement => {
  const [paused, setPaused] = useState(false);

  return (
    <section
      aria-labelledby={HEADING_ID}
      className="relative border-y border-line bg-page-subtle pb-8 pt-14 md:pb-10 md:pt-16 motion-reduce:pt-8 motion-reduce:md:pt-10"
    >
      <h2 id={HEADING_ID} className="sr-only">
        At a glance
      </h2>

      <button
        type="button"
        onClick={() => setPaused((isPaused) => !isPaused)}
        aria-label={paused ? "Play scrolling text" : "Pause scrolling text"}
        title={paused ? "Play" : "Pause"}
        className="absolute right-3 top-3 z-10 inline-flex size-9 items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-line/70 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:right-5 md:top-4 motion-reduce:hidden"
      >
        {paused ? (
          <svg aria-hidden viewBox="0 0 16 16" className="size-3 translate-x-px fill-current">
            <path d="M4 2.5v11l9-5.5z" />
          </svg>
        ) : (
          <svg aria-hidden viewBox="0 0 16 16" className="size-3 fill-current">
            <path d="M3.5 2h3v12h-3zM9.5 2h3v12h-3z" />
          </svg>
        )}
      </button>

      <Marquee
        duration={70}
        paused={paused}
        listClassName="gap-x-6 pr-6 md:gap-x-10 md:pr-10 motion-reduce:gap-y-2 motion-reduce:px-6"
      >
        {STATEMENTS.map((statement, index) => (
          <li
            key={statement}
            className="flex items-center gap-x-6 font-poppinsBold text-4xl uppercase leading-tight tracking-tight md:gap-x-10 md:text-7xl motion-reduce:text-3xl motion-reduce:md:text-5xl"
          >
            <span className={index % 2 === 1 ? OUTLINED : "text-ink"}>{statement}</span>
            <span aria-hidden className="text-2xl text-brignt-orange md:text-4xl">
              ✦
            </span>
          </li>
        ))}
      </Marquee>

      <Marquee
        reverse
        duration={50}
        paused={paused}
        className="mt-5 md:mt-6"
        listClassName="gap-x-3 pr-3 md:gap-x-4 md:pr-4 motion-reduce:gap-y-3 motion-reduce:px-6"
      >
        {CRAFT.map((skill) => (
          <li key={skill}>
            <Tag tone={TagTone.Neutral} size={TagSize.Large}>
              {skill}
            </Tag>
          </li>
        ))}
      </Marquee>
    </section>
  );
};

export default Highlights;
