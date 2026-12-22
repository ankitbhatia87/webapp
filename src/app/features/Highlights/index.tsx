import { FC, ReactElement } from "react";
import Marquee from "@/app/components/Marquee";
import Tag from "@/app/components/Tag";
import { TagSize, TagTone } from "@/app/components/Tag/enum";
import { CRAFT, STATEMENTS } from "./data";

const HEADING_ID = "highlights-heading";

/**
 * Outlined text. The slate-500 stroke keeps large text above 3:1 on slate-50.
 * The row uses static Poppins Bold, not the Outfit variable font: variable
 * glyphs are built from overlapping contours, which a text stroke draws too.
 */
const OUTLINED = "text-transparent [-webkit-text-stroke:1.5px_var(--color-slate-500)]";

/**
 * "At a glance": two marquee rows between Skills and Milestones. Statements in
 * large display type run one way, the craft as pills runs the other. Each row
 * pauses while the pointer is over it.
 *
 * The heading is for screen readers only; sighted visitors read the band as a
 * break between sections. Reduced-motion visitors get both rows static and
 * wrapped. Renders on the server: it needs no state or effects.
 */
const Highlights: FC = (): ReactElement => (
  <section
    aria-labelledby={HEADING_ID}
    className="border-y border-slate-200 bg-slate-50 py-8 md:py-10"
  >
    <h2 id={HEADING_ID} className="sr-only">
      At a glance
    </h2>

    <Marquee
      duration={70}
      listClassName="gap-x-6 pr-6 md:gap-x-10 md:pr-10 motion-reduce:gap-y-2 motion-reduce:px-6"
    >
      {STATEMENTS.map((statement, index) => (
        <li
          key={statement}
          className="flex items-center gap-x-6 font-poppinsBold text-4xl uppercase leading-tight tracking-tight md:gap-x-10 md:text-7xl motion-reduce:text-3xl motion-reduce:md:text-5xl"
        >
          <span className={index % 2 === 1 ? OUTLINED : "text-slate-900"}>{statement}</span>
          <span aria-hidden className="text-2xl text-brignt-orange md:text-4xl">
            ✦
          </span>
        </li>
      ))}
    </Marquee>

    <Marquee
      reverse
      duration={50}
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

export default Highlights;
