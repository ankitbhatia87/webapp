import { FC, ReactElement } from "react";
import { GradientTone } from "./enum";
import { GradientTextProps } from "./interface";

const TONE_CLASSES: Record<GradientTone, string> = {
  [GradientTone.Brand]: "from-brignt-orange to-bright-yellow",
  [GradientTone.OnLight]: "from-brignt-orange to-orange-600"
};

/** Inline text filled with an orange brand gradient. */
const GradientText: FC<GradientTextProps> = ({
  children,
  tone = GradientTone.OnLight,
  decorative = false,
  className = ""
}: GradientTextProps): ReactElement => (
  <span
    aria-hidden={decorative || undefined}
    className={`bg-gradient-to-r bg-clip-text text-transparent ${TONE_CLASSES[tone]} ${className}`}
  >
    {children}
  </span>
);

export default GradientText;
