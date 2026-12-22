import { ReactNode } from "react";
import { TagTone } from "./enum";

export interface TagProps {
  children: ReactNode;
  /** Defaults to Accent. */
  tone?: TagTone;
  className?: string;
}
