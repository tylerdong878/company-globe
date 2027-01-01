import { useRef, useState } from 'react';
import { barPath, compactNum, niceTicks, rovingKey, Tip, useTip, useWidth } from './tip';

export interface ColDatum {
  key: string;
  /** The full name, for the readout and screen readers ("1,000–2,499 staff", "Founded in 1998"). */
  label: string;
  value: number;
  /** The x-axis label under this column, or null for none (labels are thinned where columns are narrow). */
  tick: string | null;
  on?: boolean;
  /** A gap before this column (a bucket set apart, such as "before 1950"). */
  gapBefore?: boolean;
}

interface Props {
  items: ColDatum[];
  valueText: (d: ColDatum) => string;
  tipLabel: (d: ColDatum) => string;
  onPick?: (d: ColDatum) => void;
  pickText?: (d: ColDatum) => string;
  label: string;
  /** Plot height in px, not counting the x-axis band (the svg includes both). */
  height?: number;
}

const PAD_L = 34;
const PAD_R = 6;
const PAD_T = 8;
const AXIS_H = 20;

/** A column chart in hand-written SVG: one baseline, hairline gridlines, round y ticks, columns at most 24px wide with a
 *  4px rounded top. Each column's hit area is its whole band (taller and wider than the mark). One tab stop; arrow
 *  keys move between columns, Enter picks one. */
export default function Columns({ items, valueText, tipLabel, onPick, pickText, label, height = 150 }: Props) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const { tip, show, hide } = useTip();
  const [active, setActive] = useState(0);
  const [hot, setHot] = useState<number | null>(null);
  const hits = useRef<(SVGRectElement | null)[]>([]);
  const max = Math.max(1, ...items.map((d) => d.value));
  const ticks = niceTicks(max, height < 120 ? 3 : 4);
  const top = ticks[ticks.length - 1];
  const gaps = items.filter((d) => d.gapBefore).length;
  const plotW = Math.max(0, w - PAD_L - PAD_R);
  const gapW = 10;
  const band = items.length ? (plotW - gaps * gapW) / items.length : 0;
  const colW = Math.max(1, Math.min(24, band - 2));
  const y = (v: number) => PAD_T + height - (v / top) * height;
  const xs: number[] = [];
  let at = PAD_L;
  for (const d of items) {
    if (d.gapBefore) at += gapW;
    xs.push(at);
    at += band;
  }
  // Thin the tick labels to what fits: a label shows when it clears the last one shown (about 6px a character).
  const tickOn = new Set<number>();
  let lastEnd = -Infinity;
  items.forEach((d, i) => {
    if (d.tick == null) return;
    const half = (d.tick.length * 6 + 8) / 2;
    const cx = xs[i] + band / 2;
    if (cx - half >= lastEnd) {
      tickOn.add(i);
      lastEnd = cx + half;
    }
  });
  const focus = (i: number) => {
    setActive(i);
    hits.current[i]?.focus();
  };
  return (
    <div className={`cg-host cg-cols${items.some((d) => d.on) ? ' has-on' : ''}`} ref={ref}>
      {w > 0 && (
        <svg width={w} height={PAD_T + height + AXIS_H} role="group" aria-label={label}>
          {ticks.map((t) => (
            <g key={t} aria-hidden="true">
              <line className={t === 0 ? 'cg-base' : 'cg-grid'} x1={PAD_L} x2={w - PAD_R} y1={y(t)} y2={y(t)} />
              <text className="cg-tick" x={PAD_L - 6} y={y(t)} dy="0.32em" textAnchor="end">
                {compactNum(t)}
              </text>
            </g>
          ))}
          {items.map((d, i) => {
            const x = xs[i];
            const cx = x + band / 2;
            const hgt = d.value > 0 ? Math.max(1.5, ((d.value / top) * height)) : 0;
            const tickShown = tickOn.has(i);
            return (
              <g key={d.key} className={`cg-col${d.on ? ' on' : ''}${hot === i ? ' hot' : ''}`}>
                <path className="cg-mark" d={barPath(cx - colW / 2, y(0) - hgt, colW, hgt, 'up')} />
                {tickShown && (
                  <text className="cg-tick" x={cx} y={PAD_T + height + 14} textAnchor="middle" aria-hidden="true">
                    {d.tick}
                  </text>
                )}
                <rect
                  ref={(el) => {
                    hits.current[i] = el;
                  }}
                  className="cg-hit"
                  x={x}
                  y={PAD_T}
                  width={Math.max(1, band)}
                  height={height + AXIS_H}
                  tabIndex={i === active ? 0 : -1}
                  role={onPick ? 'button' : 'img'}
                  aria-pressed={onPick && d.on ? true : undefined}
                  aria-label={`${d.label}: ${valueText(d)}. ${tipLabel(d)}${onPick && pickText ? ` ${pickText(d)}` : ''}`}
                  onPointerMove={(e) => {
                    setHot(i);
                    show(e, valueText(d), `${d.label} · ${tipLabel(d)}`);
                  }}
                  onPointerLeave={() => {
                    setHot(null);
                    hide();
                  }}
                  onFocus={(e) => {
                    setActive(i);
                    setHot(i);
                    show(e, valueText(d), `${d.label} · ${tipLabel(d)}`);
                  }}
                  onBlur={() => {
                    setHot(null);
                    hide();
                  }}
                  onClick={onPick ? () => onPick(d) : undefined}
                  onKeyDown={(e) => rovingKey(e, i, items.length, focus, onPick ? () => onPick(d) : undefined)}
                />
              </g>
            );
          })}
        </svg>
      )}
      <Tip tip={tip} />
    </div>
  );
}
