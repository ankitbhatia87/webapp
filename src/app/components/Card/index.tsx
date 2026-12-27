"use client";

import { FC, ReactElement } from "react";
import { motion } from "framer-motion";
import { CardVariant } from "./enum";
import { CardProps } from "./interface";

// Outlined limits its CSS transition to border and shadow: a transition on
// transform or opacity would fight Framer Motion animations (see Reveal).
const VARIANT_CLASSES: Record<CardVariant, string> = {
  [CardVariant.Elevated]: "bg-surface rounded-xl shadow-lg border-solid border border-line-strong",
  [CardVariant.Outlined]:
    "rounded-2xl border border-line bg-surface shadow-sm transition-[border-color,box-shadow] duration-300 hover:border-accent-line-strong hover:shadow-md",
  [CardVariant.Glass]:
    "rounded-xl border border-line-strong bg-glass shadow-xl shadow-slate-900/10 backdrop-blur-md"
};

const Card: FC<CardProps> = (props): ReactElement => {
  const { children, variant = CardVariant.Elevated, className = "", initial, whileInView, transition } = props;
  return (
    <motion.div
      initial={initial}
      whileInView={whileInView}
      transition={transition}
      className={`${VARIANT_CLASSES[variant]} ${className}`}
    >
      {children}
    </motion.div>
  );
};

export default Card;
