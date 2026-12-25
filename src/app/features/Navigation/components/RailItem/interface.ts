import { NavItem } from "../../interface";

export interface RailItemProps {
  item: NavItem;
  /** Highlights the item and sets `aria-current`. Defaults to false. */
  active?: boolean;
  /** `aria-current` value when active: "location" for a section, "page" for a page. */
  current?: "location" | "page";
}
