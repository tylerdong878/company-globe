import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { CATEGORIES, type CategoryKey } from '../data';
import { SECTOR_COLOR, VERTICAL, type Category, type Vertical } from '../vertical';
import { useThemedColor } from '../theme/useTheme';
import './filters.css';

/** The combined view's dataset picker: one button that says what is shown, opening a searchable, grouped,
 *  multi-select list of every dataset (with its categories one click further). It replaces the rows of dataset and
 *  category chips, which took ten rows on a phone and would keep growing with every new dataset. */

/** The families datasets are grouped into. A dataset not named here (a new one) lands in "More datasets". */
const FAMILIES: { key: string; label: string; members: string[] }[] = [
  { key: 'biz', label: 'Finance & business', members: ['quant', 'finance', 'consulting'] },
  { key: 'tech', label: 'Tech, AI & media', members: ['ai', 'tech', 'media'] },
  { key: 'hard', label: 'Hard tech', members: ['semi', 'quantum', 'aero', 'auto', 'energy'] },
  { key: 'health', label: 'Health & life sciences', members: ['bio', 'medtech'] },
  { key: 'goods', label: 'Consumer & industrial', members: ['consumer', 'industrial'] },
];

interface Props {
  cats: Set<CategoryKey>;
  counts: Map<CategoryKey, number>;
  where: string;
  onClear: () => void;
  onSet: (keys: Set<CategoryKey>) => void;
  hideEmptyGroups?: boolean;
}

const Check = () => (
  <svg viewBox="0 0 12 12" aria-hidden="true">
    <path d="M2.5 6.2l2.3 2.3 4.7-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const Dash = () => (
  <svg viewBox="0 0 12 12" aria-hidden="true">
    <path d="M3 6h6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);
const Chevron = ({ up }: { up?: boolean }) => (
  <svg viewBox="0 0 12 12" aria-hidden="true" className={up ? 'up' : undefined}>
    <path d="M3 4.5 6 7.5 9 4.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const Box = ({ state }: { state: boolean | 'mixed' }) => (
  <span className={`dsp-box${state === true ? ' on' : state === 'mixed' ? ' mixed' : ''}`} aria-hidden="true">
    {state === true ? <Check /> : state === 'mixed' ? <Dash /> : null}
  </span>
);

const ALL_KEYS = CATEGORIES.map((c) => c.key);
const fmt = (n: number) => n.toLocaleString('en-US');

export default function DatasetPicker({ cats, counts, where, onClear, onSet, hideEmptyGroups }: Props) {
  const [open, setOpen] = useState(false);
  const tc = useThemedColor();
  const [q, setQ] = useState('');
  const [unfold, setUnfold] = useState<Set<string>>(new Set());
  const btnRef = useRef<HTMLButtonElement>(null);
  const popRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<{ top: number; left: number; width: number; sheet: boolean } | null>(null);

  const allOn = cats.size === 0;
  // What is shown, as a set (empty `cats` means everything).
  const eff = useMemo(() => (allOn ? new Set<CategoryKey>(ALL_KEYS) : cats), [allOn, cats]);
  const parts = VERTICAL.parts.filter(
    (p) => !hideEmptyGroups || CATEGORIES.some((c) => c.sector === p.key && (counts.get(c.key) ?? 0) > 0),
  );
  const catsOf = (p: Vertical) => CATEGORIES.filter((c) => c.sector === p.key);
  const partN = (p: Vertical) => catsOf(p).reduce((t, c) => t + (counts.get(c.key) ?? 0), 0);
  const stateOf = (keys: CategoryKey[]): boolean | 'mixed' => {
    const on = keys.filter((k) => eff.has(k)).length;
    return on === 0 ? false : on === keys.length ? true : 'mixed';
  };
  // Commit a new set: everything (or nothing, which would show an empty map) means "all".
  const commit = (next: Set<CategoryKey>) => {
    if (!next.size || next.size === ALL_KEYS.length) onClear();
    else onSet(next);
  };
  const toggleKeys = (keys: CategoryKey[]) => {
    const next = new Set(eff);
    const full = keys.every((k) => next.has(k));
    for (const k of keys) full ? next.delete(k) : next.add(k);
    commit(next);
  };
  const only = (keys: CategoryKey[]) => commit(new Set(keys));

  const families = useMemo(() => {
    const known = new Set(FAMILIES.flatMap((f) => f.members));
    const out = FAMILIES.map((f) => ({ ...f, parts: f.members.map((m) => parts.find((p) => p.key === m)).filter((p): p is Vertical => !!p) }));
    const rest = parts.filter((p) => !known.has(p.key));
    if (rest.length) out.push({ key: 'more', label: 'More datasets', members: rest.map((p) => p.key), parts: rest });
    return out.filter((f) => f.parts.length);
  }, [parts]);

  // The search: a dataset matches by its name, a category by its own; a matching category shows its dataset unfolded.
  const needle = q.trim().toLowerCase();
  const hit = (s: string) => s.toLowerCase().includes(needle);
  const partHit = (p: Vertical) => !needle || hit(p.label) || hit(p.short) || catsOf(p).some((c) => hit(c.label) || hit(c.short));
  const catHit = (p: Vertical, c: Category) => !needle || hit(p.label) || hit(p.short) || hit(c.label) || hit(c.short);

  // The summary on the button.
  const picked = parts.filter((p) => stateOf(catsOf(p).map((c) => c.key)) !== false);
  const summary = allOn
    ? 'All datasets'
    : picked.length === 1
      ? stateOf(catsOf(picked[0]).map((c) => c.key)) === true
        ? picked[0].label
        : `${picked[0].short}: ${catsOf(picked[0]).filter((c) => eff.has(c.key)).map((c) => c.short).join(', ')}`
      : picked.length <= 2
        ? picked.map((p) => p.short).join(' + ')
        : `${picked.slice(0, 2).map((p) => p.short).join(', ')} +${picked.length - 2}`;

  // Place the menu: under its button on a wide screen, as a bottom sheet on a phone. It is portalled to the page
  // body, because the phone's list panel is a transformed sheet (a fixed child would move with it).
  const place = () => {
    const b = btnRef.current?.getBoundingClientRect();
    if (!b) return;
    const sheet = window.innerWidth <= 760;
    const width = Math.min(380, window.innerWidth - 24);
    const left = Math.max(12, Math.min(b.left, window.innerWidth - width - 12));
    setPos({ top: b.bottom + 6, left, width, sheet });
  };
  useLayoutEffect(() => {
    if (!open) return;
    place();
    window.addEventListener('resize', place);
    return () => window.removeEventListener('resize', place);
  }, [open]);
  // Focus the search box once the menu is placed (it renders only then).
  const placed = !!pos;
  useEffect(() => {
    if (open && placed) popRef.current?.querySelector<HTMLInputElement>('input')?.focus({ preventScroll: true });
  }, [open, placed]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        close();
      }
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [open]);
  const close = () => {
    setOpen(false);
    setPos(null);
    setQ('');
    btnRef.current?.focus({ preventScroll: true });
  };

  const removeOne = (p: Vertical) => toggleKeys(catsOf(p).filter((c) => eff.has(c.key)).map((c) => c.key));

  const familyRows = families
    .map((fam) => {
      const rows = fam.parts.filter(partHit);
      if (!rows.length) return null;
      const famKeys = fam.parts.flatMap((p) => catsOf(p).map((c) => c.key));
      const famN = fam.parts.reduce((t, p) => t + partN(p), 0);
      return (
        <section key={fam.key} className="dsp-family" aria-label={fam.label}>
          <div className="dsp-fam-head">
            <button className="dsp-check dsp-fam" role="checkbox" aria-checked={stateOf(famKeys)} onClick={() => toggleKeys(famKeys)}>
              <Box state={stateOf(famKeys)} />
              <span className="dsp-name">{fam.label}</span>
              <span className="count">{fmt(famN)}</span>
            </button>
            {fam.parts.length > 1 && (
              <button className="dsp-only" onClick={() => only(famKeys)} aria-label={`Show only ${fam.label}`}>
                Only
              </button>
            )}
          </div>
          {rows.map((p) => {
            const keys = catsOf(p).map((c) => c.key);
            const st = stateOf(keys);
            const n = partN(p);
            const isOpen = unfold.has(p.key) || (!!needle && catsOf(p).some((c) => hit(c.label) || hit(c.short)));
            return (
              <div key={p.key} className={`dsp-part${n ? '' : ' zero'}`} data-key={p.key}>
                <div className="dsp-row">
                  <button className="dsp-check" role="checkbox" aria-checked={st} onClick={() => toggleKeys(keys)} title={`${p.label}: ${fmt(n)} ${where}`}>
                    <Box state={st} />
                    <span className="swatch" style={{ background: SECTOR_COLOR[p.key as keyof typeof SECTOR_COLOR] ? tc(SECTOR_COLOR[p.key as keyof typeof SECTOR_COLOR]) : 'var(--text-3)' }} aria-hidden="true" />
                    <span className="dsp-name">{p.label}</span>
                    <span className="count">{fmt(n)}</span>
                  </button>
                  <button className="dsp-only" onClick={() => only(keys)} aria-label={`Show only ${p.label}`}>
                    Only
                  </button>
                  {keys.length > 1 && (
                    <button
                      className="dsp-exp"
                      aria-expanded={isOpen}
                      aria-label={`${p.label}: categories`}
                      title="Categories"
                      onClick={() =>
                        setUnfold((u) => {
                          const next = new Set(u);
                          next.has(p.key) ? next.delete(p.key) : next.add(p.key);
                          return next;
                        })
                      }
                    >
                      <Chevron up={isOpen} />
                    </button>
                  )}
                </div>
                {isOpen && keys.length > 1 && (
                  <div className="dsp-cats" role="group" aria-label={`${p.label} categories`}>
                    {catsOf(p)
                      .filter((c) => catHit(p, c))
                      .map((c) => {
                        const on = eff.has(c.key);
                        const cn = counts.get(c.key) ?? 0;
                        return (
                          <button key={c.key} className={`dsp-cat${on ? ' on' : ''}${cn ? '' : ' zero'}`} role="checkbox" aria-checked={on} onClick={() => toggleKeys([c.key])} title={`${c.label}: ${fmt(cn)} ${where}`}>
                            <Box state={on} />
                            <span className="swatch" style={{ background: tc(c.color) }} aria-hidden="true" />
                            {c.label}
                            <span className="count">{fmt(cn)}</span>
                          </button>
                        );
                      })}
                  </div>
                )}
              </div>
            );
          })}
        </section>
      );
    })
    .filter(Boolean);

  return (
    <div className="dsp" role="group" aria-label="Datasets">
      <div className="dsp-bar">
        <button
          ref={btnRef}
          className={`dsp-trigger${allOn ? '' : ' set'}`}
          aria-haspopup="dialog"
          aria-expanded={open}
          onClick={() => (open ? close() : setOpen(true))}
          title="Choose which datasets and categories to show"
        >
          <svg viewBox="0 0 16 16" aria-hidden="true" className="dsp-ico">
            <rect x="2" y="2" width="5" height="5" rx="1.2" fill="none" stroke="currentColor" strokeWidth="1.4" />
            <rect x="9" y="2" width="5" height="5" rx="1.2" fill="none" stroke="currentColor" strokeWidth="1.4" />
            <rect x="2" y="9" width="5" height="5" rx="1.2" fill="none" stroke="currentColor" strokeWidth="1.4" />
            <rect x="9" y="9" width="5" height="5" rx="1.2" fill="none" stroke="currentColor" strokeWidth="1.4" />
          </svg>
          <span className="dsp-sum">{summary}</span>
          <Chevron up={open} />
        </button>
        {!allOn &&
          picked.length > 1 &&
          picked.length <= 4 &&
          picked.map((p) => (
            <button key={p.key} className="dsp-pill" data-key={p.key} onClick={() => removeOne(p)} aria-label={`Hide ${p.label}`} title={`Hide ${p.label}`}>
              <span className="swatch" style={{ background: SECTOR_COLOR[p.key as keyof typeof SECTOR_COLOR] ? tc(SECTOR_COLOR[p.key as keyof typeof SECTOR_COLOR]) : 'var(--text-3)' }} aria-hidden="true" />
              {p.short}
              <span aria-hidden="true">×</span>
            </button>
          ))}
        {!allOn && (
          <button className="dsp-clear link" onClick={onClear} title="Show every dataset">
            Show all
          </button>
        )}
      </div>
      {open &&
        pos &&
        createPortal(
          <div className={`dsp-layer${pos.sheet ? ' sheet' : ''}`} onMouseDown={(e) => e.target === e.currentTarget && close()} onPointerDown={(e) => e.stopPropagation()}>
            <div
              ref={popRef}
              className="dsp-pop"
              role="dialog"
              aria-label="Choose datasets"
              style={pos.sheet ? undefined : { top: pos.top, left: pos.left, width: pos.width, maxHeight: `calc(100vh - ${pos.top + 12}px)` }}
            >
              <div className="dsp-head">
                <strong>Datasets</strong>
                <span className="muted">
                  {fmt(parts.length)} datasets · {fmt(CATEGORIES.length)} categories
                </span>
                <button className="dsp-x" onClick={close} aria-label="Close">
                  ×
                </button>
              </div>
              <label className="dsp-search">
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <circle cx="7" cy="7" r="4.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
                  <path d="M10.5 10.5 14 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
                <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Find a dataset or category" aria-label="Find a dataset or category" />
              </label>
              <div className="dsp-list">
                <button className="dsp-check dsp-all" role="checkbox" aria-checked={allOn ? true : 'mixed'} onClick={onClear}>
                  <Box state={allOn ? true : 'mixed'} />
                  <span className="dsp-name">All datasets</span>
                </button>
                {familyRows.length ? familyRows : <p className="dsp-none">No dataset or category matches “{q}”.</p>}
              </div>
              <div className="dsp-foot">
                <span className="muted">{allOn ? 'Every dataset shown' : `${picked.length} of ${parts.length} datasets shown`} · a company in two datasets counts in each</span>
                <button className="btn dsp-done" onClick={close}>
                  Done
                </button>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}
