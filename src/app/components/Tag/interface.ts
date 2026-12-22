import { ReactNode } from "react";
import { TagSize, TagTone } from "./enum";

export interface TagProps {
  children: ReactNode;
  /** Defaults to Accent. */
  tone?: TagTone;
  /** Defaults to Small. */
  size?: TagSize;
  className?: string;
}
