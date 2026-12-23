"use client";

import { FC, ReactElement, useCallback, useState } from "react";
import GradientText from "@/app/components/GradientText";
import Reveal from "@/app/components/Reveal";
import { RevealElement } from "@/app/components/Reveal/enum";
import SectionHeader from "@/app/components/SectionHeader";
import DetailsPanel from "./components/DetailsPanel";
import WorkItem from "./components/WorkItem";
import { WORK_HIGHLIGHTS } from "./data";

const HEADING_ID = "work-heading";

/**
 * "Work highlights": the roles where my work had the most leverage.
 *
 * From xl, a sticky details panel sits on the left while the project cards
 * stack up on the right as you scroll; the panel follows whichever card is on
 * top (the last one crossing the middle of the viewport). Below xl each
 * project is its card and its details: stacked on phones, side by side from md. The stacking is plain
 * `position: sticky`, so it works the same with reduced motion.
 */
const Work: FC = (): ReactElement => {
  const [inView, setInView] = useState<boolean[]>(() => WORK_HIGHLIGHTS.map(() => false));

  const handleInViewChange = useCallback((index: number, isInView: boolean) => {
    setInView((current) =>
      current[index] === isInView ? current : current.map((value, i) => (i === index ? isInView : value))
    );
  }, []);

  const activeIndex = Math.max(inView.lastIndexOf(true), 0);

  return (
    <Reveal
      as={RevealElement.Section}
      duration={1}
      amount={0}
      id="work"
      aria-labelledby={HEADING_ID}
      className="relative scroll-mt-20 bg-white px-6 py-16 lg:px-32 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Work highlights"
          headingId={HEADING_ID}
          title={
            <>
              Architecture that <GradientText>outlasts the feature</GradientText>.
            </>
          }
          description="From fintech to banking and payments: the systems, standards and teams I've shaped, and what they changed for the business."
        />

        <div className="xl:grid xl:grid-cols-2 xl:gap-12 2xl:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div className="hidden xl:block">
            <DetailsPanel highlights={WORK_HIGHLIGHTS} activeIndex={activeIndex} />
          </div>
          {/*
            Spacing is a flex gap, not margins: a sticky item's margin must fit
            inside the list too, so margins would make the earlier cards let go
            before the last one lands. From xl the ::after spacer then holds the
            finished stack in place for a while; it has to be content, not
            padding, because sticky items only travel within the content box.
          */}
          <ol className="flex flex-col gap-10 xl:gap-[24vh] xl:after:block xl:after:h-[16vh] xl:after:content-['']">
            {WORK_HIGHLIGHTS.map((highlight, index) => (
              <WorkItem
                key={highlight.company}
                highlight={highlight}
                index={index}
                total={WORK_HIGHLIGHTS.length}
                onInViewChange={handleInViewChange}
              />
            ))}
          </ol>
        </div>
      </div>
    </Reveal>
  );
};

export default Work;
