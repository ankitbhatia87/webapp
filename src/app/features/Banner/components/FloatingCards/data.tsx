import { ReactElement } from "react";
import { MetricCardProps } from "./components/MetricCard/interface";
import { ArchitectureCardProps } from "./components/ArchitectureCard/interface";

/** Engineering philosophy as code, with syntax-highlight spans. */
export const IMPACT_SNIPPET: ReactElement = (
  <>
    <span className="text-orange-400">function</span> <span className="text-yellow-300">buildImpact</span>(problem) {"{"}
    {"\n  "}<span className="text-orange-400">const</span> scope = discoverConstraints();
    {"\n  "}<span className="text-orange-400">const</span> tradeoff = chooseArchitecture(scope);
    {"\n  "}<span className="text-orange-400">const</span> shipped = implement(tradeoff);
    {"\n  "}<span className="text-zinc-500">{"// then make it someone else's"}</span>
    {"\n  "}<span className="text-zinc-500">{"// problem to maintain, safely."}</span>
    {"\n  "}<span className="text-orange-400">return</span> {"{"} shipped, ownable: <span className="text-green-400">true</span> {"}"};
    {"\n}"}
  </>
);

export const BANXA_RESULT: MetricCardProps = {
  title: "Proven result · Banxa",
  metrics: [
    { label: "LCP before", value: "7.0s" },
    { label: "LCP after", value: "3.0s", highlight: true },
    { label: "Fix", value: "API rework" }
  ]
};

export const MICRO_FRONTEND_ARCHITECTURE: ArchitectureCardProps = {
  title: "Micro-frontend architecture · Sberbank / Novo",
  nodes: [
    { icon: "⚛", label: "React" },
    { icon: "◆", label: "GraphQL" },
    { icon: "⬡", label: "Services" }
  ]
};
