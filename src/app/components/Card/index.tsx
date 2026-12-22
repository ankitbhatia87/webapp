"use client";

import { FC, ReactElement } from "react";
import { motion } from "framer-motion";
import { CardVariant } from "./enum";
import { CardProps } from "./interface";

// Outlined limits its CSS transition to border and shadow: a transition on
// transform or opacity would fight Framer Motion animations (see Reveal).
const VARIANT_CLASSES: Record<CardVariant, string> = {
  [CardVariant.Elevated]: "bg-white rounded-xl shadow-lg border-solid border border-slate-300",
  [CardVariant.Outlined]:
    "rounded-2xl border border-slate-200 bg-white shadow-sm transition-[border-color,box-shadow] duration-300 hover:border-orange-300 hover:shadow-md",
  [CardVariant.Glass]:
    "rounded-xl border border-zinc-700/70 bg-zinc-900/80 shadow-2xl shadow-black/60 backdrop-blur-md"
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
