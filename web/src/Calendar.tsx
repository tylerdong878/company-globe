import { useMemo, useState, type CSSProperties } from 'react';
import { useThemedColor } from './theme/useTheme';
import { monthLabel, type Careers } from './careers';
import { CAT, type Firm, type LogoIndex } from './data';
import { labelName } from './format';
import Logo from './Logo';
import type { TierInfo } from './tiers';
import { VERTICAL } from './vertical';

const TRACKERS =
  VERTICAL.key === 'quant'
    ? 'Northwestern FinTech’s quant internships list and SimplifyJobs'
    : VERTICAL.key !== 'all'
      ? 'SimplifyJobs and other public internship lists'
      : 'Northwestern FinTech’s quant internships list, SimplifyJobs and others';

interface Props {
  /** The firms the list's filters let through, in the list's order. */
  firms: Firm[];
  logos: LogoIndex;
  careers: Map<string, Careers>;
  tiers: Map<string, TierInfo>;
  selectedId: string | null;
  onSelect: (id: string) => void;
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** When each firm's internship applications opened, month by month, for one internship cycle. */
export default function Calendar({ firms, logos, careers, tiers, selectedId, onSelect }: Props) {
  const tc = useThemedColor();
  const cycles = useMemo(() => {
    const ys = new Set<string>();
    for (const c of careers.values()) for (const y of Object.keys(c.opens ?? {})) ys.add(y);
    return [...ys].sort().reverse();
  }, [careers]);
  const [cycle, setCycle] = useState<string | null>(null);
  const year = cycle ?? cycles[0] ?? null;

  const { byMonth, months, undated } = useMemo(() => {
    const byMonth = new Map<string, Firm[]>();
    let undated = 0;
    for (const f of firms) {
      const ym = year ? careers.get(f.id)?.opens?.[year] : undefined;
      if (!ym) {
        if (careers.get(f.id)?.opens) undated++;
        continue;
      }
      if (!byMonth.has(ym)) byMonth.set(ym, []);
      byMonth.get(ym)!.push(f);
    }
    // Best tier first within a month, then the list's own order.
    const rank = (f: Firm) => tiers.get(f.id)?.rank ?? 9;
    for (const list of byMonth.values()) list.sort((a, b) => rank(a) - rank(b));
    return { byMonth, months: [...byMonth.keys()].sort(), undated };
  }, [firms, careers, tiers, year]);

  if (!year) return <p className="empty-note">No application dates yet.</p>;
  const total = months.reduce((n, m) => n + byMonth.get(m)!.length, 0);

  return (
    <div className="cal">
      <div className="cal-head">
        <div className="board-tabs" role="tablist" aria-label="Internship cycle">
          {cycles.map((y) => (
            <button key={y} role="tab" aria-selected={y === year} className={y === year ? 'on' : undefined} onClick={() => setCycle(y)}>
              Summer {y} internships
            </button>
          ))}
        </div>
        <p className="fine">
          The month each firm’s internship postings first appeared on public trackers ({TRACKERS}) or on the firm’s own job board, whichever came first.
          Real openings can be a few weeks earlier, and most firms repeat their timing each year, so last cycle is a good guide to the next.{' '}
          {total} firm{total === 1 ? '' : 's'} match your filters{undated ? `; ${undated} more have dates for another cycle only` : ''}.
        </p>
      </div>
      {months.map((ym) => {
        const [, m] = ym.split('-').map(Number);
        return (
          <section key={ym} className="cal-month" aria-label={monthLabel(ym)}>
            <h3>
              <span>{MONTHS[m - 1]}</span>
              <small>{ym.slice(0, 4)}</small>
            </h3>
            <ul className="tier-tiles">
              {byMonth.get(ym)!.map((f) => {
                const t = tiers.get(f.id);
                return (
                  <li key={f.id}>
                    <button
                      className={`tile${selectedId === f.id ? ' on' : ''}`}
                      onClick={() => onSelect(f.id)}
                      title={`${f.name}${t ? ` · tier ${t.tier} (${t.board})` : ''}`}
                      style={{ '--c': tc(CAT[f.category].color) } as CSSProperties}
                    >
                      {t && <span className={`tier-badge mini cal-tier t-${t.rank}`}>{t.tier}</span>}
                      <Logo firm={f} logos={logos} size={40} />
                      <span className="tile-name">{labelName(f)}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
