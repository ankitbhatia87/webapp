export enum GradientTone {
  /** Brand orange → yellow. Only on always-dark backgrounds: the yellow end is too faint in the light theme. */
  Brand = "brand",
  /** Bright orange → amber-600 (gold). The default: both ends meet WCAG large-text contrast (3:1) on every page and surface colour, in both themes. */
  OnLight = "on-light"
}
