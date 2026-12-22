import { MilestoneKind } from "./enum";

export interface Milestone {
  /** First year. Also the entry's key. */
  from: number;
  /** Last year, for an entry that spans a period such as the early years. */
  to?: number;
  /** Short headline, e.g. "A fresh start in Melbourne". */
  title: string;
  description: string;
  tags: string[];
  kind: MilestoneKind;
}
