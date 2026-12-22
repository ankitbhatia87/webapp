import { RefObject } from "react";

export interface TimelineTrackProps {
  /** The element whose scroll progress fills the line. */
  target: RefObject<HTMLElement | null>;
}
