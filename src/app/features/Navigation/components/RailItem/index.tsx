import { FC, ReactElement } from "react";
import Link from "next/link";
import RailPill from "../RailPill";
import { RAIL_CONTROL_CLASSES } from "../RailPill/styles";
import { RailItemProps } from "./interface";

/** One rail entry that navigates: a section, a page or an outside link, shown as a `RailPill`. */
const RailItem: FC<RailItemProps> = ({ item, active = false, current = "location" }: RailItemProps): ReactElement => {
  const content = (
    <RailPill
      icon={item.icon}
      active={active}
      label={
        <>
          {item.label}
          {item.external && <span className="sr-only"> (opens in a new tab)</span>}
        </>
      }
    />
  );

  return (
    <li>
      {item.external ? (
        <a href={item.href} target="_blank" rel="noopener noreferrer" className={RAIL_CONTROL_CLASSES}>
          {content}
        </a>
      ) : (
        <Link href={item.href} aria-current={active ? current : undefined} className={RAIL_CONTROL_CLASSES}>
          {content}
        </Link>
      )}
    </li>
  );
};

export default RailItem;
