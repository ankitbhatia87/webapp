"use client";

import { FC, ReactElement, useRef } from "react";
import GradientText from "@/app/components/GradientText";
import Reveal from "@/app/components/Reveal";
import { RevealElement } from "@/app/components/Reveal/enum";
import SectionHeader from "@/app/components/SectionHeader";
import SkillDeck from "./components/SkillDeck";
import { SKILLS } from "./data";

const HEADING_ID = "skills-heading";

/** "What I bring": four strengths, dealt out like a hand of cards on desktop. */
const Skills: FC = (): ReactElement => {
  // The deck's deal is tied to this wrapper's scroll position (see SkillDeck).
  const contentRef = useRef<HTMLDivElement>(null);

  return (
    <Reveal
      as={RevealElement.Section}
      duration={1}
      amount={0}
      id="skills"
      aria-labelledby={HEADING_ID}
      className="relative overflow-x-clip bg-white px-6 py-16 lg:px-32 lg:py-24"
    >
      <div ref={contentRef} className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="What I bring"
          headingId={HEADING_ID}
          title={
            <>
              What teams <GradientText>count on me for</GradientText>.
            </>
          }
          description="Eighteen years of building for the web, from my first web design job in 2008 to FinTech products today, distilled into four strengths."
        />
        <SkillDeck skills={SKILLS} scrollTarget={contentRef} />
      </div>
    </Reveal>
  );
};

export default Skills;
