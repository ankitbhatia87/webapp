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
 * top. The heading pins at the top of the screen and the panel and cards stick
 * directly beneath it (at `--work-head`, the pinned heading's height), so the
 * stacking starts as soon as the heading reaches the top. Below xl each project is its card and its details: stacked on phones,
 * side by side from md. The stacking is plain `position: sticky`, so it works
 * the same with reduced motion.
 */
const Work: FC = (): ReactElement => {
  // The active card is the last one crossing the middle of the viewport. When
  // none is (above the first card, or once the finished stack scrolls away),
  // keep the previous one rather than jumping back to the first.
  const [{ activeIndex }, setTracking] = useState(() => ({
    inView: WORK_HIGHLIGHTS.map(() => false),
    activeIndex: 0
  }));

  const handleInViewChange = useCallback((index: number, isInView: boolean) => {
    setTracking((current) => {
      if (current.inView[index] === isInView) return current;
      const inView = current.inView.map((value, i) => (i === index ? isInView : value));
      const last = inView.lastIndexOf(true);
      return { inView, activeIndex: last >= 0 ? last : current.activeIndex };
    });
  }, []);

  return (
    <Reveal
      as={RevealElement.Section}
      duration={1}
      amount={0}
      id="work"
      aria-labelledby={HEADING_ID}
      className="relative bg-white px-6 py-16 lg:px-32 lg:py-24 xl:[--work-card-h:min(37.5rem,calc(100dvh-var(--work-head)-4rem))] xl:[--work-head:13rem]"
    >
      <div className="relative mx-auto max-w-7xl">
        {/*
          From xl the heading pins at the top on a white strip, --work-head
          (13rem) tall; py-6 with the track's -top-6 keeps the text where it
          was. A sticky element is released when its container ends, so the
          strip sits in its own absolutely positioned track that ends one card
          height plus the two stack steps (3rem) before this wrapper does: the
          heading lets go exactly when the finished stack does, and they leave
          together instead of the cards sliding over a still-pinned heading.
          The track ignores the pointer so it never blocks the cards.
        */}
        <div className="xl:pointer-events-none xl:absolute xl:inset-x-0 xl:-top-6 xl:h-[calc(100%+1.5rem-3rem-var(--work-card-h))]">
          <div className="xl:pointer-events-auto xl:sticky xl:top-0 xl:bg-white xl:py-6">
            <SectionHeader
              className="xl:pb-0"
              eyebrow="Work highlights"
              headingId={HEADING_ID}
              title={
                <>
                  Architecture that <GradientText>outlasts the feature</GradientText>.
                </>
              }
              description="From fintech to banking and payments: the systems, standards and teams I've shaped, and what they changed for the business."
            />
          </div>
        </div>
        {/* Holds the heading's place in the flow from xl: 13rem strip minus the 1.5rem it rises. */}
        <div aria-hidden className="hidden xl:block xl:h-[calc(var(--work-head)-1.5rem)]" />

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
