import { FC, ReactElement } from "react";
import { EyebrowProps } from "./interface";

/**
 * Small uppercase label that introduces a section, e.g. "My Philosophy".
 * Uses orange-700 so it passes WCAG AA contrast on light backgrounds.
 */
const Eyebrow: FC<EyebrowProps> = ({ children, className = "" }: EyebrowProps): ReactElement => (
  <p
    className={`font-euclidCircularBRegular text-sm uppercase tracking-[0.2em] text-orange-700 ${className}`}
  >
    {children}
  </p>
);

export default Eyebrow;
