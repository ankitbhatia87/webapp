"use client";

import { FC, ReactElement, useRef } from "react";
import { useReducedMotion, useScroll, useSpring } from "framer-motion";
import useMediaQuery from "@/app/hooks/useMediaQuery";
import DeckCard from "../DeckCard";
import SkillCard from "../SkillCard";
import { SkillDeckProps } from "./interface";

/**
 * The skill cards as a deck. From lg up they start stacked in the middle of the
 * row and deal out into four columns as the list scrolls up the screen, tied to
 * scroll position so the reader controls the pace. Below lg, and for visitors
 * who prefer reduced motion, they are a plain grid that rises into view.
 */
const SkillDeck: FC<SkillDeckProps> = ({ skills }: SkillDeckProps): ReactElement => {
  const listRef = useRef<HTMLUListElement>(null);
  const reduceMotion = useReducedMotion();
  const isWide = useMediaQuery("(min-width: 1024px)");
  const dealt = isWide && !reduceMotion;

  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 70%", "start 25%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 26, mass: 0.4 });

  return (
    <ul ref={listRef} className="relative grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
      {skills.map((skill, index) => (
        <DeckCard key={skill.title} progress={progress} index={index} count={skills.length} dealt={dealt}>
          <SkillCard {...skill} position={index + 1} />
        </DeckCard>
      ))}
    </ul>
  );
};

export default SkillDeck;
