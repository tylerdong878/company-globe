import { useMemo } from 'react';
import type { Careers } from './careers';
import BarList from './charts/BarList';
import Columns from './charts/Columns';
import { cityKeyOf, type Firm } from './data';
import { plural, UNIT, UNITS } from './format';

interface Props {
  rows: Firm[];
  jobs: Map<string, Careers>;
  /** The places already filtered to ('c:GB', 'k:London|GB'), marked in the bars. */
  places: string[];
  /** Add a place to the place filter. */
  onPlace: (place: string) => void;
  /** Filter to a founding-year range ("1990-1999"). */
  onFounded: (range: string) => void;
  founded: string;
}

const TOP = 8;

/** Compact numbers for stat tiles: 1,284 / 12.9K. */
const compactNum = (n: number) => (n >= 10000 ? `${(n / 1000).toFixed(n >= 100000 ? 0 : 1).replace(/\.0$/, '')}K` : n.toLocaleString('en-US'));

/** A summary of the companies the List shows: headline counts, where they are, and when they were founded. Every
 *  figure follows the List's filters, and a bar picks its place or decade as a filter. */
export default function Insights({ rows, jobs, places, onPlace, onFounded, founded }: Props) {
  const s = useMemo(() => {
    const countries = new Map<string, { name: string; n: number }>();
    const cities = new Map<string, { name: string; n: number }>();
    const decades = new Map<number, number>();
    let offices = 0;
    let hiring = 0;
    let roles = 0;
    let known = 0;
    for (const f of rows) {
      offices += f.offices.length;
      for (const cc of new Set(f.offices.map((o) => o.country_code))) {
        const name = f.offices.find((o) => o.country_code === cc)!.country;
        countries.set(cc, { name, n: (countries.get(cc)?.n ?? 0) + 1 });
      }
      for (const key of new Set(f.offices.map(cityKeyOf))) {
        const o = f.offices.find((x) => cityKeyOf(x) === key)!;
        cities.set(key, { name: o.city, n: (cities.get(key)?.n ?? 0) + 1 });
      }
      const j = jobs.get(f.id)?.jobs ?? 0;
      if (j > 0) {
        hiring += 1;
        roles += j;
      }
      if (f.founded) {
        known += 1;
        const d = Math.max(1950, Math.floor(f.founded / 10) * 10);
        decades.set(d, (decades.get(d) ?? 0) + 1);
      }
    }
    const top = (m: Map<string, { name: string; n: number }>) => [...m].sort((a, b) => b[1].n - a[1].n || a[1].name.localeCompare(b[1].name)).slice(0, TOP);
    const now = Math.floor(new Date().getFullYear() / 10) * 10;
    const first = decades.size ? Math.min(...decades.keys()) : now;
    const dec: [number, number][] = [];
    for (let d = first; d <= now; d += 10) dec.push([d, decades.get(d) ?? 0]);
    return { offices, countries: countries.size, cityCount: cities.size, hiring, roles, known, topCountries: top(countries), topCities: top(cities), dec };
  }, [rows, jobs]);

  if (!rows.length) return null;
  const n = rows.length;
  const tiles: [string, string, string?][] = [
    [UNITS.charAt(0).toUpperCase() + UNITS.slice(1), compactNum(n)],
    ['Offices', compactNum(s.offices)],
    ['Countries', compactNum(s.countries)],
    ['Cities', compactNum(s.cityCount)],
    ...(jobs.size ? ([['Hiring now', compactNum(s.hiring), `${Math.round((s.hiring / n) * 100)}% of these ${UNITS} have open roles on their job board`], ['Open roles', compactNum(s.roles), 'Summed over the job-board snapshots']] as [string, string, string][]) : []),
  ];

  const share = (k: number) => `${Math.round((k / n) * 100)}%`;

  const bars = (title: string, list: [string, { name: string; n: number }][], prefix: 'c:' | 'k:') => (
    <section className="ins-card" aria-label={title}>
      <h3>{title}</h3>
      <BarList
        label={title}
        items={list.map(([key, v]) => ({ key, label: v.name, value: v.n, on: places.includes(`${prefix}${key}`) }))}
        valueText={(d) => plural(d.value, UNIT)}
        tipLabel={(d) => `${share(d.value)} of these have an office here`}
        onPick={(d) => !d.on && onPlace(`${prefix}${d.key}`)}
        pickText={(d) => (d.on ? 'Already filtered to it' : 'Filter to it')}
      />
    </section>
  );

  return (
    <div className="ins" aria-label="Summary of these companies">
      <dl className="ins-tiles">
        {tiles.map(([label, value, title]) => (
          <div key={label} title={title}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <div className="ins-cards">
        {bars('Countries with the most of these', s.topCountries, 'c:')}
        {bars('Cities with the most of these', s.topCities, 'k:')}
        <section className="ins-card" aria-label="Founded, by decade">
          <h3>
            Founded, by decade <span className="muted">{s.known < n ? `(${plural(s.known, UNIT)} with a known year)` : ''}</span>
          </h3>
          <Columns
            label="Founded, by decade: pick a decade to filter by it"
            height={120}
            items={s.dec.map(([d, k]) => {
              const range = d === 1950 && s.dec[0][0] === 1950 ? '-1959' : `${d}-${d + 9}`;
              const name = range === '-1959' ? 'Before 1960' : `${d}s`;
              return { key: range, label: `Founded in the ${name}`.replace('in the Before', 'before'), value: k, tick: name.replace('Before ', '<'), on: founded === range };
            })}
            valueText={(d) => plural(d.value, UNIT)}
            tipLabel={(d) => `${share(d.value)} of these`}
            onPick={(d) => onFounded(d.on ? '' : d.key)}
            pickText={(d) => (d.on ? 'Click to clear the filter' : 'Filter to it')}
          />
        </section>
      </div>
    </div>
  );
}
