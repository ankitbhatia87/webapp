import { ReactNode } from "react";

export interface MarqueeProps {
  /** The `<li>` items for one pass of the loop. */
  children: ReactNode;
  /** Seconds for one full loop. Defaults to 40. */
  duration?: number;
  /** Scroll left to right instead of right to left. */
  reverse?: boolean;
  /** Freezes the loop where it is, e.g. from a pause button. */
  paused?: boolean;
  /** Pause while the pointer is over the row. Defaults to true. */
  pauseOnHover?: boolean;
  /**
   * Copies of the items in each half of the loop. Raise it if one pass of the
   * items is narrower than half the widest screen. Defaults to 2.
   */
  repeat?: number;
  /**
   * Classes for each copy of the list. Give it trailing padding equal to its
   * gap (e.g. `gap-x-8 pr-8`) so the seam between copies doesn't show.
   */
  listClassName?: string;
  className?: string;
}
