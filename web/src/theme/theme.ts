// The colour theme: dark (the default look) or light. It lives on <html data-theme="..."> so the CSS tokens in
// styles.css switch with it, and other code (the map's basemap in maplibre.ts) can read it with currentTheme() and
// follow changes with onThemeChange(). The viewer's choice is kept in localStorage; until they pick, the system
// setting (prefers-color-scheme) decides.

export type Theme = 'dark' | 'light';

const KEY = 'cg-theme';
const EVENT = 'cg-theme';
const LIGHT_QUERY = '(prefers-color-scheme: light)';

const stored = (): Theme | null => {
  try {
    const v = localStorage.getItem(KEY);
    return v === 'light' || v === 'dark' ? v : null;
  } catch {
    return null;
  }
};

const systemTheme = (): Theme => (typeof matchMedia === 'function' && matchMedia(LIGHT_QUERY).matches ? 'light' : 'dark');

/** The theme showing now. */
export function currentTheme(): Theme {
  return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
}

function apply(t: Theme) {
  const el = document.documentElement;
  if (el.dataset.theme === t) return;
  el.dataset.theme = t;
  el.style.colorScheme = t;
  // The browser's own UI colour (address bar on phones).
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', t === 'light' ? '#f5f7fa' : '#04070d');
  window.dispatchEvent(new CustomEvent<Theme>(EVENT, { detail: t }));
}

/** Show a theme and remember it as the viewer's choice. */
export function setTheme(t: Theme) {
  try {
    localStorage.setItem(KEY, t);
  } catch {
    // Private mode: it still switches for this visit.
  }
  apply(t);
}

export function toggleTheme(): Theme {
  const next: Theme = currentTheme() === 'light' ? 'dark' : 'light';
  setTheme(next);
  return next;
}

/** Call fn with the new theme whenever it changes; returns an unsubscribe. */
export function onThemeChange(fn: (t: Theme) => void): () => void {
  const h = (e: Event) => fn((e as CustomEvent<Theme>).detail);
  window.addEventListener(EVENT, h);
  return () => window.removeEventListener(EVENT, h);
}

/** Deeper light-theme variants of the dataset and category colours that fall under 3:1 on white (same hue), plus the consumer
 *  dataset's sage, nudged away from the tech and aerospace greens' light variants (3.1:1). */
export const LIGHT_VARIANT: Record<string, string> = {
  '#58d068': '#2f9440',
  '#6c9856': '#769e5e',
  '#547884': '#24404c',
  '#9887ef': '#7560e0',
  '#a8f0d0': '#27916d',
  '#d28e05': '#ad7400',
  '#dca600': '#9e4c00',
  '#e9a6ff': '#b055d4',
  '#f2e030': '#8f8100',
};

/** A dataset or category colour for a panel surface in the current theme (the map keeps the originals). */
export function themedColor(hex: string, theme: Theme = currentTheme()): string {
  return theme === 'light' ? (LIGHT_VARIANT[hex.toLowerCase()] ?? hex) : hex;
}

// Set it before the first paint (main.tsx imports this module first), then follow the system setting until the
// viewer picks one.
apply(stored() ?? systemTheme());
if (typeof matchMedia === 'function') {
  matchMedia(LIGHT_QUERY).addEventListener?.('change', () => {
    if (!stored()) apply(systemTheme());
  });
}
