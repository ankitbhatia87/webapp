import { ReactNode } from "react";
import { RevealElement } from "./enum";

export interface RevealProps {
  children: ReactNode;
  /** HTML element to render. Defaults to a div. */
  as?: RevealElement;
  /** Pixels the content rises from as it appears. 0 fades only. */
  distance?: number;
  /** Seconds. */
  duration?: number;
  /** Seconds. Ignored for reduced-motion visitors. */
  delay?: number;
  /** Share of the element (0–1) that must be visible to trigger. 0 means any part. */
  amount?: number;
  /** Play only the first time. By default it replays on every scroll into view, like the rest of V1. */
  once?: boolean;
  id?: string;
  className?: string;
  "aria-labelledby"?: string;
}
