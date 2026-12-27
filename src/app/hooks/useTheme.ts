"use client";

import { useLayoutEffect, useSyncExternalStore } from "react";
import {
  applyTheme,
  isThemeStorageKey,
  readStoredTheme,
  saveTheme,
  THEME_CHANGE_EVENT,
  ThemeChoice
} from "@/app/utils/theme";

/** Re-renders on changes from this tab (custom event) and from other tabs (`storage`), applying the latter. */
const subscribe = (onChange: () => void): (() => void) => {
  const onStorage = (event: StorageEvent) => {
    if (!isThemeStorageKey(event.key)) return;
    applyTheme(readStoredTheme());
    onChange();
  };
  window.addEventListener(THEME_CHANGE_EVENT, onChange);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(THEME_CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onStorage);
  };
};

/**
 * The visitor's theme choice and a setter that applies and remembers it.
 *
 * Hydration-safe: the server and the first client render report System, then
 * React re-renders with the saved choice. The page itself never waits for
 * that: the head script in the root layout has already applied the theme.
 * The layout effect puts the attribute back after React's development-only
 * remount, which resets `<html>` to the attributes it manages; it does
 * nothing in production.
 */
const useTheme = (): { theme: ThemeChoice; setTheme: (choice: ThemeChoice) => void } => {
  const theme = useSyncExternalStore(subscribe, readStoredTheme, () => ThemeChoice.System);

  useLayoutEffect(() => {
    applyTheme(readStoredTheme());
  }, []);

  return { theme, setTheme: saveTheme };
};

export default useTheme;
