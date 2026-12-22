"use client";

import { FC, ReactElement } from "react";
import Eyebrow from "@/app/components/Eyebrow";
import Heading from "@/app/components/Heading";
import { HeadingVariant } from "@/app/components/Heading/enum";
import Reveal from "@/app/components/Reveal";
import { ChapterHeadingProps } from "./interface";

/** Chapter label that sits on the timeline line, with a square marker. Centred from md up. */
const ChapterHeading: FC<ChapterHeadingProps> = ({ id, title, period }: ChapterHeadingProps): ReactElement => (
  <Reveal distance={40} amount={0.5} className="relative pl-12 md:flex md:justify-center md:pl-0">
    <span
      aria-hidden
      className="absolute left-4 top-1.5 size-3 -translate-x-1/2 rotate-45 bg-slate-900 ring-4 ring-white md:hidden"
    />
    <div className="md:bg-white md:px-6 md:py-3 md:text-center">
      <Eyebrow className="pb-1">{period}</Eyebrow>
      <Heading variant={HeadingVariant.Title} as="h3" id={id} className="pb-0">
        {title}
      </Heading>
    </div>
  </Reveal>
);

export default ChapterHeading;
