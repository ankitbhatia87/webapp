export enum CardVariant {
  /** White card with a strong shadow (the original V1 card). */
  Elevated = "elevated",
  /** White card with a light border and soft shadow; orange border on hover. For light sections. */
  Outlined = "outlined",
  /** Light frosted panel (75% white, blurred) for floating over photos on light backgrounds. Over a dark part of a photo the fill greys, so keep its small text at slate-600 or darker. */
  Glass = "glass"
}
