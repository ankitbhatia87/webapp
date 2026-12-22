import { ReactNode } from "react";

export interface SectionHeaderProps {
  /** Small label above the heading, e.g. "My Philosophy". */
  eyebrow: string;
  /** Section heading (rendered as h2). */
  title: ReactNode;
  /** Optional introductory paragraph under the heading. */
  description?: ReactNode;
  /** id for the h2, so the section can reference it with aria-labelledby. */
  headingId: string;
  className?: string;
}
