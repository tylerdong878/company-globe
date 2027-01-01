import { useCallback, useMemo, useState } from 'react';
import type { Careers } from './careers';
import CatChips from './CatChips';
import FilterPresets from './filters/Presets';
import BarList, { type BarDatum } from './charts/BarList';
import ChartCard from './charts/ChartCard';
import Columns, { type ColDatum } from './charts/Columns';
import { inkOn, OTHER, PARTS } from './charts/palette';
import SegBar from './charts/SegBar';
import { REGIONS, regionOf } from './regions';
import { compactNum } from './charts/tip';
import './charts/stats.css';
import { CAT, CATEGORIES, catsOf, cityKeyOf, hqOf, type CategoryKey, type Firm } from './data';
import { facetChips, facetCount, FacetSelects, facetsOk, FilterChips, PlacePicker, type FacetIndex, type Facets } from './Facets';
import { fmtAum, plural, UNIT, UNITS } from './format';
import { SECTOR_COLOR, SECTOR_LABEL, VERTICAL, type Sector } from './vertical';

interface Props {
  /** Every firm in the view, and those passing the shared filters (categories, tier, place, size, founded…). */
  firms: Firm[];
  rows: Firm[];
  /** The tier and other shared filters, without the categories (for the category chips' counts). */
  tierOk: (f: Firm) => boolean;
  facetOk: (f: Firm) => boolean;
  cats: Set<CategoryKey>;
  onToggleCat: (k: CategoryKey) => void;
  onClearCats: () => void;
  onSetCats: (keys: Set<CategoryKey>) => void;
  facets: Facets;
  onFacets: (patch: Partial<Facets>) => void;
  facetIx: FacetIndex;
  /** The tier filter in force ('' none), and a way to clear it. */
  tier: string;
  onTier: (t: string) => void;
  jobs: Map<string, Careers>;
  onSelect: (id: string) => void;
  /** Open the List with these filters. */
  onList: () => void;
  rightInset: number;
}

const TOP = 10;
const FIRST_YEAR = 1950;
/** Headcount bins, roughly 1-2.5-5 per decade (log bins with round edges). */
const STAFF_EDGES = [0, 10, 25, 50, 100, 250, 500, 1000, 2500, 5000, 10000, 25000, 50000, 100000];
const sectorsOf = (f: Firm): Sector[] => (f.members ? [...new Set(f.members.map((m) => m.sector))] : [f.sector]);
const pct = (k: number, n: number) => `${n ? Math.round((k / n) * 100) : 0}%`;
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

type Counted = Map<string, { name: string; n: number; extra: number }>;
const bump = (m: Counted, key: string, name: string, extra = 0) => {
  const v = m.get(key);
  if (v) {
    v.n += 1;
    v.extra += extra;
  } else m.set(key, { name, n: 1, extra });
};
const ranked = (m: Counted) => [...m].sort((a, b) => b[1].n - a[1].n || a[1].name.localeCompare(b[1].name));

function compute(rows: Firm[], jobs: Map<string, Careers>) {
  const sectors = new Map<Sector, number>();
  const cats = new Map<CategoryKey, number>();
  const hq: Counted = new Map();
  const countries: Counted = new Map();
  const cities: Counted = new Map();
  const years = new Map<number, number>();
  const regions = new Map<string, { offices: number; firms: number }>();
  const staff = new Array(STAFF_EDGES.length).fill(0) as number[];
  let offices = 0;
  let known = 0;
  let staffKnown = 0;
  let hiring = 0;
  let roles = 0;
  let early = 0;
  for (const f of rows) {
    offices += f.offices.length;
    for (const o of f.offices) {
      const r = regionOf(o.country_code);
      const v = regions.get(r) ?? { offices: 0, firms: 0 };
      v.offices += 1;
      regions.set(r, v);
    }
    for (const r of new Set(f.offices.map((o) => regionOf(o.country_code)))) regions.get(r)!.firms += 1;
    for (const s of sectorsOf(f)) sectors.set(s, (sectors.get(s) ?? 0) + 1);
    for (const k of new Set(catsOf(f))) cats.set(k, (cats.get(k) ?? 0) + 1);
    const h = hqOf(f);
    if (h) bump(hq, h.country_code, f.hq_country || h.country);
    for (const cc of new Set(f.offices.map((o) => o.country_code))) {
      const here = f.offices.filter((o) => o.country_code === cc);
      bump(countries, cc, here[0].country, here.length);
    }
    for (const key of new Set(f.offices.map(cityKeyOf))) {
      const here = f.offices.filter((o) => cityKeyOf(o) === key);
      bump(cities, key, `${here[0].city}, ${here[0].country_code}`, here.length);
    }
    if (f.founded) {
      known += 1;
      const y = Math.max(FIRST_YEAR - 1, f.founded);
      years.set(y, (years.get(y) ?? 0) + 1);
    }
    if (f.employees != null) {
      staffKnown += 1;
      let b = 0;
      while (b + 1 < STAFF_EDGES.length && f.employees >= STAFF_EDGES[b + 1]) b += 1;
      staff[b] += 1;
    }
    const c = jobs.get(f.id);
    if (c?.jobs) {
      hiring += 1;
      roles += c.jobs;
      early += c.early ?? 0;
    }
  }
  const cityKeys = new Set<string>();
  const ccs = new Set<string>();
  for (const f of rows)
    for (const o of f.offices) {
      cityKeys.add(cityKeyOf(o));
      ccs.add(o.country_code);
    }
  const byStaff = rows.filter((f) => f.employees != null).sort((a, b) => b.employees! - a.employees!).slice(0, TOP);
  const byFunding = rows.filter((f) => f.sector !== 'quant' && (f.funding_usd_bn ?? 0) > 0).sort((a, b) => b.funding_usd_bn! - a.funding_usd_bn!).slice(0, TOP);
  const byAum = rows.filter((f) => f.sector === 'quant' && (f.aum_usd_bn ?? 0) > 0).sort((a, b) => b.aum_usd_bn! - a.aum_usd_bn!).slice(0, TOP);
  const byRoles = rows.filter((f) => (jobs.get(f.id)?.jobs ?? 0) > 0).sort((a, b) => jobs.get(b.id)!.jobs! - jobs.get(a.id)!.jobs!).slice(0, TOP);
  return { regions, sectors, cats, hq: ranked(hq), countries: ranked(countries), cities: ranked(cities), years, staff, offices, known, staffKnown, hiring, roles, early, cityCount: cityKeys.size, countryCount: ccs.size, byStaff, byFunding, byAum, byRoles };
}

const tierText = (t: string) => (t === 'ranked' ? 'Ranked firms only' : t === 'unranked' ? 'Not ranked' : t.includes(':') ? t.replace(':', ' tier ') : `Any ${t} tier`);

/** Charts of the companies the shared filters select (the same as the List's, without its search box): how many, which
 *  datasets and categories, where, when founded, how big, the biggest, and who is hiring. A bar picks its category,
 *  place, year or size band as a filter (a second click clears it); a firm's bar opens its card. */
export default function Stats({ firms, rows, tierOk, facetOk, cats, onToggleCat, onClearCats, onSetCats, facets, onFacets, facetIx, tier, onTier, jobs, onSelect, onList, rightInset }: Props) {
  const [showFilters, setShowFilters] = useState(false);
  const [allCats, setAllCats] = useState(false);
  const s = useMemo(() => compute(rows, jobs), [rows, jobs]);
  // A chart that is itself a filter (categories, places, headcount, founded) counts within every other filter but its
  // own, so picking a bar marks it rather than leaving it alone in its chart, and another can be picked straight away.
  const catOk = useCallback((f: Firm) => cats.size === 0 || catsOf(f).some((k) => cats.has(k)), [cats]);
  const without = useCallback(
    (patch: Partial<Facets>) => firms.filter((f) => catOk(f) && tierOk(f) && facetsOk(f, { ...facets, ...patch }, jobs)),
    [firms, catOk, tierOk, facets, jobs],
  );
  const noCat = useMemo(() => (cats.size ? firms.filter((f) => tierOk(f) && facetOk(f)) : rows), [cats.size, firms, tierOk, facetOk, rows]);
  const noPlace = useMemo(() => (facets.places.length ? without({ places: [], mode: 'office' }) : rows), [facets.places.length, without, rows]);
  const noStaff = useMemo(() => (facets.staff ? without({ staff: '' }) : rows), [facets.staff, without, rows]);
  const noYear = useMemo(() => (facets.founded ? without({ founded: '' }) : rows), [facets.founded, without, rows]);
  const sCat = useMemo(() => (noCat === rows ? s : compute(noCat, jobs)), [noCat, rows, s, jobs]);
  const sPlace = useMemo(() => (noPlace === rows ? s : compute(noPlace, jobs)), [noPlace, rows, s, jobs]);
  const sStaff = useMemo(() => (noStaff === rows ? s : compute(noStaff, jobs)), [noStaff, rows, s, jobs]);
  const sYear = useMemo(() => (noYear === rows ? s : compute(noYear, jobs)), [noYear, rows, s, jobs]);
  // The category chips count within the other filters, as on the List.
  const catCounts = sCat.cats;
  const n = rows.length;
  const multi = VERTICAL.parts.length > 1;
  const allOn = cats.size === 0;

  // ---------- filters ----------
  const chips = [
    ...facetChips(facets, facetIx).map((c) => ({ key: c.key, label: c.label, onClear: () => onFacets(c.clear) })),
    ...(tier ? [{ key: 'tier', label: tierText(tier), onClear: () => onTier('') }] : []),
  ];
  const filtered = chips.length > 0 || !allOn;
  const clearAll = () => {
    onFacets({ mode: 'office', places: [], staff: '', founded: '', money: '', own: '', careers: '', early: false });
    onTier('');
    onClearCats();
  };
  const sameSet = (keys: CategoryKey[]) => cats.size === keys.length && keys.every((k) => cats.has(k));
  const pickPlace = (mode: Facets['mode'], place: string) => {
    const on = facets.mode === mode && facets.places.includes(place);
    const rest = facets.places.filter((p) => p !== place);
    onFacets(on ? { places: rest, mode: rest.length ? facets.mode : 'office' } : { mode, places: [place] });
  };
  const placeOn = (mode: Facets['mode'], place: string) => facets.mode === mode && facets.places.includes(place);
  /** A chart's note when its own filter is set: it still shows every bar, with the pick marked. */
  const own = (set: boolean) => (set ? ' Its own filter is left out here, so the pick is marked (✓) and you can switch.' : '');
  const toggleRange = (k: 'staff' | 'founded', r: string) => onFacets({ [k]: facets[k] === r ? '' : r });

  // ---------- chart data ----------
  const ofThese = (k: number, base = n) => `${pct(k, base)} of these ${UNITS}`;
  const unitText = (d: { value: number }) => plural(d.value, UNIT);
  const filterText = (d: BarDatum) => (d.on ? 'Click to clear this filter' : 'Click to filter to it');

  const sectorBars: BarDatum[] = VERTICAL.parts
    .map((v) => ({ key: v.key, label: v.label, value: sCat.sectors.get(v.key as Sector) ?? 0, color: SECTOR_COLOR[v.key as Sector], on: !allOn && sameSet(v.categories.map((c) => c.key)) }))
    .filter((d) => d.value > 0)
    .sort((a, b) => b.value - a.value);
  const catBarsAll: BarDatum[] = CATEGORIES.map((c) => ({
    key: c.key,
    label: multi ? `${c.short} · ${SECTOR_LABEL[c.sector]}` : c.label,
    value: sCat.cats.get(c.key) ?? 0,
    color: c.color,
    on: !allOn && cats.has(c.key),
  }))
    .filter((d) => d.value > 0)
    .sort((a, b) => b.value - a.value);
  const catBars = allCats ? catBarsAll : catBarsAll.slice(0, 12);
  const placeBars = (list: [string, { name: string; n: number; extra: number }][], prefix: 'c:' | 'k:', mode: Facets['mode']) =>
    list.slice(0, TOP).map(([key, v]) => ({ key, label: v.name, value: v.n, on: placeOn(mode, `${prefix}${key}`), extra: v.extra }));
  const hqBars = placeBars(sPlace.hq, 'c:', 'hq');
  const countryBars = placeBars(sPlace.countries, 'c:', 'office');
  const cityBars = placeBars(sPlace.cities, 'k:', 'office');
  const extraOf = new Map([...sPlace.countries.map(([k, v]) => [`c:${k}`, v.extra] as const), ...sPlace.cities.map(([k, v]) => [`k:${k}`, v.extra] as const)]);

  // Regions in their fixed order, each with its own colour (the validated palette slots; "Other" in the gray).
  const regionParts = [...REGIONS.map((r) => ({ key: r.key, label: r.label })), { key: 'other', label: 'Other' }]
    .map((r, i) => ({ ...r, value: sPlace.regions.get(r.key)?.offices ?? 0, color: r.key === 'other' ? OTHER : PARTS[i], on: placeOn('office', `r:${r.key}`) }))
    .filter((p) => p.value > 0)
    .map((p) => ({ ...p, ink: inkOn(p.color) }));
  const now = new Date().getFullYear();
  const yearCols: ColDatum[] = [];
  const early = sYear.years.get(FIRST_YEAR - 1) ?? 0;
  if (early) yearCols.push({ key: 'early', label: `Founded before ${FIRST_YEAR}`, value: early, tick: `<${FIRST_YEAR}`, on: facets.founded === `-${FIRST_YEAR - 1}` });
  const lastYear = Math.max(now, ...sYear.years.keys());
  for (let y = FIRST_YEAR; y <= lastYear; y++)
    yearCols.push({ key: String(y), label: `Founded in ${y}`, value: sYear.years.get(y) ?? 0, tick: y % 10 === 0 ? String(y) : null, on: facets.founded === `${y}-${y}`, gapBefore: y === FIRST_YEAR && !!early });
  const yearRange = (d: ColDatum) => (d.key === 'early' ? `-${FIRST_YEAR - 1}` : `${d.key}-${d.key}`);
  const peak = yearCols.reduce((b, d) => (d.key !== 'early' && d.value > b.value ? d : b), { key: '', value: 0 } as { key: string; value: number });

  const staffCols: ColDatum[] = STAFF_EDGES.map((lo, i) => {
    const hi = STAFF_EDGES[i + 1];
    const range = hi ? `${lo}-${hi - 1}` : `${lo}-`;
    const words = hi ? `${lo.toLocaleString('en-US')}–${(hi - 1).toLocaleString('en-US')} staff` : `${lo.toLocaleString('en-US')}+ staff`;
    return { key: range, label: i === 0 ? 'Under 10 staff' : words, value: sStaff.staff[i], tick: i === 0 ? '<10' : (lo >= 1000 ? `${lo / 1000}K` : String(lo)) + (hi ? '' : '+'), on: facets.staff === range };
  });

  const firmBar = (f: Firm, value: number, display: string): BarDatum => ({ key: f.id, label: f.name, value, display });
  const staffBars = s.byStaff.map((f) => firmBar(f, f.employees!, compactNum(f.employees!)));
  const fundBars = s.byFunding.map((f) => firmBar(f, f.funding_usd_bn!, fmtAum(f.funding_usd_bn!)!));
  const aumBars = s.byAum.map((f) => firmBar(f, f.aum_usd_bn!, `${fmtAum(f.aum_usd_bn!)}${f.aum_basis === 'regulatory' ? '*' : ''}`));
  const roleBars = s.byRoles.map((f) => firmBar(f, jobs.get(f.id)!.jobs!, jobs.get(f.id)!.jobs!.toLocaleString('en-US')));
  const byId = new Map(rows.map((f) => [f.id, f]));
  const firmTip = (d: BarDatum) => {
    const f = byId.get(d.key);
    return f ? `${CAT[f.category].short} · ${f.hq_city}` : '';
  };
  const openText = () => 'Click to open its card';
  const table = (cols: [string, string], items: { label: string; display?: string; value: number }[]) => ({
    cols,
    rows: items.map((d) => [d.label, d.display ?? d.value.toLocaleString('en-US')] as [string, string]),
  });

  const tiles: { label: string; value: string; note?: string }[] = [
    { label: cap(UNITS), value: n.toLocaleString('en-US'), note: filtered ? `of ${firms.length.toLocaleString('en-US')} in ${VERTICAL.key === 'all' ? 'all datasets' : 'this dataset'}` : VERTICAL.label },
    { label: 'Offices', value: compactNum(s.offices), note: n ? `${(s.offices / n).toFixed(1)} per ${UNIT}` : undefined },
    { label: 'Cities', value: compactNum(s.cityCount) },
    { label: 'Countries', value: compactNum(s.countryCount) },
    ...(jobs.size
      ? [
          { label: 'Hiring now', value: compactNum(s.hiring), note: `${pct(s.hiring, n)} have open roles` },
          { label: 'Open roles', value: compactNum(s.roles), note: s.early ? `${compactNum(s.early)} early-career` : 'job-board snapshots' },
        ]
      : []),
  ];

  return (
    <section className="page stats" style={{ paddingRight: rightInset }} aria-label={`Stats: charts of these ${UNITS}`}>
      <div className="stats-scroll">
        <div className="stats-tools">
          <div className="stats-row">
            <CatChips cats={cats} counts={catCounts} where={filtered ? 'matching' : 'in the dataset'} onToggle={onToggleCat} onClear={onClearCats} onSet={onSetCats} compact />
          </div>
          <div className="stats-row stats-actions">
            <button className={`btn${showFilters ? ' on' : ''}`} onClick={() => setShowFilters((v) => !v)} aria-expanded={showFilters} aria-controls="stats-filters">
              Filters
              {facetCount(facets) + Number(!!tier) > 0 && <span className="count">{facetCount(facets) + Number(!!tier)}</span>}
            </button>
            <button className="btn" onClick={onList} title="The List, with these filters">
              Show these in the List
            </button>
            {filtered && (
              <button className="link" onClick={clearAll} title="Clear every filter and the category chips">
                Clear all
              </button>
            )}
            <span className="muted stats-hint">Click a bar to filter by it; click it again to clear.</span>
          </div>
          {showFilters && (
            <div className="stats-row stats-filters" id="stats-filters" role="group" aria-label="Filters">
              <PlacePicker x={facets} ix={facetIx} onChange={onFacets} />
              <FacetSelects x={facets} ix={facetIx} onChange={onFacets} hasJobs={jobs.size > 0} />
              <FilterPresets cats={cats} onSetCats={onSetCats} onClearCats={onClearCats} facets={facets} onFacets={onFacets} tier={tier} onTier={onTier} result={rows.length} total={firms.length} />
            </div>
          )}
          {chips.length > 0 && (
            <div className="stats-row">
              <FilterChips chips={chips} />
            </div>
          )}
        </div>

        <dl className="stats-hero" aria-label="Headline figures">
          {tiles.map((t, i) => (
            <div key={t.label} className={i === 0 ? 'hero' : undefined}>
              <dt>{t.label}</dt>
              <dd>{t.value}</dd>
              {t.note && <dd className="stats-note">{t.note}</dd>}
            </div>
          ))}
        </dl>

        {!n ? (
          <div className="empty-note">
            <p>No {UNITS} match these filters.{chips.length > 0 && ' Remove one to widen the charts:'}</p>
            <FilterChips chips={chips} />
            <button className="btn" onClick={clearAll}>
              Clear all filters
            </button>
          </div>
        ) : (
          <div className="stats-grid">
            {sPlace.regions.size > 1 && (
              <ChartCard
                wide
                title="Offices by world region"
                sub={`${plural(sPlace.offices, 'office')} in all. Click a region to show only ${UNITS} with an office there.${own(facets.places.length > 0)}`}
                table={{
                  cols: ['Region', 'Offices'],
                  rows: regionParts.map((p) => [`${p.label} (${plural(sPlace.regions.get(p.key)!.firms, UNIT)})`, p.value.toLocaleString('en-US')]),
                }}
              >
                <SegBar
                  parts={regionParts}
                  unit={(v) => plural(v, 'office')}
                  label={`Offices by world region: ${regionParts.map((p) => `${p.label} ${p.value}`).join(', ')}`}
                  onPick={(p) => pickPlace('office', `r:${p.key}`)}
                  pickText={(p) => `${plural(sPlace.regions.get(p.key)!.firms, UNIT)} have an office here. ${p.on ? 'Click to clear this filter' : 'Click to filter to it'}`}
                />
              </ChartCard>
            )}
            {multi && sectorBars.length > 1 && (
              <ChartCard title="By dataset" sub={`A company in two datasets counts in each.${own(!allOn)}`} table={table(['Dataset', cap(UNITS)], sectorBars)}>
                <BarList
                  label="Companies by dataset"
                  items={sectorBars}
                  valueText={unitText}
                  tipLabel={(d) => ofThese(d.value, noCat.length)}
                  onPick={(d) => {
                    const v = VERTICAL.parts.find((p) => p.key === d.key)!;
                    if (d.on) onClearCats();
                    else onSetCats(new Set(v.categories.map((c) => c.key)));
                  }}
                  pickText={filterText}
                  thick={12}
                />
              </ChartCard>
            )}
            {catBarsAll.length > 1 && (
              <ChartCard
                title="By category"
                sub={`${multi ? `Coloured by dataset${catBarsAll.length > catBars.length ? `; the ${catBars.length} biggest of ${catBarsAll.length}` : ''}.` : ''}${own(!allOn)}` || undefined}
                table={table(['Category', cap(UNITS)], catBarsAll)}
              >
                <BarList
                  label="Companies by category"
                  items={catBars}
                  valueText={unitText}
                  tipLabel={(d) => ofThese(d.value, noCat.length)}
                  onPick={(d) => (cats.size === 1 && cats.has(d.key) ? onClearCats() : onSetCats(new Set([d.key])))}
                  pickText={filterText}
                  thick={12}
                />
                {catBarsAll.length > 12 && (
                  <button className="link stats-more" onClick={() => setAllCats((v) => !v)} aria-expanded={allCats}>
                    {allCats ? 'Show the biggest 12' : `Show all ${catBarsAll.length} categories`}
                  </button>
                )}
              </ChartCard>
            )}
            <ChartCard title="Headquarters, by country" sub={`Where these ${UNITS} are based.${own(facets.places.length > 0)}`} table={table(['Country', cap(UNITS)], sPlace.hq.map(([, v]) => ({ label: v.name, value: v.n })))}>
              <BarList
                label="Headquarters by country"
                items={hqBars}
                valueText={unitText}
                tipLabel={(d) => `headquartered here · ${ofThese(d.value, noPlace.length)}`}
                onPick={(d) => pickPlace('hq', `c:${d.key}`)}
                pickText={filterText}
              />
            </ChartCard>
            <ChartCard title="Office cities" sub={`${cap(UNITS)} with an office in each city.${own(facets.places.length > 0)}`} table={table(['City', cap(UNITS)], sPlace.cities.slice(0, 100).map(([, v]) => ({ label: v.name, value: v.n })))}>
              <BarList
                label="Office cities"
                items={cityBars}
                valueText={unitText}
                tipLabel={(d) => `${plural(extraOf.get(`k:${d.key}`) ?? d.value, 'office')} here · ${ofThese(d.value, noPlace.length)}`}
                onPick={(d) => pickPlace('office', `k:${d.key}`)}
                pickText={filterText}
              />
            </ChartCard>
            <ChartCard title="Office countries" sub={`${cap(UNITS)} with an office in each country.${own(facets.places.length > 0)}`} table={table(['Country', cap(UNITS)], sPlace.countries.map(([, v]) => ({ label: v.name, value: v.n })))}>
              <BarList
                label="Office countries"
                items={countryBars}
                valueText={unitText}
                tipLabel={(d) => `${plural(extraOf.get(`c:${d.key}`) ?? d.value, 'office')} here · ${ofThese(d.value, noPlace.length)}`}
                onPick={(d) => pickPlace('office', `c:${d.key}`)}
                pickText={filterText}
              />
            </ChartCard>
            <ChartCard
              title="Headcount"
              sub={`${plural(sStaff.staffKnown, UNIT)} with a known headcount, in bins that grow about 2.5 times each step.${own(!!facets.staff)}`}
              table={table(['Staff', cap(UNITS)], staffCols.map((d) => ({ label: d.label, value: d.value })))}
            >
              <Columns label="Companies by headcount" items={staffCols} valueText={unitText} tipLabel={(d) => pct(d.value, sStaff.staffKnown) + ' of those with a known headcount'} onPick={(d) => toggleRange('staff', d.key)} pickText={(d) => (d.on ? 'Click to clear this filter' : 'Click to filter to it')} height={140} />
            </ChartCard>
            <ChartCard
              wide
              title="Founded, by year"
              sub={`${plural(sYear.known, UNIT)} with a known founding year${peak.value ? `; the most in ${peak.key} (${peak.value.toLocaleString('en-US')})` : ''}.${own(!!facets.founded)}`}
              table={table(['Year', cap(UNITS)], yearCols.filter((d) => d.value).map((d) => ({ label: d.key === 'early' ? `Before ${FIRST_YEAR}` : d.key, value: d.value })))}
            >
              <Columns label="Companies by founding year" items={yearCols} valueText={unitText} tipLabel={(d) => pct(d.value, sYear.known) + ' of those with a known year'} onPick={(d) => toggleRange('founded', yearRange(d))} pickText={(d) => (d.on ? 'Click to clear this filter' : 'Click to filter to it')} height={160} />
            </ChartCard>
            {staffBars.length > 1 && (
              <ChartCard title="Most staff" sub="Click a company to open its card." table={table(['Company', 'Staff'], staffBars)}>
                <BarList label="Companies with the most staff" items={staffBars} valueText={(d) => `${d.value.toLocaleString('en-US')} staff`} tipLabel={firmTip} onPick={(d) => onSelect(d.key)} pickText={openText} />
              </ChartCard>
            )}
            {fundBars.length > 1 && (
              <ChartCard title="Most funding raised" sub="Total equity raised as reported; listed companies have no funding figure." table={table(['Company', 'Raised'], fundBars)}>
                <BarList label="Companies with the most funding raised" items={fundBars} valueText={(d) => `${d.display} raised`} tipLabel={firmTip} onPick={(d) => onSelect(d.key)} pickText={openText} />
              </ChartCard>
            )}
            {aumBars.length > 1 && (
              <ChartCard title="Largest by AUM" sub={s.byAum.some((f) => f.aum_basis === 'regulatory') ? '* SEC regulatory AUM, which counts borrowed money too.' : 'Assets under management.'} table={table(['Firm', 'AUM'], aumBars)}>
                <BarList label="Firms with the largest AUM" items={aumBars} valueText={(d) => `${d.display} AUM`} tipLabel={firmTip} onPick={(d) => onSelect(d.key)} pickText={openText} />
              </ChartCard>
            )}
            {roleBars.length > 1 && (
              <ChartCard
                title="Most open roles"
                sub={`${plural(s.hiring, UNIT)} hiring now (${pct(s.hiring, n)}), ${s.roles.toLocaleString('en-US')} open roles in all; job-board snapshots.`}
                table={table(['Company', 'Open roles'], roleBars)}
              >
                <BarList label="Companies with the most open roles" items={roleBars} valueText={(d) => `${d.value.toLocaleString('en-US')} open roles`} tipLabel={(d) => `${firmTip(d)}${jobs.get(d.key)?.early ? ` · ${jobs.get(d.key)!.early} early-career` : ''}`} onPick={(d) => onSelect(d.key)} pickText={openText} />
                <button className={`btn stats-more${facets.careers === 'open' ? ' on' : ''}`} aria-pressed={facets.careers === 'open'} onClick={() => onFacets({ careers: facets.careers === 'open' ? '' : 'open' })}>
                  Only {UNITS} hiring now
                </button>
              </ChartCard>
            )}
          </div>
        )}
        <p className="fine stats-foot">
          Every chart follows the filters above, which the map and the List share (the List’s own search box and Saved filter don’t apply here). Hover or focus a bar for its
          figures; each chart’s Table button lists them.
        </p>
      </div>
    </section>
  );
}
