export interface Metric {
  label: string;
  value: string;
  /** Show the value in green, e.g. the improved result. */
  highlight?: boolean;
}

export interface MetricCardProps {
  title: string;
  metrics: Metric[];
}
