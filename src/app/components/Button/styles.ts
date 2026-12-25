/**
 * The Primary button's look, shared by `ABWButton` (a `<button>`) and
 * `ButtonLink` (an `<a>`), so actions and links that should look alike can't
 * drift apart.
 */

/**
 * The pill: orange-400 fill with a slate-950 label (about 8:1; white was only
 * 2:1, below WCAG AA). `group` drives the hover sweep. The
 * border is left to each user: `border-none` and `border-solid` both set
 * `border-style`, so one can't reliably override the other through className.
 */
export const PRIMARY_CLASSES =
  "rounded-md px-3.5 py-2 m-1 overflow-hidden relative group cursor-pointer font-medium text-slate-950 bg-orange-400";

/** The white square that sweeps up through the pill on hover. Decorative. */
export const PRIMARY_SWEEP_CLASSES =
  "absolute w-64 h-0 transition-all duration-300 origin-center rotate-45 -translate-x-20 bg-white top-1/2 group-hover:h-64 group-hover:-translate-y-32 ease";

/**
 * The label, which turns orange-700 as the white sweep covers the pill
 * (5.2:1 on white; orange-400 would be 2:1).
 */
export const PRIMARY_LABEL_CLASSES =
  "relative text-slate-950 transition duration-300 group-hover:text-orange-700 ease";
