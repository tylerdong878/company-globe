import { useEffect, useState } from 'react';
import { currentTheme, onThemeChange, themedColor, type Theme } from './theme';

/** The theme showing now; the component re-renders when it changes (via onThemeChange). */
export function useTheme(): Theme {
  const [theme, setTheme] = useState<Theme>(currentTheme);
  useEffect(() => onThemeChange(setTheme), []);
  return theme;
}

/** A colour function for dataset and category colours on panel surfaces, bound to the current theme, so a component
 *  that calls it re-renders with the deeper light-theme variants when the theme flips. */
export function useThemedColor(): (hex: string) => string {
  const theme = useTheme();
  return (hex: string) => themedColor(hex, theme);
}
