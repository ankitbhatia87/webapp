import { FC, ReactElement } from "react";
import { TagTone } from "./enum";
import { TagProps } from "./interface";

const TONE_CLASSES: Record<TagTone, string> = {
  [TagTone.Accent]: "border-orange-200 bg-orange-50 text-orange-700",
  [TagTone.Neutral]: "border-slate-200 bg-slate-50 text-slate-600"
};

/** Small rounded label, e.g. a skill or keyword. Both tones meet WCAG AA for small text. */
const Tag: FC<TagProps> = ({ children, tone = TagTone.Accent, className = "" }: TagProps): ReactElement => (
  <span
    className={`inline-block whitespace-nowrap rounded-full border px-3 py-1 text-xs font-euclidCircularBRegular ${TONE_CLASSES[tone]} ${className}`}
  >
    {children}
  </span>
);

export default Tag;
