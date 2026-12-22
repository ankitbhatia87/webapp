import { ReactElement } from "react";

export interface Skill {
  title: string;
  description: string;
  tags: string[];
  /** Decorative icon, hidden from screen readers. */
  icon: ReactElement;
}
