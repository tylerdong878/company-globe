import type { Firm } from '../data';
import { plural } from '../format';
import { REGIONS, regionOf } from '../regions';
import { inkOn, OTHER, PARTS } from './palette';
import SegBar, { type Seg } from './SegBar';

interface Props {
  firm: Firm;
  /** The country the office list is narrowed to, if any. */
  country?: string | null;
  /** Narrow the office list to a country (clicking a country's block; again to clear). */
  onCountry?: (country: string | null) => void;
}

const SHORT: Record<string, string> = { na: 'North America', la: 'Latin America', eu: 'Europe', mea: 'Middle East & Africa', apac: 'Asia-Pacific', other: 'Other' };

/** The firm card's footprint chart: its offices by world region, or by country when they are all in one region. */
export default function OfficeMix({ firm, country, onCountry }: Props) {
  const regions = new Map<string, number>();
  const countries = new Map<string, number>();
  for (const o of firm.offices) {
    const r = regionOf(o.country_code);
    regions.set(r, (regions.get(r) ?? 0) + 1);
    countries.set(o.country, (countries.get(o.country) ?? 0) + 1);
  }
  let parts: Seg[];
  let by: 'region' | 'country';
  if (regions.size > 1) {
    by = 'region';
    // The regions in their fixed order, each keeping its own colour from firm to firm.
    parts = [...REGIONS.map((r) => r.key), 'other']
      .map((k, i) => ({ key: k, label: SHORT[k], value: regions.get(k) ?? 0, color: k === 'other' ? OTHER : PARTS[i] }))
      .filter((p) => p.value > 0);
  } else if (countries.size > 1) {
    by = 'country';
    const ranked = [...countries].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
    // Five countries at most, the rest folded into "Other".
    const head = ranked.length > 5 ? ranked.slice(0, 4) : ranked;
    const tail = ranked.slice(head.length).reduce((s, [, n]) => s + n, 0);
    parts = head.map(([c, n], i) => ({ key: c, label: c, value: n, color: PARTS[i], on: country === c }));
    if (tail) parts.push({ key: '__other', label: `Other (${ranked.length - head.length} countries)`, value: tail, color: OTHER });
  } else return null;
  for (const p of parts) p.ink = inkOn(p.color);
  const n = firm.offices.length;
  return (
    <div className="office-mix">
      <p className="office-mix-title">
        Offices by {by} <span className="muted">· {plural(n, 'office')}</span>
      </p>
      <SegBar
        parts={parts}
        unit={(v) => plural(v, 'office')}
        label={`${firm.name}'s ${plural(n, 'office')} by ${by}: ${parts.map((p) => `${p.label} ${p.value}`).join(', ')}`}
        onPick={by === 'country' && onCountry ? (p) => p.key !== '__other' && onCountry(country === p.key ? null : p.key) : undefined}
        pickText={(p) => (p.key === '__other' ? '' : country === p.key ? 'Click to show every office' : 'Click to list only these offices')}
      />
    </div>
  );
}
