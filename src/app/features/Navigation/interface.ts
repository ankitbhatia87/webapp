import { ReactElement } from "react";

/** One menu entry: a page section, a page, or an outside link. */
export interface NavItem {
  /** Stable key; for a section it's also the section's element id. */
  id: string;
  label: string;
  href: string;
  /** Decorative icon (`aria-hidden`); the label is the accessible name. */
  icon: ReactElement;
  /** Opens in a new tab, with the screen-reader note. Defaults to false. */
  external?: boolean;
}

export interface NavigationState {
  /** Sections and pages, in menu order. */
  items: NavItem[];
  /** Social profiles and the CV, shown after the menu items. */
  links: NavItem[];
  /** The item to highlight: the section in view, or the current page. */
  activeId: string | null;
}

/** How one theme choice appears in the theme toggle. */
export interface ThemeOption {
  label: string;
  /** Decorative icon (`aria-hidden`). */
  icon: ReactElement;
}
