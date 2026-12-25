import { FC, ReactElement } from "react";
import RailItem from "../RailItem";
import { PHOTOGRAPHY_ITEM } from "../../data";
import { NavRailProps } from "./interface";

/**
 * Desktop navigation (lg and up): a column of round icon buttons fixed to the
 * right edge, vertically centred. Menu items come first, in a `nav`; a short
 * rule separates the social profiles and the CV, which are outside links
 * rather than navigation. White circles with a ring and shadow read on both
 * the dark banner and the light sections.
 */
const NavRail: FC<NavRailProps> = ({ items, links, activeId }: NavRailProps): ReactElement => (
  <div className="fixed right-6 top-1/2 z-50 hidden -translate-y-1/2 flex-col items-end gap-5 lg:flex">
    <nav aria-label="Main">
      <ul className="flex flex-col gap-2.5">
        {items.map((item) => (
          <RailItem
            key={item.id}
            item={item}
            active={item.id === activeId}
            current={item.id === PHOTOGRAPHY_ITEM.id ? "page" : "location"}
          />
        ))}
      </ul>
    </nav>
    <span aria-hidden className="mr-3.5 h-px w-4 bg-slate-400" />
    <ul aria-label="Profiles and CV" className="flex flex-col gap-2.5">
      {links.map((link) => (
        <RailItem key={link.id} item={link} />
      ))}
    </ul>
  </div>
);

export default NavRail;
