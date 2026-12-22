import { MilestoneKind } from "./enum";

export interface Milestone {
  year: number;
  /** Short headline, e.g. "A fresh start in Melbourne". */
  title: string;
  description: string;
  tags: string[];
  kind: MilestoneKind;
}

export interface Chapter {
  /** Stable id, used for the chapter heading's id. */
  id: string;
  title: string;
  /** Human-readable span, e.g. "1987 – 2004". */
  period: string;
  milestones: Milestone[];
}
