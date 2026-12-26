import { FC, ReactElement } from "react";
import { formatIndex } from "../../utils";
import WorkDetails from "../WorkDetails";
import { DetailsPanelProps } from "./interface";

/**
 * Desktop only: a sticky panel beside the stacking cards that shows the
 * details of the project in view, cross-fading between them.
 *
 * Every project's details are in the DOM, stacked in one grid cell, so the
 * panel is always as tall as the longest and never jumps between projects. The whole panel is `aria-hidden`: it repeats
 * details each project already carries in reading order, and it contains
 * nothing focusable.
 */
const DetailsPanel: FC<DetailsPanelProps> = ({ highlights, activeIndex }: DetailsPanelProps): ReactElement => (
  <div
    aria-hidden
    className="sticky top-[var(--work-head)] flex min-h-[min(37.5rem,calc(100dvh-var(--work-head)-1rem))] flex-col justify-between gap-5 rounded-2xl border border-slate-200 bg-white px-8 py-7 shadow-sm"
  >
    <div className="grid grow">
      {highlights.map((highlight, index) => (
        <WorkDetails
          key={highlight.company}
          highlight={highlight}
          className={`[grid-area:1/1] transition-opacity duration-500 motion-reduce:transition-none ${index === activeIndex ? "opacity-100" : "opacity-0"}`}
        />
      ))}
    </div>

    <div className="flex items-center justify-between gap-6 border-t border-slate-200 pt-5">
      <div className="flex grow gap-2">
        {highlights.map((highlight, index) => (
          <span
            key={highlight.company}
            className={`h-1 grow rounded-full transition-colors duration-500 motion-reduce:transition-none ${index <= activeIndex ? "bg-gradient-to-r from-brignt-orange to-amber-600" : "bg-slate-200"}`}
          />
        ))}
      </div>
      <span className="font-mono text-sm text-slate-500">
        <span className="text-slate-900">{formatIndex(activeIndex + 1)}</span> / {formatIndex(highlights.length)}
      </span>
    </div>
  </div>
);

export default DetailsPanel;
