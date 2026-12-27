"use client";

import { FC, ReactElement, useState } from "react";
import useTheme from "@/app/hooks/useTheme";
import RailPill from "../RailPill";
import { RAIL_CONTROL_CLASSES } from "../RailPill/styles";
import { NEXT_THEME, THEME_OPTIONS } from "../../data";
import { ThemeToggleVariant } from "./enum";
import { ThemeToggleProps } from "./interface";

const MENU_CLASSES =
  "flex h-12 items-center gap-2 rounded-full bg-surface pl-3.5 pr-4 text-sm font-medium text-ink-secondary shadow-md ring-1 ring-line transition-colors hover:bg-chip focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

/**
 * Button that steps the colour theme System → Light → Dark and remembers it.
 * System hands the choice back to the visitor's device setting.
 *
 * Its accessible name is the current theme ("Theme: Dark"). A name change
 * isn't announced reliably, so a polite status region says the new theme
 * after each press; it starts empty so nothing is read on load. The rail and
 * menu copies are never visible together, and a hidden region stays silent.
 */
const ThemeToggle: FC<ThemeToggleProps> = ({ variant, className = "" }: ThemeToggleProps): ReactElement => {
  const { theme, setTheme } = useTheme();
  const [announcement, setAnnouncement] = useState("");
  const { label, icon } = THEME_OPTIONS[theme];

  const cycle = () => {
    const next = NEXT_THEME[theme];
    setTheme(next);
    setAnnouncement(`${THEME_OPTIONS[next].label} theme`);
  };

  return (
    <div className={className}>
      {variant === ThemeToggleVariant.Rail ? (
        <button type="button" onClick={cycle} className={RAIL_CONTROL_CLASSES}>
          <RailPill label={`Theme: ${label}`} icon={icon} />
        </button>
      ) : (
        <button type="button" onClick={cycle} className={MENU_CLASSES}>
          <span aria-hidden>{icon}</span>
          <span className="sr-only">Theme: </span>
          {label}
        </button>
      )}
      <span role="status" className="sr-only">
        {announcement}
      </span>
    </div>
  );
};

export default ThemeToggle;
