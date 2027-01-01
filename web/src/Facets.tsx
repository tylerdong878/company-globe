import { useEffect, useRef, useState, type ReactNode } from 'react';
import type { Careers } from './careers';
import { cityKeyOf, type Firm } from './data';
import { sizeFigure, sizeValue } from './format';
import { REGIONS, regionLabel, regionOf } from './regions';
import { VERTICAL } from './vertical';

/** The filters the List and the map panel share, kept in the URL hash on both: where the offices are (any of several
 *  places), size, founding year, listing, careers and early-career roles. The List adds its search, saved,
 *  sort and view; the tier filter is shared too (App keeps it, as `tier=`). */
export interface Facets {
  /** Whether any office counts, or only the headquarters. */
  mode: 'office' | 'hq';
  /** Any of these places: a region ('r:eu'), a country ('c:GB') or a city ('k:London|GB'). Empty means anywhere. */
  places: string[];
  staff: string;
  founded: string;
  /** The money figure (AUM or funding raised), in millions of US dollars: a range as for staff. */
  money: string;
  own: string;
  careers: string;
  early: boolean;
}

export const NO_FACETS: Facets = { mode: 'office', places: [], staff: '', founded: '', money: '', own: '', careers: '', early: false };

export const placeMatch = (f: Firm, mode: Facets['mode'], places: string[]) => {
  if (!places.length) return true;
  const offices = mode === 'hq' ? f.offices.filter((o) => o.is_hq) : f.offices;
  return places.some((p) => {
    const [kind, key] = [p.slice(0, 2), p.slice(2)];
    return offices.some((o) => (kind === 'r:' ? regionOf(o.country_code) === key : kind === 'c:' ? o.country_code === key : cityKeyOf(o) === key));
  });
};

/** A number range filter: '' any, 'unknown' (no figure), or 'from-to' with either end open ("2010-", "-1989"). */
export function rangeOk(v: number | null, r: string): boolean {
  if (!r) return true;
  if (r === 'unknown') return v == null;
  const m = /^(\d*)-(\d*)$/.exec(r);
  if (!m) return true;
  if (v == null) return false;
  return (!m[1] || v >= Number(m[1])) && (!m[2] || v <= Number(m[2]));
}

/** A range's words, for a value from a link that isn't one of the menu's ("Founded 2015–2018"). */
function rangeText(r: string, what: string, unit = ''): string {
  const m = /^(\d*)-(\d*)$/.exec(r);
  if (!m) return r;
  const n = (s: string) => (unit ? Number(s).toLocaleString('en-US') : s);
  if (m[1] && m[2]) return `${what} ${n(m[1])}–${n(m[2])}${unit}`;
  if (m[1]) return `${what} ${n(m[1])}+${unit}`;
  return `${what} up to ${n(m[2])}${unit}`;
}

/** Headcount bands. */
export const STAFF: [string, string][] = [
  ['0-49', 'Under 50 staff'],
  ['50-249', '50–249 staff'],
  ['250-999', '250–999 staff'],
  ['1000-', '1,000+ staff'],
  ['10000-', '10,000+ staff'],
  ['unknown', 'Staff not known'],
];
export const FOUNDED: [string, string][] = [
  ['2020-', 'Founded 2020 or later'],
  ['2010-', 'Founded 2010 or later'],
  ['2000-2009', 'Founded 2000–2009'],
  ['1990-1999', 'Founded 1990–1999'],
  ['-1989', 'Founded before 1990'],
  ['unknown', 'Founding year not known'],
];
/** The money figure's name in menus: AUM for quant firms, funding raised for the other datasets. */
const MONEY_WORD = VERTICAL.size === 'aum' ? 'AUM' : VERTICAL.size === 'funding' ? 'Raised' : 'AUM or raised';
export const MONEY: [string, string][] = [
  ['0-99', `${MONEY_WORD} under $100m`],
  ['100-999', `${MONEY_WORD} $100m–$1bn`],
  ['1000-9999', `${MONEY_WORD} $1bn–$10bn`],
  ['10000-', `${MONEY_WORD} $10bn+`],
  ['unknown', VERTICAL.size === 'aum' ? 'AUM not known' : 'No figure (incl. listed)'],
];
/** A firm's money figure in millions of US dollars (AUM, or funding raised), or null. */
const moneyOf = (f: Firm) => {
  const v = sizeValue(f);
  return v == null ? null : Math.round(v * 1000);
};
export const CAREERS: [string, string][] = [
  ['open', 'Hiring now (open roles)'],
  ['page', 'Has a careers page'],
  ['students', 'Has a students page'],
];
// Whether a company is listed is known only where its money figure is funding raised (a listed company has none).
const OWN_PARTS = VERTICAL.parts.filter((p) => p.size === 'funding');
const OWN_SECTORS = new Set<string>(OWN_PARTS.map((p) => p.key));
const OWN_LEFT_OUT = VERTICAL.parts.filter((p) => !OWN_SECTORS.has(p.key));
export const OWN: [string, string][] = [
  ['listed', 'Listed companies'],
  ['private', 'Not listed'],
];

export const careersOk = (c: Careers | undefined, k: string) =>
  !k || (k === 'open' ? (c?.jobs ?? 0) > 0 : k === 'page' ? !!c?.careers : k === 'students' ? !!c?.students : true);
export const ownOk = (f: Firm, k: string) => !k || (OWN_SECTORS.has(f.sector) && !!sizeFigure(f)?.listed === (k === 'listed'));

/** Whether a firm passes every shared filter. */
export function facetsOk(f: Firm, x: Facets, jobs: Map<string, Careers>): boolean {
  const c = jobs.get(f.id);
  return (
    placeMatch(f, x.mode, x.places) &&
    rangeOk(f.employees, x.staff) &&
    rangeOk(f.founded, x.founded) &&
    rangeOk(moneyOf(f), x.money) &&
    ownOk(f, x.own) &&
    careersOk(c, x.careers) &&
    (!x.early || !!c?.early)
  );
}

/** How many of the shared filters are set (several places count once). */
export const facetCount = (x: Facets) =>
  Number(x.places.length > 0) + Number(!!x.staff) + Number(!!x.founded) + Number(!!x.money) + Number(!!x.own) + Number(!!x.careers) + Number(x.early);

export const sameFacets = (a: Facets, b: Facets) => writeFacets(a).toString() === writeFacets(b).toString();

/** The shared filters in a URL hash: in (repeated, one per place), hq=1, staff, founded, own, careers and early=1.
 *  Unknown values fall back to no filter. */
export function readFacets(p: URLSearchParams | undefined): Facets {
  if (!p) return NO_FACETS;
  const pick = (k: string, ok: [string, string][]) => {
    const v = p.get(k) ?? '';
    return ok.some(([x]) => x === v) || /^\d*-\d*$/.test(v) ? v : '';
  };
  const one = (k: string, ok: [string, string][]) => (ok.some(([x]) => x === p.get(k)) ? p.get(k)! : '');
  return {
    mode: p.get('hq') === '1' ? 'hq' : 'office',
    places: [...new Set(p.getAll('in').filter((v) => /^[rck]:./.test(v)))],
    staff: pick('staff', STAFF),
    founded: pick('founded', FOUNDED),
    money: pick('money', MONEY),
    own: one('own', OWN),
    careers: one('careers', CAREERS),
    early: p.get('early') === '1',
  };
}

export function writeFacets(x: Facets, p = new URLSearchParams()): URLSearchParams {
  for (const place of x.places) p.append('in', place);
  if (x.mode === 'hq') p.set('hq', '1');
  for (const k of ['staff', 'founded', 'money', 'own', 'careers'] as const) if (x[k]) p.set(k, x[k]);
  if (x.early) p.set('early', '1');
  return p;
}

type Counted = [string, { name: string; n: number }][];
/** The places to filter by (regions, countries and the bigger cities, each with how many firms have an office there)
 *  and how many firms each size, age, listing and careers option has, over the whole dataset. */
export interface FacetIndex {
  regions: Map<string, number>;
  countries: Counted;
  cities: Counted;
  counts: Map<string, number>;
  /** Each firm's places ('r:eu', 'c:GB', 'k:London|GB'), for counting within the other filters (facetCounts). */
  placeKeys: Map<string, string[]>;
}

export function facetIndex(firms: Firm[], mode: Facets['mode'], jobs: Map<string, Careers>): FacetIndex {
  const regions = new Map<string, number>();
  const countries = new Map<string, { name: string; n: number }>();
  const cities = new Map<string, { name: string; n: number }>();
  const counts = new Map<string, number>();
  const placeKeys = new Map<string, string[]>();
  const add = (k: string) => counts.set(k, (counts.get(k) ?? 0) + 1);
  for (const f of firms) {
    const offices = mode === 'hq' ? f.offices.filter((o) => o.is_hq) : f.offices;
    const rs = new Set(offices.map((o) => regionOf(o.country_code)));
    placeKeys.set(f.id, [...[...rs].map((r) => `r:${r}`), ...[...new Set(offices.map((o) => `c:${o.country_code}`))], ...[...new Set(offices.map((o) => `k:${cityKeyOf(o)}`))]]);
    for (const r of rs) regions.set(r, (regions.get(r) ?? 0) + 1);
    for (const cc of new Set(offices.map((o) => o.country_code))) {
      const name = offices.find((o) => o.country_code === cc)!.country;
      countries.set(cc, { name, n: (countries.get(cc)?.n ?? 0) + 1 });
    }
    for (const key of new Set(offices.map(cityKeyOf))) {
      const o = offices.find((x) => cityKeyOf(x) === key)!;
      cities.set(key, { name: `${o.city}, ${o.country_code}`, n: (cities.get(key)?.n ?? 0) + 1 });
    }
    for (const [k] of STAFF) if (rangeOk(f.employees, k)) add(`staff:${k}`);
    for (const [k] of FOUNDED) if (rangeOk(f.founded, k)) add(`founded:${k}`);
    for (const [k] of MONEY) if (rangeOk(moneyOf(f), k)) add(`money:${k}`);
    for (const [k] of OWN) if (ownOk(f, k)) add(`own:${k}`);
    for (const [k] of CAREERS) if (careersOk(jobs.get(f.id), k)) add(`careers:${k}`);
  }
  const top = (m: Map<string, { name: string; n: number }>, min: number) =>
    [...m].filter(([, v]) => v.n >= min).sort((a, b) => b[1].n - a[1].n || a[1].name.localeCompare(b[1].name));
  return { regions, countries: top(countries, 1), cities: top(cities, 5).slice(0, 80), counts, placeKeys };
}

/** How many firms each menu option would show given every other filter in force: `base` (categories, tier, and on
 *  the List its search and saved filter) and the other shared menus. Keys as in FacetIndex.counts, plus places
 *  ('r:eu', 'c:GB', 'k:London|GB'). One pass over the firms: a firm counts towards a menu's options when it passes
 *  every filter but that menu's own. */
export function facetCounts(firms: Firm[], ix: FacetIndex, x: Facets, jobs: Map<string, Careers>, base: (f: Firm) => boolean): Map<string, number> {
  const out = new Map<string, number>();
  const add = (k: string) => out.set(k, (out.get(k) ?? 0) + 1);
  for (const f of firms) {
    if (!base(f)) continue;
    const c = jobs.get(f.id);
    const fails: string[] = [];
    if (!placeMatch(f, x.mode, x.places)) fails.push('place');
    if (!rangeOk(f.employees, x.staff)) fails.push('staff');
    if (!rangeOk(f.founded, x.founded)) fails.push('founded');
    if (!rangeOk(moneyOf(f), x.money)) fails.push('money');
    if (!ownOk(f, x.own)) fails.push('own');
    if (!careersOk(c, x.careers)) fails.push('careers');
    if (x.early && !c?.early) fails.push('early');
    if (fails.length > 1) continue;
    const only = fails[0];
    const counts = (k: string) => !only || only === k;
    if (counts('place')) for (const k of ix.placeKeys.get(f.id) ?? []) add(k);
    if (counts('staff')) for (const [k] of STAFF) if (rangeOk(f.employees, k)) add(`staff:${k}`);
    if (counts('founded')) for (const [k] of FOUNDED) if (rangeOk(f.founded, k)) add(`founded:${k}`);
    if (counts('money')) for (const [k] of MONEY) if (rangeOk(moneyOf(f), k)) add(`money:${k}`);
    if (counts('own')) for (const [k] of OWN) if (ownOk(f, k)) add(`own:${k}`);
    if (counts('careers')) for (const [k] of CAREERS) if (careersOk(c, k)) add(`careers:${k}`);
  }
  return out;
}

export const placeName = (ix: FacetIndex, p: string) => {
  const key = p.slice(2);
  if (p.startsWith('r:')) return regionLabel(key);
  if (p.startsWith('c:')) return ix.countries.find(([cc]) => cc === key)?.[1].name ?? key;
  return key.replace('|', ', ');
};

const optText = (opts: [string, string][], v: string, what: string) => opts.find(([k]) => k === v)?.[1] ?? rangeText(v, what);

export type FacetChip = { key: string; label: string; clear: Partial<Facets> };

/** The shared filters in force, each removable on its own. Several places read "Office in London, GB", "or office in
 *  New York, US": a firm in any of them counts. */
export function facetChips(x: Facets, ix: FacetIndex): FacetChip[] {
  const out: FacetChip[] = x.places.map((p, i) => ({
    key: `in:${p}`,
    label: `${i ? 'or ' : ''}${x.mode === 'hq' ? 'HQ in' : i ? 'office in' : 'Office in'} ${placeName(ix, p)}`,
    clear: { places: x.places.filter((q) => q !== p) },
  }));
  if (x.staff) out.push({ key: 'staff', label: optText(STAFF, x.staff, 'Staff'), clear: { staff: '' } });
  if (x.founded) out.push({ key: 'founded', label: optText(FOUNDED, x.founded, 'Founded'), clear: { founded: '' } });
  if (x.money) out.push({ key: 'money', label: optText(MONEY, x.money, `${MONEY_WORD} ($m)`), clear: { money: '' } });
  if (x.own) out.push({ key: 'own', label: optText(OWN, x.own, ''), clear: { own: '' } });
  if (x.careers) out.push({ key: 'careers', label: optText(CAREERS, x.careers, ''), clear: { careers: '' } });
  if (x.early) out.push({ key: 'early', label: 'Hiring interns or grads', clear: { early: false } });
  return out;
}

/** Option counts: within the other filters in force when given (facetCounts), else over the whole dataset. */
type Counts = Map<string, number> | undefined;

function PlaceOptions({ ix, taken = [], counts }: { ix: FacetIndex; taken?: string[]; counts: Counts }) {
  const n = (key: string, all: number) => (counts ? (counts.get(key) ?? 0) : all).toLocaleString();
  const opt = (value: string, text: string) => (
    <option key={value} value={value} disabled={taken.includes(value)}>
      {text}
    </option>
  );
  return (
    <>
      <optgroup label="Regions">{REGIONS.filter((r) => ix.regions.get(r.key)).map((r) => opt(`r:${r.key}`, `${r.label} (${n(`r:${r.key}`, ix.regions.get(r.key)!)})`))}</optgroup>
      <optgroup label="Countries">{ix.countries.map(([cc, v]) => opt(`c:${cc}`, `${v.name} (${n(`c:${cc}`, v.n)})`))}</optgroup>
      <optgroup label="Cities">{ix.cities.map(([key, v]) => opt(`k:${key}`, `${v.name} (${n(`k:${key}`, v.n)})`))}</optgroup>
    </>
  );
}

type Change = (patch: Partial<Facets>) => void;

/** "Any office in" or "Headquartered in", the first place, and (once one is chosen) a menu to add another. */
export function PlacePicker({ x, ix, onChange, counts }: { x: Facets; ix: FacetIndex; onChange: Change; counts?: Counts }) {
  const first = x.places[0] ?? '';
  const inMenu = (p: string) => p.startsWith('r:') || (p.startsWith('c:') ? ix.countries : ix.cities).some(([k]) => k === p.slice(2));
  return (
    <>
      <select value={x.mode} onChange={(e) => onChange({ mode: e.target.value as Facets['mode'] })} aria-label="Which offices count">
        <option value="office">Any office in</option>
        <option value="hq">Headquartered in</option>
      </select>
      <select
        value={first}
        onChange={(e) => {
          const v = e.target.value;
          onChange({ places: v ? [v, ...x.places.slice(1).filter((p) => p !== v)] : [] });
        }}
        aria-label="Place"
      >
        <option value="">Anywhere</option>
        <PlaceOptions ix={ix} counts={counts} />
        {/* A smaller city from a shared link isn't in the menu; keep it selectable so the filter shows. */}
        {first && !inMenu(first) && <option value={first}>{placeName(ix, first)}</option>}
      </select>
      {first && (
        <select
          className="place-add"
          value=""
          onChange={(e) => e.target.value && onChange({ places: [...x.places, e.target.value] })}
          aria-label="Add another place"
          title="Firms with an office in any of the places chosen"
        >
          <option value="">+ Or another place…</option>
          <PlaceOptions ix={ix} taken={x.places} counts={counts} />
        </select>
      )}
    </>
  );
}

const CUSTOM = '__custom';
const isBand = (opts: [string, string][], v: string) => !v || v === 'unknown' || opts.some(([k]) => k === v);
const ends = (v: string): [string, string] => {
  const m = /^(\d*)-(\d*)$/.exec(v);
  return m ? [m[1], m[2]] : ['', ''];
};

/** A band menu that also takes an exact "from–to" range typed in two number boxes (written to the URL as "from-to",
 *  either end open). "Exact range…" in the menu shows the boxes, filled from the band chosen before. */
function RangeSelect({ k, label, any, opts, title, v, onChange, count }: { k: 'staff' | 'founded'; label: string; any: string; opts: [string, string][]; title?: string; v: string; onChange: Change; count: (key: string) => number }) {
  const [custom, setCustom] = useState(() => !isBand(opts, v));
  const [box, setBox] = useState<[string, string]>(() => ends(v));
  // The value the boxes last wrote: a different one came from elsewhere (a link, a chip's ×, Clear all).
  const mine = useRef(v);
  useEffect(() => {
    if (v === mine.current) return;
    mine.current = v;
    setCustom(!isBand(opts, v));
    setBox(ends(v));
  }, [v, opts]);
  const commit = (b: [string, string]) => {
    const next = b[0] || b[1] ? `${b[0]}-${b[1]}` : '';
    mine.current = next;
    if (next !== v) onChange({ [k]: next });
  };
  const type = (i: 0 | 1, raw: string) => {
    const b: [string, string] = [...box];
    b[i] = raw.replace(/\D/g, '').slice(0, 7);
    setBox(b);
    commit(b);
  };
  // Put the ends in order once the viewer leaves the boxes (not while typing, when "2" is on its way to "2015").
  const tidy = () => {
    if (box[0] && box[1] && Number(box[0]) > Number(box[1])) {
      const b: [string, string] = [box[1], box[0]];
      setBox(b);
      commit(b);
    }
  };
  const what = k === 'founded' ? 'year' : 'staff';
  return (
    <>
      <select
        value={custom ? CUSTOM : v}
        onChange={(e) => {
          const nv = e.target.value;
          if (nv === CUSTOM) {
            setCustom(true);
            setBox(ends(v));
            mine.current = v;
            return;
          }
          setCustom(false);
          onChange({ [k]: nv });
        }}
        aria-label={label}
        title={title}
        className={v ? 'set' : undefined}
      >
        <option value="">{any}</option>
        {opts.map(([key, text]) => (
          <option key={key} value={key}>
            {text} ({count(`${k}:${key}`).toLocaleString()})
          </option>
        ))}
        <option value={CUSTOM}>Exact range…</option>
      </select>
      {custom && (
        <span className={`range-boxes${v ? ' set' : ''}`} role="group" aria-label={`${label}: exact range`}>
          <input type="text" inputMode="numeric" placeholder="From" value={box[0]} onChange={(e) => type(0, e.target.value)} onBlur={tidy} aria-label={`${label} from (${what})`} />
          <span aria-hidden="true">–</span>
          <input type="text" inputMode="numeric" placeholder="To" value={box[1]} onChange={(e) => type(1, e.target.value)} onBlur={tidy} aria-label={`${label} to (${what})`} />
        </span>
      )}
    </>
  );
}

/** The size, founded, listing and careers menus; each option shows how many firms it would show (see Counts). */
export function FacetSelects({ x, ix, onChange, hasJobs, counts }: { x: Facets; ix: FacetIndex; onChange: Change; hasJobs: boolean; counts?: Counts }) {
  const count = (key: string) => (counts ?? ix.counts).get(key) ?? 0;
  const select = (key: 'staff' | 'founded' | 'money' | 'own' | 'careers', label: string, any: string, opts: [string, string][], title?: string) => {
    const v = x[key];
    return (
      <select value={v} onChange={(e) => onChange({ [key]: e.target.value })} aria-label={label} title={title} className={v ? 'set' : undefined}>
        <option value="">{any}</option>
        {opts.map(([k, text]) => (
          <option key={k} value={k}>
            {text} ({((counts ?? ix.counts).get(`${key}:${k}`) ?? 0).toLocaleString()})
          </option>
        ))}
        {v && !opts.some(([k]) => k === v) && <option value={v}>{optText(opts, v, label)}</option>}
      </select>
    );
  };
  return (
    <>
      <RangeSelect k="staff" label="Staff" any="Any size" opts={STAFF} title="Headcount, where it is known" v={x.staff} onChange={onChange} count={count} />
      <RangeSelect k="founded" label="Founded" any="Founded any year" opts={FOUNDED} v={x.founded} onChange={onChange} count={count} />
      {select('money', VERTICAL.size === 'aum' ? 'AUM' : VERTICAL.size === 'funding' ? 'Funding raised' : 'AUM or funding raised', VERTICAL.size === 'aum' ? 'Any AUM' : VERTICAL.size === 'funding' ? 'Any funding' : 'Any AUM or funding', MONEY, VERTICAL.size === 'mixed' ? 'Quant firms by AUM, the other companies by total funding raised; listed companies have no funding figure' : undefined)}
      {OWN_PARTS.length > 0 &&
        select(
          'own',
          'Listed or not',
          'Listed or not',
          OWN,
          OWN_LEFT_OUT.length
            ? `Known for ${OWN_PARTS.map((p) => p.noun).join(' and ')} only, so ${OWN_LEFT_OUT.map((p) => p.noun).join(' and ')} are left out when this is set`
            : undefined,
        )}
      {hasJobs && select('careers', 'Careers', 'Any careers info', CAREERS, 'From each firm’s careers page and job board (snapshot)')}
    </>
  );
}

/** The map panel's filters: a Filters button that unfolds the same menus as the List's (and shares their state), and
 *  the chips of those in force, which stay in view while the menus are folded. */
export function MapFilters({ x, ix, onChange, hasJobs, others, onClearAll, open, onOpen: setOpen, counts, extra }: { x: Facets; ix: FacetIndex; onChange: Change; hasJobs: boolean; others: boolean; onClearAll: () => void; open: boolean; onOpen: (open: boolean) => void; counts?: Counts; extra?: ReactNode }) {
  const n = facetCount(x);
  const chips = facetChips(x, ix).map((c) => ({ ...c, onClear: () => onChange(c.clear) }));
  return (
    <div className={`map-filters${open ? ' open' : ''}`}>
      <div className="mf-bar">
        <button
          className={`btn mf-btn mf-toggle${open ? ' on' : ''}`}
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls={open ? 'map-facets' : undefined}
          title="Filter the map and this list by place, size, founding year, listing and careers (shared with the List)"
        >
          Filters
          {n > 0 && <span className="count">{n}</span>}
        </button>
        {(n > 0 || others) && (
          <button className="link" onClick={onClearAll} title="Clear these filters, the tier menu and the category chips">
            Clear all
          </button>
        )}
      </div>
      {/* Rendered only while open, so the List's own Hiring button is the only one on the page otherwise. */}
      {open && (
      <div className="mf-grid" id="map-facets" role="group" aria-label="More filters">
        <PlacePicker x={x} ix={ix} onChange={onChange} counts={counts} />
        <FacetSelects x={x} ix={ix} onChange={onChange} hasJobs={hasJobs} counts={counts} />
        {hasJobs && (
          <button className={`btn mf-btn${x.early ? ' on' : ''}`} aria-pressed={x.early} onClick={() => onChange({ early: !x.early })} title="Only firms with internship or graduate roles open now">
            Hiring interns or grads
          </button>
        )}
        {extra}
      </div>
      )}
      <FilterChips chips={chips} />
    </div>
  );
}

/** The filters in force as removable chips; `after` (a "Clear all" link) wraps along with them on the same row. */
export function FilterChips({ chips, after }: { chips: { key: string; label: string; onClear: () => void }[]; after?: ReactNode }) {
  if (!chips.length) return after ? <div className="active-filters">{after}</div> : null;
  return (
    <div className="active-filters" role="group" aria-label="Filters in use">
      {chips.map((c) => (
        <button key={c.key} className="af-chip" onClick={c.onClear} aria-label={`Remove filter: ${c.label}`}>
          {c.label}
          <span aria-hidden="true">×</span>
        </button>
      ))}
      {after}
    </div>
  );
}
