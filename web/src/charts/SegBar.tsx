import { useRef, useState } from 'react';
import { rovingKey, Tip, useTip, useWidth } from './tip';
import { inkOn } from './palette';
import { useThemedColor } from '../theme/useTheme';

export interface Seg {
  key: string;
  label: string;
  value: number;
  color: string;
  /** Text inside a fill: white, or near-black on the light fills (yellow, mint, lavender). */
  ink?: 'light' | 'dark';
  /** The part is picked (e.g. the office list is narrowed to it). */
  on?: boolean;
}

interface Props {
  parts: Seg[];
  /** "offices", for the readout. */
  unit: (n: number) => string;
  label: string;
  onPick?: (s: Seg) => void;
  pickText?: (s: Seg) => string;
  /** 28 (tall, shares printed inside) or 8 (thin, no text). */
  height?: number;
}

const GAP = 2;

/** One whole split into parts (at most six, the tail folded into "Other"): a tall segmented bar with each part's share
 *  printed inside where it fits, and a legend of names below in block order. Hover and focus give every part's name,
 *  amount and share. */
export default function SegBar({ parts, unit, label, onPick, pickText, height = 28 }: Props) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const { tip, show, hide } = useTip();
  const tc = useThemedColor();
  const [active, setActive] = useState(0);
  const hits = useRef<(SVGGElement | null)[]>([]);
  // Deeper light-theme fills where the dataset colour is too pale for a white panel; the ink follows the fill.
  const shown = parts.filter((p) => p.value > 0).map((p) => { const c = tc(p.color); return c === p.color ? p : { ...p, color: c, ink: inkOn(c) }; });
  const total = shown.reduce((s, p) => s + p.value, 0) || 1;
  const room = Math.max(0, w - GAP * (shown.length - 1));
  let x = 0;
  const share = (v: number) => `${Math.round((v / total) * 100)}%`;
  const focus = (i: number) => {
    setActive(i);
    hits.current[i]?.focus();
  };
  return (
    <div className={`cg-host cg-seg${shown.some((p) => p.on) ? ' has-on' : ''}`} ref={ref}>
      {w > 0 && (
        <svg width={w} height={height} role="group" aria-label={label}>
          {shown.map((p, i) => {
            const pw = (p.value / total) * room;
            const px = x;
            x += pw + GAP;
            const text = share(p.value);
            const fits = height >= 20 && pw >= text.length * 7 + 10;
            const words = `${p.label}: ${unit(p.value)}, ${text}`;
            return (
              <g
                key={p.key}
                ref={(el) => {
                  hits.current[i] = el;
                }}
                className={`cg-segpart${p.on ? ' on' : ''}`}
                tabIndex={i === active ? 0 : -1}
                role={onPick ? 'button' : 'img'}
                aria-pressed={onPick ? !!p.on : undefined}
                aria-label={`${words}${onPick && pickText ? `. ${pickText(p)}` : ''}`}
                onPointerMove={(e) => show(e, unit(p.value), `${p.label} · ${text}`, p.color)}
                onPointerLeave={hide}
                onFocus={(e) => {
                  setActive(i);
                  show(e, unit(p.value), `${p.label} · ${text}`, p.color);
                }}
                onBlur={hide}
                onClick={onPick ? () => onPick(p) : undefined}
                onKeyDown={(e) => rovingKey(e, i, shown.length, focus, onPick ? () => onPick(p) : undefined)}
              >
                <rect className="cg-mark" x={px} y={0} width={Math.max(1, pw)} height={height} rx={Math.min(4, pw / 2)} style={{ fill: p.color }} />
                {fits && (
                  <text className={`cg-seg-text ${p.ink === 'dark' ? 'dark' : 'light'}`} x={px + 7} y={height / 2} dy="0.34em" aria-hidden="true">
                    {text}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      )}
      <ul className="cg-legend" aria-hidden="true">
        {shown.map((p) => (
          <li key={p.key} className={p.on ? 'on' : undefined}>
            <i style={{ background: p.color }} />
            {p.label} <span className="cg-legend-n">{p.value.toLocaleString('en-US')}</span>
          </li>
        ))}
      </ul>
      <Tip tip={tip} />
    </div>
  );
}
