import { FC, Fragment, ReactElement } from "react";
import { MetricCardProps } from "./interface";

/** Small label/value list for a measurable result, e.g. LCP before and after. */
const MetricCard: FC<MetricCardProps> = ({ title, metrics }: MetricCardProps): ReactElement => (
  <div className="p-3 lg:p-4">
    <p className="pb-2 font-mono text-[9px] uppercase tracking-widest text-slate-600 lg:text-[10px]">
      {title}
    </p>
    <dl className="grid grid-cols-[1fr_auto] gap-x-3 gap-y-1 text-[11px] lg:gap-y-1.5 lg:text-[13px]">
      {metrics.map(({ label, value, highlight }) => (
        <Fragment key={label}>
          <dt className="text-slate-600">{label}</dt>
          <dd className={`font-mono font-semibold ${highlight ? "text-green-700" : "text-slate-900"}`}>
            {value}
          </dd>
        </Fragment>
      ))}
    </dl>
  </div>
);

export default MetricCard;
