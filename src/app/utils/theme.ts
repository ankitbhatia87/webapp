// The visitor's colour theme choice, shared by the head script in the root
// layout (which applies it before first paint) and the theme toggle.

/** What the visitor picked. System follows `prefers-color-scheme`. */
export enum ThemeChoice {
  System = "system",
  Light = "light",
  Dark = "dark"
}

/** localStorage key holding "light" or "dark"; absent means System. */
const STORAGE_KEY = "theme";

/** Attribute on `<html>` that pins the theme; globals.css reads it. */
const ATTRIBUTE = "data-theme";

/** Fired on window when this tab changes the theme, so every toggle re-renders. */
export const THEME_CHANGE_EVENT = "themechange";

const isPinned = (value: string | null): value is ThemeChoice.Light | ThemeChoice.Dark =>
  value === ThemeChoice.Light || value === ThemeChoice.Dark;

/** True when a `storage` event from another tab concerns the theme (null: storage cleared). */
export const isThemeStorageKey = (key: string | null): boolean => key === STORAGE_KEY || key === null;

/** The saved choice. Storage can be unavailable (private modes, blocked cookies), which reads as System. */
export const readStoredTheme = (): ThemeChoice => {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return isPinned(value) ? value : ThemeChoice.System;
  } catch {
    return ThemeChoice.System;
  }
};

/** Pins the page to a theme, or hands it back to the system setting. */
export const applyTheme = (choice: ThemeChoice): void => {
  const root = document.documentElement;
  if (choice === ThemeChoice.System) root.removeAttribute(ATTRIBUTE);
  else root.setAttribute(ATTRIBUTE, choice);
};

/** Applies a choice, remembers it, and tells every toggle in this tab. */
export const saveTheme = (choice: ThemeChoice): void => {
  try {
    if (choice === ThemeChoice.System) localStorage.removeItem(STORAGE_KEY);
    else localStorage.setItem(STORAGE_KEY, choice);
  } catch {
    // Not remembered, but still applied for this visit.
  }
  applyTheme(choice);
  window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
};

/**
 * Runs in `<head>` while the HTML is parsed, before first paint, so a saved
 * theme never flashes the other one first. It mirrors `readStoredTheme` and
 * `applyTheme`, which can't be called here: no app code has loaded yet.
 */
export const THEME_SCRIPT = `(function(){try{var t=localStorage.getItem(${JSON.stringify(STORAGE_KEY)});if(t===${JSON.stringify(ThemeChoice.Light)}||t===${JSON.stringify(ThemeChoice.Dark)})document.documentElement.setAttribute(${JSON.stringify(ATTRIBUTE)},t)}catch(e){}})()`;
