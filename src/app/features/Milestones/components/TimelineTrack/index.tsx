"use client";

import { FC, ReactElement } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { TimelineTrackProps } from "./interface";

/**
 * The vertical line behind the timeline. A gradient fill grows down it as the
 * reader scrolls through `target`. Reduced-motion visitors see it fully filled.
 * Left edge on mobile, centred from md up.
 */
const TimelineTrack: FC<TimelineTrackProps> = ({ target }: TimelineTrackProps): ReactElement => {
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target, offset: ["start 60%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  return (
    <div
      aria-hidden
      className="absolute bottom-0 left-4 top-0 w-0.5 -translate-x-1/2 overflow-hidden rounded-full bg-slate-200 md:left-1/2"
    >
      <motion.div
        style={{ scaleY: reduceMotion ? 1 : scaleY }}
        className="h-full w-full origin-top bg-gradient-to-b from-brignt-orange to-amber-600"
      />
    </div>
  );
};

export default TimelineTrack;
