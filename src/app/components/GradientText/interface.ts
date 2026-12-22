import { ReactNode } from "react";
import { GradientTone } from "./enum";

export interface GradientTextProps {
  children: ReactNode;
  /** Defaults to OnLight (the site is light-theme first). */
  tone?: GradientTone;
  /** Hide from screen readers, for decorative text such as the PUREST letters. */
  decorative?: boolean;
  className?: string;
}
