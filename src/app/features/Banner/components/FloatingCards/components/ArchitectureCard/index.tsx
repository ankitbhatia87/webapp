import { FC, Fragment, ReactElement } from "react";
import FlowNode from "../FlowNode";
import { ArchitectureCardProps } from "./interface";

/** Titled left-to-right flow of architecture steps, e.g. React → GraphQL → Services. */
const ArchitectureCard: FC<ArchitectureCardProps> = ({
  title,
  nodes
}: ArchitectureCardProps): ReactElement => (
  <div className="p-3 lg:p-4">
    <p className="pb-3 text-[11px] font-semibold text-slate-900 lg:text-[12px]">{title}</p>
    <div className="flex items-center justify-between">
      {nodes.map((node, index) => (
        <Fragment key={node.label}>
          {index > 0 && (
            <span aria-hidden="true" className="text-slate-400">
              →
            </span>
          )}
          <FlowNode {...node} />
        </Fragment>
      ))}
    </div>
  </div>
);

export default ArchitectureCard;
