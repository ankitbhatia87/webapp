export enum CardVariant {
  /** Surface-coloured card with a strong shadow (the original V1 card). */
  Elevated = "elevated",
  /** Surface-coloured card with a light border and soft shadow; orange border on hover. The default for sections. */
  Outlined = "outlined",
  /** Frosted panel (blurred `glass` fill: 75% white in light, 85% surface in dark) for floating over photos. The photo shows through, so keep its small text at `ink-body` or stronger. */
  Glass = "glass"
}
