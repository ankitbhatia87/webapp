import { ReactNode } from "react";
import { TextVariant } from "./enum";

export interface TextProps {
  children: ReactNode;
  /** Defaults to Body. */
  variant?: TextVariant;
  className?: string;
}
