import { ReactNode } from "react";
import { MotionValue } from "framer-motion";

export interface DeckCardProps {
  children: ReactNode;
  /** Deal progress, 0 (stacked) to 1 (laid out in a row). */
  progress: MotionValue<number>;
  index: number;
  count: number;
  /** Stack and deal on scroll. When false the card simply rises into view. */
  dealt: boolean;
}
