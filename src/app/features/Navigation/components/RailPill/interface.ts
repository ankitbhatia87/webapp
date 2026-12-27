import { ReactElement, ReactNode } from "react";

export interface RailPillProps {
  /** The pill's text, which is also the control's accessible name. */
  label: ReactNode;
  /** Decorative icon in the round button (`aria-hidden`). */
  icon: ReactElement;
  /** Shows the round button orange. Defaults to false. */
  active?: boolean;
}
