"use client";

import { FC, ReactElement, useEffect, useRef } from "react";
import { useInView } from "framer-motion";
import WorkDetails from "../WorkDetails";
import WorkVisual from "../WorkVisual";
import { WorkItemProps } from "./interface";

/** How far each stacked card sits below the one before it, in rem. */
const STACK_STEP_REM = 1.5;

/**
 * One project: its visual card, then its details.
 *
 * On phones the two sit one after the other, from md side by side. From xl the item is sticky, each
 * one a little lower than the last, starting just under the pinned section
 * heading (`--work-head`), so the cards pile up as you scroll; its
 * details become screen-reader only, because the DetailsPanel shows them
 * beside the stack. The item reports whether it crosses the middle of the
 * viewport so the panel knows which project is on top.
 */
const WorkItem: FC<WorkItemProps> = ({ highlight, index, total, onInViewChange }: WorkItemProps): ReactElement => {
  const ref = useRef<HTMLLIElement>(null);
  const inView = useInView(ref, { margin: "-50% 0px -50% 0px" });

  useEffect(() => {
    onInViewChange(index, inView);
  }, [index, inView, onInViewChange]);

  return (
    <li ref={ref} className="md:grid md:grid-cols-2 md:gap-6 xl:sticky xl:block" style={{ top: `calc(var(--work-head) + ${index * STACK_STEP_REM}rem)` }}>
      <WorkVisual highlight={highlight} index={index} total={total} />
      <WorkDetails
        highlight={highlight}
        className="mt-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 md:mt-0 xl:sr-only"
      />
    </li>
  );
};

export default WorkItem;
