import { ReactNode } from "react";
import { HeadingVariant } from "./enum";

export type HeadingLevel = "h1" | "h2" | "h3" | "h4";

export interface HeadingProps {
  children: ReactNode;
  /** Visual style. Independent of `as`, so heading order can follow the page outline. */
  variant: HeadingVariant;
  /** Heading element. Defaults to h2. */
  as?: HeadingLevel;
  id?: string;
  className?: string;
}
