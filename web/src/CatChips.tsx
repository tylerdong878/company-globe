import { useEffect, useRef, useState, type ReactNode } from 'react';
import { CATEGORIES, type CategoryKey } from './data';
import { SECTOR_COLOR, VERTICAL, type Category } from './vertical';
import { useThemedColor } from './theme/useTheme';
import DatasetPicker from './filters/DatasetPicker';

const OLD_CHIPS = new URLSearchParams(location.search).get('chips') === '1';

interface Props {
  /** Empty means all categories are shown. */
  cats: Set<CategoryKey>;
  counts: Map<CategoryKey, number>;
  /** Appended to each chip's tooltip, e.g. "worldwide" or "in view". */
  where: string;
  onToggle: (k: CategoryKey) => void;
  onClear: () => void;
  /** Show exactly these categories (the combined view's dataset buttons). */
  onSet?: (keys: Set<CategoryKey>) => void;
  /** Leave out a dataset's group when none of its firms are here (the tier list has quant firms only). */
  hideEmptyGroups?: boolean;
  /** Combined view: one row of dataset buttons; a dataset's categories unfold under it once it is picked, or all of
   *  them behind "All categories" (the List and the tier list, where seven rows of chips pushed the content down). */
  compact?: boolean;
}

const check = (
  <svg className="check" viewBox="0 0 12 12" aria-hidden="true">
    <path d="M2.5 6.2l2.3 2.3 4.7-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** The category filter shared by the map panel, the list and the tier list. In the combined view the chips come in
 *  one group per dataset, each led by a button that adds or removes that whole dataset. */
export default function CatChips({ cats, counts, where, onToggle, onClear, onSet, hideEmptyGroups, compact }: Props) {
  const [open, setOpen] = useState(false);
  const tc = useThemedColor();
  const allOn = cats.size === 0;
  const chip = (c: Category) => {
    const on = cats.has(c.key);
    const n = counts.get(c.key) ?? 0;
    return (
      <button
        key={c.key}
        className={`cat-chip${on ? ' on' : ''}${!allOn && !on ? ' off' : ''}${!n && !on ? ' zero' : ''}`}
        aria-pressed={on}
        onClick={() => onToggle(c.key)}
        title={`${c.label}: ${n} firms ${where}`}
      >
        {on ? check : <span className="swatch" style={{ background: tc(c.color) }} />}
        {c.short}
        <span className="count">{n}</span>
      </button>
    );
  };
  const grouped = VERTICAL.parts.length > 1 && onSet;
  const clear = !allOn && (
    <button className="cat-chip clear" onClick={onClear}>
      Clear
    </button>
  );
  const shownParts = VERTICAL.parts.filter(
    (part) => !hideEmptyGroups || CATEGORIES.some((c) => c.sector === part.key && (counts.get(c.key) ?? 0) > 0),
  );
  const groups = shownParts.map((part) => {
    const group = CATEGORIES.filter((c) => c.sector === part.key);
    const n = group.reduce((t, c) => t + (counts.get(c.key) ?? 0), 0);
    // Each dataset button adds or removes its whole group, so any mix of datasets can be shown (quant + AI).
    const full = !allOn && group.every((c) => cats.has(c.key));
    const some = !allOn && group.some((c) => cats.has(c.key));
    const toggle = () => {
      const next = new Set(cats);
      for (const c of group) full ? next.delete(c.key) : next.add(c.key);
      next.size ? onSet!(next) : onClear();
    };
    const name = part.label.toLowerCase();
    const sector = part.key as keyof typeof SECTOR_COLOR;
    const button = (
      <button
        className={`cat-chip sector${full ? ' on' : ''}${some && !full ? ' part' : ''}${!allOn && !some ? ' off' : ''}${!n && !some ? ' zero' : ''}`}
        aria-pressed={full}
        onClick={toggle}
        title={full ? `Showing ${name}; click to hide them` : allOn ? `Show only ${name}: ${n} ${where}` : `Also show ${name}: ${n} ${where}`}
      >
        {full ? check : <span className="swatch" style={{ background: tc(SECTOR_COLOR[sector]) }} />}
        {part.short}
        <span className="count">{n}</span>
      </button>
    );
    return { part, group, some, button };
  });

  // The combined view: one button opening a searchable, grouped dataset picker (filters/DatasetPicker), which scales
  // to any number of datasets and keeps a phone's panel to one row. The old chip rows stay behind `?chips=1`.
  if (grouped && compact && !OLD_CHIPS)
    return <DatasetPicker cats={cats} counts={counts} where={where} onClear={onClear} onSet={onSet!} hideEmptyGroups={hideEmptyGroups} />;

  if (grouped && compact) {
    const unfolded = groups.filter((g) => open || g.some);
    return (
      <div className="cat-chips grouped compact" role="group" aria-label="Filter by category">
        <div className="cat-sectors">
          {groups.map((g) => (
            <span key={g.part.key} className="cat-sector">
              {g.button}
            </span>
          ))}
          <button className="cat-chip cat-more"aria-expanded={open} onClick={() => setOpen((v) => !v)} title="Every category in every dataset">
            {open ? 'Fewer categories' : 'All categories'}
            <svg viewBox="0 0 12 12" aria-hidden="true" className={open ? 'up' : undefined}>
              <path d="M3 4.5 6 7.5 9 4.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          {clear}
        </div>
        {unfolded.map((g) => (
          <div key={g.part.key} className="cat-group" role="group" aria-label={g.part.label}>
            <span className="cat-group-label" aria-hidden="true">
              {g.part.short}
            </span>
            {g.group.map(chip)}
          </div>
        ))}
      </div>
    );
  }

  if (!grouped)
    return (
      <ScrollRow>
        {CATEGORIES.map(chip)}
        {clear}
      </ScrollRow>
    );

  return (
    <div className="cat-chips grouped" role="group" aria-label="Filter by category">
      {groups.map((g, gi) => (
        <span key={g.part.key} className="cat-group">
          {g.button}
          {g.group.map(chip)}
          {gi === groups.length - 1 && clear}
        </span>
      ))}
    </div>
  );
}

/** One dataset's chips. Where they overflow sideways (phones), the hidden edge fades out and a chevron button scrolls
 *  on (or back to the start once at the end). */
function ScrollRow({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ l: false, r: false });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      const l = el.scrollLeft > 4;
      const r = el.scrollLeft + el.clientWidth < el.scrollWidth - 4;
      setEdge((p) => (p.l === l && p.r === r ? p : { l, r }));
    };
    update();
    el.addEventListener('scroll', update, { passive: true });
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => {
      el.removeEventListener('scroll', update);
      ro.disconnect();
    };
  }, []);
  const scroll = () => {
    const el = ref.current;
    if (!el) return;
    if (edge.r) el.scrollBy({ left: el.clientWidth * 0.7, behavior: 'smooth' });
    else el.scrollTo({ left: 0, behavior: 'smooth' });
  };
  const over = edge.l || edge.r;
  return (
    <div className={`cat-scroll${edge.l ? ' more-l' : ''}${edge.r ? ' more-r' : ''}`}>
      <div className="cat-chips" ref={ref} role="group" aria-label="Filter by category">
        {children}
      </div>
      {over && (
        <button className="cat-scroll-btn" onClick={scroll} aria-label={edge.r ? 'Scroll to more categories' : 'Back to the first categories'} title={edge.r ? 'More categories' : 'Back to the start'}>
          <svg viewBox="0 0 12 12" aria-hidden="true" className={edge.r ? undefined : 'back'}>
            <path d="M4.5 3 7.5 6 4.5 9" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      )}
    </div>
  );
}
