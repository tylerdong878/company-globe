import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { CAT, CATEGORIES, catsOf, firmWeight, type CategoryKey, type City, type Firm, type LogoIndex } from './data';
import { plural, sizeFigure, UNIT, UNITS } from './format';
import { fold, matchFirm, nearStart } from './match';
import { SECTOR_COLOR, VERTICAL } from './vertical';

const UNITS_CAP = UNITS.charAt(0).toUpperCase() + UNITS.slice(1);
import Logo from './Logo';
import { useThemedColor } from './theme/useTheme';

interface Props {
  firms: Firm[];
  cities: City[];
  logos: LogoIndex;
  onFirm: (f: Firm) => void;
  onCity: (c: City) => void;
  onFocus?: () => void;
  /** Whether "/" (and Ctrl+K) focuses this box (off while another page covers the map). */
  hotkey?: boolean;
  /** Recently opened companies, newest first: offered while the box is empty. */
  recent?: Firm[];
  onClearRecent?: () => void;
  /** Filter to the companies with an office in a country (ISO code). */
  onCountry?: (cc: string, name: string) => void;
  /** Show only these categories (one category, or a whole dataset's). */
  onCategory?: (keys: CategoryKey[]) => void;
  /** Every match for the text, on the List page. */
  onAll?: (q: string) => void;
}

/** `alias` is the other name the query matched; `via` says what it is when it isn't a name ("product", "founder"). */
type Hit =
  | { kind: 'firm'; firm: Firm; alias: string | null; via?: string }
  | { kind: 'city'; city: City }
  | { kind: 'country'; cc: string; name: string; n: number }
  | { kind: 'cat'; keys: CategoryKey[]; label: string; color: string; n: number; key: string }
  | { kind: 'all'; q: string };

// Accents folded ("Zurich" finds Zürich), one character for one so `mark` can bold the match in the original.
const norm = fold;
/** In the combined view, the dataset a firm result comes from ("AI · ", "Biotech · "), so a category short name like
 *  "Infra" or "Tools" reads the same whatever the dataset. */
const PART_SHORT = new Map(VERTICAL.parts.map((p) => [p.key as string, p.short]));
const datasetOf = (f: Firm) => (VERTICAL.parts.length > 1 && PART_SHORT.has(f.sector) ? `${PART_SHORT.get(f.sector)} · ` : '');
/** The text with the first match of q in bold. */
function mark(text: string, q: string): ReactNode {
  const i = norm(text).indexOf(norm(q));
  if (!q || i < 0) return text;
  // One inline box, so a flex row with a gap (the result's second line) doesn't split the word at the bold part.
  return (
    <span>
      {text.slice(0, i)}
      <b>{text.slice(i, i + q.length)}</b>
      {text.slice(i + q.length)}
    </span>
  );
}

// Everyday names for countries whose data name differs ("UK" for the United Kingdom).
const COUNTRY_ALIAS: Record<string, string> = {
  usa: 'US',
  us: 'US',
  america: 'US',
  uk: 'GB',
  britain: 'GB',
  england: 'GB',
  korea: 'KR',
  uae: 'AE',
  holland: 'NL',
  prc: 'CN',
};

/** Whether q starts a word of text. */
const atWordStart = (text: string, q: string) => {
  const t = norm(text);
  for (let k = t.indexOf(q); k >= 0; k = t.indexOf(q, k + 1)) if (k === 0 || /[\s(\-&/,]/.test(t[k - 1])) return true;
  return false;
};

const hitKey = (h: Hit) =>
  h.kind === 'firm' ? `f:${h.firm.id}` : h.kind === 'city' ? `k:${h.city.key}` : h.kind === 'country' ? `c:${h.cc}` : h.kind === 'cat' ? `t:${h.key}` : 'all';

/** A combobox: firms, cities, countries and categories, grouped; recent and suggested picks when focused empty; arrow
 *  keys move, Enter picks. */
export default function Search({ firms, cities, logos, onFirm, onCity, onFocus, hotkey = true, recent, onClearRecent, onCountry, onCategory, onAll }: Props) {
  const [q, setQ] = useState('');
  const tc = useThemedColor();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const input = useRef<HTMLInputElement>(null);

  // "/" jumps to the search box from anywhere, as on most map sites; so does Ctrl+K (Cmd+K on a Mac).
  useEffect(() => {
    if (!hotkey) return;
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      const palette = e.key.toLowerCase() === 'k' && (e.ctrlKey || e.metaKey) && !e.altKey;
      if (palette || (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(t.tagName) && !t.isContentEditable)) {
        e.preventDefault();
        input.current?.focus();
        input.current?.select();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [hotkey]);

  // Each country with how many companies have an office there, and each category's (and dataset's) company count.
  const countries = useMemo(() => {
    const m = new Map<string, { name: string; n: number }>();
    for (const f of firms)
      for (const cc of new Set(f.offices.map((o) => o.country_code))) {
        const name = f.offices.find((o) => o.country_code === cc)!.country;
        m.set(cc, { name, n: (m.get(cc)?.n ?? 0) + 1 });
      }
    return m;
  }, [firms]);
  const catCount = useMemo(() => {
    const m = new Map<CategoryKey, number>();
    for (const f of firms) for (const k of catsOf(f)) m.set(k, (m.get(k) ?? 0) + 1);
    return m;
  }, [firms]);

  const s = q.trim();
  const { cityHits, firmHits, countryHits, catHits } = useMemo(() => {
    if (!s) {
      // Suggestions: the biggest hubs and the most prominent firms.
      return {
        cityHits: cities.slice(0, 4).map((city) => ({ kind: 'city' as const, city })),
        firmHits: [...firms]
          .sort((a, b) => firmWeight(b) - firmWeight(a))
          .slice(0, 5)
          .map((firm) => ({ kind: 'firm' as const, firm, alias: null })),
        countryHits: [] as Hit[],
        catHits: [] as Hit[],
      };
    }
    const n = norm(s);
    const scored: { firm: Firm; alias: string | null; via?: string; score: number; w: number }[] = [];
    const near: { firm: Firm; alias: string | null; score: number; w: number }[] = [];
    for (const f of firms) {
      const m = matchFirm(f, s);
      if (m.score > 0) scored.push({ firm: f, alias: m.alias, via: m.via, score: m.score, w: firmWeight(f) });
      else if (m.close) near.push({ firm: f, alias: null, score: 0, w: firmWeight(f) });
    }
    // The better kind of match first (exact, then name start, word start, anywhere), then the more prominent firm.
    scored.sort((a, b) => b.score - a.score || b.w - a.w);
    // Typo matches only fill in when the exact ones run short.
    if (scored.length < 3) scored.push(...near.sort((a, b) => b.w - a.w).slice(0, 5 - scored.length));
    let cs = cities
      .filter((c) => norm(c.name).includes(n))
      .sort((a, b) => Number(!norm(a.name).startsWith(n)) - Number(!norm(b.name).startsWith(n)) || b.firmCount - a.firmCount)
      .slice(0, 3);
    // No city has the text: one slip from a city's name ("bostn", "londn") still finds it.
    if (!cs.length && n.length >= 4) cs = cities.filter((c) => nearStart(n, c.name)).sort((a, b) => b.firmCount - a.firmCount).slice(0, 3);
    // Countries by name (a word start), ISO code or everyday name.
    const alias = COUNTRY_ALIAS[n];
    const ks = onCountry
      ? [...countries]
          .filter(([cc, v]) => (n.length >= 2 && atWordStart(v.name, n)) || cc === alias || (n.length === 2 && cc.toLowerCase() === n))
          .sort((a, b) => Number(!norm(a[1].name).startsWith(n)) - Number(!norm(b[1].name).startsWith(n)) || b[1].n - a[1].n)
          .slice(0, 3)
          .map(([cc, v]) => ({ kind: 'country' as const, cc, name: v.name, n: v.n }))
      : [];
    // Categories, and in the combined view whole datasets ("quant", "biotech").
    const cats: Hit[] = [];
    if (onCategory && n.length >= 2) {
      if (VERTICAL.parts.length > 1)
        for (const part of VERTICAL.parts) {
          const group = CATEGORIES.filter((c) => c.sector === part.key);
          if (atWordStart(part.label, n) || atWordStart(part.short, n))
            cats.push({ kind: 'cat', keys: group.map((c) => c.key), label: `All ${part.noun}`, color: SECTOR_COLOR[part.key as keyof typeof SECTOR_COLOR], n: group.reduce((t, c) => t + (catCount.get(c.key) ?? 0), 0), key: `s:${part.key}` });
        }
      for (const c of CATEGORIES)
        if (atWordStart(c.label, n) || atWordStart(c.short, n))
          cats.push({ kind: 'cat', keys: [c.key], label: c.label, color: c.color, n: catCount.get(c.key) ?? 0, key: c.key });
    }
    return {
      cityHits: cs.map((city) => ({ kind: 'city' as const, city })),
      firmHits: scored.slice(0, 8).map(({ firm, alias, via }) => ({ kind: 'firm' as const, firm, alias, via })),
      countryHits: ks,
      catHits: cats.slice(0, 4),
    };
  }, [firms, cities, s, countries, catCount, onCountry, onCategory]);

  const recentHits: Hit[] = !s && recent?.length ? recent.slice(0, 5).map((firm) => ({ kind: 'firm' as const, firm, alias: null })) : [];
  // Cities first when one starts with the query ("lon" → London); otherwise firms first.
  const citiesFirst = !s || cityHits.some((h) => h.kind === 'city' && norm(h.city.name).startsWith(norm(s)));
  const recentIds = new Set(recentHits.map((h) => (h.kind === 'firm' ? h.firm.id : '')));
  const groups: [string, Hit[]][] = !s
    ? [
        ['Recently viewed', recentHits],
        ['Top cities', cityHits],
        [`Most prominent ${UNITS}`, firmHits.filter((h) => h.kind !== 'firm' || !recentIds.has(h.firm.id))],
      ]
    : [
        ...((citiesFirst
          ? [
              ['Cities', cityHits],
              [UNITS_CAP, firmHits],
            ]
          : [
              [UNITS_CAP, firmHits],
              ['Cities', cityHits],
            ]) as [string, Hit[]][]),
        ['Countries', countryHits],
        ['Categories', catHits],
        ['', onAll ? [{ kind: 'all' as const, q: s }] : []],
      ];
  const flat = groups.flatMap(([, hs]) => hs);
  const show = open && flat.length > 0;

  useEffect(() => {
    setActive(0);
  }, [s]);

  const choose = (h: Hit) => {
    if (h.kind === 'firm') onFirm(h.firm);
    else if (h.kind === 'city') onCity(h.city);
    else if (h.kind === 'country') onCountry?.(h.cc, h.name);
    else if (h.kind === 'cat') onCategory?.(h.keys);
    else onAll?.(h.q);
    setQ('');
    setOpen(false);
    input.current?.blur();
  };

  const icon = (d: ReactNode) => (
    <span className="r-pin" aria-hidden="true">
      <svg viewBox="0 0 20 20">{d}</svg>
    </span>
  );

  let idx = -1;
  return (
    <div className="search">
      <svg className="search-icon" viewBox="0 0 20 20" aria-hidden="true">
        <circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <path d="M13 13l4.5 4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
      <input
        ref={input}
        type="search"
        placeholder={`Search ${UNITS}, cities, countries…`}
        value={q}
        onFocus={() => {
          setOpen(true);
          onFocus?.();
        }}
        onBlur={() => window.setTimeout(() => setOpen(false), 150)}
        onChange={(e) => {
          setQ(e.target.value);
          setOpen(true);
        }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowDown') {
            e.preventDefault();
            setOpen(true);
            setActive((a) => Math.min(a + 1, flat.length - 1));
          } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            setActive((a) => Math.max(a - 1, 0));
          } else if (e.key === 'Home' && show && !q) {
            setActive(0);
          } else if (e.key === 'End' && show && !q) {
            setActive(flat.length - 1);
          } else if (e.key === 'Enter' && show && flat[active]) choose(flat[active]);
          else if (e.key === 'Escape') {
            if (q) setQ('');
            else input.current?.blur();
            setOpen(false);
          }
        }}
        role="combobox"
        aria-label={`Search ${UNITS}, cities, countries and categories`}
        aria-expanded={show}
        aria-controls="search-results"
        aria-autocomplete="list"
        aria-activedescendant={show ? `sr-${active}` : undefined}
      />
      {!q && <kbd className="search-kbd">/</kbd>}
      {show && (
        <div className="results" id="search-results" role="listbox" aria-label="Search results">
          {s && flat.every((h) => h.kind === 'all') && (
            <p className="r-none" role="presentation">
              No {UNITS}, cities or countries match “{s}”.
            </p>
          )}
          {groups.map(([label, hs]) =>
            hs.length ? (
              <div key={label || 'more'} role="group" aria-label={label || 'More'}>
                {label && (
                  <div className="r-group">
                    {label}
                    {label === 'Recently viewed' && onClearRecent && (
                      <button
                        className="r-clear"
                        tabIndex={-1}
                        onMouseDown={(e) => {
                          e.preventDefault();
                          onClearRecent();
                        }}
                      >
                        Clear
                      </button>
                    )}
                  </div>
                )}
                {hs.map((h) => {
                  idx += 1;
                  const i = idx;
                  return (
                    <div
                      key={hitKey(h)}
                      id={`sr-${i}`}
                      role="option"
                      aria-selected={i === active}
                      className={`r-item${i === active ? ' on' : ''}${h.kind === 'all' ? ' r-all' : ''}`}
                      onMouseEnter={() => setActive(i)}
                      onMouseDown={(e) => {
                        e.preventDefault();
                        choose(h);
                      }}
                    >
                      {h.kind === 'firm' ? (
                        <>
                          <Logo firm={h.firm} logos={logos} size={26} />
                          <span className="r-main">
                            <span className="r-name">{mark(h.firm.name, s)}</span>
                            <span className="r-sub">
                              <span className="swatch" style={{ background: tc(CAT[h.firm.category].color) }} />
                              {h.alias ? <>{h.via ?? 'aka'} {mark(h.alias, s)} · </> : null}
                              {datasetOf(h.firm)}
                              {CAT[h.firm.category].short} · {h.firm.hq_city}
                              {h.firm.offices.length > 1 ? ` · ${plural(h.firm.offices.length, 'office')}` : ''}
                            </span>
                          </span>
                          {sizeFigure(h.firm) && <span className="r-aum">{sizeFigure(h.firm)!.listed ? 'Public' : sizeFigure(h.firm)!.text}</span>}
                        </>
                      ) : h.kind === 'city' ? (
                        <>
                          {icon(
                            <>
                              <path d="M10 18s6-5.6 6-10a6 6 0 10-12 0c0 4.4 6 10 6 10z" fill="currentColor" />
                              <circle cx="10" cy="8" r="2.2" fill="#0d1117" />
                            </>,
                          )}
                          <span className="r-main">
                            <span className="r-name">{mark(h.city.name, s)}</span>
                            <span className="r-sub">
                              {h.city.country} · {plural(h.city.items.length, 'office')} · {plural(h.city.firmCount, UNIT)}
                            </span>
                          </span>
                        </>
                      ) : h.kind === 'country' ? (
                        <>
                          {icon(
                            <>
                              <circle cx="10" cy="10" r="7" fill="none" stroke="currentColor" strokeWidth="1.6" />
                              <path d="M3 10h14M10 3c2.2 2.2 2.2 11.8 0 14M10 3c-2.2 2.2-2.2 11.8 0 14" fill="none" stroke="currentColor" strokeWidth="1.2" />
                            </>,
                          )}
                          <span className="r-main">
                            <span className="r-name">{mark(h.name, s)}</span>
                            <span className="r-sub">Filter to {plural(h.n, UNIT)} with an office here</span>
                          </span>
                        </>
                      ) : h.kind === 'cat' ? (
                        <>
                          <span className="r-pin r-cat" aria-hidden="true">
                            <span className="swatch" style={{ background: tc(h.color) }} />
                          </span>
                          <span className="r-main">
                            <span className="r-name">{mark(h.label, s)}</span>
                            <span className="r-sub">Show only these: {plural(h.n, UNIT)}</span>
                          </span>
                        </>
                      ) : (
                        <>
                          {icon(
                            <path d="M4 6h12M4 10h12M4 14h8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />,
                          )}
                          <span className="r-main">
                            <span className="r-name">Every match for “{h.q}” in the List</span>
                            <span className="r-sub">Names, products, founders and tags</span>
                          </span>
                        </>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : null,
          )}
          <div className="r-foot" aria-hidden="true">
            <span>
              <kbd>↑</kbd>
              <kbd>↓</kbd> move
            </span>
            <span>
              <kbd>Enter</kbd> open
            </span>
            <span>
              <kbd>Esc</kbd> close
            </span>
          </div>
        </div>
      )}
      {open && s && flat.length === 0 && <p className="results empty">Nothing matches “{q}”.</p>}
    </div>
  );
}
