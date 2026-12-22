import { CSSProperties, FC, ReactElement } from "react";
import { MarqueeProps } from "./interface";

/**
 * An endlessly scrolling row of list items.
 *
 * The track holds `repeat * 2` identical copies of the list and moves left by
 * half its own width, so the second half lands exactly where the first began
 * and the loop never shows a gap, whatever the screen width. It is pure CSS:
 * nothing is measured, so there is no layout shift when fonts load.
 *
 * Screen readers get the first copy only; the rest are `aria-hidden`. With
 * reduced motion the track stops and the first copy wraps onto several lines
 * instead, so every item stays visible. It sizes to its container, never to
 * its content, so it is safe inside grid and flex layouts. By default it pauses
 * while hovered (on devices with a pointer); pair it with a pause button via
 * `paused` so touch and keyboard users can stop it too (WCAG 2.2.2).
 */
const Marquee: FC<MarqueeProps> = ({
  children,
  duration = 40,
  reverse = false,
  paused = false,
  pauseOnHover = true,
  repeat = 2,
  listClassName = "",
  className = ""
}: MarqueeProps): ReactElement => {
  // The copies are identical and never reorder, so their position is their identity.
  const copies = Array.from({ length: repeat * 2 }, (_, copy) => `copy-${copy}`);

  return (
    // contain:inline-size stops the very wide track from setting this element's
    // intrinsic width, which would otherwise stretch grid or flex parents.
    <div className={`group overflow-hidden [contain:inline-size] ${className}`}>
      <div
        className={`flex w-max animate-marquee motion-reduce:w-full motion-reduce:animate-none ${reverse ? "[animation-direction:reverse]" : ""} ${paused ? "[animation-play-state:paused]" : pauseOnHover ? "group-hover:[animation-play-state:paused]" : ""}`}
        style={{ "--marquee-duration": `${duration}s` } as CSSProperties}
      >
        {copies.map((copy, index) => (
          <ul
            key={copy}
            aria-hidden={index > 0 || undefined}
            className={`flex shrink-0 items-center ${index > 0 ? "motion-reduce:hidden" : "motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center"} ${listClassName}`}
          >
            {children}
          </ul>
        ))}
      </div>
    </div>
  );
};

export default Marquee;
