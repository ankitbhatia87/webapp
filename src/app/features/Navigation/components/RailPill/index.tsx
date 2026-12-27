import { FC, ReactElement } from "react";
import { RailPillProps } from "./interface";

/** The round button: surface-coloured at rest, orange when active or hovered. */
const CIRCLE_BASE =
  "relative z-10 flex size-11 items-center justify-center rounded-full transition-colors duration-300 group-hover:bg-orange-400 group-hover:text-slate-950 group-focus-visible:bg-orange-400 group-focus-visible:text-slate-950";
const CIRCLE_IDLE = "bg-surface text-ink-body shadow-md ring-1 ring-line";
const CIRCLE_ACTIVE = "bg-orange-400 text-slate-950 shadow-md ring-1 ring-orange-400";

/**
 * What a rail entry shows: a round icon button that grows into a labelled
 * pill. Render it inside a link or button with `RAIL_CONTROL_CLASSES`.
 *
 * The label sits behind the circle and is clipped away to the right; on hover
 * or keyboard focus the clip opens leftwards, so the pill appears to slide
 * out of the button. Clipping (not `display` or `opacity`) keeps the label in
 * the accessibility tree, so it is the control's accessible name, and a
 * clipped label takes no pointer events. Reduced motion shows it without the
 * slide. Slate-950 on orange-400 is about 8:1.
 */
const RailPill: FC<RailPillProps> = ({ label, icon, active = false }: RailPillProps): ReactElement => (
  <>
    <span className="absolute right-5 top-0 flex h-11 items-center whitespace-nowrap rounded-l-full bg-orange-400 pl-5 pr-9 text-xs font-medium uppercase tracking-widest text-slate-950 [clip-path:inset(0_0_0_100%)] transition-[clip-path] duration-300 group-hover:[clip-path:inset(0)] group-focus-visible:[clip-path:inset(0)] motion-reduce:transition-none">
      {label}
    </span>
    <span aria-hidden className={`${CIRCLE_BASE} ${active ? CIRCLE_ACTIVE : CIRCLE_IDLE}`}>
      {icon}
    </span>
  </>
);

export default RailPill;
