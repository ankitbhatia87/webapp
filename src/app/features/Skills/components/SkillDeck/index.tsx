"use client";

import { FC, ReactElement } from "react";
import { useReducedMotion, useScroll, useSpring } from "framer-motion";
import useMediaQuery from "@/app/hooks/useMediaQuery";
import DeckCard from "../DeckCard";
import SkillCard from "../SkillCard";
import { SkillDeckProps } from "./interface";

/**
 * The skill cards as a deck. From lg up they start stacked in the middle of the
 * row and deal out into four columns as the section scrolls up the screen, tied
 * to scroll position so the reader controls the pace. Below lg, and for
 * visitors who prefer reduced motion, they are a plain grid that rises into view.
 *
 * The deal runs while the section's content moves from 75% of the viewport
 * height to 120px from the top. Menu links land with the section at the top,
 * which puts the content 96px down (the section's top padding), past the end
 * of that range on any screen height, so the cards are always fully dealt
 * there. Ending at a percentage of the viewport instead left them mid-deal.
 */
const SkillDeck: FC<SkillDeckProps> = ({ skills, scrollTarget }: SkillDeckProps): ReactElement => {
  const reduceMotion = useReducedMotion();
  const isWide = useMediaQuery("(min-width: 1024px)");
  const dealt = isWide && !reduceMotion;

  const { scrollYProgress } = useScroll({ target: scrollTarget, offset: ["start 75%", "start 120px"] });
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 26, mass: 0.4 });

  return (
    <ul className="relative grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
      {skills.map((skill, index) => (
        <DeckCard key={skill.title} progress={progress} index={index} count={skills.length} dealt={dealt}>
          <SkillCard {...skill} position={index + 1} />
        </DeckCard>
      ))}
    </ul>
  );
};

export default SkillDeck;
