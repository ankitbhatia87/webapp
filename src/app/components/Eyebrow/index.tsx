import { FC, ReactElement } from "react";
import { EyebrowProps } from "./interface";

/**
 * Small uppercase label that introduces a section, e.g. "My Philosophy".
 * Uses the accent colour, which passes WCAG AA contrast for small text in
 * both themes.
 */
const Eyebrow: FC<EyebrowProps> = ({ children, className = "" }: EyebrowProps): ReactElement => (
  <p
    className={`font-euclidCircularBRegular text-sm uppercase tracking-[0.2em] text-accent ${className}`}
  >
    {children}
  </p>
);

export default Eyebrow;
