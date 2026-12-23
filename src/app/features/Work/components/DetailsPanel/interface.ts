import { WorkHighlight } from "../../interface";

export interface DetailsPanelProps {
  highlights: WorkHighlight[];
  /** Index of the project whose details are showing. */
  activeIndex: number;
}
