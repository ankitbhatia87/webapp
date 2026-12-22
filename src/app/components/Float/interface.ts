import { ReactNode } from "react";

export interface FloatProps {
  children: ReactNode;
  /** Seconds for one full bob. */
  duration: number;
  /** Seconds before the bob starts. */
  delay?: number;
  /** Pixels it rises at the top of the bob. */
  distance?: number;
  className?: string;
}
