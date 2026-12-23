import { ReactNode } from "react";

export interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  /** Opens in a new tab with `noopener noreferrer`, and tells screen-reader users so. Defaults to false. */
  external?: boolean;
  className?: string;
}
