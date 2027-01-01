import type { FocusEvent, PointerEvent as RPointerEvent, ReactNode } from 'react';
import { Tip, useTip } from './tip';
import { useThemedColor } from '../theme/useTheme';

export interface BarDatum {
  key: string;
  label: string;
  value: number;
  /** The figure printed at the row's end (default: the value with thousands separators). */
  display?: string;
  /** The mark's colour: an entity colour (dataset, category); default the one-hue blue for magnitude. */
  color?: string;
  /** Already the filter in force: marked with a check, and a second click clears it. */
  on?: boolean;
  /** Something before the name, such as a logo. */
  lead?: ReactNode;
}

interface Props {
  items: BarDatum[];
  /** The readout's strong line ("12 companies"). */
  valueText: (d: BarDatum) => string;
  /** The readout's second line ("United Kingdom · 9% of these"). */
  tipLabel: (d: BarDatum) => string;
  /** What a click does; rows are plain (not buttons) without it. */
  onPick?: (d: BarDatum) => void;
  /** The click's words for screen readers ("Filter to it"). */
  pickText?: (d: BarDatum) => string;
  /** The longest bar's value (default: the largest value). */
  max?: number;
  /** A label for the whole list. */
  label: string;
  /** Bar thickness in px (at most 24). */
  thick?: number;
}

/** Ranked horizontal bars: name, bar and figure on one row, bars on one baseline. Each row is a button when it does
 *  something, so the chart is keyboard-reachable; hover or focus shows the readout. */
export default function BarList({ items, valueText, tipLabel, onPick, pickText, max, label, thick = 10 }: Props) {
  const { tip, show, hide } = useTip();
  const tc = useThemedColor();
  const top = max ?? Math.max(1, ...items.map((d) => d.value));
  const h = Math.min(24, thick);
  // Emphasis: once a bar is the filter in force, the others step back to the de-emphasis gray.
  const anyOn = items.some((d) => d.on);
  const fill = (d: BarDatum) => (anyOn && !d.on ? 'var(--cg-dim)' : (d.color ? tc(d.color) : 'var(--cg-series)'));
  return (
    <div className="cg-host">
      <ol className="cg-bars" aria-label={label}>
        {items.map((d) => {
          const pct = top > 0 ? Math.max(d.value > 0 ? 0.8 : 0, (d.value / top) * 100) : 0;
          const words = `${d.label}: ${valueText(d)}. ${tipLabel(d)}`;
          const body = (
            <>
              <span className="cg-bar-name">
                {d.lead}
                <span className="cg-bar-text">{d.label}</span>
              </span>
              <svg className="cg-bar-svg" height={h} aria-hidden="true">
                {/* 4px rounded data end, square at the baseline: a rounded bar with its left half squared off. */}
                <rect className="cg-mark" width={`${pct}%`} height={h} rx={Math.min(4, h / 2)} style={{ fill: fill(d) }} />
                <rect className="cg-mark" width={`${pct / 2}%`} height={h} style={{ fill: fill(d) }} />
              </svg>
              <span className="cg-bar-val">{d.display ?? d.value.toLocaleString('en-US')}</span>
            </>
          );
          const hover = {
            onPointerMove: (e: RPointerEvent<HTMLElement>) => show(e, valueText(d), `${d.label} · ${tipLabel(d)}`, d.color),
            onPointerLeave: hide,
            onFocus: (e: FocusEvent<HTMLElement>) => show(e, valueText(d), `${d.label} · ${tipLabel(d)}`, d.color),
            onBlur: hide,
          };
          return (
            <li key={d.key}>
              {onPick ? (
                <button
                  className={`cg-bar-row${d.on ? ' on' : ''}`}
                  aria-pressed={d.on ? true : undefined}
                  aria-label={`${words}${pickText ? ` ${pickText(d)}` : ''}`}
                  onClick={() => onPick(d)}
                  {...hover}
                >
                  {body}
                </button>
              ) : (
                <div className="cg-bar-row" tabIndex={0} aria-label={words} {...hover}>
                  {body}
                </div>
              )}
            </li>
          );
        })}
      </ol>
      <Tip tip={tip} />
    </div>
  );
}
