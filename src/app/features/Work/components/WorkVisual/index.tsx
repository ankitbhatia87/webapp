import { FC, ReactElement } from "react";
import GradientText from "@/app/components/GradientText";
import { formatIndex } from "../../utils";
import { WorkVisualProps } from "./interface";

/**
 * The visual side of a project, standing in for a screenshot: a white card
 * with the company name, a small counter and the headline metric (in
 * GradientText's on-light tone), over a light dot grid and the company's
 * initial as a large outlined letter.
 *
 * The upward shadow keeps each card's top edge visible when they stack. From
 * xl its height is `--work-card-h` (set on the Work section): at most 37.5rem,
 * and no taller than the screen leaves below the pinned heading minus 4rem for
 * the two stack steps above the last card and a small gap, so the whole stack
 * stays in view on shorter laptops. The
 * h3 names the project for screen readers; the counter and decoration are
 * hidden from them.
 */
const WorkVisual: FC<WorkVisualProps> = ({ highlight, index, total }: WorkVisualProps): ReactElement => {
  const [headline, ...others] = highlight.metrics;

  return (
    <div className="relative flex min-h-[22rem] flex-col justify-between gap-10 overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_-10px_30px_-18px_rgba(15,23,42,0.18)] sm:min-h-[26rem] sm:p-10 md:h-full md:min-h-[24rem] md:p-8 xl:h-[var(--work-card-h)] xl:p-10">
      {/* Decoration: a dot grid that fades out towards the metric, and the company initial as a large outlined letter. */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-3/4 [background-image:radial-gradient(var(--color-slate-300)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(to_bottom,black,transparent)]"
      />

      <span
        aria-hidden
        className="pointer-events-none absolute right-6 top-12 select-none font-poppinsBold text-[4.5rem] uppercase leading-none text-transparent [-webkit-text-stroke:1.5px_var(--color-slate-300)] sm:top-1/4 sm:right-10 sm:text-[9rem] md:right-8 md:text-[5.5rem] lg:text-[7rem] xl:right-10 xl:text-[10rem]"
      >
        {highlight.company.slice(0, 1)}
      </span>

      <div className="relative flex items-baseline justify-between gap-4">
        <h3 className="font-display text-2xl font-semibold text-slate-900 sm:text-3xl">{highlight.company}</h3>
        <span aria-hidden className="font-mono text-sm text-slate-500">
          {formatIndex(index + 1)} / {formatIndex(total)}
        </span>
      </div>

      <div className="relative">
        <p className="font-display text-4xl font-semibold leading-none tracking-tight [overflow-wrap:anywhere] min-[360px]:text-5xl sm:text-7xl md:text-5xl lg:text-6xl xl:text-7xl">
          <GradientText>{headline.value}</GradientText>
        </p>
        <p className="mt-3 max-w-sm text-base text-slate-600 sm:text-lg">{headline.label}</p>
        {others.length > 0 && (
          <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-3 border-t border-slate-200 pt-5">
            {others.map((metric) => (
              <li key={metric.value} className="text-slate-600">
                <span className="font-display text-2xl font-semibold text-slate-900">{metric.value}</span>{" "}
                {metric.label}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default WorkVisual;
