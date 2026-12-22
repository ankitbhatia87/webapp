"use client";

import { FC, ReactElement, useRef } from "react";
import GradientText from "@/app/components/GradientText";
import Reveal from "@/app/components/Reveal";
import { RevealElement } from "@/app/components/Reveal/enum";
import SectionHeader from "@/app/components/SectionHeader";
import ChapterHeading from "./components/ChapterHeading";
import MilestoneItem from "./components/MilestoneItem";
import NowCard from "./components/NowCard";
import TimelineTrack from "./components/TimelineTrack";
import { CHAPTERS } from "./data";
import { TimelineSide } from "./enum";

const HEADING_ID = "milestones-heading";

// Running index across chapters, so entries keep alternating sides on desktop.
const CHAPTER_OFFSETS = CHAPTERS.reduce<number[]>(
  (offsets, chapter, i) => [...offsets, i === 0 ? 0 : offsets[i - 1] + CHAPTERS[i - 1].milestones.length],
  []
);

/**
 * "Milestones": a vertical timeline grouped into chapters. Everything is
 * visible without hover, so it works by touch, keyboard and screen reader.
 * Entries rise in as they scroll into view and a gradient line fills as the
 * reader moves through the story.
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
      className="relative scroll-mt-20 bg-white px-6 pb-32 pt-16 lg:px-32 lg:pb-40 lg:pt-24"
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

          <ol className="relative space-y-16">
            {CHAPTERS.map((chapter, chapterIndex) => {
              const headingId = `chapter-${chapter.id}`;
              return (
                <li key={chapter.id} aria-labelledby={headingId}>
                  <ChapterHeading id={headingId} title={chapter.title} period={chapter.period} />
                  <ol className="space-y-10 pt-10 md:space-y-12">
                    {chapter.milestones.map((milestone, i) => (
                      <MilestoneItem
                        key={milestone.year}
                        milestone={milestone}
                        side={(CHAPTER_OFFSETS[chapterIndex] + i) % 2 === 0 ? TimelineSide.Left : TimelineSide.Right}
                      />
                    ))}
                  </ol>
                </li>
              );
            })}
          </ol>

          <NowCard />
        </div>
      </div>
    </Reveal>
  );
};

export default Milestones;
