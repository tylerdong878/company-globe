import { startTransition, useEffect, useMemo, useRef, useState } from 'react';
import Calendar from './Calendar';
import CatChips from './CatChips';
import FilterPresets from './filters/Presets';
import { CAT, CATEGORIES, catsOf, firmWeight, type CategoryKey, type Firm, type LogoIndex } from './data';
import { fmtInt, hostOf, plural, SIZE_LABEL, sizeFigure, sizeValue, UNIT, UNITS } from './format';
import Insights from './Insights';
import { VERTICAL } from './vertical';
import { facetChips, facetCount, facetCounts, facetsOk, FacetSelects, FilterChips, NO_FACETS, PlacePicker, type FacetIndex, type Facets } from './Facets';
import Logo from './Logo';
import { matchFirm } from './match';
import { useThemedColor } from './theme/useTheme';
import type { Careers } from './careers';
import { payOf, tierFilterOk, type TierFact, type TierInfo } from './tiers';
import TierOptions from './TierOptions';
import { statusLabel, type AppStatus } from './saved';
import { csvOf, downloadCsv } from './csv';

const NO_STATUS = new Map<string, AppStatus>();

interface Props {
  firms: Firm[];
  logos: LogoIndex;
  /** Empty means all categories. Shared with the map. */
  cats: Set<CategoryKey>;
  onToggleCat: (k: CategoryKey) => void;
  onSetCats?: (keys: Set<CategoryKey>) => void;
  onClearCats: () => void;
  selectedId: string | null;
  /** Firm id → its tier, when the tier data has loaded. */
  tiers: Map<string, TierInfo>;
  /** Room to leave on the right for the firm card. */
  rightInset: number;
  onSelect: (id: string) => void;
  /** Whether the list is the page showing (it stays mounted, hidden, while you're on the map). */
  active: boolean;
  /** The viewer's shortlist. */
  saved: Set<string>;
  onToggleSaved: (id: string) => void;
  /** Careers links and open roles per firm, when loaded. */
  careers?: Map<string, Careers>;
  /** Open the side-by-side comparison of saved firms. */
  onCompare: () => void;
  /** A search to put in the box (a tag clicked on a firm card); `n` changes on every request. */
  query?: { q: string; n: number } | null;
  /** Pay and other figures per firm id, from the tier data. */
  facts?: Record<string, TierFact[]>;
  /** Tier-list board names, for the tier filter. */
  boards?: string[];
  /** The viewer's application status per saved firm. */
  status?: Map<string, AppStatus>;
  /** The filters in the URL the page was opened with (see readFilters). */
  initial?: URLSearchParams;
  /** Filters from a link pasted into the open tab; `n` changes on every one. */
  seed?: { p: URLSearchParams; n: number } | null;
  /** Reports the filters as URL hash parameters, so a filtered list can be shared and survives a reload. */
  onHashParams?: (params: string) => void;
  /** The place, size, founded, listing and careers filters, shared with the map panel (App keeps them). */
  facets: Facets;
  onFacets: (patch: Partial<Facets>) => void;
  /** The places and option counts for those menus. */
  facetIx: FacetIndex;
  /** The tier filter (see tierFilterOk), shared with the map panel's tier menu (App keeps it, as `tier=` in the hash). */
  tier: string;
  onTier: (tier: string) => void;
  /** The companies picked to compare (the Compare tray), and a way to add or take one out. */
  cmpIds?: string[];
  onToggleCmp?: (id: string) => void;
}

type ColKey =
  | 'prominence'
  | 'name'
  | 'category'
  | 'hq'
  | 'offices'
  | 'countries'
  | 'founded'
  | 'aum'
  | 'employees'
  | 'tier'
  | 'jobs'
  | 'early'
  | 'grad'
  | 'intern'
  | 'founders'
  | 'products'
  | 'website';

type Col = {
  key: ColKey;
  label: string;
  num?: boolean;
  /** For text columns: the order in the column's first direction. */
  cmp?: (a: Firm, b: Firm, t: Map<string, TierInfo>) => number;
  /** For number columns: the value, sorted biggest first (founded: newest first). Missing values always go last. */
  val?: (f: Firm, t: Map<string, TierInfo>, c: Map<string, Careers>, p: Record<string, TierFact[]>) => number | null;
  /** Shown in the column's tooltip. */
  title?: string;
  /** A sort order only (the Sort menu), with no column of its own. */
  hidden?: boolean;
  /** Off until picked in the Columns menu. */
  extra?: boolean;
};

/** A text column that sorts the firms that have the value first, then A–Z. */
const textCmp = (get: (f: Firm) => string) => (a: Firm, b: Firm) => Number(!get(a)) - Number(!get(b)) || get(a).localeCompare(get(b));

const countriesOf = (f: Firm) => new Set(f.offices.map((o) => o.country_code)).size;

const COLS: Col[] = [
  { key: 'name', label: 'Firm', cmp: (a, b) => a.name.localeCompare(b.name) },
  // Best tier first, the Global board before China within a tier, then by score; untiered firms go last.
  {
    key: 'tier',
    label: 'Tier',
    val: (f, t) => {
      const x = t.get(f.id);
      return x ? -(x.rank + (x.board === 'Global' ? 0 : 0.5) + (1 - x.score) * 0.45) : null;
    },
  },
  {
    key: 'category',
    label: 'Type',
    cmp: (a, b) => CATEGORIES.findIndex((c) => c.key === a.category) - CATEGORIES.findIndex((c) => c.key === b.category),
  },
  { key: 'hq', label: 'Headquarters', cmp: (a, b) => a.hq_country.localeCompare(b.hq_country) || a.hq_city.localeCompare(b.hq_city) },
  { key: 'offices', label: 'Offices', num: true, val: (f) => f.offices.length },
  { key: 'countries', label: 'Countries', num: true, val: countriesOf, extra: true },
  { key: 'founded', label: 'Founded', num: true, val: (f) => f.founded },
  { key: 'aum', label: SIZE_LABEL, num: true, val: (f) => sizeValue(f) },
  { key: 'employees', label: 'Staff', num: true, val: (f) => f.employees },
  { key: 'jobs', label: 'Open roles', num: true, val: (f, _t, c) => c.get(f.id)?.jobs ?? null },
  { key: 'early', label: 'Early-career roles', num: true, val: (f, _t, c) => c.get(f.id)?.early ?? null, extra: true },
  {
    key: 'grad',
    label: 'Grad pay',
    num: true,
    val: (f, _t, _c, p) => payOf(p[f.id]).grad?.usd ?? null,
    title: 'Graduate pay in US dollars: a total-pay range (Quantt’s index, mostly Glassdoor), or else the base pay posted in job ads',
  },
  {
    key: 'intern',
    label: 'Intern',
    num: true,
    val: (f, _t, _c, p) => payOf(p[f.id]).intern?.usd ?? null,
    title: 'Intern pay per hour: posted in US job ads, else as reported by eFinancialCareers',
  },
  { key: 'founders', label: 'Founders', cmp: textCmp((f) => (f.founders ?? []).join(', ')), extra: true },
  { key: 'products', label: 'Products', cmp: textCmp((f) => [...(f.products ?? []), ...(f.notable_models ?? [])].join(', ')), extra: true },
  { key: 'website', label: 'Website', cmp: textCmp((f) => (f.website ? hostOf(f.website) : '')), extra: true },
];

/** Which columns the viewer chose to show, kept in this browser (default: every column that isn't an extra). */
const COLS_KEY = 'cg-list-cols';
const defaultCols = () => new Set(COLS.filter((c) => !c.hidden && !c.extra).map((c) => c.key));
function readCols(): Set<ColKey> {
  try {
    const v = JSON.parse(localStorage.getItem(COLS_KEY) ?? 'null');
    if (Array.isArray(v)) return new Set(v.filter((k): k is ColKey => COLS.some((c) => c.key === k)));
  } catch {
    // Unreadable: the default columns.
  }
  return defaultCols();
}
/** Columns most firms lack outside a few datasets: off by default where under 5% of the firms shown have a value. */
const SPARSE_COLS: ColKey[] = ['grad', 'intern'];
const SPARSE_SHARE = 0.05;
/** The sparse columns the viewer ticked on in the Columns menu, shown however few firms have a value. */
const FORCED_KEY = 'cg-list-cols-forced';
function readForced(): Set<ColKey> {
  try {
    const v = JSON.parse(localStorage.getItem(FORCED_KEY) ?? 'null');
    if (Array.isArray(v)) return new Set(v.filter((k): k is ColKey => SPARSE_COLS.includes(k)));
  } catch {
    // Unreadable: none.
  }
  return new Set();
}
const SUMMARY_KEY = 'cg-list-summary';
const readFlag = (k: string) => {
  try {
    return localStorage.getItem(k) === '1';
  } catch {
    return false;
  }
};
const writeStore = (k: string, v: string) => {
  try {
    localStorage.setItem(k, v);
  } catch {
    // Not kept: it lasts for this visit only.
  }
};
const NO_FACTS: Record<string, TierFact[]> = {};
const NO_CAREERS = new Map<string, Careers>();

function sorter(col: Col | undefined, dir: 1 | -1, t: Map<string, TierInfo>, c: Map<string, Careers>, p: Record<string, TierFact[]>) {
  if (!col) return byProminence;
  if (col.cmp) return (a: Firm, b: Firm) => dir * col.cmp!(a, b, t) || byProminence(a, b);
  return (a: Firm, b: Firm) => {
    const [x, y] = [col.val!(a, t, c, p), col.val!(b, t, c, p)];
    if (x == null || y == null) return x == null && y == null ? byProminence(a, b) : x == null ? 1 : -1;
    return dir * (y - x) || byProminence(a, b);
  };
}
const byProminence = (a: Firm, b: Firm) => firmWeight(b) - firmWeight(a);

const PAGE = 120;

/** What the list alone is filtered and sorted by; the place, size, founded, listing and careers filters are shared
 *  with the map (Facets), and so are the categories. */
interface Filters {
  q: string;
  saved: boolean;
  sort: { key: ColKey; dir: 1 | -1 };
  view: 'table' | 'calendar';
}

const NONE: Filters = {
  q: '',
  saved: false,
  sort: { key: 'prominence', dir: 1 },
  view: 'table',
};

const SORT_KEYS = new Set<string>(['prominence', ...COLS.map((c) => c.key)]);

/** The List's own filters in a URL hash: q, saved=1, sort (a leading "-" reverses it) and cal=1 (the shared
 *  ones are read by readFacets). Unknown values fall back to no filter. */
function readFilters(p: URLSearchParams | undefined): Filters {
  if (!p) return NONE;
  const s = p.get('sort') ?? '';
  const key = s.replace(/^-/, '');
  return {
    q: p.get('q') ?? '',
    saved: p.get('saved') === '1',
    sort: SORT_KEYS.has(key) ? { key: key as ColKey, dir: s.startsWith('-') ? -1 : 1 } : NONE.sort,
    view: p.get('cal') === '1' ? 'calendar' : 'table',
  };
}

function writeFilters(f: Filters): string {
  const p = new URLSearchParams();
  if (f.q.trim()) p.set('q', f.q.trim());
  if (f.saved) p.set('saved', '1');
  if (f.sort.key !== 'prominence' || f.sort.dir !== 1) p.set('sort', `${f.sort.dir === -1 ? '-' : ''}${f.sort.key}`);
  if (f.view === 'calendar') p.set('cal', '1');
  return p.toString();
}

const tierText = (t: string) =>
  t === 'ranked' ? 'Ranked firms only' : t === 'unranked' ? 'Not ranked' : t.includes(':') ? t.replace(':', ' tier ') : `Any ${t} tier`;

/** The whole dataset as a sortable, filterable table. */
export default function Directory({ firms, logos, cats, onToggleCat, onClearCats, onSetCats, selectedId, tiers, rightInset, onSelect, active, saved, onToggleSaved, careers, onCompare, query, facts, boards, status, initial, seed, onHashParams, facets, onFacets, facetIx, tier: tierFilter, onTier, cmpIds, onToggleCmp }: Props) {
  const pay = facts ?? NO_FACTS;
  const tc = useThemedColor();
  const [fl, setFl] = useState<Filters>(() => {
    const f = readFilters(initial);
    return query ? { ...f, q: query.q } : f;
  });
  const set = (patch: Partial<Filters>) => setFl((p) => ({ ...p, ...patch }));
  const { q, sort, view, saved: savedOnly } = fl;
  const earlyOnly = facets.early;
  // A new search from outside (a tag on a firm card) replaces the box's text; n tells repeats of the same tag apart.
  const lastQuery = useRef(query?.n ?? 0);
  useEffect(() => {
    if (!query || query.n === lastQuery.current) return;
    lastQuery.current = query.n;
    setFl((p) => ({ ...p, q: query.q }));
  }, [query]);
  // A link pasted into the open tab brings its own filters.
  const lastSeed = useRef(seed?.n ?? 0);
  useEffect(() => {
    if (!seed || seed.n === lastSeed.current) return;
    lastSeed.current = seed.n;
    setFl(readFilters(seed.p));
  }, [seed]);
  const hash = writeFilters(fl);
  useEffect(() => onHashParams?.(hash), [hash, onHashParams]);
  const [limit, setLimit] = useState(PAGE);
  // Phones fold the place, tier and view controls behind a Filters button, so the list starts near the top.
  const [showFilters, setShowFilters] = useState(false);
  const jobs = careers ?? NO_CAREERS;
  const input = useRef<HTMLInputElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const sentinel = useRef<HTMLDivElement>(null);

  // "/" focuses this search box while the list is open (Ctrl+K opens the company search, App); J and K open the next
  // and previous row.
  const rowsRef = useRef<Firm[]>([]);
  const selRef = useRef(selectedId);
  selRef.current = selectedId;
  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      const typing = /INPUT|TEXTAREA|SELECT/.test((e.target as HTMLElement).tagName);
      if (e.key === '/' && !typing) {
        e.preventDefault();
        input.current?.focus();
        input.current?.select();
        return;
      }
      if (typing || e.ctrlKey || e.metaKey || e.altKey || (e.key !== 'j' && e.key !== 'k')) return;
      const rs = rowsRef.current;
      if (!rs.length) return;
      e.preventDefault();
      const at = rs.findIndex((f) => f.id === selRef.current);
      const next = at < 0 ? 0 : Math.max(0, Math.min(rs.length - 1, at + (e.key === 'j' ? 1 : -1)));
      setLimit((l) => (next >= l ? next + PAGE : l));
      onSelect(rs[next].id);
      requestAnimationFrame(() => requestAnimationFrame(() => scroller.current?.querySelector(`tr[data-id="${CSS.escape(rs[next].id)}"]`)?.scrollIntoView({ block: 'nearest' })));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [active, onSelect]);
  const [shownCols, setShownCols] = useState<Set<ColKey>>(readCols);
  // Sparse columns (pay) hide themselves where few firms have a value, unless the viewer ticked them on.
  const [forcedCols, setForcedCols] = useState<Set<ColKey>>(readForced);
  const toggleCol = (k: ColKey, on: boolean) => {
    setShownCols((prev) => {
      const next = new Set(prev);
      if (on) next.add(k);
      else next.delete(k);
      writeStore(COLS_KEY, JSON.stringify([...next]));
      return next;
    });
    if (SPARSE_COLS.includes(k))
      setForcedCols((prev) => {
        const next = new Set(prev);
        if (on) next.add(k);
        else next.delete(k);
        writeStore(FORCED_KEY, JSON.stringify([...next]));
        return next;
      });
  };
  const resetCols = () => {
    writeStore(COLS_KEY, JSON.stringify([...defaultCols()]));
    writeStore(FORCED_KEY, '[]');
    setShownCols(defaultCols());
    setForcedCols(new Set());
  };
  const [colMenu, setColMenu] = useState(false);
  const colMenuRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!colMenu) return;
    const away = (e: Event) => !colMenuRef.current?.contains(e.target as Node) && setColMenu(false);
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setColMenu(false);
    document.addEventListener('pointerdown', away);
    window.addEventListener('keydown', esc);
    return () => {
      document.removeEventListener('pointerdown', away);
      window.removeEventListener('keydown', esc);
    };
  }, [colMenu]);
  const [summary, setSummary] = useState(() => readFlag(SUMMARY_KEY));
  const toggleSummary = () =>
    setSummary((v) => {
      writeStore(SUMMARY_KEY, v ? '0' : '1');
      return !v;
    });

  const s = q.trim().toLowerCase();
  const allOn = cats.size === 0;
  // With a search in the default order, the best matches come first: exact names and aliases, then names that start
  // with it, then word starts, then the rest (each by prominence); a column sort the viewer picked keeps its order.
  const byMatch = !!s && sort.key === 'prominence' && sort.dir === 1;
  // How well each firm matches the search (0: not at all), worked out once per search for the rows and the counts.
  const matches = useMemo(() => (s ? new Map(firms.map((f) => [f, matchFirm(f, s, { tags: true, loose: true })])) : null), [firms, s]);
  const { rows, counts } = useMemo(() => {
    const counts = new Map<CategoryKey, number>();
    const out: Firm[] = [];
    const score = new Map<Firm, number>();
    for (const f of firms) {
      const m = matches ? matches.get(f)!.score : 1;
      if (!m || (savedOnly && !saved.has(f.id))) continue;
      if (!tierFilterOk(tiers.get(f.id), tierFilter) || !facetsOk(f, facets, jobs)) continue;
      const ks = catsOf(f);
      for (const k of ks) counts.set(k, (counts.get(k) ?? 0) + 1);
      if (allOn || ks.some((k) => cats.has(k))) {
        out.push(f);
        score.set(f, m);
      }
    }
    const order = sorter(COLS.find((c) => c.key === sort.key), sort.dir, tiers, jobs, pay);
    out.sort(byMatch ? (a, b) => score.get(b)! - score.get(a)! || order(a, b) : order);
    rowsRef.current = out;
    return { rows: out, counts };
  }, [firms, matches, facets, cats, allOn, sort, tiers, savedOnly, saved, jobs, tierFilter, pay, byMatch]);
  // Each menu option's count within the other filters in force (the search, tier, saved, categories and the other
  // menus), so "1,000+ staff (12)" says what choosing it would show.
  const listBase = useMemo(() => {
    const ok = (f: Firm) =>
      (!matches || matches.get(f)!.score > 0) &&
      (!savedOnly || saved.has(f.id)) &&
      tierFilterOk(tiers.get(f.id), tierFilter) &&
      (allOn || catsOf(f).some((k) => cats.has(k)));
    return ok;
  }, [matches, savedOnly, saved, tiers, tierFilter, allOn, cats]);
  const optCounts = useMemo(() => (active ? facetCounts(firms, facetIx, facets, jobs, listBase) : undefined), [active, firms, facetIx, facets, jobs, listBase]);

  // Start from the top with a fresh page whenever the filter or order changes.
  useEffect(() => {
    setLimit(PAGE);
    scroller.current?.scrollTo({ top: 0 });
  }, [s, facets, cats, sort, savedOnly, tierFilter, view]);

  // Render more rows as the end of the table scrolls into view.
  useEffect(() => {
    const el = sentinel.current;
    if (!el) return;
    // As a transition, so rendering the next rows yields to scrolling instead of blocking a frame.
    const io = new IntersectionObserver((es) => es.some((e) => e.isIntersecting) && startTransition(() => setLimit((l) => l + PAGE)), {
      root: scroller.current,
      rootMargin: '600px',
    });
    io.observe(el);
    return () => io.disconnect();
  }, [rows.length > limit]);

  const sortBy = (key: ColKey) => setFl((p) => ({ ...p, sort: p.sort.key === key ? { key, dir: p.sort.dir === 1 ? -1 : 1 } : { key, dir: 1 } }));

  const download = () => downloadCsv(csvOf(rows, { tiers, jobs, pay, saved, status: status ?? NO_STATUS }, (k) => k === 'name' || isShown(k as ColKey)), 'list');

  const hasDates = useMemo(() => [...jobs.values()].some((c) => c.opens), [jobs]);
  const hasJobs = jobs.size > 0;
  const hasTiers = tiers.size > 0;
  const hasPay = Object.keys(pay).length > 0;
  // A column the data has, for the Columns menu; those the viewer chose are shown (the firm's name always is).
  const available = COLS.filter((c) => !c.hidden && (c.key !== 'tier' || hasTiers) && ((c.key !== 'jobs' && c.key !== 'early') || hasJobs) && ((c.key !== 'grad' && c.key !== 'intern') || hasPay));
  // The sparse columns too few of the firms shown have a value for. Measured on the table's first page (the rows in
  // view), so the columns don't come and go while scrolling; across all 1,300 quant firms pay is under 5%, though
  // most of the firms a viewer sees at the top have it.
  const sparse = useMemo(() => {
    const out = new Set<ColKey>();
    const top = rows.slice(0, PAGE);
    if (!hasPay || !top.length) return out;
    for (const k of SPARSE_COLS) {
      const n = top.reduce((m, f) => m + Number(payOf(pay[f.id])[k as 'grad' | 'intern'] != null), 0);
      if (n < top.length * SPARSE_SHARE) out.add(k);
    }
    return out;
  }, [rows, pay, hasPay]);
  const isShown = (k: ColKey) => shownCols.has(k) && (!sparse.has(k) || forcedCols.has(k));
  const cols = available.filter((c) => c.key === 'name' || isShown(c.key));
  const show = (k: ColKey) => cols.some((c) => c.key === k);
  const cmpSet = new Set(cmpIds ?? []);
  // Where these companies are: offices and countries, for the line over the table.
  const reach = useMemo(() => {
    let offices = 0;
    const cc = new Set<string>();
    for (const f of rows) {
      offices += f.offices.length;
      for (const o of f.offices) cc.add(o.country_code);
    }
    return { offices, countries: cc.size };
  }, [rows]);
  const aria = (key: ColKey) => (sort.key === key ? (sort.dir === 1 ? 'ascending' : 'descending') : undefined);
  const arrow = (key: ColKey) => (sort.key === key ? (sort.dir === 1 ? ' ↓' : ' ↑') : '');

  // The filters in force (other than the categories, whose chips show themselves), each removable on its own.
  type Chip = { key: string; label: string; onClear: () => void };
  const shared = facetChips(facets, facetIx).map((c) => ({ ...c, onClear: () => onFacets(c.clear) }));
  const maybe: (Chip | false | '')[] = [
    s && { key: 'q', label: `“${q.trim()}”`, onClear: () => set({ q: '' }) },
    ...shared.filter((c) => c.key.startsWith('in:')),
    tierFilter && hasTiers && { key: 'tier', label: tierText(tierFilter), onClear: () => onTier('') },
    ...shared.filter((c) => !c.key.startsWith('in:')),
    savedOnly && { key: 'saved', label: 'Saved only', onClear: () => set({ saved: false }) },
  ];
  const chips = maybe.filter((c): c is Chip => !!c);
  const filtered = chips.length > 0 || !allOn;
  const clearAll = () => {
    setFl((p) => ({ ...NONE, sort: p.sort, view: p.view }));
    onFacets(NO_FACETS);
    onTier('');
    onClearCats();
  };
  // Folded on phones, so the Filters button counts what's set behind it (Hiring interns or grads stays in view).
  const folded = facetCount(facets) - Number(earlyOnly) + Number(!!tierFilter) + Number(view === 'calendar');

  const sortOpts: [string, string][] = [
    ['prominence:1', 'Prominence'],
    ...(hasTiers ? [['tier:1', 'Tier'] as [string, string]] : []),
    ['aum:1', SIZE_LABEL],
    ['employees:1', 'Staff, most first'],
    ['employees:-1', 'Staff, fewest first'],
    ...(hasJobs
      ? [
          ['jobs:1', 'Open roles'] as [string, string],
          ['early:1', 'Early-career roles'] as [string, string],
        ]
      : []),
    ['offices:1', 'Offices'],
    ['countries:1', 'Countries'],
    ['founded:1', 'Newest'],
    ['founded:-1', 'Oldest'],
    ['name:1', 'Name'],
  ];
  const sortValue = `${sort.key}:${sort.dir}`;
  // A column clicked into an order the menu doesn't list still shows what it is.
  if (!sortOpts.some(([v]) => v === sortValue)) {
    const col = COLS.find((c) => c.key === sort.key);
    if (col) sortOpts.push([sortValue, `${col.label} (${sort.dir === 1 ? (col.num ? 'highest first' : 'A–Z') : col.num ? 'lowest first' : 'Z–A'})`]);
  }

  const clearBtn = (
    <button className="link clear-all" onClick={clearAll} title="Clear the search, every filter and the category chips">
      Clear all
    </button>
  );
  // "Clear all" ends the chips' row, wrapping with them; with no chips (categories only) it ends the count line.
  const activeChips = chips.length > 0 && <FilterChips chips={chips} after={clearBtn} />;

  return (
    <section className={`page dir${showFilters ? ' filters-open' : ''}`} style={{ paddingRight: rightInset }} aria-label="List of firms">
      <div className="dir-tools">
        <div className="dir-row">
          <label className="dir-search">
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" strokeWidth="1.7" />
              <path d="M12.6 12.6 17 17" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
            </svg>
            <input
              ref={input}
              type="search"
              value={q}
              onChange={(e) => set({ q: e.target.value })}
              // Enter opens the first row (the best match, in the default order).
              onKeyDown={(e) => {
                if (e.key === 'Enter' && s && rows[0]) onSelect(rows[0].id);
              }}
              placeholder={`Filter by name or tag (${VERTICAL.tagExamples}…)`}
              aria-label="Filter firms"
              title="Enter opens the first row"
            />
          </label>
          <button className="btn filters-btn" onClick={() => setShowFilters((v) => !v)} aria-expanded={showFilters} aria-controls="dir-filters dir-facets">
            Filters
            {folded > 0 && <span className="count">{folded}</span>}
          </button>
          <div className="dir-where" id="dir-filters">
            <PlacePicker x={facets} ix={facetIx} onChange={onFacets} counts={optCounts} />
            {tiers.size > 0 && (
              <select value={tierFilter} onChange={(e) => onTier(e.target.value)} aria-label="Tier" className="tier-select" title="Shared with the map’s tier menu">
                <option value="">Any tier or none</option>
                <option value="ranked">Ranked firms only</option>
                <TierOptions boards={boards ?? []} />
                <option value="unranked">Not ranked</option>
              </select>
            )}
          </div>
        </div>
        <div className="dir-row dir-facets" id="dir-facets">
          <FacetSelects x={facets} ix={facetIx} onChange={onFacets} hasJobs={hasJobs} counts={optCounts} />
        </div>
        <div className="dir-row">
          <CatChips cats={cats} counts={counts} where={filtered ? 'matching' : 'in the dataset'} onToggle={onToggleCat} onClear={onClearCats} onSet={onSetCats} compact />
          <FilterPresets cats={cats} onSetCats={onSetCats ?? ((keys) => { onClearCats(); keys.forEach(onToggleCat); })} onClearCats={onClearCats} facets={facets} onFacets={onFacets} tier={tierFilter} onTier={onTier} />
        </div>
        {activeChips && <div className="dir-row dir-active">{activeChips}</div>}
        <div className="dir-row dir-meta">
          <p aria-live="polite">
            {filtered ? `${rows.length.toLocaleString()} of ${plural(firms.length, UNIT)}` : plural(firms.length, UNIT)}
            {rows.length > 0 && (
              <span className="muted reach">
                {' '}
                · {plural(reach.offices, 'office')} in {plural(reach.countries, 'country')}
              </span>
            )}
            {byMatch && <span className="muted"> · best match first</span>}
            {sort.key === 'prominence' && !byMatch && (
              <span className="muted" title={`A mix of headcount, ${VERTICAL.size === 'aum' ? 'AUM' : VERTICAL.size === 'funding' ? 'funding raised' : 'AUM or funding raised'} and office footprint, on log scales`}>
                {' '}
                · biggest first
              </span>
            )}
            {filtered && !activeChips && clearBtn}
          </p>
          {hasJobs && (
            <button
              className={`btn save-filter${earlyOnly ? ' on' : ''}`}
              aria-pressed={earlyOnly}
              onClick={() => onFacets({ early: !earlyOnly })}
              title="Only firms with internship or graduate roles open now"
            >
              Hiring interns or grads
            </button>
          )}
          <button
            className={`btn save-filter${savedOnly ? ' on' : ''}`}
            aria-pressed={savedOnly}
            onClick={() => set({ saved: !savedOnly })}
            title="Show only the firms you've starred (kept in this browser)"
          >
            {savedOnly ? '★' : '☆'} Saved <span className="count">{saved.size}</span>
          </button>
          {saved.size >= 2 && (
            <button className="btn save-filter" onClick={onCompare} title="Your saved firms side by side">
              Compare saved
            </button>
          )}
          <label className="sort dir-sort">
            <span>Sort</span>
            <select
              value={sortValue}
              onChange={(e) => {
                const [key, dir] = e.target.value.split(':');
                set({ sort: { key: key as ColKey, dir: Number(dir) as 1 | -1 } });
              }}
            >
              {sortOpts.map(([v, text]) => (
                <option key={v} value={v}>
                  {text}
                </option>
              ))}
            </select>
          </label>
          {hasDates && (
            <div className="view-switch" role="tablist" aria-label="View">
              <button role="tab" aria-selected={view === 'table'} className={view === 'table' ? 'on' : undefined} onClick={() => set({ view: 'table' })}>
                Table
              </button>
              <button role="tab" aria-selected={view === 'calendar'} className={view === 'calendar' ? 'on' : undefined} onClick={() => set({ view: 'calendar' })} title="Recruiting calendar: when applications open">
                Calendar
              </button>
            </div>
          )}
          <button className={`btn summary-btn${summary ? ' on' : ''}`} onClick={toggleSummary} aria-pressed={summary} aria-controls="dir-summary" title="Counts, top countries and cities, and founding years for the companies listed">
            Summary
          </button>
          {view === 'table' && (
            <div className="col-menu" ref={colMenuRef}>
              <button className="btn" onClick={() => setColMenu((v) => !v)} aria-expanded={colMenu} aria-controls="col-pop" title="Choose the table's columns">
                Columns
              </button>
              {colMenu && (
                <div className="col-pop" id="col-pop" role="group" aria-label="Columns to show">
                  {available
                    .filter((c) => c.key !== 'name')
                    .map((c) => (
                      <label key={c.key} title={sparse.has(c.key) && !forcedCols.has(c.key) ? 'Hidden: under 5% of the firms shown have a value' : undefined}>
                        <input type="checkbox" checked={isShown(c.key)} onChange={(e) => toggleCol(c.key, e.target.checked)} />
                        {c.label}
                        {sparse.has(c.key) && <span className="muted col-sparse"> · few values</span>}
                      </label>
                    ))}
                  <button className="link" onClick={resetCols}>
                    Default columns
                  </button>
                </div>
              )}
            </div>
          )}
          <button className="btn" onClick={download} disabled={!rows.length} title="Download these firms as a spreadsheet (CSV)">
            Download CSV
          </button>
        </div>
      </div>

      <div className="dir-scroll" ref={scroller}>
        {summary && (
          <div id="dir-summary">
            <Insights
              rows={rows}
              jobs={jobs}
              places={facets.places}
              onPlace={(p) => onFacets({ places: [...facets.places.filter((x) => x !== p), p] })}
              founded={facets.founded}
              onFounded={(r) => onFacets({ founded: r })}
            />
          </div>
        )}
        {view === 'calendar' ? (
          <Calendar firms={rows} logos={logos} careers={jobs} tiers={tiers} selectedId={selectedId} onSelect={onSelect} />
        ) : rows.length ? (
          <table className="dir-table">
            <thead>
              <tr>
                <th className="c-rank" aria-label="Position">
                  #
                </th>
                {cols.map((c) => (
                  <th key={c.key} className={`c-${c.key}${c.num ? ' num' : ''}`} aria-sort={aria(c.key)}>
                    <button onClick={() => sortBy(c.key)} title={c.title ? `${c.title}. Click to sort.` : `Sort by ${c.label.toLowerCase()}`}>
                      {c.label}
                      <span className="arrow">{arrow(c.key)}</span>
                    </button>
                  </th>
                ))}
                <th className="c-save">
                  <span className="sr-only">Saved</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.slice(0, limit).map((f, i) => {
                const aum = sizeFigure(f);
                const countries = countriesOf(f);
                const t = tiers.get(f.id);
                const p = hasPay ? payOf(pay[f.id]) : {};
                const c = jobs.get(f.id);
                const why = matches?.get(f);
                return (
                  <tr key={f.id} data-id={f.id} className={selectedId === f.id ? 'on' : undefined} onClick={() => onSelect(f.id)}>
                    <td className="c-rank">{i + 1}</td>
                    <td className="c-name">
                      <button onClick={(e) => (e.stopPropagation(), onSelect(f.id))}>
                        <Logo firm={f} logos={logos} size={28} />
                        <span className="r-main">
                          <span className="r-name">
                            {f.name}
                            {saved.has(f.id) && status?.get(f.id) && <span className={`app-status s-${status.get(f.id)}`}>{statusLabel(status.get(f.id))}</span>}
                          </span>
                          {/* On phones the other columns are hidden, so the type and HQ go under the name. */}
                          <span className={`r-sub${f.native_name ? '' : ' phone-only'}`}>
                            <span className="phone-only">
                              <span className="swatch" style={{ background: tc(CAT[f.category].color) }} />
                              {CAT[f.category].short} · {f.hq_city}
                              {f.native_name && ' · '}
                            </span>
                            {f.native_name && <span className="native-inline">{f.native_name}</span>}
                          </span>
                          {/* Why a row matched the search when it wasn't by its name ("product ChatGPT", "founder …"). */}
                          {why?.alias && (
                            <span className="r-sub r-why">
                              {why.via ?? 'aka'} {why.alias}
                            </span>
                          )}
                        </span>
                      </button>
                    </td>
                    {show('tier') && (
                      <td className="c-tier">
                        {t ? (
                          <span title={`Tier ${t.tier} on the ${t.board.toLowerCase()} tier list. ${t.why}`}>
                            <span className={`tier-badge t-${t.rank}`}>{t.tier}</span>
                            {t.board !== 'Global' && <span className="tier-board">{t.board}</span>}
                          </span>
                        ) : f.sector === 'quant' ? (
                          // Untiered quant firm; the other datasets have no tier list, so their cell stays empty.
                          <span className="muted" title="Not on the tier list">·</span>
                        ) : null}
                      </td>
                    )}
                    {show('category') && (
                    <td className="c-category">
                      <span className="swatch" style={{ background: tc(CAT[f.category].color) }} />
                      {CAT[f.category].short}
                    </td>
                    )}
                    {show('hq') && (
                    <td className="c-hq" title={`${f.hq_city}, ${f.hq_country}`}>
                      {f.hq_city}
                      <span className="muted">, {f.hq_country}</span>
                    </td>
                    )}
                    {show('offices') && (
                    <td className="c-offices num" title={`${plural(f.offices.length, 'office')} in ${countries === 1 ? '1 country' : `${countries} countries`}`}>
                      {f.offices.length}
                    </td>
                    )}
                    {show('countries') && <td className="c-countries num">{countries}</td>}
                    {show('founded') && <td className="c-founded num">{f.founded ?? <span className="muted">—</span>}</td>}
                    {show('aum') && (
                    <td className={`c-aum num${aum?.listed ? ' listed' : ''}`} title={aum?.title}>
                      {aum ? (
                        <>
                          {aum.text}
                          {aum.tag && <span className="r-tag">{aum.tag}</span>}
                        </>
                      ) : (
                        <span className="muted">—</span>
                      )}
                    </td>
                    )}
                    {show('employees') && <td className="c-employees num">{fmtInt(f.employees) ?? <span className="muted">—</span>}</td>}
                    {show('jobs') && (
                      <td
                        className="c-jobs num"
                        title={[c?.jobs != null && `${c.jobs} open roles`, c?.early && `${c.early} internship or graduate`, c?.careers && 'click for the careers page'].filter(Boolean).join(', ') || undefined}
                      >
                        {/* The count links straight to the firm's careers page, one click from the list. */}
                        {c?.careers ? (
                          <a
                            className="jobs-link"
                            href={c.careers}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            aria-label={`${f.name} careers page${c.jobs != null ? `, ${c.jobs} open roles` : ''} (opens in a new tab)`}
                          >
                            {c.jobs ?? 'Careers'}
                          </a>
                        ) : (
                          (c?.jobs ?? <span className="muted">—</span>)
                        )}
                        {!!c?.early && (
                          <span className="jobs-early">
                            <span aria-hidden="true"> · </span>
                            <span className="sr-only">, early-career: </span>
                            {c.early}
                          </span>
                        )}
                      </td>
                    )}
                    {show('early') && <td className="c-early num">{c?.early ?? <span className="muted">—</span>}</td>}
                    {show('grad') && (
                      <td className="c-grad num" title={p.grad ? `${p.grad.label}: ${p.grad.text} (${p.grad.note})` : undefined}>
                        {p.grad ? (
                          <>
                            {p.grad.kind === 'base' ? `≤${p.grad.text.replace('up to ', '')}` : p.grad.text}
                            <span className="r-tag">{p.grad.kind}</span>
                          </>
                        ) : (
                          <span className="muted">—</span>
                        )}
                      </td>
                    )}
                    {show('intern') && (
                      <td className="c-intern num" title={p.intern ? `${p.intern.label} (${p.intern.note})` : undefined}>
                        {p.intern ? p.intern.text : <span className="muted">—</span>}
                      </td>
                    )}
                    {show('founders') && (
                      <td className="c-founders c-text" title={(f.founders ?? []).join(', ') || undefined}>
                        {f.founders?.length ? f.founders.join(', ') : <span className="muted">—</span>}
                      </td>
                    )}
                    {show('products') && (
                      <td className="c-products c-text" title={[...(f.products ?? []), ...(f.notable_models ?? [])].join(', ') || undefined}>
                        {f.products?.length || f.notable_models?.length ? [...(f.products ?? []), ...(f.notable_models ?? [])].join(', ') : <span className="muted">—</span>}
                      </td>
                    )}
                    {show('website') && (
                      <td className="c-website">
                        {f.website ? (
                          <a href={f.website} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()} aria-label={`${f.name} website (opens in a new tab)`}>
                            {hostOf(f.website)}
                            <span aria-hidden="true"> ↗</span>
                          </a>
                        ) : (
                          <span className="muted">—</span>
                        )}
                      </td>
                    )}
                    <td className="c-save">
                      {onToggleCmp && (
                        <button
                          className={`cmp-toggle${cmpSet.has(f.id) ? ' on' : ''}`}
                          aria-pressed={cmpSet.has(f.id)}
                          aria-label={cmpSet.has(f.id) ? `Take ${f.name} out of Compare` : `Add ${f.name} to Compare`}
                          title={cmpSet.has(f.id) ? 'In Compare: click to take it out' : 'Add to Compare'}
                          onClick={(e) => {
                            e.stopPropagation();
                            onToggleCmp(f.id);
                          }}
                        >
                          <svg viewBox="0 0 20 20" aria-hidden="true">
                            <rect x="2.5" y="4" width="6.5" height="12" rx="1.5" fill={cmpSet.has(f.id) ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.5" />
                            <rect x="11" y="4" width="6.5" height="12" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
                          </svg>
                        </button>
                      )}
                      <button
                        className={`star${saved.has(f.id) ? ' on' : ''}`}
                        aria-pressed={saved.has(f.id)}
                        aria-label={saved.has(f.id) ? `Remove ${f.name} from your shortlist` : `Save ${f.name}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleSaved(f.id);
                        }}
                      >
                        {saved.has(f.id) ? '★' : '☆'}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        ) : (
          <div className="empty-note">
            {savedOnly && !saved.size ? (
              <p>No saved firms yet. Star a firm (☆) to add it to your shortlist.</p>
            ) : (
              <>
                <p>No {UNITS} match {chips.length + Number(!allOn) > 1 ? 'all of these filters' : 'this filter'}. Remove one to widen the list:</p>
                {activeChips}
                <button className="btn" onClick={clearAll}>
                  Clear all filters
                </button>
              </>
            )}
          </div>
        )}
        {view === 'table' && rows.length > limit && (
          <div ref={sentinel} className="dir-more">
            <button className="more" onClick={() => setLimit((l) => l + PAGE * 2)}>
              Show more ({(rows.length - limit).toLocaleString()} left)
            </button>
          </div>
        )}
        <p className="fine dir-foot">
          {VERTICAL.size !== 'funding' &&
            'AUM marked “gross” is the SEC’s regulatory figure, which includes borrowed money; “≥” is the bottom of a Chinese size band. Prop firms trade their own money, so they have no AUM. '}
          {VERTICAL.size === 'mixed' && 'Companies outside the quant dataset show funding raised instead. '}
          {VERTICAL.size !== 'aum' && 'Funding is total equity raised as reported; public companies and divisions of larger companies have none.'}
          {VERTICAL.parts.some((p) => p.key === 'consulting') && ' Nor do partnerships, which most consulting and audit firms are.'}
        </p>
      </div>
    </section>
  );
}
