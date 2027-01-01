import { useEffect, useRef, useState } from 'react';
import { CAT, type Firm } from '../data';
import { fmtAum } from '../format';
import BarList, { type BarDatum } from './BarList';
import ChartCard from './ChartCard';
import { compactNum, Tip, useTip } from './tip';

interface Props {
  firms: Firm[];
  onOpen: (id: string) => void;
}

const countriesOf = (f: Firm) => new Set(f.offices.map((o) => o.country_code)).size;

/** Founding years as dots on one shared year axis (a bar would need a zero year). */
function YearDots({ firms, onOpen }: Props) {
  const { tip, show, hide } = useTip();
  const known = firms.filter((f) => f.founded);
  const ys = known.map((f) => f.founded!);
  const lo = Math.floor((Math.min(...ys) - 2) / 10) * 10;
  const hi = Math.max(Math.ceil((Math.max(...ys) + 2) / 10) * 10, lo + 10);
  const at = (y: number) => ((y - lo) / (hi - lo)) * 100;
  // Thin the year labels to what the track can hold: each needs about 40px (four digits at 10.5px plus a gap), so
  // take the smallest round step whose labels fit the measured width. They never collide, however narrow the card.
  const axis = useRef<HTMLSpanElement>(null);
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const el = axis.current;
    if (!el) return;
    const measure = () => setWidth(el.clientWidth);
    measure();
    const ro = typeof ResizeObserver === 'function' ? new ResizeObserver(measure) : null;
    ro?.observe(el);
    return () => ro?.disconnect();
  }, []);
  const perYear = (width || 240) / (hi - lo);
  const step = [10, 20, 25, 50, 100, 200, 250, 500].find((s) => s * perYear >= 40) ?? 1000;
  const ticks: number[] = [];
  for (let t = Math.ceil(lo / step) * step; t <= hi; t += step) ticks.push(t);
  if (!ticks.length) ticks.push(lo);
  const now = new Date().getFullYear();
  return (
    <div className="cg-host">
      <ol className="cg-bars cg-dots" aria-label="Founding years">
        {firms.map((f) => {
          const words = f.founded ? `founded ${f.founded}, ${now - f.founded} years ago` : 'founding year not known';
          return (
            <li key={f.id}>
              <button
                className="cg-bar-row"
                aria-label={`${f.name}: ${words}. Click to open its card`}
                onClick={() => onOpen(f.id)}
                onPointerMove={(e) => show(e, f.founded ? String(f.founded) : 'Not known', `${f.name}${f.founded ? ` · ${now - f.founded} years ago` : ''}`)}
                onPointerLeave={hide}
                onFocus={(e) => show(e, f.founded ? String(f.founded) : 'Not known', `${f.name}${f.founded ? ` · ${now - f.founded} years ago` : ''}`)}
                onBlur={hide}
              >
                <span className="cg-bar-name">
                  <span className="cg-bar-text">{f.name}</span>
                </span>
                <svg className="cg-bar-svg" height={14} aria-hidden="true">
                  <line className="cg-grid" x1="0" x2="100%" y1={7} y2={7} />
                  {f.founded && <circle className="cg-dot" cx={`${at(f.founded)}%`} cy={7} r={5} />}
                </svg>
                <span className="cg-bar-val">{f.founded ?? '—'}</span>
              </button>
            </li>
          );
        })}
      </ol>
      <div className="cg-dot-axis" aria-hidden="true">
        <span />
        <span className="cg-dot-ticks" ref={axis}>
          {ticks.map((t) => (
            <span key={t} style={{ left: `${at(t)}%` }}>
              {t}
            </span>
          ))}
        </span>
        <span />
      </div>
      <Tip tip={tip} />
    </div>
  );
}

/** Compare's charts: the shortlisted companies side by side on staff, offices, countries and founding year, each a
 *  small chart of its own (one measure, one axis), the companies named on every row. A row opens the company. */
export default function CompareCharts({ firms, onOpen }: Props) {
  if (firms.length < 2) return null;
  const bars = (val: (f: Firm) => number | null, show: (n: number) => string) =>
    firms.map((f): BarDatum => {
      const v = val(f);
      return { key: f.id, label: f.name, value: v ?? 0, display: v == null ? '—' : show(v) };
    });
  const staff = bars((f) => f.employees, compactNum);
  const offices = bars((f) => f.offices.length, String);
  const countries = bars(countriesOf, String);
  const money = firms.some((f) => (f.sector === 'quant' ? f.aum_usd_bn : f.funding_usd_bn))
    ? bars((f) => (f.sector === 'quant' ? f.aum_usd_bn : (f.funding_usd_bn ?? null)), (n) => fmtAum(n) ?? '—')
    : null;
  const mixed = new Set(firms.map((f) => f.sector === 'quant')).size > 1;
  const table = (col: string, items: BarDatum[]) => ({ cols: ['Company', col] as [string, string], rows: items.map((d) => [d.label, d.display ?? String(d.value)] as [string, string]) });
  const open = (d: BarDatum) => onOpen(d.key);
  const byId = new Map(firms.map((f) => [f.id, f]));
  const who = (d: BarDatum) => {
    const f = byId.get(d.key);
    return f ? `${CAT[f.category].short} · ${f.hq_city}` : '';
  };
  const openText = () => 'Click to open its card';
  return (
    <div className="cmp-charts" aria-label="Charts comparing these companies">
      <ChartCard title="Staff" table={table('Staff', staff)}>
        <BarList label="Staff" items={staff} valueText={(d) => (d.display === '—' ? 'Staff not known' : `${d.value.toLocaleString('en-US')} staff`)} tipLabel={who} onPick={open} pickText={openText} />
      </ChartCard>
      <ChartCard title="Offices" table={table('Offices', offices)}>
        <BarList label="Offices" items={offices} valueText={(d) => `${d.value} offices`} tipLabel={who} onPick={open} pickText={openText} />
      </ChartCard>
      <ChartCard title="Countries with an office" table={table('Countries', countries)}>
        <BarList label="Countries with an office" items={countries} valueText={(d) => `${d.value} ${d.value === 1 ? 'country' : 'countries'}`} tipLabel={who} onPick={open} pickText={openText} />
      </ChartCard>
      <ChartCard title="Founded" table={{ cols: ['Company', 'Founded'], rows: firms.map((f) => [f.name, f.founded ? String(f.founded) : '—']) }}>
        {firms.some((f) => f.founded) ? <YearDots firms={firms} onOpen={onOpen} /> : <p className="cg-sub">No founding years known.</p>}
      </ChartCard>
      {money && !mixed && (
        <ChartCard title={firms[0].sector === 'quant' ? 'AUM' : 'Funding raised'} table={table(firms[0].sector === 'quant' ? 'AUM' : 'Raised', money)}>
          <BarList label={firms[0].sector === 'quant' ? 'AUM' : 'Funding raised'} items={money} valueText={(d) => d.display ?? ''} tipLabel={who} onPick={open} pickText={openText} />
        </ChartCard>
      )}
    </div>
  );
}
