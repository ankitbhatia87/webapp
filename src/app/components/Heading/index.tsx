import { FC, ReactElement } from "react";
import { HeadingVariant } from "./enum";
import { HeadingProps } from "./interface";

const VARIANT_CLASSES: Record<HeadingVariant, string> = {
  [HeadingVariant.Display]:
    "font-display font-semibold text-4xl leading-tight text-slate-900 md:text-5xl lg:text-6xl",
  [HeadingVariant.Title]: "font-poppinsMedium text-xl text-slate-900"
};

const Heading: FC<HeadingProps> = ({
  children,
  variant,
  as: Tag = "h2",
  id,
  className = ""
}: HeadingProps): ReactElement => (
  <Tag id={id} className={`${VARIANT_CLASSES[variant]} ${className}`}>
    {children}
  </Tag>
);

export default Heading;
