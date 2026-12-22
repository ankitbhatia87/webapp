import { ReactNode } from "react";

export interface CodeWindowProps {
  /** Code to show, with any syntax-highlight spans already applied. */
  children: ReactNode;
  className?: string;
}
