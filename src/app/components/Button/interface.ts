import { MouseEventHandler, ReactNode } from "react";
import { ButtonType } from "./enum";

export interface ButtonProps {
  className?: string;
  children: ReactNode;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  disabled?: boolean;
}

export interface ButtonTypeProp extends ButtonProps {
  type: ButtonType;
}
