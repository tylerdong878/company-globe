import { useMemo, useState, type CSSProperties, type ReactNode } from 'react';
import { useThemedColor } from './theme/useTheme';
import type { Careers } from './careers';
import CatChips from './CatChips';
import { CAT, catsOf, firmWeight, type CategoryKey, type Firm, type LogoIndex } from './data';
import { facetChips, facetCount, facetsOk, FilterChips, NO_FACETS, type FacetIndex, type Facets } from './Facets';
import { fmtInt, labelName, plural, SIZE_LABEL, sizeFigure, UNIT, UNITS } from './format';
import Logo from './Logo';
import { stabilityText, type TierData, type TierFirm, type TierSource } from './tiers';
import { VERTICAL } from './vertical';
import './features.css';

interface Props {
  data: TierData | null;
  /** Every company in this view; the board shows those that pass the filters. */
  firms: Firm[];
  byId: Map<string, Firm>;
  logos: LogoIndex;
  cats: Set<CategoryKey>;
  onToggleCat: (k: CategoryKey) => void;
  onSetCats?: (keys: Set<CategoryKey>) => void;
  onClearCats: () => void;
  selectedId: string | null;
  rightInset: number;
  onSelect: (id: string) => void;
  saved: Set<string>;
  /** Save or unsave a company (a star beside each tile). */
  onToggleSaved?: (id: string) => void;
  /** The place, size, founded, listing and careers filters shared with the map and the List. */
  facets: Facets;
  onFacets: (patch: Partial<Facets>) => void;
  facetIx: FacetIndex;
  jobs: Map<string, Careers>;
}

/** Placements this unsure (share of resamples in its tier) are drawn as borderline. */
const BORDERLINE = 0.6;

/** Employer tiers pooled from public lists (quant firms only), or tiers by size for every company. */
type Mode = 'employer' | 'size';

/** Size tiers: cumulative shares of the companies shown, biggest first. */
const SIZE_TIERS = [
  { key: 'S', note: 'Top 3%', upTo: 0.03 },
  { key: 'A', note: 'Next 10%', upTo: 0.13 },
  { key: 'B', note: 'Next 22%', upTo: 0.35 },
  { key: 'C', note: 'Next 30%', upTo: 0.65 },
  { key: 'D', note: 'The rest', upTo: 1 },
];

/** Tiles drawn per row until its "Show all" button is pressed, so thousands of logos don't render at once. */
const ROW_CAP = 48;

const BASIS =
  VERTICAL.size === 'aum'
    ? 'staff, assets under management, office footprint'
    : VERTICAL.size === 'funding'
      ? 'staff, funding raised, office footprint'
      : 'staff, AUM or funding raised, office footprint';

const idsOf = (f: Firm) => [f.id, ...(f.members ?? []).map((m) => m.id)];
const isQuant = (f: Firm) => f.sector === 'quant' || !!f.members?.some((m) => m.sector === 'quant');
const byWeight = (a: Firm, b: Firm) => firmWeight(b) - firmWeight(a);

type Tip = { id: string; x: number; y: number; below: boolean };

/** Tier rows of logo tiles. Quant views can show the employer tiers pooled from public lists, one board at a time
 *  (Global, China…) or any single source's own tiers, with the method and sources underneath; every view can rank
 *  the companies shown by size. Both follow the category chips and the shared filters. */
export default function TierList({ data, firms, byId, logos, cats, onToggleCat, onClearCats, onSetCats, selectedId, rightInset, onSelect, saved, onToggleSaved, facets, onFacets, facetIx, jobs }: Props) {
  const tc = useThemedColor();
  const [boardKey, setBoardKey] = useState<string | null>(null);
  // 'pooled' shows the combined tiers; a source id shows that source's own list.
  const [view, setView] = useState<string>('pooled');
  const [tip, setTip] = useState<Tip | null>(null);
  const [modePick, setMode] = useState<Mode | null>(null);
  // Rows opened past their first ROW_CAP tiles.
  const [opened, setOpened] = useState<Set<string>>(() => new Set());
  const hasEmployer = !!VERTICAL.tiersUrl;
  const mode: Mode = hasEmployer ? (modePick ?? (VERTICAL.key === 'quant' ? 'employer' : 'size')) : 'size';
  const board = data?.boards.find((b) => b.key === boardKey) ?? data?.boards[0] ?? null;
  const allOn = cats.size === 0;
  const catOk = (f: Firm) => allOn || catsOf(f).some((k) => cats.has(k));

  // The companies that pass the shared filters (the category chips are applied per board, so their counts show).
  const inView = useMemo(() => firms.filter((f) => facetsOk(f, facets, jobs)), [firms, facets, jobs]);
  const passes = useMemo(() => new Set(inView), [inView]);

  const sources = useMemo(() => new Map((data?.sources ?? []).map((s) => [s.id, s])), [data]);
  const boardSources = useMemo(
    () => (data?.sources ?? []).filter((s) => board && s.boards.includes(board.label)).sort((a, b) => b.weight - a.weight || b.firms - a.firms),
    [data, board],
  );
  const source = view === 'pooled' ? null : sources.get(view) ?? null;
  const placed = useMemo(() => new Map((board?.firms ?? []).map((t) => [t.id, t])), [board]);
  const ranked = useMemo(() => new Set((data?.boards ?? []).flatMap((b) => b.firms.map((t) => t.id))), [data]);

  const emp = useMemo(() => {
    const counts = new Map<CategoryKey, number>();
    const rows = new Map<string, { t: TierFirm; f: Firm }[]>();
    const count = (f: Firm) => {
      for (const k of catsOf(f)) counts.set(k, (counts.get(k) ?? 0) + 1);
    };
    if (mode !== 'employer') return { counts, rows, unranked: [] as Firm[] };
    for (const t of board?.firms ?? []) {
      const f = byId.get(t.id);
      if (!f || !passes.has(f)) continue;
      count(f);
      if (!catOk(f)) continue;
      if (!rows.has(t.tier)) rows.set(t.tier, []);
      rows.get(t.tier)!.push({ t, f });
    }
    for (const r of rows.values()) r.sort((a, b) => b.t.score - a.t.score);
    // Quant firms that no pooled list places on any board, biggest first.
    const unranked = inView.filter((f) => isQuant(f) && !idsOf(f).some((id) => ranked.has(id)));
    unranked.forEach(count);
    return { counts, rows, unranked: unranked.filter(catOk).sort(byWeight) };
    // catOk reads cats and allOn.
  }, [mode, board, byId, passes, inView, ranked, cats, allOn]);

  const size = useMemo(() => {
    const counts = new Map<CategoryKey, number>();
    const rows: Firm[][] = SIZE_TIERS.map(() => []);
    const rank = new Map<string, { n: number; tier: string }>();
    if (mode !== 'size') return { counts, rows, rank, n: 0 };
    const list: Firm[] = [];
    for (const f of inView) {
      const ks = catsOf(f);
      for (const k of ks) counts.set(k, (counts.get(k) ?? 0) + 1);
      if (allOn || ks.some((k) => cats.has(k))) list.push(f);
    }
    list.sort(byWeight);
    const n = list.length;
    let t = 0;
    list.forEach((f, i) => {
      // Percentile cut-offs within the companies shown; S always gets the biggest one.
      while (t < SIZE_TIERS.length - 1 && i >= Math.max(t === 0 ? 1 : 0, Math.round(SIZE_TIERS[t].upTo * n))) t++;
      rows[t].push(f);
      rank.set(f.id, { n: i + 1, tier: SIZE_TIERS[t].key });
    });
    return { counts, rows, rank, n };
  }, [mode, inView, cats, allOn]);

  const filterChips = facetChips(facets, facetIx).map((c) => ({ ...c, onClear: () => onFacets(c.clear) }));
  const filtersOn = facetCount(facets) > 0;
  const clearAll = () => {
    onFacets(NO_FACETS);
    onClearCats();
  };

  const showTip = (id: string, el: HTMLElement) => {
    const r = el.getBoundingClientRect();
    const below = r.top < 260;
    setTip({ id, x: r.left + r.width / 2, y: below ? r.bottom + 6 : r.top - 6, below });
  };

  const tile = (f: Firm, t: TierFirm | undefined, badge?: ReactNode, small?: boolean) => {
    const borderline = mode === 'employer' && view === 'pooled' && t && t.stability < BORDERLINE;
    return (
      <li key={f.id} className={onToggleSaved ? 'fx-has-star' : undefined}>
        <button
          className={`tile${small ? ' small' : ''}${selectedId === f.id ? ' on' : ''}${borderline ? ' borderline' : ''}`}
          onClick={() => onSelect(f.id)}
          onMouseEnter={(e) => showTip(f.id, e.currentTarget)}
          onMouseLeave={() => setTip(null)}
          onFocus={(e) => showTip(f.id, e.currentTarget)}
          onBlur={() => setTip(null)}
          aria-label={`${f.name}${t ? `, tier ${t.tier}` : ''}`}
          style={{ '--c': tc(CAT[f.category].color) } as CSSProperties}
        >
          {badge}
          {saved.has(f.id) && !onToggleSaved && (
            <span className="tile-saved" aria-label="Saved">
              ★
            </span>
          )}
          <Logo firm={f} logos={logos} size={small ? 32 : 44} />
          <span className="tile-name">{labelName(f)}</span>
        </button>
        {onToggleSaved && (
          <button
            className={`fx-tile-star${saved.has(f.id) ? ' on' : ''}`}
            onClick={() => onToggleSaved(f.id)}
            aria-pressed={saved.has(f.id)}
            aria-label={saved.has(f.id) ? `Remove ${f.name} from your saved companies` : `Save ${f.name}`}
            title={saved.has(f.id) ? 'Saved: click to remove' : 'Save'}
          >
            {saved.has(f.id) ? '★' : '☆'}
          </button>
        )}
      </li>
    );
  };

  /** A row's tiles, the first ROW_CAP of them until "Show all" is pressed (a handful over the cap just show). */
  const tiles = (key: string, items: Firm[], draw: (f: Firm) => ReactNode, none = 'None on this board') => {
    const all = opened.has(key) || items.length <= ROW_CAP + 8;
    return (
      <ul className="tier-tiles">
        {(all ? items : items.slice(0, ROW_CAP)).map(draw)}
        {!items.length && <li className="tier-none">{none}</li>}
        {!all && (
          <li className="tier-more">
            <button className="btn" onClick={() => setOpened((s) => new Set(s).add(key))}>
              Show all {items.length.toLocaleString()}
            </button>
          </li>
        )}
      </ul>
    );
  };

  const modeSwitch = hasEmployer && (
    <div className="view-switch tier-mode" role="tablist" aria-label="Rank by">
      <button role="tab" aria-selected={mode === 'employer'} className={mode === 'employer' ? 'on' : undefined} onClick={() => setMode('employer')} title="Quant firms, as rated as employers by public tier lists, rankings, surveys and pay data">
        Employer tiers{VERTICAL.key === 'quant' ? '' : ' (quant)'}
      </button>
      <button role="tab" aria-selected={mode === 'size'} className={mode === 'size' ? 'on' : undefined} onClick={() => setMode('size')} title={`Every ${UNIT} shown, by ${BASIS}`}>
        By size
      </button>
    </div>
  );

  const filterRow = (filterChips.length > 0 || !allOn) && (
    <div className="tier-filters">
      <FilterChips
        chips={filterChips}
        after={
          <button className="link clear-all" onClick={clearAll} title="Clear these filters and the category chips">
            Clear all
          </button>
        }
      />
    </div>
  );

  if (mode === 'employer' && (!data || !board)) {
    return (
      <section className="page tiers" style={{ paddingRight: rightInset }} aria-label="Tier list">
        <div className="tiers-scroll">
          <div className="tiers-inner">
            <header className="tiers-head">
              <h2>Quant firm tier list</h2>
            </header>
            {modeSwitch}
            <div className="empty-note tiers-empty">
              <p>Loading the employer tiers…</p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const pooledBoard = data && (
    <div className="tier-grid">
      {data.tiers.map((tier, i) => {
        const items = emp.rows.get(tier.key) ?? [];
        if (!items.length && (!allOn || filtersOn)) return null;
        return (
          <div key={tier.key} className={`tier-row t-${i + 1}`}>
            <div className="tier-label" title={tier.note}>
              <span>{tier.key}</span>
              <small>{tier.note}</small>
            </div>
            <ul className="tier-tiles">
              {items.map(({ t, f }) => tile(f, t))}
              {!items.length && <li className="tier-none">None on this board</li>}
            </ul>
          </div>
        );
      })}
      {emp.unranked.length > 0 && (
        <div className="tier-row t-un">
          <div className="tier-label" title="Quant firms that no pooled list places yet, biggest first">
            <span>Not yet ranked</span>
            <small>{plural(emp.unranked.length, UNIT)}, biggest first</small>
          </div>
          {tiles(`un:${board?.key}`, emp.unranked, (f) => tile(f, undefined, undefined, true))}
        </div>
      )}
    </div>
  );

  const sizeBoard = (
    <div className="tier-grid">
      {SIZE_TIERS.map((tier, i) => (
        <div key={tier.key} className={`tier-row t-${i + 1}`}>
          <div className="tier-label" title={`${tier.note} of the ${UNITS} shown, by size`}>
            <span>{tier.key}</span>
            <small>
              {tier.note}
              <br />
              {plural(size.rows[i].length, UNIT)}
            </small>
          </div>
          {tiles(`size:${tier.key}`, size.rows[i], (f) => tile(f, undefined, undefined, i >= 2), 'None')}
        </div>
      ))}
    </div>
  );

  const sourceBoard = source && <SourceBoard source={source} byId={byId} shown={(f) => passes.has(f) && catOk(f)} placed={placed} tile={tile} />;

  const tipFirm = tip ? byId.get(tip.id) : undefined;
  const tipTier = tip && mode === 'employer' ? placed.get(tip.id) : undefined;
  const tipSize = tip && mode === 'size' ? size.rank.get(tip.id) : undefined;
  const tipMoney = tipFirm && sizeFigure(tipFirm);

  return (
    <section className="page tiers" style={{ paddingRight: rightInset }} aria-label="Tier list">
      <div className="tiers-scroll" onScroll={() => tip && setTip(null)}>
        <div className="tiers-inner">
          <header className="tiers-head">
            {mode === 'employer' && data ? (
              <>
                <h2>Quant firm tier list</h2>
                <p>
                  How quant firms rate as employers, pooled from {data.sources.length} public tier lists, rankings, surveys and pay data. It reflects
                  reputation among candidates, not a verdict on any firm. Click a logo for the evidence.
                </p>
              </>
            ) : (
              <>
                <h2>{VERTICAL.label} by size</h2>
                <p>
                  Ranked by size and reach ({BASIS}), not by how good an employer they are. Tiers are shares of the {plural(size.n, UNIT)} shown,
                  biggest first: S is the top 3%, A the next 10%, B the next 22%, C the next 30% and D the rest.
                </p>
              </>
            )}
          </header>

          {(modeSwitch || (mode === 'employer' && data && data.boards.length > 1)) && (
            <div className="tier-modes">
              {modeSwitch}
              {mode === 'employer' && data && board && data.boards.length > 1 && (
                <div className="board-tabs" role="tablist" aria-label="Board">
                  {data.boards.map((b) => (
                    <button
                      key={b.key}
                      role="tab"
                      aria-selected={b.key === board.key}
                      className={b.key === board.key ? 'on' : undefined}
                      onClick={() => {
                        setBoardKey(b.key);
                        setView('pooled');
                      }}
                    >
                      {b.label}
                      <span className="count">{b.firms.length}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
          {mode === 'employer' && board && <p className="fine board-note">{board.note}</p>}

          <div className="tier-tools">
            <CatChips
              cats={cats}
              counts={mode === 'size' ? size.counts : emp.counts}
              where={mode === 'size' ? 'shown' : 'on this board'}
              onToggle={onToggleCat}
              onClear={onClearCats}
              onSet={onSetCats}
              hideEmptyGroups={mode === 'employer'}
              compact
            />
            {mode === 'employer' && (
              <label className="sort tier-view">
                <span>Show</span>
                <select value={view} onChange={(e) => setView(e.target.value)}>
                  <option value="pooled">All sources pooled</option>
                  <optgroup label="One source on its own">
                    {boardSources.map((s) => (
                      <option key={s.id} value={s.id} title={s.title}>
                        {s.publisher} {s.date.slice(0, 4)}: {s.title.length > 42 ? s.title.slice(0, 41) + '…' : s.title}
                      </option>
                    ))}
                  </optgroup>
                </select>
              </label>
            )}
          </div>
          {filterRow}

          {mode === 'size' ? null : view === 'pooled' ? (
            <p className="fine tier-legend">
              <span className="legend-borderline" aria-hidden="true" /> Dashed outline: borderline. In a stability test that refits the tiers 300 times on
              resampled sources, the firm lands in this tier less than {Math.round(BORDERLINE * 100)}% of the time.
            </p>
          ) : (
            source && (
              <p className="fine tier-legend">
                {source.title}.{' '}
                <a href={source.url} target="_blank" rel="noopener noreferrer">
                  Open the source
                </a>{' '}
                · weight {source.weight.toFixed(1)} in the pooled list{source.why ? ` (${source.why.replace(/\.$/, '')})` : ''}.{' '}
                <button className="link" onClick={() => setView('pooled')}>
                  Back to the pooled list
                </button>
              </p>
            )
          )}

          {mode === 'size' ? (
            size.n ? (
              sizeBoard
            ) : (
              <div className="empty-note tiers-empty">
                <p>No {UNITS} match these filters.</p>
                <button className="btn" onClick={clearAll}>
                  Clear all filters
                </button>
              </div>
            )
          ) : view === 'pooled' ? (
            pooledBoard
          ) : (
            sourceBoard
          )}

          {mode === 'size' ? (
            <section className="tier-method">
              <h3>How this is built</h3>
              <p>
                Each {UNIT} gets a size score: 12 × log(1 + staff) + 8 × log(1 + money in $bn) + 6 × √offices, plus a little for well-sourced records.
                The log scales keep one giant figure from swamping the rest. Money is assets under management for quant firms (the SEC’s gross figure
                for leveraged funds is scaled down to roughly net, and prop firms, which manage no outside money, use headcount instead) and total
                funding raised for other companies. Listed companies have no funding figure, so their score rests on staff and offices.
              </p>
              <p>The tiers are cut from the {UNITS} the filters and category chips leave, so they change as you filter. It is the same order as the List’s default “biggest first” sort.</p>
            </section>
          ) : (
            data && (
              <section className="tier-method">
                <h3>How this is built</h3>
                {data.about.map((p) => (
                  <p key={p}>{p}</p>
                ))}
                <h3>
                  Sources <span className="muted">{data.sources.length}</span>
                </h3>
                <ol className="tier-sources">
                  {[...data.sources]
                    .sort((a, b) => b.weight - a.weight || b.firms - a.firms)
                    .map((s) => (
                      <li key={s.id}>
                        <a href={s.url} target="_blank" rel="noopener noreferrer">
                          {s.title}
                        </a>
                        <span className="muted">
                          {' '}
                          · {s.publisher}, {s.date} · {s.measures} · {s.firms} firms{data.boards.length > 1 ? ` · ${s.boards.join(', ')}` : ''} · weight{' '}
                          {s.weight.toFixed(1)}
                        </span>{' '}
                        {s.why && <span className="src-why">{s.why}</span>}{' '}
                        {board && s.boards.includes(board.label) && (
                          <button className="link" onClick={() => setView(s.id)}>
                            View
                          </button>
                        )}
                      </li>
                    ))}
                </ol>
                <p className="fine">Updated {data.updated}.</p>
              </section>
            )
          )}
        </div>
      </div>

      {tip && tipFirm && (
        <div className={`tier-tip${tip.below ? ' below' : ''}`} style={{ left: tip.x, top: tip.y }} role="tooltip">
          <strong>{tipFirm.name}</strong>
          <span className="muted">
            {CAT[tipFirm.category].label} · {tipFirm.hq_city}
          </span>
          {tipSize && (
            <>
              <span>
                <b>Tier {tipSize.tier}</b> by size · #{tipSize.n.toLocaleString()} of {size.n.toLocaleString()} shown
              </span>
              <span className="muted">
                {[
                  tipFirm.employees != null && `${fmtInt(tipFirm.employees)} staff`,
                  tipMoney && (tipMoney.listed ? 'Listed' : `${SIZE_LABEL} ${tipMoney.text}`),
                  `${plural(tipFirm.offices.length, 'office')} in ${plural(new Set(tipFirm.offices.map((o) => o.country_code)).size, 'country')}`,
                ]
                  .filter(Boolean)
                  .join(' · ')}
              </span>
            </>
          )}
          {mode === 'employer' && !tipTier && <span className="muted">Not placed by any pooled list yet.</span>}
          {tipTier && (
            <>
              <span>
                <b>Tier {tipTier.tier}</b> · {tipTier.why}
              </span>
              <span className="muted">{stabilityText(tipTier)}</span>
              <ul>
                {tipTier.evidence.slice(0, 4).map((e) => (
                  <li key={e.source}>
                    {sources.get(e.source)?.publisher ?? e.source}: {e.placed}
                  </li>
                ))}
                {tipTier.evidence.length > 4 && <li className="muted">+{tipTier.evidence.length - 4} more in the card</li>}
              </ul>
            </>
          )}
          {mode === 'employer' &&
            (data?.facts[tipFirm.id] ?? []).slice(0, 2).map((x) => (
              <span key={x.label} className="muted">
                {x.label}: <b>{x.text}</b>
              </span>
            ))}
        </div>
      )}
    </section>
  );
}

/** One source's own tiers, drawn with our logos; names we don't list appear as plain text. */
function SourceBoard({
  source,
  byId,
  shown,
  placed,
  tile,
}: {
  source: TierSource;
  byId: Map<string, Firm>;
  shown: (f: Firm) => boolean;
  placed: Map<string, TierFirm>;
  tile: (f: Firm, t: TierFirm | undefined, badge?: ReactNode) => ReactNode;
}) {
  if (source.kind === 'ranking') {
    const items = source.tiers.flatMap((t) => t.ids.map((id) => ({ id, rank: t.rank })));
    return (
      <div className="tier-grid">
        <div className="tier-row t-3">
          <div className="tier-label">
            <span>#</span>
            <small>In the source’s order</small>
          </div>
          <ul className="tier-tiles">
            {items.map(({ id, rank }) => {
              const f = byId.get(id);
              return f && shown(f) ? tile(f, placed.get(id), <span className="tile-rank">{rank}</span>) : null;
            })}
          </ul>
        </div>
      </div>
    );
  }
  const n = source.tiers.length;
  return (
    <div className="tier-grid">
      {source.tiers.map((t, i) => (
        <div key={`${t.rank}-${t.label}`} className={`tier-row t-${Math.min(5, 1 + Math.round((i * 4) / Math.max(1, n - 1)))}`}>
          <div className="tier-label" title={t.label}>
            <span className="src-label">{t.label.length > 14 ? t.label.slice(0, 13) + '…' : t.label}</span>
          </div>
          <ul className="tier-tiles">
            {t.ids.map((id) => {
              const f = byId.get(id);
              return f && shown(f) ? tile(f, placed.get(id)) : null;
            })}
            {t.other.map((name) => (
              <li key={name} className="tier-other" title="Not in our dataset (not a quant firm, defunct, or not yet added)">
                {name}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
