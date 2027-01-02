import type { AumBasis } from './format';
import { VERTICAL, type Category, type Sector } from './vertical';

/** A category key of the current vertical (quant: 'quant_hedge_fund', 'prop_trading'…; AI: 'frontier_lab'…). */
export type CategoryKey = string;

export interface Office {
  city: string;
  region: string | null;
  country: string;
  country_code: string;
  address: string | null;
  lat: number;
  lng: number;
  precision: 'address' | 'city';
  is_hq: boolean;
  /** A neighbourhood, campus or building ("Kendall Square"), set when a firm has several sites in this city. */
  site?: string | null;
}

export interface Firm {
  id: string;
  /** Which dataset the firm comes from (set on load). */
  sector: Sector;
  name: string;
  aliases: string[];
  native_name: string | null;
  website: string | null;
  category: CategoryKey;
  tags: string[];
  founded: number | null;
  hq_city: string;
  hq_country: string;
  description: string;
  aum_usd_bn: number | null;
  aum_note?: string | null;
  /** How aum_usd_bn was measured (see format.ts aumFigure). */
  aum_basis?: AumBasis | null;
  /** Curated short map label (CFM, SIG); otherwise the map shortens the name itself. */
  short_name?: string | null;
  employees: number | null;
  /** AI vertical: total equity funding raised (USD bn), what the figure is, the owning company, model families. */
  funding_usd_bn?: number | null;
  funding_note?: string | null;
  parent?: string | null;
  notable_models?: string[];
  /** Who founded the firm, and its flagship products (both datasets; filled where a source names them). */
  founders?: string[];
  products?: string[];
  offices: Office[];
  sources: string[];
  confidence: 'high' | 'medium' | 'low';
  /** Combined view only: a company in several datasets is one entry, and this lists each copy (its dataset, its
   *  category there and its id there). Absent for everything else. */
  members?: Member[];
}

export interface Member {
  sector: Sector;
  category: CategoryKey;
  id: string;
}

/** Every category a firm counts under: its own, or each dataset's for a company in several. */
export const catsOf = (f: Firm): CategoryKey[] => (f.members ? f.members.map((m) => m.category) : [f.category]);
/** The firm's other memberships, for the card ("also an AI company"). */
export const otherMembers = (f: Firm): Member[] => (f.members ?? []).filter((m) => m.sector !== f.sector);

// The current view's categories (vertical.ts). Six hues can't all be told apart under every colour-vision
// deficiency, so colour is always paired with a text label and never carries identity alone.
export const CATEGORIES: Category[] = VERTICAL.categories;

const UNKNOWN: Category = { key: '', label: 'Other', short: 'Other', color: '#8592a3', sector: 'quant' };
export const CAT = new Proxy(Object.fromEntries(CATEGORIES.map((c) => [c.key, c])) as Record<CategoryKey, Category>, {
  get: (t, k: string) => t[k] ?? UNKNOWN,
});

export interface CityOffice {
  firm: Firm;
  office: Office;
}

export interface City {
  key: string;
  name: string;
  country: string;
  cc: string;
  lat: number;
  lng: number;
  items: CityOffice[];
  firmCount: number;
}

export const cityKeyOf = (o: Pick<Office, 'city' | 'country_code'>) => `${o.city}|${o.country_code}`;
/** "Boston · Kendall Square" for one of a firm's several sites in a city, else just the city. */
export const officeLabel = (o: Pick<Office, 'city' | 'site'>) => (o.site ? `${o.city} · ${o.site}` : o.city);
/** How many distinct cities a firm's offices are in (several sites in one city count once). */
export const cityCountOf = (f: Pick<Firm, 'offices'>) => new Set(f.offices.map(cityKeyOf)).size;

const median = (xs: number[]) => {
  const s = [...xs].sort((a, b) => a - b);
  const m = s.length >> 1;
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
};

export function buildCities(firms: Firm[]): City[] {
  const byKey = new Map<string, City>();
  for (const firm of firms) {
    for (const office of firm.offices) {
      const key = cityKeyOf(office);
      let c = byKey.get(key);
      if (!c) {
        c = { key, name: office.city, country: office.country, cc: office.country_code, lat: 0, lng: 0, items: [], firmCount: 0 };
        byKey.set(key, c);
      }
      c.items.push({ firm, office });
    }
  }
  for (const c of byKey.values()) {
    c.lat = median(c.items.map((i) => i.office.lat));
    c.lng = median(c.items.map((i) => i.office.lng));
    c.firmCount = new Set(c.items.map((i) => i.firm.id)).size;
    c.items.sort((a, b) => firmWeight(b.firm) - firmWeight(a.firm));
  }
  // Biggest first by firms, not offices: a firm with several sites in a city counts once.
  return [...byKey.values()].sort((a, b) => b.firmCount - a.firmCount || b.items.length - a.items.length);
}

const weights = new WeakMap<Firm, number>();

// Categories whose SEC regulatory (gross) AUM is inflated by leverage, often several times their own capital.
const LEVERED = new Set<CategoryKey>(['quant_hedge_fund', 'multi_strategy', 'prop_trading', 'crypto_quant']);

/** Rough prominence (headcount, money, office footprint), used to order lists and decide who gets a label.
 *  Log scales so one giant figure doesn't swamp everything. Quant: AUM, where prop firms (no AUM) use headcount
 *  instead and gross regulatory AUM of leveraged funds is scaled down to roughly net. Elsewhere: funding raised, or a
 *  fifth of AUM for asset managers; a listed firm, which shows no funding, gets a flat bonus. Offices count on a log
 *  scale too, or a consultancy with 80 listed branches would outrank Samsung. */
export function firmWeight(f: Firm): number {
  let w = weights.get(f);
  if (w === undefined) {
    const emp = f.employees ?? 0;
    const gross = f.aum_basis === 'regulatory' && LEVERED.has(f.category);
    const aum =
      f.sector !== 'quant'
        ? Math.max(f.funding_usd_bn ?? 0, (f.aum_usd_bn ?? 0) / 5)
        : f.aum_usd_bn != null
          ? f.aum_usd_bn * (gross ? 0.3 : 1)
          : f.category === 'prop_trading'
            ? emp / 30
            : 0;
    const conf = f.confidence === 'high' ? 3 : f.confidence === 'medium' ? 1.2 : 0;
    const listed = f.sector !== 'quant' && !f.funding_usd_bn && f.tags.includes('public') ? 8 : 0;
    w = 12 * Math.log10(1 + emp) + 8 * Math.log10(1 + aum) + 12 * Math.log10(1 + f.offices.length) + listed + conf;
    weights.set(f, w);
  }
  return w;
}

export const hqOf = (f: Firm) => f.offices.find((o) => o.is_hq) ?? f.offices[0];

export function matches(f: Firm, q: string): boolean {
  const s = q.trim().toLowerCase();
  if (!s) return true;
  return (
    f.name.toLowerCase().includes(s) ||
    (f.native_name ?? '').toLowerCase().includes(s) ||
    f.aliases.some((a) => a.toLowerCase().includes(s))
  );
}

/** Each merged entry's id, by the id of every copy it was made from (combined view). */
export const MERGED = new Map<string, string>();
let markReady: () => void = () => {};
/** Settles once the firms have loaded (or failed to), so careers and logos can follow merged ids. */
export const firmsReady = new Promise<void>((r) => (markReady = r));

let firmsLoad: Promise<Firm[]> | null = null;

/** The current view's firms: one dataset, or every dataset for the combined view, each tagged with its sector. Loaded
 *  once: main.tsx starts it before the app's code (most of it MapLibre) has arrived, and the app picks it up. */
export function loadFirms(): Promise<Firm[]> {
  return (firmsLoad ??= fetchFirms());
}

async function fetchFirms(): Promise<Firm[]> {
  try {
    const parts = await Promise.all(
      VERTICAL.parts.map(async (v) => {
        const res = await fetch(v.firmsUrl);
        if (!res.ok) throw new Error(`Couldn't load the firm data (${res.status})`);
        const json = await res.json();
        return (json.firms as Firm[]).map((f) => ({ ...f, sector: v.key as Sector }));
      }),
    );
    return parts.length > 1 ? mergeAcross(parts.flat()) : parts.flat();
  } finally {
    markReady();
  }
}

const hostKey = (u: string | null) => (u ?? '').toLowerCase().replace(/^https?:\/\//, '').replace(/^www\./, '').split('/')[0];
const nameKey = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, '');

// Which copy a company in several datasets looks like (lower wins). The AI dataset holds companies whose product is
// built on AI, so a company that also sits in a domain's own dataset (Anduril, a defense company; Nvidia, a chip
// designer, Multiverse Computing a quantum software company) shows as that domain's, and keeps its AI category as a
// second membership.
const IDENTITY: Record<Sector, number> = {
  quant: 0, aero: 1, semi: 2, quantum: 3, tech: 4, bio: 5, finance: 6, consulting: 7, auto: 8, energy: 9, medtech: 10, consumer: 11, industrial: 12, media: 13, ai: 14,
};
/** A unit is never merged into its parent, though they may share a website host (Microsoft Research in the AI dataset
 *  lives at microsoft.com/…/research, Microsoft in the tech dataset at microsoft.com). */
const unitOf = (a: Firm, b: Firm) =>
  !!a.parent && [b.name, ...b.aliases].some((n) => nameKey(n) === nameKey(a.parent as string));
/** Two differently named units of one parent are separate too (Carl Zeiss SMT and Carl Zeiss Meditec share zeiss.com). */
const siblingOf = (a: Firm, b: Firm) =>
  !!a.parent && !!b.parent && nameKey(a.parent) === nameKey(b.parent) &&
  ![a.name, ...a.aliases].some((n) => [b.name, ...b.aliases].some((m) => nameKey(m) === nameKey(n)));
const CONF = { high: 3, medium: 2, low: 1 } as const;
const FILL = ['native_name', 'website', 'founded', 'employees', 'funding_usd_bn', 'funding_note', 'parent', 'short_name', 'aum_usd_bn', 'aum_note', 'aum_basis'] as const;
const FILL_LISTS = ['founders', 'products', 'notable_models'] as const;

/** A company in two datasets (Anduril is both an AI company and a defense company) becomes one entry. Copies match on
 *  their website, or on their name when their websites don't disagree ("VAST" the data company and "Vast" the space
 *  station are two firms). The entry keeps its id from the earliest dataset, looks like its IDENTITY copy, fills each
 *  gap from the other copies and lists every office once. */
function mergeAcross(firms: Firm[]): Firm[] {
  const groups: Firm[][] = [];
  const at = new Map<string, number>();
  for (const f of firms) {
    const h = f.website ? `h:${hostKey(f.website)}` : null;
    let g = h ? at.get(h) : undefined;
    if (g === undefined) {
      const byName = at.get(`n:${nameKey(f.name)}`);
      const other = byName === undefined ? undefined : groups[byName][0];
      if (other && !(other.website && f.website && hostKey(other.website) !== hostKey(f.website))) g = byName;
    }
    if (g === undefined || groups[g].some((x) => x.sector === f.sector || unitOf(x, f) || unitOf(f, x) || siblingOf(x, f))) {
      g = groups.length;
      groups.push([f]);
    } else groups[g].push(f);
    if (h && !at.has(h)) at.set(h, g);
    if (!at.has(`n:${nameKey(f.name)}`)) at.set(`n:${nameKey(f.name)}`, g);
  }
  return groups.map((g) => {
    if (g.length === 1) return g[0];
    const look = [...g].sort((a, b) => IDENTITY[a.sector] - IDENTITY[b.sector])[0];
    const rest = g.filter((x) => x !== look);
    const m: Firm = { ...look, id: g[0].id, members: g.map((x) => ({ sector: x.sector, category: x.category, id: x.id })) };
    const rec = m as unknown as Record<string, unknown>;
    for (const x of rest) {
      const src = x as unknown as Record<string, unknown>;
      for (const k of FILL) if (rec[k] == null && src[k] != null) rec[k] = src[k];
      for (const k of FILL_LISTS) if (!(rec[k] as unknown[] | undefined)?.length && (src[k] as unknown[] | undefined)?.length) rec[k] = src[k];
      if (CONF[x.confidence] > CONF[m.confidence]) m.confidence = x.confidence;
    }
    // One office per city, except labelled sites (another copy's "Kendall Square" joins this copy's "Seaport").
    m.offices = [...look.offices];
    for (const x of rest)
      for (const o of x.offices) {
        const here = m.offices.filter((y) => cityKeyOf(y) === cityKeyOf(o));
        if (!here.length || (o.site && here.every((y) => y.site && y.site !== o.site))) m.offices.push({ ...o, is_hq: false });
      }
    m.tags = [...new Set(g.flatMap((x) => x.tags))];
    m.aliases = [...new Set(g.flatMap((x) => [...x.aliases, x.name]))].filter((a) => a !== m.name);
    m.sources = [...new Set(g.flatMap((x) => x.sources))];
    for (const x of g) MERGED.set(x.id, m.id);
    return m;
  });
}

/** A firm's icon; tone 'light' marks a white icon that needs a dark tile. */
export type LogoIndex = Record<string, { file: string; px: number; tone?: 'light' }>;

export const asset = (p: string) => `${import.meta.env.BASE_URL}${p}`;
/** A logo file; the index paths include their dataset's folder ("logos-ai/openai.png"). */
export const logoSrc = (file: string) => asset(file);

/** Every loaded dataset's logo index, with each file prefixed by its folder. */
export async function loadLogos(): Promise<LogoIndex> {
  const parts = await Promise.all(
    VERTICAL.parts.map(async (v) => {
      try {
        const res = await fetch(asset(`${v.logos}/index.json`));
        const idx: LogoIndex = res.ok ? await res.json() : {};
        return Object.entries(idx).map(([id, rec]) => [id, { ...rec, file: `${v.logos}/${rec.file}` }] as const);
      } catch {
        return [];
      }
    }),
  );
  const out: LogoIndex = Object.fromEntries(parts.flat());
  // A merged entry uses any of its copies' icons.
  await firmsReady;
  for (const [id, to] of MERGED) if (!out[to] && out[id]) out[to] = out[id];
  return out;
}
