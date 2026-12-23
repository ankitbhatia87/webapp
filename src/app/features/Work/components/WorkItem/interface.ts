import { WorkHighlight } from "../../interface";

export interface WorkItemProps {
  highlight: WorkHighlight;
  /** Position in the list, from 0. */
  index: number;
  total: number;
  /** Called when the card starts or stops crossing the middle of the viewport. */
  onInViewChange: (index: number, inView: boolean) => void;
}
