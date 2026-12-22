import { FC, ReactElement } from "react";
import { TextVariant } from "./enum";
import { TextProps } from "./interface";

const VARIANT_CLASSES: Record<TextVariant, string> = {
  [TextVariant.Lead]: "font-euclidCircularBLight text-lg leading-relaxed text-slate-600",
  [TextVariant.Body]: "leading-relaxed text-slate-600"
};

const Text: FC<TextProps> = ({
  children,
  variant = TextVariant.Body,
  className = ""
}: TextProps): ReactElement => (
  <p className={`${VARIANT_CLASSES[variant]} ${className}`}>{children}</p>
);

export default Text;
