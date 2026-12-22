import { FC, ReactElement, ReactNode } from "react";

interface StrokeIconProps {
  children: ReactNode;
}

/** 24px line icon that inherits the text colour. Decorative: hidden from screen readers. */
const StrokeIcon: FC<StrokeIconProps> = ({ children }: StrokeIconProps): ReactElement => (
  <svg
    aria-hidden
    focusable="false"
    width={24}
    height={24}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.75}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {children}
  </svg>
);

export const CodeIcon: FC = (): ReactElement => (
  <StrokeIcon>
    <polyline points="16 18 22 12 16 6" />
    <polyline points="8 6 2 12 8 18" />
  </StrokeIcon>
);

export const TeamIcon: FC = (): ReactElement => (
  <StrokeIcon>
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </StrokeIcon>
);

export const TargetIcon: FC = (): ReactElement => (
  <StrokeIcon>
    <circle cx="12" cy="12" r="10" />
    <circle cx="12" cy="12" r="6" />
    <circle cx="12" cy="12" r="2" />
  </StrokeIcon>
);

export const QualityIcon: FC = (): ReactElement => (
  <StrokeIcon>
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    <path d="m9 12 2 2 4-4" />
  </StrokeIcon>
);
