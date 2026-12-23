import { FC, ReactElement } from "react";
import { PRIMARY_CLASSES, PRIMARY_LABEL_CLASSES, PRIMARY_SWEEP_CLASSES } from "@/app/components/Button/styles";
import { ButtonLinkProps } from "./interface";

/**
 * A link styled as the Primary button, for calls to action that navigate.
 *
 * It's a real `<a>`, not a `<button>` wrapped in a link: nested interactive
 * elements are invalid HTML and announce twice to screen readers. Unlike the
 * legacy button it keeps a visible focus ring. `inline-block` lets the
 * button's padding and margin apply in a line of text.
 *
 * It has the 1px orange-400 border of the header's "Download CV" button. At
 * rest the border blends into the fill; on hover it keeps the button's edge
 * visible while the white sweep covers it, which matters on light sections.
 */
const ButtonLink: FC<ButtonLinkProps> = ({
  href,
  children,
  external = false,
  className = ""
}: ButtonLinkProps): ReactElement => (
  <a
    href={href}
    {...(external && { target: "_blank", rel: "noopener noreferrer" })}
    className={`${PRIMARY_CLASSES} inline-block border border-solid border-orange-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-700 ${className}`}
  >
    <span aria-hidden className={PRIMARY_SWEEP_CLASSES} />
    <span className={PRIMARY_LABEL_CLASSES}>
      {children}
      {external && <span className="sr-only"> (opens in a new tab)</span>}
    </span>
  </a>
);

export default ButtonLink;
