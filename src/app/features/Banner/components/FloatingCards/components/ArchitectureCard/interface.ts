import { FlowNodeProps } from "../FlowNode/interface";

export interface ArchitectureCardProps {
  title: string;
  /** Steps of the flow, shown left to right with arrows between them. */
  nodes: FlowNodeProps[];
}
