import { WorkHighlight } from "../../interface";

export interface WorkVisualProps {
  highlight: WorkHighlight;
  /** Position in the list, from 0. Shown in the "01 / 03" counter. */
  index: number;
  total: number;
}
