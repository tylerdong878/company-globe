import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { useThemedColor } from './theme/useTheme';
import type { Careers } from './careers';
import { CAT, cityKeyOf, firmWeight, type Firm, type LogoIndex, type Office } from './data';
import { displayAddress, plural, UNIT } from './format';
import Logo from './Logo';
import { cityLink, copyText, rolesInCity } from './explore';
import { SECTOR_COLOR, SECTOR_LABEL, VERTICAL } from './vertical';
import './features.css';

interface Props {
  /** `Boston|US`, or a bare city name from a hand-written link. */
  cityKey: string;
  firms: Firm[];
  /** Whether a firm's dataset or category is shown (the category chips). */
  isShown: (f: Firm) => boolean;
  logos: LogoIndex;
  saved: Set<string>;
  onToggleSaved: (id: string) => void;
  jobs: Map<string, Careers>;
  selectedId: string | null;
  onOpen: (f: Firm) => void;
  onClose: () => void;
  onFly: (lng: number, lat: number) => void;
  style?: CSSProperties;
  phone: boolean;
}

interface Item {
  firm: Firm;
  office: Office;
  roles: number;
}

/** Rows drawn per group until "Show all" (a city like Shanghai has hundreds of firms). */
const GROUP_CAP = 30;

/** Every firm with an office in one city, across the datasets shown, grouped by dataset (or by category in a
 *  one-dataset view), with office and open-role counts. */
export default function CityPanel({ cityKey, firms, isShown, logos, saved, onToggleSaved, jobs, selectedId, onOpen, onClose, onFly, style, phone }: Props) {
  const tc = useThemedColor();
  const [q, setQ] = useState('');
  const [all, setAll] = useState(false);
  const [opened, setOpened] = useState<Set<string>>(new Set());
  const [copied, setCopied] = useState(false);
  const headRef = useRef<HTMLHeadingElement>(null);

  // The city's key: a bare name from a hand-written link is matched to the city of that name with most offices.
  const key = useMemo(() => {
    if (cityKey.includes('|')) return cityKey;
    // Accents and case don't matter (`Zurich` finds Zürich).
    const plain = (x: string) => x.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    const want = plain(cityKey);
    const n = new Map<string, number>();
    for (const f of firms) for (const o of f.offices) if (plain(o.city) === want) n.set(cityKeyOf(o), (n.get(cityKeyOf(o)) ?? 0) + 1);
    return [...n].sort((a, b) => b[1] - a[1])[0]?.[0] ?? cityKey;
  }, [cityKey, firms]);

  const { items, hidden, place } = useMemo(() => {
    const items: Item[] = [];
    let hidden = 0;
    let place: Office | null = null;
    for (const f of firms) {
      const o = f.offices.find((x) => cityKeyOf(x) === key);
      if (!o) continue;
      place ??= o;
      if (!all && !isShown(f)) {
        hidden++;
        continue;
      }
      items.push({ firm: f, office: o, roles: rolesInCity(jobs.get(f.id), o.city) });
    }
    items.sort((a, b) => Number(b.office.is_hq) - Number(a.office.is_hq) || firmWeight(b.firm) - firmWeight(a.firm));
    return { items, hidden, place };
  }, [firms, key, isShown, all, jobs]);

  // Offices in the city (a firm may list more than one site there) and the centre to fly to.
  const centre = useMemo(() => {
    const pts = firms.flatMap((f) => f.offices.filter((o) => cityKeyOf(o) === key));
    if (!pts.length) return null;
    const mid = (xs: number[]) => xs.sort((a, b) => a - b)[xs.length >> 1];
    return { lng: mid(pts.map((o) => o.lng)), lat: mid(pts.map((o) => o.lat)), n: pts.length };
  }, [firms, key]);

  const s = q.trim().toLowerCase();
  const shown = s ? items.filter((i) => i.firm.name.toLowerCase().includes(s) || i.firm.aliases.some((a) => a.toLowerCase().includes(s))) : items;
  const combined = VERTICAL.key === 'all';
  const groups = useMemo(() => {
    const m = new Map<string, { key: string; label: string; color: string; items: Item[] }>();
    for (const it of shown) {
      const k = combined ? it.firm.sector : it.firm.category;
      let g = m.get(k);
      if (!g) {
        g = combined
          ? { key: k, label: SECTOR_LABEL[it.firm.sector], color: SECTOR_COLOR[it.firm.sector as keyof typeof SECTOR_COLOR], items: [] }
          : { key: k, label: CAT[k].label, color: CAT[k].color, items: [] };
        m.set(k, g);
      }
      g.items.push(it);
    }
    return [...m.values()].sort((a, b) => b.items.length - a.items.length);
  }, [shown, combined]);

  const roles = items.reduce((n, i) => n + i.roles, 0);
  const hqs = items.filter((i) => i.office.is_hq).length;
  const name = place?.city ?? cityKey.split('|')[0];
  const country = place?.country ?? '';

  useEffect(() => {
    headRef.current?.focus();
  }, [key]);

  const copy = async () => {
    if (await copyText(cityLink(key))) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    }
  };

  return (
    <aside className={`fx-city panel${phone ? ' phone' : ''}`} style={style} aria-labelledby="fx-city-title" role="region">
      <header className="fx-city-head">
        <div className="fx-city-title">
          <p className="fx-kicker">City</p>
          <h2 id="fx-city-title" ref={headRef} tabIndex={-1}>
            {name}
            {country && <span className="muted">, {country}</span>}
          </h2>
          <p className="fx-city-meta">
            {plural(items.length, UNIT)}
            {hqs > 0 && ` · ${hqs} headquartered here`}
            {roles > 0 && (
              <>
                {' · '}
                <span title="Open roles in this city on the companies’ careers snapshots">{roles.toLocaleString()} open roles</span>
              </>
            )}
          </p>
        </div>
        <button className="icon-btn close" onClick={onClose} aria-label={`Close ${name}`} title="Close (Esc)">
          ×
        </button>
      </header>
      <div className="fx-city-actions">
        {centre && (
          <button className="btn" onClick={() => onFly(centre.lng, centre.lat)}>
            Show on the map
          </button>
        )}
        <button className="btn" onClick={copy} aria-live="polite">
          {copied ? 'Link copied' : 'Copy link'}
        </button>
      </div>
      {items.length > 8 && (
        <label className="fx-city-filter">
          <span className="sr-only">Filter the companies in {name}</span>
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={`Filter ${items.length} companies…`} />
        </label>
      )}
      <div className="fx-city-body">
        {/* The breakdown at a glance: one chip per group, a jump to its list. */}
        {groups.length > 1 && (
          <ul className="fx-city-mix" aria-label="By dataset">
            {groups.map((g) => (
              <li key={g.key}>
                <a href={`#fx-g-${g.key}`} onClick={(e) => {
                  e.preventDefault();
                  document.getElementById(`fx-g-${g.key}`)?.scrollIntoView({ block: 'start' });
                }}>
                  <span className="swatch" style={{ background: tc(g.color) }} />
                  {g.label} <span className="count">{g.items.length}</span>
                </a>
              </li>
            ))}
          </ul>
        )}
        {groups.map((g) => {
          const open = opened.has(g.key) || g.items.length <= GROUP_CAP + 5;
          const gRoles = g.items.reduce((n, i) => n + i.roles, 0);
          return (
            <section key={g.key} className="fx-city-group" id={`fx-g-${g.key}`}>
              <h3>
                <span className="swatch" style={{ background: tc(g.color) }} />
                {g.label} <span className="muted">{g.items.length}</span>
                {gRoles > 0 && <span className="fx-roles">{gRoles.toLocaleString()} open</span>}
              </h3>
              <ul>
                {(open ? g.items : g.items.slice(0, GROUP_CAP)).map(({ firm: f, office: o, roles: r }) => (
                  <li key={f.id} className={selectedId === f.id ? 'on' : undefined}>
                    <button className="fx-row" onClick={() => onOpen(f)} aria-current={selectedId === f.id ? 'true' : undefined}>
                      <Logo firm={f} logos={logos} size={28} />
                      <span className="fx-row-main">
                        <span className="fx-row-name">
                          {f.name}
                          {o.is_hq && <span className="badge">HQ</span>}
                        </span>
                        <span className="muted fx-row-sub">
                          {CAT[f.category].short}
                          {o.address ? ` · ${displayAddress(o.address)}` : ''}
                        </span>
                      </span>
                      {r > 0 && (
                        <span className="fx-roles" title={`Open roles in ${o.city} on ${f.name}’s careers snapshot`}>
                          {r.toLocaleString()} open
                        </span>
                      )}
                    </button>
                    <button
                      className={`fx-star${saved.has(f.id) ? ' on' : ''}`}
                      onClick={() => onToggleSaved(f.id)}
                      aria-pressed={saved.has(f.id)}
                      aria-label={saved.has(f.id) ? `Remove ${f.name} from your saved companies` : `Save ${f.name}`}
                      title={saved.has(f.id) ? 'Saved: click to remove' : 'Save'}
                    >
                      {saved.has(f.id) ? '★' : '☆'}
                    </button>
                  </li>
                ))}
              </ul>
              {!open && (
                <button className="btn fx-more" onClick={() => setOpened((x) => new Set(x).add(g.key))}>
                  Show all {g.items.length}
                </button>
              )}
            </section>
          );
        })}
        {!shown.length && <p className="muted fx-empty">{s ? `No company in ${name} matches “${q}”.` : `No companies shown in ${name}.`}</p>}
        {hidden > 0 && (
          <button className="link fx-hidden" onClick={() => setAll(true)}>
            Include {plural(hidden, UNIT)} from the datasets you’ve hidden
          </button>
        )}
      </div>
    </aside>
  );
}
