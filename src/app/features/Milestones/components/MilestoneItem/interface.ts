import { TimelineSide } from "../../enum";
import { Milestone } from "../../interface";

export interface MilestoneItemProps {
  milestone: Milestone;
  side: TimelineSide;
  /** Position in the list. From md up, each entry starts one grid row below the previous one. */
  index: number;
}
