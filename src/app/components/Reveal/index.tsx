"use client";

import { FC, ReactElement } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { EASE_OUT } from "@/app/utils/motion";
import { RevealElement } from "./enum";
import { RevealProps } from "./interface";

const MOTION_ELEMENTS = {
  [RevealElement.Div]: motion.div,
  [RevealElement.Section]: motion.section,
  [RevealElement.Header]: motion.header,
  [RevealElement.Ul]: motion.ul,
  [RevealElement.Li]: motion.li
};

/**
 * Fades its content in, optionally rising by `distance`, as it scrolls into view.
 * Fade and rise share one ease-out tween so they stay in step.
 *
 * Don't give the same element a CSS transition on transform or opacity (e.g.
 * Tailwind's bare `transition` class): it fights Framer Motion's per-frame
 * updates and makes the motion lag. Reduced-motion visitors get the fade only.
 */
const Reveal: FC<RevealProps> = ({
  children,
  as = RevealElement.Div,
  distance = 0,
  duration = 0.8,
  delay = 0,
  amount = 0.3,
  once = false,
  ...rest
}: RevealProps): ReactElement => {
  const reduceMotion = useReducedMotion();
  const Element = MOTION_ELEMENTS[as];

  return (
    <Element
      initial={{ opacity: 0, y: reduceMotion ? 0 : distance }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount }}
      transition={{ duration, delay: reduceMotion ? 0 : delay, ease: EASE_OUT }}
      {...rest}
    >
      {children}
    </Element>
  );
};

export default Reveal;
