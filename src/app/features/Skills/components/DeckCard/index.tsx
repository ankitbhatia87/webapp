"use client";

import { FC, ReactElement } from "react";
import { motion, useTransform } from "framer-motion";
import Reveal from "@/app/components/Reveal";
import { RevealElement } from "@/app/components/Reveal/enum";
import { DeckCardProps } from "./interface";

// Resting pose of each card in the stacked deck: a loose, hand-dealt pile.
const STACK_ROTATIONS = [-7, 4, -3, 6];
const STACK_LIFTS = [14, 0, 8, -6];

// Each card starts peeling off slightly after the one before it.
const STAGGER = 0.1;

/**
 * A list item that, when `dealt`, starts stacked at the centre of its row and
 * slides out to its own column as `progress` goes from 0 to 1. Only transforms
 * move, so the grid layout (and what screen readers get) never changes.
 */
const DeckCard: FC<DeckCardProps> = ({ children, progress, index, count, dealt }: DeckCardProps): ReactElement => {
  // Distance to the centre of the row, in card widths (1.5, 0.5, -0.5, -1.5 for four cards).
  const toCentre = (count - 1) / 2 - index;
  const start = index * STAGGER;
  const end = 1 - (count - 1 - index) * STAGGER;

  const x = useTransform(progress, [start, end], [`${toCentre * 100}%`, "0%"]);
  const y = useTransform(progress, [start, end], [STACK_LIFTS[index % STACK_LIFTS.length], 0]);
  const rotate = useTransform(progress, [start, end], [STACK_ROTATIONS[index % STACK_ROTATIONS.length], 0]);

  if (!dealt) {
    return (
      <Reveal as={RevealElement.Li} distance={80} delay={(index % 2) * 0.08}>
        {children}
      </Reveal>
    );
  }

  return <motion.li style={{ x, y, rotate }}>{children}</motion.li>;
};

export default DeckCard;
