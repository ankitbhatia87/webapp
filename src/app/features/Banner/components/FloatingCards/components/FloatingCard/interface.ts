import { ReactNode } from "react";

export interface FloatingCardProps {
  children: ReactNode;
  /** Absolute position and width classes, relative to the photo column. */
  className: string;
  /** Seconds for one full bob. */
  duration: number;
  /** Seconds; offsets both the entrance and the bob so cards don't move in sync. */
  delay?: number;
}
