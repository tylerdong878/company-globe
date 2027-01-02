import { lazy, startTransition, Suspense, useCallback, useEffect, useMemo, useRef, useState, type ComponentType, type PointerEvent as RPointerEvent } from 'react';
import CatChips from './CatChips';
import Directory from './Directory';
import FirmDetail from './FirmDetail';
import FirmList, { type Row } from './FirmList';
import type { Camera, MapApi, Padding, View } from './MapView';
import { readDensity, type Density } from './map/densityMode';
import { homeCamera } from './camera';
import { facetCount, facetCounts, facetIndex, facetsOk, MapFilters, NO_FACETS, readFacets, sameFacets, writeFacets, type Facets } from './Facets';
import Search from './Search';
import { similarFirms } from './similar';
import { plural, SIZE_LABEL, sizeFigure, sizeValue, UNIT, UNITS } from './format';
import { SECTOR_COLOR, SECTOR_KEY, sectorRing, VERTICAL, VERTICALS, verticalHref, type Vertical } from './vertical';
import { loadCareers, type Careers, type CareersData } from './careers';
import { registerSectors, useSaved } from './saved';
import { loadTiers, tierFilterOk, tierIndex, type TierData } from './tiers';
import TierOptions from './TierOptions';
import { useRecent } from './recent';
import CompareTray, { CMP_MAX } from './CompareTray';
import { csvOf, downloadCsv } from './csv';
import Features from './Features';
import FilterPresets from './filters/Presets';
import ThemeToggle from './theme/ThemeToggle';
import { featureParams, openCity } from './explore';
import { buildPointIndex, officesInView } from './perf/inView';
import PhoneKey from './mapkey/PhoneKey';
import {
  buildCities,
  CATEGORIES,
  catsOf,
  firmWeight,
  loadFirms,
  loadLogos,
  MERGED,
  type CategoryKey,
  type City,
  type Firm,
  type LogoIndex,
  type Office,
} from './data';

// The leader-line logo poster is an extra; load it the first time someone opens one (or hovers its button).
const loadPoster = () => import('./CityMap');
const CityMap = lazy(loadPoster);
/** A page whose code loads on demand. Once loaded it renders at once: React.lazy would otherwise suspend on its first
 *  render even with the code already here, and show the fallback for a few hundred milliseconds. */
function lazyPage<P extends object>(load: () => Promise<{ default: ComponentType<P> }>) {
  let mod: { default: ComponentType<P> } | null = null;
  const get = () => load().then((m) => (mod = m));
  // A thenable that settles synchronously, so React takes the module without suspending.
  const C = lazy(() => (mod ? ({ then: (ok: (m: typeof mod) => void) => ok(mod) } as unknown as Promise<{ default: ComponentType<P> }>) : get()));
  return [C, get] as const;
}
// The tier list and Compare aren't on the first screen: their code loads when one opens, or once the map is up. (The
// List stays in the main bundle: it is small, and a List link must show its rows with the data, not after.)
const [TierList, loadTierList] = lazyPage(() => import('./TierList'));
const [Compare] = lazyPage(() => import('./Compare'));
const [Shortcuts] = lazyPage(() => import('./Shortcuts'));
// The Stats view (charts of the filtered companies) loads when it is opened.
const [Stats, loadStats] = lazyPage(() => import('./Stats'));
// The map is most of the app's code (MapLibre). main.tsx starts loading it at once when the first page is the map; a
// List or tier-list link leaves it until the map is opened (or fetches it in the background once the page is up).
const [MapView, loadMapView] = lazyPage(() => import('./MapView'));

const PANEL_W = 380;
const GAP = 12;
/** Room for the view tabs over the top of the map, and for the Compare tray over its bottom (heights, px). */
const TABS_H = 52;
const TRAY_H = 54;
const BREAK = 760;
const PEEK_H = 176;

const PosterIcon = () => (
  <svg viewBox="0 0 20 20" aria-hidden="true">
    <rect x="2.5" y="3.5" width="15" height="13" rx="2" fill="none" stroke="currentColor" strokeWidth="1.6" />
    <path d="M6 8h3M6 11h5M13 8h1M13 11h1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

const KeysIcon = () => (
  <svg viewBox="0 0 20 20" aria-hidden="true">
    <rect x="2" y="5" width="16" height="10" rx="2" fill="none" stroke="currentColor" strokeWidth="1.5" />
    <path d="M5 8.2h1M8 8.2h1M11 8.2h1M14 8.2h1M6.5 11.8h7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

const byWeight = (a: Row, b: Row) => firmWeight(b.firm) - firmWeight(a.firm);
// Each sort names the figure shown on the right of the rows, so the column is labelled and never looks like a broken sort.
const SORTS = {
  prominence: { label: 'Prominence', cmp: byWeight, column: SIZE_LABEL, metric: sizeFigure },
  aum: {
    label: SIZE_LABEL,
    cmp: (a: Row, b: Row) => (sizeValue(b.firm) ?? -1) - (sizeValue(a.firm) ?? -1) || byWeight(a, b),
    column: SIZE_LABEL,
    metric: sizeFigure,
  },
  offices: {
    label: 'Offices',
    cmp: (a: Row, b: Row) => b.firm.offices.length - a.firm.offices.length || byWeight(a, b),
    column: 'Offices',
    metric: (f: Firm) => ({ text: String(f.offices.length) }),
  },
  newest: {
    label: 'Newest',
    cmp: (a: Row, b: Row) => (b.firm.founded ?? 0) - (a.firm.founded ?? 0) || byWeight(a, b),
    column: 'Founded',
    metric: (f: Firm) => (f.founded ? { text: String(f.founded) } : null),
  },
  name: { label: 'Name', cmp: (a: Row, b: Row) => a.firm.name.localeCompare(b.firm.name), column: SIZE_LABEL, metric: sizeFigure },
};
type SortKey = keyof typeof SORTS;

type Page = 'map' | 'list' | 'tiers' | 'stats';
const PAGES: { key: Page; label: string }[] = [
  { key: 'map', label: 'Map' },
  { key: 'list', label: 'List' },
  // Every view has a tier list: by size everywhere, plus the pooled employer tiers where there is a tier list.
  { key: 'tiers', label: 'Tier list' },
  { key: 'stats', label: 'Stats' },
];

/** Switches between the datasets (quant firms, AI companies); each has its own page load and state. */
function VerticalSwitch({ compact }: { compact?: boolean }) {
  return (
    <select
      className="vertical-switch"
      value={VERTICAL.key}
      aria-label="Which companies"
      title="Show all companies, or only quant firms or AI companies"
      onChange={(e) => {
        location.href = verticalHref(e.target.value as Vertical['key']);
      }}
    >
      {VERTICALS.map((v) => (
        <option key={v.key} value={v.key}>
          {compact ? v.short : v.label}
        </option>
      ))}
    </select>
  );
}

const CAT_KEYS = new Set(CATEGORIES.map((c) => c.key));

/** The URL hash: the page, the open firm, the camera, the category chips (`cat=cta,crypto_quant`, shared by every
 *  page) and the List's own filters (`params`, read by Directory). */
function readHash(hash = location.hash): { firm: string | null; at: Camera | null; page: Page; cats: CategoryKey[]; params: URLSearchParams; cmp: string[] | null } {
  const p = new URLSearchParams(hash.slice(1));
  const at = p.get('at')?.split(',').map(Number);
  const v = p.get('v');
  // An open comparison (`cmp=a,b,c`): the companies picked to compare, shown side by side on arrival.
  const cmp = (p.get('cmp') ?? '').split(',').filter(Boolean).slice(0, CMP_MAX);
  return {
    firm: p.get('firm'),
    at: at && at.length === 3 && at.every(Number.isFinite) ? { lat: at[0], lng: at[1], zoom: at[2] } : null,
    page: v === 'list' || v === 'tiers' || v === 'stats' ? v : 'map',
    cats: (p.get('cat') ?? '').split(',').filter((k) => CAT_KEYS.has(k)),
    params: p,
    cmp: cmp.length ? cmp : null,
  };
}

/** The companies picked to compare, kept in this browser between visits. */
const CMP_KEY = `${VERTICAL.storage || 'cg-all'}-compare`;
const readCmp = (): string[] => {
  try {
    const v = JSON.parse(localStorage.getItem(CMP_KEY) ?? '[]');
    return Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string').slice(0, CMP_MAX) : [];
  } catch {
    return [];
  }
};
/** The tier filter from a hash (only where there is a tier list). */
const readTier = (p: URLSearchParams) => (VERTICAL.tiersUrl ? (p.get('tier') ?? '') : '');
const catSet = (keys: CategoryKey[]) => new Set(keys.length === CATEGORIES.length ? [] : keys);

// A link to the List or the tier list needs that page's code straight away: fetch it alongside the firm data.
{
  const first = readHash().page;
  if (first === 'tiers') void loadTierList();
  if (first === 'stats') void loadStats();
  // main.tsx already has the map's code for a map-first visit; take it now, so the map renders without suspending.
  if (first === 'map') void loadMapView();
}

const store = {
  get: (k: string) => {
    try {
      return localStorage.getItem(k);
    } catch {
      return null;
    }
  },
  set: (k: string, v: string) => {
    try {
      localStorage.setItem(k, v);
    } catch {
      // Private mode or blocked storage: the hint just shows again next time.
    }
  },
};

/** Run a camera move after React has rendered the state change that triggered it, so the map padding is current. */
const afterRender = (fn: () => void) => requestAnimationFrame(() => requestAnimationFrame(fn));
/** The shortest gap between "in view" list rebuilds during a burst of camera moves (see onView). */
const VIEW_GAP = 150;

export default function App() {
  const [firms, setFirms] = useState<Firm[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [logos, setLogos] = useState<LogoIndex>({});
  // Empty means "all categories"; otherwise only the chosen ones are shown.
  const [cats, setCats] = useState<Set<CategoryKey>>(() => catSet(readHash().cats));
  const [selectedId, setSelectedId] = useState<string | null>(() => readHash().firm);
  const [pick, setPick] = useState<{ ids: string[]; place: string } | null>(null);
  const [view, setView] = useState<View | null>(null);
  const [hoverId, setHoverId] = useState<string | null>(null);
  const [mapHoverId, setMapHoverId] = useState<string | null>(null);
  const [hoverOffice, setHoverOffice] = useState<Office | null>(null);
  const [posterKey, setPosterKey] = useState<string | null>(null);
  const [size, setSize] = useState(() => ({ w: window.innerWidth, h: window.innerHeight }));
  const [panelOpen, setPanelOpen] = useState(true);
  const [detent, setDetent] = useState<0 | 1 | 2>(() => (readHash().firm ? 1 : 0));
  const [drag, setDrag] = useState<number | null>(null);
  const [sort, setSort] = useState<SortKey>('prominence');
  const [showKey, setShowKey] = useState(false);
  const [hint, setHint] = useState(() => !store.get('cg-hint-seen'));
  const [page, setPage] = useState<Page>(() => readHash().page);
  // Pages stay mounted once opened, so their filters and scroll survive a trip to the map.
  const [visited, setVisited] = useState<Set<Page>>(() => new Set([readHash().page]));
  const [tierData, setTierData] = useState<TierData | null>(null);
  const tiers = useMemo(() => tierIndex(tierData), [tierData]);
  const { saved, toggle: toggleSaved, status, setStatus } = useSaved();
  const [careers, setCareers] = useState<CareersData | null>(null);
  // The Compare dialog: of the saved firms, or of the companies picked for it (the tray; a `cmp=` link opens it).
  const [comparing, setComparing] = useState<false | 'saved' | 'picked'>(() => (readHash().cmp ? 'picked' : false));
  const [cmpIds, setCmpIdsState] = useState<string[]>(() => readHash().cmp ?? readCmp());
  const setCmpIds = useCallback((fn: (prev: string[]) => string[]) => {
    setCmpIdsState((prev) => {
      const next = fn(prev).slice(-CMP_MAX);
      store.set(CMP_KEY, JSON.stringify(next));
      return next;
    });
  }, []);
  // A link from a one-dataset view may name a copy of a company the combined view merged: compare by the entry's id.
  const toggleCmp = useCallback(
    (id: string) =>
      setCmpIds((prev) => {
        const ids = [...new Set(prev.map((x) => MERGED.get(x) ?? x))];
        return ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id];
      }),
    [setCmpIds],
  );
  const [showHelp, setShowHelp] = useState(false);
  // The company search as a dialog, for the List and Tier-list pages (the map has its own box in the panel).
  const [pageSearch, setPageSearch] = useState(false);
  const pageSearchRef = useRef<HTMLDivElement>(null);
  const { recent, push: pushRecent, clear: clearRecent } = useRecent();
  const apiRef = useRef<MapApi | null>(null);
  // A camera move runs once React has rendered (so the map's padding is current); while the map's code is still
  // loading, or the map hasn't been opened yet, it waits for the map's first view.
  const pendingMap = useRef<((m: MapApi) => void) | null>(null);
  const mapDo = useCallback(
    (fn: (m: MapApi) => void) =>
      afterRender(() => {
        if (apiRef.current) fn(apiRef.current);
        else pendingMap.current = fn;
      }),
    [],
  );
  // The place, size, founded, listing and careers filters: shared by the map panel and the List, kept in the hash.
  const [facets, setFacets] = useState<Facets>(() => readFacets(readHash().params));
  const patchFacets = useCallback((patch: Partial<Facets>) => setFacets((f) => ({ ...f, ...patch })), []);
  const bodyRef = useRef<HTMLDivElement>(null);
  const pushedRef = useRef(false);
  const wide = size.w > BREAK;
  const [boot] = useState(readHash);
  const [start] = useState<Camera>(() => boot.at ?? homeCamera(window.innerWidth > BREAK));

  useEffect(() => {
    loadFirms().then(
      (fs) => {
        registerSectors(fs);
        setFirms(fs);
        // A shared #firm= link without a camera position opens framed on that firm. (Read from the URL as it was
        // on arrival: the hash is rewritten as the app runs.) A link from a one-dataset view may name a copy of a
        // company the combined view merged.
        const want = boot.firm ? (MERGED.get(boot.firm) ?? boot.firm) : null;
        if (want && want !== boot.firm) setSelectedId((cur) => (cur === boot.firm ? want : cur));
        const f = want ? fs.find((x) => x.id === want) : undefined;
        if (f && !boot.at) window.setTimeout(() => mapDo((m) => m.showFirm(f)), 400);
        // Fetch the tier list's code while the viewer looks at the map (and the map's, when a List or tier-list link
        // opened first), so the tabs open at once.
        window.setTimeout(() => {
          if (PAGES.some((p) => p.key === 'tiers')) void loadTierList();
          void loadMapView();
        }, 1500);
      },
      (e) => setError(String(e.message ?? e)),
    );
    loadLogos().then(setLogos);
    loadTiers().then(setTierData);
    loadCareers().then(setCareers);
    const onResize = () => setSize({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const allOn = cats.size === 0;
  const shown = useCallback((k: CategoryKey) => allOn || cats.has(k), [allOn, cats]);
  // A company in several datasets shows when any of its categories does.
  const firmShown = useCallback((f: Firm) => catsOf(f).some(shown), [shown]);
  const activeCats = useMemo(() => (allOn ? new Set(CATEGORIES.map((c) => c.key)) : cats), [allOn, cats]);
  // A merged company answers to each of its copies' ids too (shortlists and links from one-dataset views).
  const byId = useMemo(
    () => new Map((firms ?? []).flatMap((f) => [f.id, ...(f.members ?? []).map((m) => m.id)].map((id) => [id, f] as const))),
    [firms],
  );
  // The tier filter, shared by the map panel's tier menu and the List and kept in the hash (`tier=`): '' all firms,
  // 'ranked' any tier, 'unranked', or a board and tier (see tierFilterOk). Ignored until there are tiers to filter by.
  const [tierFilter, setTierFilter] = useState(() => readTier(readHash().params));
  // How the map draws offices (`density=heat|columns`; pins by default).
  const [density, setDensity] = useState<Density>(() => readDensity(readHash().params));
  const tierNow = tiers.size ? tierFilter : '';
  const tierOk = useCallback((f: Firm) => tierFilterOk(tiers.get(f.id), tierNow), [tierNow, tiers]);
  const boards = useMemo(() => (tierData?.boards ?? []).map((b) => b.label), [tierData]);
  const jobs = useMemo(() => careers?.firms ?? new Map<string, Careers>(), [careers]);
  const facetOk = useCallback((f: Firm) => facetsOk(f, facets, jobs), [facets, jobs]);
  // The place menus and option counts, over the whole dataset (computed once for both the map panel and the List), built
  // only once something needs them: the List, a filter in force, or the map panel's menus opened.
  const [mapFiltersOpen, setMapFiltersOpen] = useState(false);
  const ixNeeded = visited.has('list') || visited.has('stats') || mapFiltersOpen || facetCount(facets) > 0;
  const facetIx = useMemo(() => facetIndex(ixNeeded ? (firms ?? []) : [], facets.mode, jobs), [ixNeeded, firms, facets.mode, jobs]);
  const filtered = useMemo(() => (firms ?? []).filter((f) => firmShown(f) && tierOk(f) && facetOk(f)), [firms, firmShown, tierOk, facetOk]);
  // While the panel's menus are open, each option counts the firms it would show with the other filters in force.
  const mapCounts = useMemo(
    () => (mapFiltersOpen && page === 'map' && firms ? facetCounts(firms, facetIx, facets, jobs, (f) => firmShown(f) && tierOk(f)) : undefined),
    [mapFiltersOpen, page, firms, facetIx, facets, jobs, firmShown, tierOk],
  );
  const cities = useMemo(() => buildCities(filtered), [filtered]);
  const allCities = useMemo(() => new Map(buildCities(firms ?? []).map((c) => [c.key, c])), [firms]);
  const selected = selectedId ? byId.get(selectedId) ?? null : null;
  const similar = useMemo(
    () => (selected && firms ? similarFirms(selected, firms, tiers).map((firm) => ({ firm, tier: tiers.get(firm.id) })) : undefined),
    [selected, firms, tiers],
  );
  // A tag on a firm card lists every firm with it: the List page, searched for that tag.
  const [dirQuery, setDirQuery] = useState<{ q: string; n: number } | null>(null);

  // The firms with an office in the visible part of the map, in the chosen order; per-category counts for the
  // chips (before the category filter); and the country most of the visible offices are in.
  const pointIx = useMemo(() => buildPointIndex(firms ?? []), [firms]);
  const { rows, officeCount, catCounts, country } = useMemo(() => {
    const out: Row[] = [];
    const counts = new Map<CategoryKey, number>();
    const countries = new Map<string, number>();
    let n = 0;
    for (const f of firms ?? []) {
      // The cheap tests first: a firm the tier or facet filters drop is skipped either way (perf/inView).
      if (!tierOk(f) || !facetOk(f)) continue;
      let places: string[] = [];
      let here: Office[] = f.offices;
      if (view && !view.global) {
        here = officesInView(pointIx, view, f);
        if (!here.length) continue;
        places = [...new Set(here.map((o) => o.city))];
      }
      for (const k of catsOf(f)) counts.set(k, (counts.get(k) ?? 0) + 1);
      if (!firmShown(f)) continue;
      out.push({ firm: f, places });
      n += here.length;
      if (view && !view.global) for (const o of here) countries.set(o.country, (countries.get(o.country) ?? 0) + 1);
    }
    out.sort(SORTS[sort].cmp);
    let top: string | null = null;
    let total = 0;
    for (const [c, k] of countries) {
      total += k;
      if (!top || k > countries.get(top)!) top = c;
    }
    // Name a country only when it clearly dominates the view.
    const dominant = top && view && view.zoom >= 3.4 && countries.get(top)! / total > 0.6 ? top : null;
    return { rows: out, officeCount: n, catCounts: counts, country: dominant };
  }, [firms, pointIx, firmShown, view, sort, tierOk, facetOk]);

  // The city the map is centred on, once zoomed in to city level.
  const focusCity = useMemo(() => {
    if (!view || view.zoom < 8.5) return null;
    let best: City | null = null;
    let bestD = Infinity;
    for (const c of cities) {
      if (c.firmCount < 3 || !view.contains(c.lng, c.lat)) continue;
      const d = Math.hypot(c.lat - view.lat, (c.lng - view.lng) * Math.cos((view.lat * Math.PI) / 180));
      if (d < bestD) {
        bestD = d;
        best = c;
      }
    }
    return best;
  }, [cities, view]);

  const poster = useMemo(() => {
    const full = posterKey ? allCities.get(posterKey) : undefined;
    if (!full) return null;
    const items = full.items.filter((i) => firmShown(i.firm));
    return { full, city: { ...full, items, firmCount: new Set(items.map((i) => i.firm.id)).size } };
  }, [posterKey, allCities, firmShown]);

  // Keep the URL shareable: the selected firm and the latest camera (updated on every move, even while the list
  // doesn't need to change).
  const camRef = useRef<Camera | null>(boot.at);
  const selRef = useRef(selectedId);
  selRef.current = selectedId;
  const pageRef = useRef(page);
  pageRef.current = page;
  const catsRef = useRef(cats);
  catsRef.current = cats;
  // The List's filters as hash parameters (Directory reports them); written while the List is showing.
  const listHashRef = useRef('');
  const facetsRef = useRef(facets);
  facetsRef.current = facets;
  const tierRef = useRef(tierFilter);
  tierRef.current = tierFilter;
  const densityRef = useRef(density);
  densityRef.current = density;
  const cmpRef = useRef<string[] | null>(null);
  cmpRef.current = comparing === 'picked' ? cmpIds : null;
  const writeHash = useCallback(() => {
    const p = new URLSearchParams();
    if (pageRef.current !== 'map') p.set('v', pageRef.current);
    if (pageRef.current === 'list') for (const [k, v] of new URLSearchParams(listHashRef.current)) p.append(k, v);
    // The shared filters, on every page (the tier list uses all but the tier menu).
    if (pageRef.current !== 'tiers' && tierRef.current) p.set('tier', tierRef.current);
    writeFacets(facetsRef.current, p);
    if (catsRef.current.size) p.set('cat', [...catsRef.current].join(','));
    if (selRef.current) p.set('firm', selRef.current);
    if (cmpRef.current?.length) p.set('cmp', cmpRef.current.join(','));
    if (densityRef.current !== 'pins') p.set('density', densityRef.current);
    // An open city panel or shared list (Features).
    for (const [k, v] of featureParams()) p.set(k, v);
    const c = camRef.current;
    if (c) p.set('at', `${c.lat.toFixed(3)},${c.lng.toFixed(3)},${c.zoom.toFixed(2)}`);
    const h = p.toString();
    history.replaceState(history.state, '', h ? `#${h}` : location.pathname + location.search);
  }, []);
  useEffect(writeHash, [selectedId, page, cats, facets, tierFilter, comparing, cmpIds, density, writeHash]);
  const onListHash = useCallback(
    (s: string) => {
      listHashRef.current = s;
      writeHash();
    },
    [writeHash],
  );
  // A link pasted into the open tab: its List filters, for Directory to take up.
  const [listSeed, setListSeed] = useState<{ p: URLSearchParams; n: number } | null>(null);
  // The hash a popstate arrived with, before re-rendering rewrites it (see below).
  const popHash = useRef<{ hash: string; at: number } | null>(null);
  // The tab title follows the page and the open firm, so tabs and history entries are easy to tell apart.
  useEffect(() => {
    const where = page === 'list' ? 'List' : page === 'tiers' ? 'Tier list' : page === 'stats' ? 'Stats' : null;
    document.title = [selected?.name, where, VERTICAL.key === 'all' ? 'Company Globe' : `Company Globe: ${VERTICAL.label}`].filter(Boolean).join(' · ');
  }, [selected, page]);

  // Each switch of page is a history entry, so the browser's Back and Forward step through them; `nav` is set when
  // Back or Forward (or a pasted link) is what changed the page, which must not add an entry of its own.
  const goPage = useCallback((p: Page, nav = false) => {
    if (!nav && p !== pageRef.current) {
      history.pushState(null, '', location.hash);
      // Closing a firm opened before the switch shouldn't step Back over the switch.
      pushedRef.current = false;
    }
    setPage(p);
    setVisited((v) => (v.has(p) ? v : new Set(v).add(p)));
    if (p !== 'map') setPosterKey(null);
  }, []);

  // From a page, "show on the map": switch back first, then move once the map has its padding again.
  const showOnMap = useCallback(
    (f: Firm) => {
      goPage('map');
      if (!wide) setDetent(1);
      mapDo((m) => m.showFirm(f));
    },
    [goPage, wide],
  );

  // The browser's Back button closes the firm details (one history entry per opened firm, not per switch). A new
  // link (pasted, or the hash edited) also arrives as a popstate, just before its hashchange: follow it here, while
  // the hash is still the new one, because re-rendering rewrites the hash from the app's state.
  const ownBackAt = useRef(-1e9);
  useEffect(() => {
    const onPop = () => {
      pushedRef.current = false;
      if (performance.now() - ownBackAt.current < 1000) {
        setSelectedId(null);
        return;
      }
      popHash.current = { hash: location.hash, at: performance.now() };
      const h = readHash();
      goPage(h.page, true);
      setSelectedId(h.firm);
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, [goPage]);

  // A link pasted into an open tab (or the hash edited by hand) changes only the hash, so the page doesn't reload:
  // follow it. Our own Back (closing a firm) also changes the hash; that one only needs the URL rewritten.
  useEffect(() => {
    const onHash = () => {
      if (performance.now() - ownBackAt.current < 1000) {
        ownBackAt.current = -1e9;
        writeHash();
        return;
      }
      // A hashchange right after a popstate is the same navigation (a popstate without a hash change has none).
      const pop = popHash.current && performance.now() - popHash.current.at < 500 ? popHash.current.hash : null;
      const h = readHash(pop ?? location.hash);
      popHash.current = null;
      goPage(h.page, true);
      if (h.firm) setSelectedId(h.firm);
      // The link's filters replace the current ones. Only a List link carries the List's own, so Back to the map keeps
      // them; map, List and tier-list links all carry the shared ones (a tier-list link has no tier menu, so it stays).
      setCats(catSet(h.cats));
      const next = readFacets(h.params);
      setFacets((cur) => (sameFacets(cur, next) ? cur : next));
      if (h.page !== 'tiers') setTierFilter(readTier(h.params));
      if (h.page === 'list') setListSeed((s) => ({ p: h.params, n: (s?.n ?? 0) + 1 }));
      if (h.cmp) {
        const ids = h.cmp;
        setCmpIds(() => ids);
        setComparing('picked');
      }
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, [writeHash, goPage, setCmpIds]);

  // Every company opened goes to the top of the recently viewed list (offered by the search box).
  useEffect(() => {
    if (selected) pushRecent(selected.id);
  }, [selected, pushRecent]);
  const recentFirms = useMemo(
    () => [...new Set(recent.map((id) => byId.get(id)).filter((f): f is Firm => !!f))].filter((f) => f.id !== selectedId),
    [recent, byId, selectedId],
  );
  const cmpFirms = useMemo(() => [...new Set(cmpIds.map((id) => byId.get(id)).filter((f): f is Firm => !!f))], [cmpIds, byId]);

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: 0 });
  }, [selectedId, pick]);

  const viewTimer = useRef(0);
  const viewAt = useRef(-1e9);
  const viewNext = useRef<View | null>(null);
  useEffect(() => () => window.clearTimeout(viewTimer.current), []);
  const onView = useCallback((v: View) => {
    camRef.current = { lat: v.lat, lng: v.lng, zoom: v.zoom };
    writeHash();
    // A camera move asked for before the map was up (a firm opened on the List, then "Show on the map").
    const todo = pendingMap.current;
    pendingMap.current = null;
    if (todo) mapDo(todo);
    const apply = (nv: View) =>
      startTransition(() =>
        // While the globe spins the "view" is still the whole world; don't rebuild the list every few seconds.
        setView((prev) => (prev?.global && nv.global && Math.abs(prev.zoom - nv.zoom) < 0.5 ? prev : nv)),
      );
    // A lone move updates the list at once; a burst of moves (keyboard or step-by-step panning) updates it at most
    // every VIEW_GAP ms and always ends on the latest view.
    const now = performance.now();
    if (!viewTimer.current && now - viewAt.current > VIEW_GAP) {
      viewAt.current = now;
      apply(v);
      return;
    }
    viewNext.current = v;
    if (!viewTimer.current)
      viewTimer.current = window.setTimeout(() => {
        viewTimer.current = 0;
        viewAt.current = performance.now();
        const nv = viewNext.current;
        viewNext.current = null;
        if (nv) apply(nv);
      }, VIEW_GAP);
  }, [writeHash, mapDo]);

  const dismissHint = useCallback(() => {
    setHint(false);
    store.set('cg-hint-seen', '1');
  }, []);

  useEffect(() => {
    if (!hint) return;
    const t = window.setTimeout(dismissHint, 12000);
    return () => window.clearTimeout(t);
  }, [hint, dismissHint]);

  const toggleCat = useCallback((k: CategoryKey) => {
    setCats((prev) => {
      const next = new Set(prev);
      if (next.has(k)) next.delete(k);
      else next.add(k);
      return next.size === CATEGORIES.length ? new Set() : next;
    });
  }, []);
  // The combined view's dataset buttons (any mix: quant + AI, and so on).
  const setCatSet = useCallback((keys: Set<CategoryKey>) => setCats(keys.size === CATEGORIES.length ? new Set() : keys), []);

  // One history entry per firm opened (the first, and each switch to another), so Back steps through them.
  const openFirm = useCallback((id: string) => {
    const prev = selRef.current;
    if ((!prev && !pushedRef.current) || (prev && prev !== id)) {
      history.pushState({ firm: id }, '', location.hash);
      pushedRef.current = true;
    }
    selRef.current = id;
    setSelectedId(id);
    setDetent((d) => (d === 0 ? 1 : d));
  }, []);

  const closeFirm = useCallback(() => {
    if (pushedRef.current) {
      ownBackAt.current = performance.now();
      history.back();
    } else setSelectedId(null);
  }, []);

  const searchFirm = useCallback(
    (f: Firm) => {
      openFirm(f.id);
      setPick(null);
      mapDo((m) => m.showFirm(f));
    },
    [openFirm],
  );

  const onTag = useCallback(
    (q: string) => {
      setPosterKey(null);
      setDirQuery((d) => ({ q, n: (d?.n ?? 0) + 1 }));
      goPage('list');
    },
    [goPage],
  );

  // A country picked in the search box: filter to the companies with an office there, and frame it.
  const searchCountry = useCallback(
    (cc: string) => {
      setFacets((f) => ({ ...f, mode: 'office', places: [`c:${cc}`] }));
      setPick(null);
      const pts = (firms ?? []).flatMap((f) => f.offices.filter((o) => o.country_code === cc).map((o) => [o.lng, o.lat] as [number, number]));
      if (pts.length) mapDo((m) => m.fitPoints(pts, 6));
    },
    [firms, mapDo],
  );

  const goTo = useCallback((lng: number, lat: number, zoom: number) => mapDo((m) => m.flyTo(lng, lat, zoom)), []);

  const goCity = useCallback(
    (c: Pick<City, 'lat' | 'lng'>) => {
      if (selectedId) closeFirm();
      setPick(null);
      setDetent(0);
      goTo(c.lng, c.lat, 11);
    },
    [selectedId, closeFirm, goTo],
  );

  const goOffice = useCallback(
    (o: Office) => {
      setPosterKey(null);
      goPage('map');
      if (!wide) setDetent(0);
      goTo(o.lng, o.lat, o.precision === 'address' ? 14 : 10.5);
    },
    [wide, goTo, goPage],
  );

  const goCountry = useCallback(
    (name: string) => {
      const pts = filtered.flatMap((f) => f.offices.filter((o) => o.country === name).map((o) => [o.lng, o.lat] as [number, number]));
      if (pts.length) mapDo((m) => m.fitPoints(pts, 6));
    },
    [filtered],
  );

  const reset = useCallback(() => {
    if (selectedId) closeFirm();
    setPick(null);
    setDetent(0);
    mapDo((m) => m.reset());
  }, [selectedId, closeFirm]);

  const pickMany = useCallback(
    (ids: string[], place: string) => {
      if (selectedId) closeFirm();
      setPick({ ids, place });
      setDetent((d) => (d === 0 ? 1 : d));
    },
    [selectedId, closeFirm],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      // The Compare dialog closes itself on Escape.
      if (e.key !== 'Escape' || comparing || /INPUT|SELECT/.test((e.target as HTMLElement).tagName)) return;
      if (showKey) setShowKey(false);
      else if (selectedId) closeFirm();
      else if (posterKey) setPosterKey(null);
      else if (pick) setPick(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedId, posterKey, pick, showKey, closeFirm, comparing]);

  // Off the map, Ctrl+K (Cmd+K) opens the company search from anywhere, even inside a box; so does "/" on the Tier
  // list (on the List, "/" filters the list, Directory).
  useEffect(() => {
    if (page === 'map' || poster || comparing || showHelp) return;
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      const palette = e.key.toLowerCase() === 'k' && (e.ctrlKey || e.metaKey) && !e.altKey;
      const slash = e.key === '/' && page === 'tiers' && !e.ctrlKey && !e.metaKey && !e.altKey && !/INPUT|TEXTAREA|SELECT/.test(t.tagName) && !t.isContentEditable;
      if (!palette && !slash) return;
      e.preventDefault();
      setPageSearch(true);
      // Already open: put the cursor back in its box.
      pageSearchRef.current?.querySelector('input')?.focus();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [page, poster, comparing, showHelp]);
  useEffect(() => {
    if (pageSearch) pageSearchRef.current?.querySelector('input')?.focus();
  }, [pageSearch]);
  useEffect(() => {
    if (page === 'map' || poster || comparing) setPageSearch(false);
  }, [page, poster, comparing]);

  // Single-key shortcuts (listed by the ? dialog, Shortcuts.tsx), off while typing in a box or a dialog is open.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || /INPUT|TEXTAREA|SELECT/.test(t.tagName) || t.isContentEditable) return;
      if (showHelp || comparing || poster || pageSearch) return;
      const k = e.key;
      if (k === '?') setShowHelp(true);
      else if (k === 'm' || k === 'M') goPage('map');
      else if (k === 'l' || k === 'L') goPage('list');
      else if ((k === 't' || k === 'T') && PAGES.some((p) => p.key === 'tiers')) goPage('tiers');
      else if (k === 'g' || k === 'G') goPage('stats');
      else if ((k === 's' || k === 'S') && selected) toggleSaved(selected.id);
      else if (k === 'C' && e.shiftKey) {
        if (cmpIds.length >= 2) setComparing('picked');
      } else if (k === 'c' && selected) toggleCmp(selected.id);
      else if (k === '0' && page === 'map') reset();
      else if (k === '[' && wide && page === 'map') setPanelOpen((o) => !o);
      else return;
      e.preventDefault();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [showHelp, comparing, goPage, selected, toggleSaved, toggleCmp, cmpIds.length, page, reset, wide, poster, pageSearch]);

  // Phone bottom sheet: three heights (peek, half, nearly full); drag the top area between them.
  const heights = [PEEK_H, Math.round(size.h * 0.5), Math.round(size.h * 0.9)] as const;
  const sheetH = drag ?? heights[detent];
  const dragState = useRef<{ y0: number; h0: number; lastY: number; lastT: number; vy: number; moved: boolean } | null>(null);
  const onSheetDown = (e: RPointerEvent) => {
    const t = e.target as HTMLElement;
    if (wide || t.closest('input, select, a, button:not(.grabber)') || (t.closest('.panel-body') && detent !== 0)) return;
    dragState.current = { y0: e.clientY, h0: sheetH, lastY: e.clientY, lastT: performance.now(), vy: 0, moved: false };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onSheetMove = (e: RPointerEvent) => {
    const d = dragState.current;
    if (!d) return;
    const dy = e.clientY - d.y0;
    if (Math.abs(dy) > 5) d.moved = true;
    const now = performance.now();
    d.vy = (e.clientY - d.lastY) / Math.max(1, now - d.lastT);
    d.lastY = e.clientY;
    d.lastT = now;
    if (d.moved) setDrag(Math.max(heights[0] - 40, Math.min(heights[2], d.h0 - dy)));
  };
  const onSheetUp = (e: RPointerEvent) => {
    const d = dragState.current;
    dragState.current = null;
    if (!d) return;
    if (!d.moved) {
      setDrag(null);
      if ((e.target as HTMLElement).closest('.grabber')) setDetent((x) => (x === 0 ? 1 : 0));
      else if (detent === 0) setDetent(1);
      return;
    }
    const h = d.h0 - (e.clientY - d.y0);
    let next = heights.reduce((best, hh, i) => (Math.abs(hh - h) < Math.abs(heights[best] - h) ? i : best), 0) as 0 | 1 | 2;
    // A flick moves one step in its direction even when it doesn't travel far.
    if (d.vy < -0.5 && next < 2 && heights[next] <= h) next = (next + 1) as 0 | 1 | 2;
    if (d.vy > 0.5 && next > 0 && heights[next] >= h) next = (next - 1) as 0 | 1 | 2;
    setDetent(next);
    setDrag(null);
  };

  // Camera moves (flyTo, fitBounds) keep pins out from under the UI: the view tabs at the top, the Compare tray at the
  // bottom, and the side panel (desktop) or the bottom sheet (phone).
  const tabsPad = poster ? 0 : TABS_H;
  const trayPad = cmpFirms.length > 0 && !comparing && !poster ? TRAY_H : 0;
  const padding: Padding = wide
    ? { top: tabsPad, right: 0, bottom: trayPad && trayPad + 18, left: panelOpen ? PANEL_W + GAP * 2 : 0 }
    : { top: tabsPad, right: 0, bottom: Math.min(heights[detent], heights[1]) + (trayPad && trayPad + GAP), left: 0 };

  const pickRows = useMemo<Row[]>(
    () =>
      (pick?.ids ?? [])
        .map((id) => byId.get(id))
        .filter((f): f is Firm => !!f)
        .sort((a, b) => firmWeight(b) - firmWeight(a))
        .map((firm) => ({ firm, places: [pick!.place] })),
    [pick, byId],
  );
  // The city of a "firms here" pick, for its "Every company in…" button (Features' city panel).
  const pickCity = useMemo(() => {
    if (!pick) return null;
    for (const r of pickRows) {
      const o = r.firm.offices.find((x) => x.city === pick.place);
      if (o) return `${o.city}|${o.country_code}`;
    }
    return null;
  }, [pick, pickRows]);

  if (error)
    return (
      <div className="splash load-error" role="alert">
        <div>
          <p>Couldn’t load the data: {error}</p>
          <p className="fine">Check your connection, then try again.</p>
          <button className="btn" style={{ pointerEvents: 'auto' }} onClick={() => location.reload()}>
            Try again
          </button>
        </div>
      </div>
    );

  const global = !view || view.global;
  const crumbs: { label: string; go?: () => void }[] = [{ label: 'World', go: global ? undefined : reset }];
  if (!global && country) crumbs.push({ label: country, go: focusCity ? () => goCountry(country) : undefined });
  if (focusCity) crumbs.push({ label: focusCity.name, go: () => openCity(focusCity.key) });
  if (!global && crumbs.length === 1) crumbs.push({ label: 'This area' });
  const liveMsg = `${plural(rows.length, UNIT)} ${global ? 'worldwide' : 'in view'}`;
  const onMap = page === 'map';
  const clearCats = () => setCats(new Set());
  const clearMapFilters = () => {
    setCats(new Set());
    setTierFilter('');
    setFacets(NO_FACETS);
  };
  // On a phone the tray and the hint sit just above the bottom sheet (not above the map padding, which counts the tray).
  const sheetTop = wide ? 0 : Math.min(heights[detent], heights[1]);
  const centred = wide ? { left: `calc(50% + ${padding.left / 2}px)` } : { bottom: sheetTop + GAP };
  // The first-visit hint sits above the Compare tray when there is one (they share the bottom centre).
  const trayUp = cmpFirms.length > 0 && !comparing && !poster;
  const hintStyle = trayUp ? { ...centred, bottom: (wide ? 18 : sheetTop + GAP) + 60 } : centred;

  return (
    <div className={`app${wide ? '' : ' phone'}`}>
      {/* A landmark for the map and its overlays (it doesn't change the layout: display: contents). */}
      <main className="map-main" aria-label="Map">
        {/* Mounted once the map has been shown: a List-first visit doesn't load MapLibre until it's needed. */}
        {visited.has('map') && (
        <Suspense fallback={null}>
        <MapView
          firms={filtered}
          logos={logos}
          selected={selected}
          hoverId={hoverId}
          hoverOffice={hoverOffice}
          padding={padding}
          start={start}
          apiRef={apiRef}
          onSelect={openFirm}
          onPickMany={pickMany}
          onView={onView}
          onHoverFirm={setMapHoverId}
          onInteract={dismissHint}
          paused={!onMap || !!poster}
          density={density}
          onDensity={setDensity}
        />
        </Suspense>
        )}
        {hint && onMap && firms && !selected && !focusCity && (
          <div className="hint" style={hintStyle}>
            {wide ? 'Drag to spin · scroll to zoom · click a bubble to zoom in · press / to search, ? for shortcuts' : 'Drag to spin · pinch to zoom · tap a bubble'}
            <button onClick={dismissHint} aria-label="Dismiss">
              ×
            </button>
          </div>
        )}
      </main>
      <div className="sr-only" aria-live="polite">
        {firms ? liveMsg : ''}
      </div>

      <aside
        className={`panel main${wide ? (panelOpen ? '' : ' closed') : ' sheet'}${drag != null ? ' dragging' : ''}`}
        style={wide ? undefined : { height: heights[2], transform: `translateY(${heights[2] - sheetH}px)` }}
        aria-label="Firms"
        onPointerDown={onSheetDown}
        onPointerMove={onSheetMove}
        onPointerUp={onSheetUp}
        onPointerCancel={onSheetUp}
      >
        {!wide && (
          <button className="grabber" aria-label={detent === 0 ? 'Expand the list' : 'Collapse the list'}>
            <span />
          </button>
        )}
        {(wide || detent === 2) && (
          <header className="panel-head">
            <button className="brand" onClick={reset} title="Back to the whole globe">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
                <path d="M2.5 12h19M12 2.5c3 3 3 16 0 19M12 2.5c-3 3-3 16 0 19" fill="none" stroke="currentColor" strokeWidth="1.3" />
              </svg>
              <h1>Company Globe</h1>
            </button>
            <VerticalSwitch compact={!wide} />
            <div className="head-actions">
              <ThemeToggle />
              <button className="icon-btn" onClick={() => setShowKey((s) => !s)} aria-expanded={showKey} aria-label="Map key and about the data" title="Map key and about the data">
                <svg viewBox="0 0 20 20" aria-hidden="true">
                  <circle cx="10" cy="10" r="7.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
                  <path d="M10 9v5M10 6.2v.1" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              </button>
              <button className="icon-btn" onClick={reset} title="Zoom out to the whole globe" aria-label="Zoom out to the whole globe">
                <svg viewBox="0 0 20 20" aria-hidden="true">
                  <circle cx="10" cy="10" r="7.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
                  <path d="M2.5 10h15M10 2.5c2.4 2.4 2.4 12.6 0 15M10 2.5c-2.4 2.4-2.4 12.6 0 15" fill="none" stroke="currentColor" strokeWidth="1.2" />
                </svg>
              </button>
            </div>
            {showKey && (
              <div className="key-pop" role="dialog" aria-label="Map key">
                <p>
                  <i
                    className="k-donut"
                    style={
                      VERTICAL.key === 'all' && firms ? { background: sectorRing(firms) } : undefined
                    }
                  />{' '}
                  <span>
                    A group of offices. The ring shows the mix of {VERTICAL.key === 'all' ? 'datasets' : 'categories'}; the number
                    counts offices. Click to zoom in.
                  </span>
                </p>
                {/* The ring's colours as a legend, in their fixed order (each swatch backed by its name). */}
                <ul className="key-legend" aria-label={VERTICAL.key === 'all' ? 'Dataset colours' : 'Category colours'} title={VERTICAL.key === 'all' ? SECTOR_KEY : undefined}>
                  {(VERTICAL.key === 'all'
                    ? VERTICAL.parts.map((v) => ({ key: v.key, label: v.label, color: SECTOR_COLOR[v.key as keyof typeof SECTOR_COLOR] }))
                    : CATEGORIES.map((c) => ({ key: c.key, label: c.label, color: c.color }))
                  ).map((x) => (
                    <li key={x.key}>
                      <span className="swatch" style={{ background: x.color }} />
                      {x.label}
                    </li>
                  ))}
                </ul>
                <p>
                  <i className="k-dot" /> An office at a known street address.
                </p>
                <p>
                  <i className="k-ring" /> Only the city is known, so it sits at the city centre.
                </p>
                <div className="about">
                  <h3>About the data</h3>
                  <p className="fine">
                    {firms ? `${firms.length.toLocaleString()} ${VERTICAL.noun}` : VERTICAL.label}: {VERTICAL.about}, with every
                    office we could confirm.
                  </p>
                  {VERTICAL.key === 'quant' || VERTICAL.key === 'all' ? (
                    <>
                      <p className="fine">
                        Offices, size and founding years come from the firms’ own sites, regulators’ registers and filings (SEC,
                        FCA, AMF, SEBI, CVM and others), exchange member lists and company registries. Founders and products
                        come from the firms’ own pages and Wikipedia, and street pins from national address services. Each
                        firm card lists its sources and how sure we are.
                      </p>
                      <p className="fine">
                        The tier list pools {tierData ? tierData.sources.length : 'dozens of'} public tier lists, rankings and
                        pay figures; its page explains the method. Open roles come from firms’ job boards and Kadoa’s open
                        quant jobs data.
                      </p>
                      {VERTICAL.key === 'all' && (
                        <p className="fine">
                          AI companies were found through Epoch AI’s model database, YC’s company directory and public lists,
                          then checked against a written rule for what counts as AI-native. Aerospace and defense companies
                          were found through Jonathan McDowell’s GCAT catalogue of space organisations, defense-industry
                          rankings and funding news. Semiconductor companies were found through revenue rankings, exchange
                          listings, Wikipedia’s list of chip fabs and funding news, quantum technology companies through
                          the companies’ own sites, exchange listings and funding news, and tech and software companies through
                          market-cap rankings, Wikipedia’s lists of unicorn startups and the companies’ own careers pages. Biotech and
                          pharma companies were found through market-cap rankings, exchange listings and funding news;
                          animal-research sites and high-containment labs are not mapped.
                          {VERTICAL.parts.some((p) => p.key === 'finance') &&
                            ' Finance firms were checked against a written rule for who is in; bank branches, ATMs and advisers’ storefronts are not mapped.'}
                          {VERTICAL.parts.some((p) => p.key === 'consulting') &&
                            ' Consulting and professional-services firms were checked against a written rule for who is in; client sites and government facilities are not mapped.'}
                          {VERTICAL.parts.some((p) => p.key === 'auto') &&
                            ' Automotive and mobility companies were checked against a written rule for who is in; test tracks and proving grounds are not mapped, and military-vehicle makers show offices only.'}
                          {VERTICAL.parts.some((p) => p.key === 'energy') &&
                            ' Energy and climate companies were checked against a written rule for who is in; only their offices and R&D centres are mapped, never refineries, power plants, nuclear sites, pipelines, substations, dams, LNG terminals or offshore platforms.'}
                          {VERTICAL.parts.some((p) => p.key === 'medtech') &&
                            ' Medical-device and healthtech companies were checked against a written rule for who is in; hospitals, clinics and other places where patients are seen are not mapped.'}
                          {VERTICAL.parts.some((p) => p.key === 'consumer') &&
                            ' Consumer goods and retail companies were checked against a written rule for who is in; only their offices, design studios and R&D centres are mapped, never shops, restaurants, hotels or warehouses.'}
                          {VERTICAL.parts.some((p) => p.key === 'industrial') &&
                            ' Industrial, materials and logistics companies were checked against a written rule for who is in; mines, smelters, hazardous chemical plants, ports, airports, rail yards and depots are not mapped, and companies with a defence line show offices only.'}
                          {VERTICAL.parts.some((p) => p.key === 'media') &&
                            ' Telecom, media and entertainment companies were checked against a written rule for who is in; exchanges, data centres, masts, ground stations, shops, printing plants and venues are not mapped.'}{' '}
                          The tier list covers quant firms only.
                        </p>
                      )}
                    </>
                  ) : VERTICAL.key === 'finance' ? (
                    <p className="fine">
                      Firms were checked one by one against a written rule for who is in (listed and worth $5bn or more; $100bn or
                      more under management for asset managers, $20bn for private equity and private credit, $5bn for hedge funds;
                      or 2,000 or more staff). Quant, multi-strategy and prop-trading firms are in the quant dataset, and fintech,
                      payments and crypto companies in the tech dataset. Offices, size and founding years come from the firms’ own
                      sites and annual reports; bank branches, ATMs and advisers’ storefronts are never mapped. Each card lists its
                      sources and how sure we are.
                    </p>
                  ) : VERTICAL.key === 'consulting' ? (
                    <p className="fine">
                      Firms were checked one by one against a written rule for who is in (listed and worth $5bn or more, 2,000 or
                      more staff, or $1bn or more in revenue; 500 or more staff or a Vault ranking for strategy and economic
                      consultancies). IBM is in the tech dataset, and Leidos and the CROs in their own datasets. Offices, size and
                      founding years come from the firms’ own sites and annual reports; client sites and government facilities
                      are never mapped. Each card lists its sources and how sure we are.
                    </p>
                  ) : VERTICAL.key === 'auto' ? (
                    <p className="fine">
                      Companies were checked one by one against a written rule for who is in (listed and worth $5bn or more,
                      2,000 or more staff, or valued at $1bn or more since 2021). Self-driving developers are in the AI dataset,
                      automotive chip makers in the semiconductor one, military-vehicle makers in the aerospace one and
                      ride-hailing apps in the tech one. Offices, size and founding years come from the companies’ own sites and
                      annual reports; test tracks and proving grounds are never mapped, and makers of military vehicles show
                      their offices only. Each card lists its sources and how sure we are.
                    </p>
                  ) : VERTICAL.key === 'energy' ? (
                    <p className="fine">
                      Companies were checked one by one against a written rule for who is in (listed and worth $5bn or more,
                      2,000 or more staff, or valued at $1bn or more since 2021). Energy trading firms are in the quant dataset,
                      EV battery makers and Tesla in the automotive one and engineering consultancies in the consulting one.
                      Offices, size and founding years come from the companies’ own sites and annual reports. Only offices and
                      R&D centres are mapped: refineries, power plants, nuclear sites, pipelines, substations, dams, LNG terminals
                      and offshore platforms never are. Each card lists its sources and how sure we are.
                    </p>
                  ) : VERTICAL.key === 'medtech' ? (
                    <p className="fine">
                      Companies were checked one by one against a written rule for who is in (listed and worth $5bn or more,
                      2,000 or more staff, or valued at $1bn or more since 2021). Diagnostics and life-science tools makers are
                      in the biotech and pharma dataset, health software such as Epic and Veeva in the tech one and AI-native
                      health companies in the AI one. Offices, size and founding years come from the companies’ own sites and
                      annual reports; hospitals, clinics and other places where patients are seen are never mapped. Each card
                      lists its sources and how sure we are.
                    </p>
                  ) : VERTICAL.key === 'consumer' ? (
                    <p className="fine">
                      Companies were checked one by one against a written rule for who is in (listed and worth $5bn or more,
                      2,000 or more staff, or private and valued at $1bn or more since 2021 or with $1bn or more in revenue).
                      Online marketplaces, delivery apps and online travel are in the tech dataset, consumer-health groups in the
                      biotech and pharma one and airlines in the industrial one. Offices, size and founding years come from the
                      companies’ own sites and annual reports. Only offices, design studios and R&D centres are mapped: shops,
                      restaurants, hotels, factories and warehouses never are. Each card lists its sources and how sure we are.
                    </p>
                  ) : VERTICAL.key === 'industrial' ? (
                    <p className="fine">
                      Companies were checked one by one against a written rule for who is in (listed and worth $5bn or more,
                      2,000 or more staff, or private and valued at $1bn or more since 2021 or with $1bn or more in revenue).
                      Power and grid equipment makers are in the energy dataset, trucks and off-highway machinery in the
                      automotive one, chip materials in the semiconductor one and engineering consultancies in the consulting
                      one. Offices, size and founding years come from the companies’ own sites and annual reports. Mines,
                      smelters, hazardous chemical plants, ports, airports, rail yards and depots are never mapped, and companies
                      with a defence line show their offices only. Each card lists its sources and how sure we are.
                    </p>
                  ) : VERTICAL.key === 'media' ? (
                    <p className="fine">
                      Companies were checked one by one against a written rule for who is in (listed and worth $5bn or more,
                      2,000 or more staff, or private and valued at $1bn or more since 2021 or with $1bn or more in revenue).
                      Streaming services, social networks, games and network-equipment makers are in the tech dataset and
                      satellite builders in the aerospace one. Offices, size and founding years come from the companies’ own
                      sites and annual reports. Exchanges, data centres, masts, ground stations, shops, printing plants and
                      venues are never mapped. Each card lists its sources and how sure we are.
                    </p>
                  ) : VERTICAL.key === 'bio' ? (
                    <p className="fine">
                      Companies were found through market-cap rankings, exchange listings, public lists and funding news, then
                      checked one by one against a written rule for who is in (listed and worth $2bn or more, $200m or more raised
                      with a round since 2022 or valued at $1bn or more since 2021, or 2,000 or more staff). Medical-device makers and
                      care providers are out, and AI-native drug-discovery companies are in the AI dataset. Offices, size and
                      founding years come from the companies’ own sites, annual reports and Wikipedia. Animal-research sites and
                      high-containment labs are never mapped. Each card lists its sources and how sure we are.
                    </p>
                  ) : VERTICAL.key === 'tech' ? (
                    <p className="fine">
                      Companies were found through market-cap rankings, Wikipedia’s lists of unicorn startups and public lists,
                      then checked one by one against a written rule for who is in (listed and worth $10bn or more, valued at
                      $2bn or more since 2021, or 5,000 or more staff). AI-native and chip companies are in their own datasets.
                      Offices come from the companies’ own careers and location pages and job boards; size and founding years
                      from their own sites and Wikipedia. Each card lists its sources and how sure we are.
                    </p>
                  ) : VERTICAL.key === 'quantum' ? (
                    <p className="fine">
                      Companies were found through Wikipedia, exchange listings, The Quantum Insider and funding news, then checked
                      one by one against a written rule for who is in. Offices, size and founding years come from the companies’
                      own sites, investor pages and Wikipedia. Each card lists its sources and how sure we are.
                    </p>
                  ) : VERTICAL.key === 'semi' ? (
                    <p className="fine">
                      Companies were found through semiconductor revenue rankings, exchange listings, Wikipedia’s list of chip
                      fabs, public lists and funding news, then checked one by one against a written rule for who is in. Offices,
                      size and founding years come from the companies’ own sites, annual reports, job boards and Wikipedia; fabs
                      are pinned at their city. Each card lists its sources and how sure we are.
                    </p>
                  ) : VERTICAL.key === 'aero' ? (
                    <p className="fine">
                      Companies were found through Jonathan McDowell’s GCAT catalogue of space organisations, defense-industry
                      rankings, public lists and funding news, then checked one by one against a written rule for who is in.
                      Offices, size and founding years come from the companies’ own sites, job boards, filings and company
                      registries. Only offices, campuses and factories the companies name in public are mapped; bases, ranges,
                      test and launch sites are not.
                      Each card lists its sources and how sure we are.
                    </p>
                  ) : (
                    <p className="fine">
                      Companies were found through Epoch AI’s model database, YC’s company directory and public lists, then
                      checked one by one against a written rule for what counts as AI-native. Offices, size and founding years
                      come from the companies’ own sites and job boards, filings and company registries; founders and
                      products from their own pages and Wikipedia. Each card lists its sources and how sure we are. Open roles are a snapshot of each company’s job board.
                    </p>
                  )}
                  {tierData?.updated && <p className="fine">Last updated {tierData.updated}.</p>}
                </div>
              </div>
            )}
          </header>
        )}

        <Search
          firms={firms ?? []}
          cities={cities}
          logos={logos}
          onFirm={searchFirm}
          onCity={(c) => {
            goCity(c);
            openCity(c.key);
          }}
          onFocus={() => !wide && setDetent(2)}
          hotkey={onMap && !poster}
          recent={recentFirms}
          onClearRecent={clearRecent}
          onCountry={searchCountry}
          onCategory={(keys) => setCatSet(new Set(keys))}
          onAll={onTag}
        />

        {!selected && (
          <CatChips cats={cats} counts={catCounts} where={global ? 'worldwide' : 'in view'} onToggle={toggleCat} onClear={clearCats} onSet={setCatSet} compact />
        )}

        <div className="panel-body" ref={bodyRef}>
          {!firms ? (
            <ul className="firm-list skeleton" aria-hidden="true">
              {Array.from({ length: 9 }, (_, i) => (
                <li key={i}>
                  <span className="sk-logo" />
                  <span className="sk-lines">
                    <span />
                    <span />
                  </span>
                </li>
              ))}
            </ul>
          ) : selected ? (
            <FirmDetail
              key={selected.id}
              firm={selected}
              saved={saved.has(selected.id)}
              onSave={() => toggleSaved(selected.id)}
              status={status.get(selected.id)}
              onStatus={(st) => setStatus(selected.id, st)}
              inCmp={cmpFirms.some((f) => f.id === selected.id)}
              onCmp={() => toggleCmp(selected.id)}
              careers={careers?.firms.get(selected.id)}
              careersChecked={careers?.checked}
              logos={logos}
              backLabel={pick ? 'Back to this spot' : 'Back to the list'}
              onClose={closeFirm}
              onOffice={goOffice}
              onOfficeHover={setHoverOffice}
              onShowAll={() => {
                if (!wide) setDetent(0);
                mapDo((m) => m.showFirm(selected));
              }}
              tier={tiers.get(selected.id)}
              onTiers={() => goPage('tiers')}
              similar={similar}
              onFirm={searchFirm}
              onTag={onTag}
            />
          ) : pick ? (
            <>
              <button className="back-link" onClick={() => setPick(null)}>
                ← Back to the list
              </button>
              <div className="list-head">
                <div>
                  <h2>
                    {pick.ids.length} firms here <span className="muted">{pick.place}</span>
                  </h2>
                </div>
              </div>
              {pickCity && (
                <button className="btn fx-pick-city" onClick={() => openCity(pickCity)}>
                  Every company in {pick.place}
                </button>
              )}
              <FirmList
                rows={pickRows}
                logos={logos}
                resetKey={pick.ids.join()}
                hotId={mapHoverId}
                onSelect={(f) => openFirm(f.id)}
                onHover={setHoverId}
                tiers={tiers}
              />
            </>
          ) : (
            <>
              <div className="list-head">
                <div>
                  <nav className="crumbs" aria-label="Where you are">
                    {crumbs.map((c, i) => (
                      <span key={c.label}>
                        {i > 0 && <span className="sep">›</span>}
                        {c.go ? <button onClick={c.go}>{c.label}</button> : <span className={i === crumbs.length - 1 ? 'here' : ''}>{c.label}</span>}
                      </span>
                    ))}
                  </nav>
                  <p>
                    {plural(rows.length, UNIT)}
                    {officeCount !== rows.length && ` · ${plural(officeCount, 'office')}`}
                    {!global && <span className="muted"> in view</span>}
                  </p>
                  {wide && focusCity && (
                    <button
                      className="poster-link"
                      onMouseEnter={() => void loadPoster()}
                      onFocus={() => void loadPoster()}
                      onClick={() => setPosterKey(focusCity.key)}
                      title={`A printable poster of every firm’s logo in ${focusCity.name}`}
                    >
                      <PosterIcon />
                      Logo poster
                    </button>
                  )}
                </div>
                <div className="list-controls">
                  <label className="sort">
                    <span>Sort</span>
                    <select value={sort} onChange={(e) => setSort(e.target.value as SortKey)}>
                      {Object.entries(SORTS).map(([k, v]) => (
                        <option key={k} value={k}>
                          {v.label}
                        </option>
                      ))}
                    </select>
                  </label>
                  {tiers.size > 0 && (
                    <label className="sort">
                      <span>Show</span>
                      <select value={tierFilter} onChange={(e) => setTierFilter(e.target.value)} aria-label="Show firms by tier" title="Shared with the List’s tier filter">
                        <option value="">All firms</option>
                        <option value="ranked">Ranked firms</option>
                        <TierOptions boards={boards} />
                        <option value="unranked">Not ranked</option>
                      </select>
                    </label>
                  )}
                </div>
              </div>
              <MapFilters x={facets} ix={facetIx} onChange={patchFacets} hasJobs={jobs.size > 0} others={!allOn || !!tierNow} onClearAll={clearMapFilters} open={mapFiltersOpen} onOpen={setMapFiltersOpen} counts={mapCounts}
                extra={<FilterPresets cats={cats} onSetCats={setCatSet} onClearCats={clearCats} facets={facets} onFacets={patchFacets} tier={tierNow} onTier={setTierFilter} result={filtered.length} total={firms?.length} />}
              />
              {global && cities.length > 0 && (
                <div className="jump" role="group" aria-label="Jump to a city">
                  {/* Desktop: the six biggest hubs on two rows, so the list starts higher; phones scroll a row of ten. */}
                  {cities.slice(0, wide ? 6 : 10).map((c) => (
                    <button key={c.key} onClick={() => goCity(c)} title={`${plural(c.firmCount, UNIT)}, ${plural(c.items.length, 'office')}`}>
                      {c.name} <span className="count">{c.firmCount}</span>
                    </button>
                  ))}
                </div>
              )}
              {rows.length ? (
                <FirmList
                  rows={rows}
                  logos={logos}
                  metric={SORTS[sort].metric}
                  column={SORTS[sort].column}
                  resetKey={global ? 'global' : `${view?.lat.toFixed(2)}|${view?.lng.toFixed(2)}|${view?.zoom.toFixed(1)}`}
                  hotId={mapHoverId}
                  onSelect={(f) => openFirm(f.id)}
                  onHover={setHoverId}
                  tiers={tiers}
                />
              ) : (
                <div className="empty-note">
                  <p>
                    {global
                      ? `No ${UNITS} match these filters.`
                      : `No ${UNITS} in this part of the map${allOn && !tierNow && !facetCount(facets) ? '' : ' with these filters'}.`}
                  </p>
                  <div className="empty-actions">
                    {!global && (
                      <button className="btn" onClick={reset}>
                        Zoom out
                      </button>
                    )}
                    {(!allOn || tierNow || facetCount(facets) > 0) && (
                      <button className="btn" onClick={clearMapFilters}>
                        Clear filters
                      </button>
                    )}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </aside>

      {wide && (
        <button
          className="panel-toggle"
          style={{ left: panelOpen ? PANEL_W + GAP : GAP }}
          onClick={() => setPanelOpen((o) => !o)}
          aria-label={panelOpen ? 'Hide the panel' : 'Show the panel'}
          title={panelOpen ? 'Hide the panel' : 'Show the panel'}
        >
          {panelOpen ? '‹' : '›'}
        </button>
      )}

      {!wide && (
        <button className="fab-reset" onClick={reset} aria-label="Zoom out to the whole globe">
          <svg viewBox="0 0 20 20" aria-hidden="true">
            <circle cx="10" cy="10" r="7.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
            <path d="M2.5 10h15M10 2.5c2.4 2.4 2.4 12.6 0 15M10 2.5c-2.4 2.4-2.4 12.6 0 15" fill="none" stroke="currentColor" strokeWidth="1.2" />
          </svg>
        </button>
      )}
      {/* ui_polish: the map key on phones (mapkey/PhoneKey), a button under the zoom-out button opening a bottom sheet. */}
      {!wide && onMap && <PhoneKey firms={firms} />}

      {/* On phones the panel is often a peek, so the poster gets a floating button; on desktop it lives in the panel. */}
      {!wide && onMap && focusCity && !poster && (
        <button className="poster-btn" style={centred} onClick={() => setPosterKey(focusCity.key)} onPointerEnter={() => void loadPoster()}>
          <PosterIcon />
          Logo poster of {focusCity.name}
        </button>
      )}

      {firms && !onMap && (
          <header className="page-bar">
            <button className="brand" onClick={() => goPage('map')} title="Back to the map">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
                <path d="M2.5 12h19M12 2.5c3 3 3 16 0 19M12 2.5c-3 3-3 16 0 19" fill="none" stroke="currentColor" strokeWidth="1.3" />
              </svg>
              <h1>Company Globe</h1>
            </button>
            <VerticalSwitch compact={!wide} />
            <ThemeToggle className="page-theme" />
            {wide && (
              <button className="icon-btn page-keys" onClick={() => setShowHelp(true)} aria-label="Keyboard shortcuts" title="Keyboard shortcuts (?)" aria-haspopup="dialog">
                <KeysIcon />
              </button>
            )}
          </header>
      )}
      {firms && visited.has('list') && (
        <div className="page-wrap" hidden={page !== 'list'}>
          <Directory
            firms={firms}
            logos={logos}
            cats={cats}
            onToggleCat={toggleCat}
            onClearCats={clearCats}
            onSetCats={setCatSet}
            selectedId={selectedId}
            tiers={tiers}
            rightInset={selected && wide ? PANEL_W + GAP * 2 : 0}
            onSelect={openFirm}
            active={page === 'list'}
            saved={saved}
            onToggleSaved={toggleSaved}
            careers={careers?.firms}
            onCompare={() => setComparing('saved')}
            cmpIds={cmpFirms.map((f) => f.id)}
            onToggleCmp={toggleCmp}
            query={dirQuery}
            facts={tierData?.facts}
            boards={boards}
            status={status}
            initial={boot.params}
            seed={listSeed}
            onHashParams={onListHash}
            facets={facets}
            onFacets={patchFacets}
            facetIx={facetIx}
            tier={tierNow}
            onTier={setTierFilter}
          />
        </div>
      )}

      {firms && visited.has('tiers') && (
        <div className="page-wrap" hidden={page !== 'tiers'}>
          <Suspense fallback={<div className="splash">Loading the tier list…</div>}>
          <TierList
            data={tierData}
            firms={firms}
            facets={facets}
            onFacets={patchFacets}
            facetIx={facetIx}
            jobs={jobs}
            byId={byId}
            logos={logos}
            cats={cats}
            onToggleCat={toggleCat}
            onClearCats={clearCats}
            onSetCats={setCatSet}
            selectedId={selectedId}
            rightInset={selected && wide ? PANEL_W + GAP * 2 : 0}
            onSelect={openFirm}
            saved={saved}
            onToggleSaved={toggleSaved}
          />
          </Suspense>
        </div>
      )}

      {firms && visited.has('stats') && (
        <div className="page-wrap" hidden={page !== 'stats'}>
          <Suspense fallback={<div className="splash">Loading the charts…</div>}>
            <Stats
              firms={firms}
              rows={filtered}
              tierOk={tierOk}
              facetOk={facetOk}
              cats={cats}
              onToggleCat={toggleCat}
              onClearCats={clearCats}
              onSetCats={setCatSet}
              facets={facets}
              onFacets={patchFacets}
              facetIx={facetIx}
              tier={tierNow}
              onTier={setTierFilter}
              jobs={jobs}
              onSelect={openFirm}
              onList={() => goPage('list')}
              rightInset={selected && wide ? PANEL_W + GAP * 2 : 0}
            />
          </Suspense>
        </div>
      )}

      {!onMap && selected && (
        <aside className={`panel firm page-firm${wide ? '' : ' phone-card'}`}>
          <FirmDetail
            key={selected.id}
            firm={selected}
            saved={saved.has(selected.id)}
            onSave={() => toggleSaved(selected.id)}
            status={status.get(selected.id)}
            onStatus={(st) => setStatus(selected.id, st)}
              inCmp={cmpFirms.some((f) => f.id === selected.id)}
              onCmp={() => toggleCmp(selected.id)}
            careers={careers?.firms.get(selected.id)}
            careersChecked={careers?.checked}
            logos={logos}
            backLabel="Close"
            onClose={closeFirm}
            onOffice={goOffice}
            onOfficeHover={setHoverOffice}
            onShowAll={() => showOnMap(selected)}
            showAllLabel="Show on the map"
            tier={tiers.get(selected.id)}
            onTiers={page === 'tiers' ? undefined : () => goPage('tiers')}
            similar={similar}
            onFirm={(f) => openFirm(f.id)}
            onTag={onTag}
          />
        </aside>
      )}

      {comparing && firms && (
        <Suspense fallback={null}>
        <Compare
          ids={comparing === 'picked' ? cmpFirms.map((f) => f.id) : [...saved]}
          source={comparing}
          status={status}
          byId={byId}
          logos={logos}
          tiers={tiers}
          facts={tierData?.facts ?? {}}
          careers={careers?.firms}
          onOpen={(id) => {
            setComparing(false);
            openFirm(id);
          }}
          onRemove={(id) => {
            if (comparing === 'picked') {
              toggleCmp(id);
              if (cmpFirms.length <= 2) setComparing(false);
              return;
            }
            toggleSaved(id);
            if (saved.size <= 2) setComparing(false);
          }}
          onClose={() => setComparing(false)}
        />
        </Suspense>
      )}

      {firms && !comparing && !poster && (
        <CompareTray
          firms={cmpFirms}
          logos={logos}
          style={onMap ? centred : wide && selected ? { left: `calc(50% - ${(PANEL_W + GAP * 2) / 2}px)` } : undefined}
          onOpen={() => setComparing('picked')}
          onRemove={toggleCmp}
          onClear={() => setCmpIds(() => [])}
          onDownload={() =>
            downloadCsv(csvOf(cmpFirms, { tiers, jobs: careers?.firms ?? new Map(), pay: tierData?.facts ?? {}, saved, status }), 'compare')
          }
        />
      )}

      {pageSearch && firms && (
        <div
          className="page-search"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setPageSearch(false);
          }}
          onKeyDown={(e) => {
            // The box's own Escape clears it first; an empty box closes the dialog.
            if (e.key === 'Escape' && !(e.target as HTMLInputElement).value) setPageSearch(false);
          }}
        >
          <div className="page-search-box" ref={pageSearchRef} role="dialog" aria-modal="true" aria-label="Search">
            <Search
              firms={firms}
              cities={cities}
              logos={logos}
              hotkey={false}
              recent={recentFirms}
              onClearRecent={clearRecent}
              onFirm={(f) => {
                setPageSearch(false);
                openFirm(f.id);
              }}
              onCity={(c) => {
                setPageSearch(false);
                goPage('map');
                goCity(c);
                openCity(c.key);
              }}
              onCountry={(cc) => {
                setPageSearch(false);
                goPage('map');
                searchCountry(cc);
              }}
              onCategory={(keys) => {
                setPageSearch(false);
                setCatSet(new Set(keys));
              }}
              onAll={(q) => {
                setPageSearch(false);
                onTag(q);
              }}
            />
          </div>
        </div>
      )}

      {/* Saved list, Surprise me, the city panel and the first-visit tour (Features.tsx). */}
      <Features
        firms={firms}
        shown={filtered}
        isShown={firmShown}
        byId={byId}
        logos={logos}
        saved={saved}
        onToggleSaved={toggleSaved}
        status={status}
        onStatus={setStatus}
        jobs={jobs}
        tiers={tiers}
        pay={tierData?.facts ?? {}}
        selectedId={selectedId}
        page={page}
        wide={wide}
        rightInset={!onMap && selected && wide ? PANEL_W + GAP : 0}
        leftInset={onMap && wide && panelOpen ? PANEL_W + GAP * 2 : 0}
        onOpen={(f) => (onMap ? searchFirm(f) : openFirm(f.id))}
        onFly={(lng, lat) => {
          goPage('map');
          goTo(lng, lat, 11);
        }}
        onHash={writeHash}
        onCompareSaved={() => setComparing('saved')}
        onTourStart={dismissHint}
        onMapPage={() => goPage('map')}
        blocked={!!comparing || showHelp || pageSearch || !!poster}
      />

      {showHelp && (
        <Suspense fallback={null}>
          <Shortcuts onClose={() => setShowHelp(false)} />
        </Suspense>
      )}

      {!poster && (
        <nav className={`view-tabs${onMap && panelOpen ? ' on-map' : ''}`} aria-label="Views">
          {PAGES.map((p) => (
            <button key={p.key} className={page === p.key ? 'on' : undefined} aria-current={page === p.key ? 'page' : undefined} onClick={() => goPage(p.key)}>
              {p.label}
            </button>
          ))}
        </nav>
      )}

      {poster && (
        <Suspense fallback={<div className="splash">Loading poster…</div>}>
          <CityMap
            key={poster.city.key}
            city={poster.city}
            allItems={poster.full.items}
            cats={activeCats}
            onToggleCat={toggleCat}
            selectedId={selectedId}
            rightInset={selected && wide ? PANEL_W + GAP : 0}
            logos={logos}
            onSelect={openFirm}
            onClose={() => setPosterKey(null)}
          />
          {selected && (
            <aside className="panel firm">
              <FirmDetail
                key={selected.id}
                firm={selected}
                saved={saved.has(selected.id)}
                onSave={() => toggleSaved(selected.id)}
                status={status.get(selected.id)}
                onStatus={(st) => setStatus(selected.id, st)}
              inCmp={cmpFirms.some((f) => f.id === selected.id)}
              onCmp={() => toggleCmp(selected.id)}
                careers={careers?.firms.get(selected.id)}
                careersChecked={careers?.checked}
                logos={logos}
                backLabel="Close"
                onClose={closeFirm}
                onOffice={goOffice}
                onOfficeHover={setHoverOffice}
                onShowAll={() => {
                  setPosterKey(null);
                  mapDo((m) => m.showFirm(selected));
                }}
                tier={tiers.get(selected.id)}
                onTiers={() => goPage('tiers')}
                similar={similar}
                onFirm={(f) => openFirm(f.id)}
              />
            </aside>
          )}
        </Suspense>
      )}
    </div>
  );
}
