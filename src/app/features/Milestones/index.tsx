"use client";

import { FC, ReactElement, useRef } from "react";
import GradientText from "@/app/components/GradientText";
import Reveal from "@/app/components/Reveal";
import { RevealElement } from "@/app/components/Reveal/enum";
import SectionHeader from "@/app/components/SectionHeader";
import MilestoneItem from "./components/MilestoneItem";
import NowCard from "./components/NowCard";
import TimelineTrack from "./components/TimelineTrack";
import { MILESTONES } from "./data";
import { TimelineSide } from "./enum";

const HEADING_ID = "milestones-heading";

/**
 * "Milestones": a vertical timeline. Everything is visible without hover, so
 * it works by touch, keyboard and screen reader. From md up, entries alternate
 * sides and overlap to keep the section compact. Entries rise in as they scroll
 * into view and a gradient line fills as the reader moves through the story.
 */
const Milestones: FC = (): ReactElement => {
  const timelineRef = useRef<HTMLDivElement>(null);

  return (
    <Reveal
      as={RevealElement.Section}
      duration={1}
      amount={0}
      id="milestones"
      aria-labelledby={HEADING_ID}
      className="relative scroll-mt-20 bg-slate-100 px-6 pb-32 pt-16 lg:px-32 lg:pb-40 lg:pt-24"
    >
      <div className="mx-auto max-w-5xl">
        <SectionHeader
          eyebrow="Milestones"
          headingId={HEADING_ID}
          title={
            <>
              Life in a <GradientText>nutshell</GradientText>.
            </>
          }
          description="From a classroom in Delhi to a fresh start in Melbourne: the moments, good and hard, that shaped how I build and who I am."
        />

        <div ref={timelineRef} className="relative">
          <TimelineTrack target={timelineRef} />

          <ol className="relative space-y-8 md:grid md:grid-cols-2 md:gap-x-16 md:gap-y-6 md:space-y-0">
            {MILESTONES.map((milestone, index) => (
              <MilestoneItem
                key={milestone.from}
                milestone={milestone}
                index={index}
                side={index % 2 === 0 ? TimelineSide.Left : TimelineSide.Right}
              />
            ))}
          </ol>

          <NowCard />
        </div>
      </div>
    </Reveal>
  );
};

export default Milestones;
