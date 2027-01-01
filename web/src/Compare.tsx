import { useEffect, useState, type ReactNode } from 'react';
import type { Careers } from './careers';
import { CAT, type Firm, type LogoIndex } from './data';
import { useThemedColor } from './theme/useTheme';
import { fmtInt, hostOf, SIZE_LABEL, sizeFigure } from './format';
import Logo from './Logo';
import CompareCharts from './charts/CompareCharts';
import { statusLabel, type AppStatus } from './saved';
import type { TierFact, TierInfo } from './tiers';

interface Props {
  ids: string[];
  byId: Map<string, Firm>;
  logos: LogoIndex;
  tiers: Map<string, TierInfo>;
  facts: Record<string, TierFact[]>;
  careers?: Map<string, Careers>;
  /** The viewer's application status per saved firm. */
  status?: Map<string, AppStatus>;
  onOpen: (id: string) => void;
  onRemove: (id: string) => void;
  onClose: () => void;
  /** What is being compared: the viewer's saved firms, or companies picked for it (which get a shareable link). */
  source?: 'saved' | 'picked';
}

/** A fact line whose label starts with one of these prefixes, e.g. "Posted graduate base, 2026". */
const fact = (facts: TierFact[] | undefined, ...prefixes: string[]) => facts?.find((f) => prefixes.some((p) => f.label.startsWith(p)));

const MAX = 6;

/** The shortlist side by side: tier, pay, hiring, size and footprint. */
export default function Compare({ ids, byId, logos, tiers, facts, careers, status, onOpen, onRemove, onClose, source = 'saved' }: Props) {
  const firms = ids.map((id) => byId.get(id)).filter((f): f is Firm => !!f).slice(0, MAX);
  const [copied, setCopied] = useState(false);
  const tc = useThemedColor();
  // The page's own URL carries the comparison (App writes cmp= while it is open).
  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      window.prompt('Copy this link', location.href);
    }
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const factCell = (f: Firm, ...prefixes: string[]): ReactNode => {
    const x = fact(facts[f.id], ...prefixes);
    return x ? (
      <span title={`${x.label}${x.note ? ` (${x.note})` : ''}`}>
        {x.text}
        <span className="cmp-sub">{x.label.replace(/^.*?, /, '')}</span>
      </span>
    ) : null;
  };

  const rows: { label: string; cell: (f: Firm) => ReactNode }[] = [
    { label: 'Your status', cell: (f) => (status?.has(f.id) ? <span className={`app-status s-${status.get(f.id)}`}>{statusLabel(status.get(f.id))}</span> : null) },
    {
      label: 'Tier',
      cell: (f) => {
        const t = tiers.get(f.id);
        return t ? (
          <span>
            <span className={`tier-badge t-${t.rank}`}>{t.tier}</span>
            <span className="cmp-sub">
              {t.board}, stays {Math.round(t.stability * 100)}%
            </span>
          </span>
        ) : null;
      },
    },
    {
      label: 'Type',
      cell: (f) => (
        <span>
          <span className="swatch" style={{ background: tc(CAT[f.category].color) }} /> {CAT[f.category].short}
        </span>
      ),
    },
    { label: 'What it does', cell: (f) => (f.description ? <span className="cmp-desc">{f.description}</span> : null) },
    { label: 'Headquarters', cell: (f) => `${f.hq_city}, ${f.hq_country}` },
    {
      label: 'Offices',
      cell: (f) => `${f.offices.length} in ${new Set(f.offices.map((o) => o.country_code)).size} countr${new Set(f.offices.map((o) => o.country_code)).size === 1 ? 'y' : 'ies'}`,
    },
    {
      label: 'Most offices in',
      cell: (f) => {
        const by = new Map<string, number>();
        for (const o of f.offices) by.set(o.country, (by.get(o.country) ?? 0) + 1);
        const top = [...by].sort((a, b) => b[1] - a[1]).slice(0, 3);
        return top.length > 1 ? top.map(([c, n]) => `${c} ${n}`).join(', ') : null;
      },
    },
    { label: 'Founded', cell: (f) => f.founded },
    { label: 'Founders', cell: (f) => (f.founders?.length ? f.founders.join(', ') : null) },
    { label: 'Products', cell: (f) => (f.products?.length ? f.products.join(', ') : null) },
    { label: 'Staff', cell: (f) => fmtInt(f.employees) },
    {
      label: SIZE_LABEL,
      cell: (f) => {
        const a = sizeFigure(f);
        return a ? `${a.text}${a.tag ? ` ${a.tag}` : ''}` : null;
      },
    },
    { label: 'Posted graduate base', cell: (f) => factCell(f, 'Posted graduate base') },
    { label: 'Graduate total pay', cell: (f) => factCell(f, 'Graduate total pay', 'IIT campus offer') },
    { label: 'Intern pay', cell: (f) => factCell(f, 'Intern pay') },
    { label: 'Employee rating', cell: (f) => factCell(f, 'Employee rating') },
    { label: 'Net trading revenue', cell: (f) => factCell(f, 'Net trading revenue', 'Net gains for investors') },
    {
      label: 'Open roles',
      cell: (f) => {
        const c = careers?.get(f.id);
        return c?.jobs ? (
          <span>
            {c.jobs}
            {c.early ? <span className="cmp-sub">{c.early} internship or graduate</span> : null}
          </span>
        ) : null;
      },
    },
    {
      label: 'Careers',
      cell: (f) => {
        const c = careers?.get(f.id);
        return c?.careers ? (
          <a href={c.careers} target="_blank" rel="noopener noreferrer">
            Careers ↗
          </a>
        ) : null;
      },
    },
    {
      label: 'Website',
      cell: (f) =>
        f.website ? (
          <a href={f.website} target="_blank" rel="noopener noreferrer">
            {hostOf(f.website)} ↗
          </a>
        ) : null,
    },
  ];
  // Drop rows that are empty for every firm.
  const shown = rows.filter((r) => firms.some((f) => r.cell(f) != null && r.cell(f) !== ''));

  return (
    <div className="cmp-wrap" role="dialog" aria-label={source === 'saved' ? 'Compare your saved firms' : 'Compare companies'} onClick={onClose}>
      <div className="cmp panel" onClick={(e) => e.stopPropagation()}>
        <header className="cmp-head">
          <h2>Compare</h2>
          <p className="fine">
            {source === 'saved' && ids.length > MAX ? `Your first ${MAX} saved firms. ` : ''}Pay and hiring figures are dated snapshots from public sources; hover a figure for
            what it is.
          </p>
          {source === 'picked' && (
            <button className="btn cmp-copy" onClick={copyLink} aria-live="polite">
              {copied ? 'Link copied' : 'Copy link to this comparison'}
            </button>
          )}
          <button className="icon-btn close" onClick={onClose} aria-label="Close">
            ×
          </button>
        </header>
        <div className="cmp-scroll">
          <CompareCharts firms={firms} onOpen={onOpen} />
          <table className="cmp-table">
            <thead>
              <tr>
                <th />
                {firms.map((f) => (
                  <th key={f.id}>
                    <button className="cmp-firm" onClick={() => onOpen(f.id)} title="Open the firm card">
                      <Logo firm={f} logos={logos} size={36} />
                      <span>{f.name}</span>
                    </button>
                    <button className="link cmp-remove" onClick={() => onRemove(f.id)}>
                      Remove
                    </button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {shown.map((r) => (
                <tr key={r.label}>
                  <th scope="row">{r.label}</th>
                  {firms.map((f) => (
                    <td key={f.id}>{r.cell(f) ?? <span className="muted">—</span>}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
