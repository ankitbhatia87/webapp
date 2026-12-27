import { ReactElement } from "react";
import { MetricCardProps } from "./components/MetricCard/interface";
import { ArchitectureCardProps } from "./components/ArchitectureCard/interface";

/** Engineering philosophy as code, with syntax-highlight spans. */
export const IMPACT_SNIPPET: ReactElement = (
  <>
    <span className="text-accent">function</span> <span className="text-accent-gold">buildImpact</span>(problem) {"{"}
    {"\n  "}<span className="text-accent">const</span> scope = discoverConstraints();
    {"\n  "}<span className="text-accent">const</span> tradeoff = chooseArchitecture(scope);
    {"\n  "}<span className="text-accent">const</span> shipped = implement(tradeoff);
    {"\n  "}<span className="text-ink-body">{"// then make it someone else's"}</span>
    {"\n  "}<span className="text-ink-body">{"// problem to maintain, safely."}</span>
    {"\n  "}<span className="text-accent">return</span> {"{"} shipped, ownable: <span className="text-success">true</span> {"}"};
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
