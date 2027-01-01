import { VERTICAL } from './vertical';

/** One tier list source: a public tier list, ranking or pay dataset. */
export interface TierSource {
  id: string;
  title: string;
  publisher: string;
  url: string;
  date: string;
  /** What the source ranks by: prestige, pay, overall… */
  measures: string;
  /** How many of our firms it places. */
  firms: number;
  /** Its weight in the pooled score (recency × how much the source can be trusted). */
  weight: number;
  /** Why it has that weight. */
  why?: string | null;
  kind: 'tiers' | 'ranking' | 'grouping';
  /** The boards it counts towards. */
  boards: string[];
  /** The source's own tiers: our firm ids, plus names it ranks that we don't list. */
  tiers: { label: string; rank: number; ids: string[]; other: string[] }[];
}

/** A pay, size or results figure shown beside the tiers (not part of the score except pay). */
export interface TierFact {
  label: string;
  text: string;
  note: string | null;
  source: string;
  url: string;
  /** Pay lines only: the figure in US dollars (a year's pay, or an hour's for intern pay; a range's midpoint). */
  usd?: number;
}

/** A firm's pay lines worth a column: graduate pay (total range, else posted base) and US intern hourly pay. */
export function payOf(facts: TierFact[] | undefined): { grad?: TierFact & { kind: 'total' | 'base' }; intern?: TierFact } {
  const find = (p: string) => facts?.find((f) => f.label.startsWith(p) && f.usd != null);
  const total = find('Graduate total pay');
  const base = find('Posted graduate base');
  return {
    grad: total ? { ...total, kind: 'total' } : base ? { ...base, kind: 'base' } : undefined,
    intern: find('Intern pay'),
  };
}

export interface TierEvidence {
  source: string;
  /** The placement as the source gives it, e.g. "S of S–C" or "#3 of 20". */
  placed: string;
}

export interface TierFirm {
  id: string;
  tier: string;
  /** 0–1 pooled score on this board. */
  score: number;
  /** How many sources place the firm. */
  lists: number;
  /** Share of 300 resampled refits in which the firm lands in this tier. */
  stability: number;
  /** Other tiers it lands in at least 10% of the time, with their shares. */
  also: Record<string, number>;
  why: string;
  evidence: TierEvidence[];
}

export interface TierBoard {
  key: string;
  label: string;
  note: string;
  firms: TierFirm[];
}

export interface TierData {
  updated: string;
  about: string[];
  tiers: { key: string; note: string }[];
  boards: TierBoard[];
  sources: TierSource[];
  /** Firm id → pay, size and results. */
  facts: Record<string, TierFact[]>;
}

/** One firm's place in the tier list. */
export interface TierInfo {
  tier: string;
  /** 1 = the top tier. */
  rank: number;
  /** 0–1 within its board, for ordering inside a tier. */
  score: number;
  /** One line on why it sits there, for tooltips. */
  why: string;
  board: string;
  /** Where each source places the firm, best-weighted first. */
  evidence: { title: string; publisher: string; date: string; url: string; placed: string }[];
  facts: TierFact[];
  stability: number;
  also: Record<string, number>;
  /** The firm's tier on the other boards it appears on (Europe, India…). */
  elsewhere: { board: string; tier: string }[];
}

/** "Stays in A in 72% of resampled refits; otherwise S (28%)." */
export function stabilityText(t: { tier: string; stability: number; also: Record<string, number> }): string {
  const pct = (x: number) => `${Math.round(x * 100)}%`;
  const others = Object.entries(t.also)
    .sort((a, b) => b[1] - a[1])
    .map(([k, v]) => `${k} (${pct(v)})`);
  const head = t.stability >= 0.95 ? `Solidly ${t.tier}: stays there in ${pct(t.stability)} of resampled refits` : `Stays in ${t.tier} in ${pct(t.stability)} of resampled refits`;
  return others.length ? `${head}; otherwise ${others.join(', ')}.` : `${head}.`;
}

export async function loadTiers(): Promise<TierData | null> {
  try {
    if (!VERTICAL.tiersUrl) return null;
    const res = await fetch(VERTICAL.tiersUrl);
    return res.ok ? ((await res.json()) as TierData) : null;
  } catch {
    return null;
  }
}

/** Firm id → its placement: on the Global board when it's there (the first board), otherwise its best regional one,
 *  with its tiers on the other boards alongside. */
export function tierIndex(d: TierData | null): Map<string, TierInfo> {
  const out = new Map<string, TierInfo>();
  if (!d) return out;
  const rankOf = new Map(d.tiers.map((t, i) => [t.key, i + 1]));
  const src = new Map(d.sources.map((s) => [s.id, s]));
  const all = new Map<string, { board: string; tier: string }[]>();
  for (const b of d.boards) for (const f of b.firms) all.set(f.id, [...(all.get(f.id) ?? []), { board: b.label, tier: f.tier }]);
  for (const [bi, b] of d.boards.entries()) {
    for (const f of b.firms) {
      const rank = rankOf.get(f.tier) ?? 99;
      const prev = out.get(f.id);
      // The first board (Global) wins; among the others, the better tier.
      if (prev && (bi > 0 && (prev.board === d.boards[0].label || rank >= prev.rank))) continue;
      const evidence = f.evidence.flatMap((e) => {
        const s = src.get(e.source);
        return s ? [{ title: s.title, publisher: s.publisher, date: s.date, url: s.url, placed: e.placed }] : [];
      });
      out.set(f.id, {
        tier: f.tier,
        rank,
        score: f.score,
        why: f.why,
        board: b.label,
        evidence,
        facts: d.facts[f.id] ?? [],
        stability: f.stability,
        also: f.also,
        elsewhere: (all.get(f.id) ?? []).filter((x) => x.board !== b.label),
      });
    }
  }
  return out;
}

export const TIER_KEYS = ['S', 'A', 'B', 'C', 'D'];

/** The firm's tier on one board (by label), if it's placed there. */
export function tierOn(t: TierInfo | undefined, board: string): string | undefined {
  if (!t) return undefined;
  return t.board === board ? t.tier : t.elsewhere.find((x) => x.board === board)?.tier;
}

/** A tier filter: '' any, 'ranked', 'unranked', a board ('Global') or a board and tier ('Global:S'). Boards stay apart
 *  because they measure different things: the China board ranks size, not employers. */
export function tierFilterOk(t: TierInfo | undefined, filter: string): boolean {
  if (!filter) return true;
  if (filter === 'ranked') return !!t;
  if (filter === 'unranked') return !t;
  const [board, tier] = filter.split(':');
  const on = tierOn(t, board);
  return tier ? on === tier : on !== undefined;
}
