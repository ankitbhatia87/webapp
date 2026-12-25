import { FC, ReactElement } from "react";
import { FlowNodeProps } from "./interface";

/** One step in an architecture flow: icon badge with a label underneath. */
const FlowNode: FC<FlowNodeProps> = ({ icon, label }: FlowNodeProps): ReactElement => (
  <div className="flex flex-col items-center gap-1.5">
    <span
      aria-hidden="true"
      className="grid h-7 w-7 place-items-center rounded-lg bg-orange-100 text-sm text-brignt-orange lg:h-8 lg:w-8"
    >
      {icon}
    </span>
    <span className="text-[10px] text-slate-600 lg:text-[11px]">{label}</span>
  </div>
);

export default FlowNode;
