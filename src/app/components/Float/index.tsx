"use client";

import { FC, ReactElement } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { FloatProps } from "./interface";

/** Gently bobs its content up and down, forever. Still for reduced-motion visitors. */
const Float: FC<FloatProps> = ({
  children,
  duration,
  delay = 0,
  distance = 8,
  className
}: FloatProps): ReactElement => {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      animate={reduceMotion ? undefined : { y: [0, -distance, 0] }}
      transition={{ duration, repeat: Infinity, ease: "easeInOut", delay }}
    >
      {children}
    </motion.div>
  );
};

export default Float;
