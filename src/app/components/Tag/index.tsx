import { FC, ReactElement } from "react";
import { TagSize, TagTone } from "./enum";
import { TagProps } from "./interface";

const TONE_CLASSES: Record<TagTone, string> = {
  [TagTone.Accent]: "border-accent-line bg-accent-soft text-accent",
  [TagTone.Neutral]: "border-line bg-page-subtle text-ink-body"
};

const SIZE_CLASSES: Record<TagSize, string> = {
  [TagSize.Small]: "px-3 py-1 text-xs",
  [TagSize.Large]: "px-4 py-2 text-sm md:px-5 md:text-base"
};

/** Small rounded label, e.g. a skill or keyword. Both tones meet WCAG AA for small text in both themes. */
const Tag: FC<TagProps> = ({
  children,
  tone = TagTone.Accent,
  size = TagSize.Small,
  className = ""
}: TagProps): ReactElement => (
  <span
    className={`inline-block whitespace-nowrap rounded-full border font-euclidCircularBRegular ${SIZE_CLASSES[size]} ${TONE_CLASSES[tone]} ${className}`}
  >
    {children}
  </span>
);

export default Tag;
