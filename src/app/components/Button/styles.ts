/**
 * The Primary button's look, shared by `ABWButton` (a `<button>`) and
 * `ButtonLink` (an `<a>`), so actions and links that should look alike can't
 * drift apart.
 */

/**
 * The pill: orange-400 fill with a slate-950 label (about 8:1; white was only
 * 2:1, below WCAG AA) and a 1px orange-400 border. `group` drives the hover
 * sweep. At rest the border blends into the fill; on hover it keeps the
 * button's edge visible while the white sweep covers it, which matters on
 * light backgrounds. It lives here so every Primary button has it.
 */
export const PRIMARY_CLASSES =
  "rounded-md px-3.5 py-2 m-1 overflow-hidden relative group cursor-pointer border border-solid border-orange-400 font-medium text-slate-950 bg-orange-400";

/** The white square that sweeps up through the pill on hover. Decorative. */
export const PRIMARY_SWEEP_CLASSES =
  "absolute w-64 h-0 transition-all duration-300 origin-center rotate-45 -translate-x-20 bg-white top-1/2 group-hover:h-64 group-hover:-translate-y-32 ease";

/**
 * The label, which turns orange-700 as the white sweep covers the pill
 * (5.2:1 on white; orange-400 would be 2:1).
 */
export const PRIMARY_LABEL_CLASSES =
  "relative text-slate-950 transition duration-300 group-hover:text-orange-700 ease";
