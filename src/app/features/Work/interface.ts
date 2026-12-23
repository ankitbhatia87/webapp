export interface WorkMetric {
  /** The figure itself, e.g. "60%". */
  value: string;
  /** What the figure measures, read after the value. */
  label: string;
}

export interface WorkHighlight {
  /** Company name. Also the stable list key. */
  company: string;
  /** Industry and product area, e.g. "Fintech · Crypto on-ramp". */
  sector: string;
  title: string;
  summary: string;
  /** Dates in the role, e.g. "Jul 2025 – Present". */
  period: string;
  role: string;
  /** The first metric is the headline on the visual card; any others sit beneath it. */
  metrics: WorkMetric[];
  /** Short focus areas, shown as tags. */
  focus: string[];
}
