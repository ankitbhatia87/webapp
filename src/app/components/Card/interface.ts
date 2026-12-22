import { ReactNode } from "react";
import { TargetAndTransition, Transition, VariantLabels } from "framer-motion";
import { CardVariant } from "./enum";

export interface CardProps {
  children: ReactNode;
  /** Visual style. Defaults to Elevated. */
  variant?: CardVariant;
  className?: string;
  initial?: boolean | TargetAndTransition | VariantLabels;
  whileInView?: TargetAndTransition | VariantLabels;
  transition?: Transition;
}
