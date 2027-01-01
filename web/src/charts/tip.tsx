import { useCallback, useEffect, useRef, useState, type FocusEvent, type KeyboardEvent, type PointerEvent as RPointerEvent, type RefObject } from 'react';
import { useThemedColor } from '../theme/useTheme';
import './charts.css';

/** One hover/focus readout: the value leads, the label follows; `color` draws a short line key for the series. */
export type TipState = { x: number; y: number; value: string; label: string; color?: string; below?: boolean } | null;

/** The shared tooltip for every chart: placed over the mark inside the nearest `.cg-host` (position: relative). The
 *  same readout shows on keyboard focus as on hover, and every value it shows is also in the chart's table view. */
export function useTip() {
  const [tip, setTip] = useState<TipState>(null);
  const show = useCallback((e: RPointerEvent<Element> | FocusEvent<Element>, value: string, label: string, color?: string) => {
    const el = e.currentTarget as Element;
    const host = el.closest('.cg-host') as HTMLElement | null;
    if (!host) return;
    const box = host.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    const pointer = e.type.startsWith('pointer') && 'clientX' in e;
    const raw = (pointer ? (e as RPointerEvent).clientX : r.left + r.width / 2) - box.left;
    // Keep the readout inside the host, so it never runs off a phone's edge.
    const x = Math.max(Math.min(90, box.width / 2), Math.min(box.width - Math.min(90, box.width / 2), raw));
    // Above the mark, unless a scrolling box (a dialog, the page) would cut it off there: then below it.
    let clipTop = 0;
    for (let p = host.parentElement; p; p = p.parentElement) {
      const o = getComputedStyle(p).overflowY;
      if (o === 'auto' || o === 'scroll' || o === 'hidden') {
        clipTop = p.getBoundingClientRect().top;
        break;
      }
    }
    const below = r.top - 58 < clipTop;
    setTip({ x, y: (below ? r.bottom : r.top) - box.top, value, label, color, below });
  }, []);
  const hide = useCallback(() => setTip(null), []);
  return { tip, show, hide };
}

export function Tip({ tip }: { tip: TipState }) {
  const tc = useThemedColor();
  if (!tip) return null;
  return (
    <div className={`cg-tip${tip.below ? ' below' : ''}`} style={{ left: tip.x, top: tip.y }} role="presentation">
      <b>
        {tip.color && <i className="cg-tip-key" style={{ background: tc(tip.color) }} />}
        {tip.value}
      </b>
      <span>{tip.label}</span>
    </div>
  );
}

/** An element's width in CSS pixels, kept current (SVG charts draw in pixels so the rounded ends never stretch). */
export function useWidth<T extends HTMLElement>(): [RefObject<T | null>, number] {
  const ref = useRef<T>(null);
  const [w, setW] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    setW(el.clientWidth);
    const ro = new ResizeObserver(() => setW(el.clientWidth));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, w];
}

/** Compact numbers for tiles and axes: 1,284 / 12.9K / 1.2M. */
export const compactNum = (n: number) =>
  n >= 1e6
    ? `${(n / 1e6).toFixed(n >= 1e7 ? 0 : 1).replace(/\.0$/, '')}M`
    : n >= 10000
      ? `${(n / 1000).toFixed(n >= 100000 ? 0 : 1).replace(/\.0$/, '')}K`
      : n.toLocaleString('en-US');

/** Round axis ticks: 0 and up to `count` clean steps (1, 2, 2.5 or 5 times a power of ten) covering max. */
export function niceTicks(max: number, count = 4): number[] {
  if (max <= 0) return [0, 1];
  const raw = max / count;
  const pow = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 2.5, 5, 10].map((m) => m * pow).find((s) => s >= raw) ?? 10 * pow;
  const out: number[] = [];
  for (let v = 0; v < max + step * 0.999; v += step) out.push(Math.round(v * 1000) / 1000);
  return out;
}

/** A path for a bar or column with 4px rounded data end and a square baseline. dir: 'up' (column) or 'right' (bar). */
export function barPath(x: number, y: number, w: number, h: number, dir: 'up' | 'right', r = 4): string {
  if (w <= 0 || h <= 0) return '';
  if (dir === 'up') {
    const rr = Math.min(r, w / 2, h);
    return `M${x},${y + h}V${y + rr}Q${x},${y} ${x + rr},${y}H${x + w - rr}Q${x + w},${y} ${x + w},${y + rr}V${y + h}Z`;
  }
  const rr = Math.min(r, h / 2, w);
  return `M${x},${y}H${x + w - rr}Q${x + w},${y} ${x + w},${y + rr}V${y + h - rr}Q${x + w},${y + h} ${x + w - rr},${y + h}H${x}Z`;
}

/** Roving focus for a row of marks: one tab stop, arrow keys move between marks, Home and End jump to the ends. */
export function rovingKey(e: KeyboardEvent<Element>, i: number, n: number, focus: (i: number) => void, pick?: () => void) {
  const k = e.key;
  let next = -1;
  if (k === 'ArrowRight' || k === 'ArrowDown') next = Math.min(n - 1, i + 1);
  else if (k === 'ArrowLeft' || k === 'ArrowUp') next = Math.max(0, i - 1);
  else if (k === 'Home') next = 0;
  else if (k === 'End') next = n - 1;
  else if ((k === 'Enter' || k === ' ') && pick) {
    e.preventDefault();
    pick();
    return;
  } else return;
  e.preventDefault();
  focus(next);
}
