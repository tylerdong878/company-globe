/** Chart colours. The app is dark-only; every categorical set here was run through the dataviz validator
 *  (validate_palette.js --mode dark --surface "#0d1117"):
 *  - PARTS (regions and countries on the firm card) are the palette's dark slots 1-5 in their fixed order: all checks
 *    pass (worst adjacent CVD ΔE 11.1, normal-vision 20.1, every slot >= 3:1).
 *  - The dataset colours (vertical.ts SECTOR_COLOR) are entity colours the map uses, kept as they are: CVD separation
 *    (worst adjacent 10.2), the normal-vision floor (18.4) and contrast pass; mint, lavender, yellow and green sit
 *    above the dark lightness band and mint and mauve below the chroma floor, so every dataset mark carries its name
 *    as a text label and never relies on colour. */
export const PARTS = ['#338ced', '#e76624', '#00a888', '#d28e05', '#e24d8b'];
/** "Other": the de-emphasis gray, never a series hue. */
export const OTHER = '#5d6878';

/** The ink for a label printed inside a fill: white on the palette's dark-mode steps (as the dataviz palette
 *  specifies), near-black on the pale fills (relative luminance over 0.4: the mint, yellow, lavender and green). */
export function inkOn(hex: string): 'light' | 'dark' {
  const m = /^#?([0-9a-f]{6})/i.exec(hex);
  if (!m) return 'light';
  const n = parseInt(m[1], 16);
  const lin = (c: number) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  const L = 0.2126 * lin((n >> 16) & 255) + 0.7152 * lin((n >> 8) & 255) + 0.0722 * lin(n & 255);
  return L > 0.4 ? 'dark' : 'light';
}
