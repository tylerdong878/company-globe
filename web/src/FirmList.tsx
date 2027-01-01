import { useEffect, useState } from 'react';
import { useThemedColor } from './theme/useTheme';
import { CAT, type Firm, type LogoIndex } from './data';
import { SIZE_LABEL, sizeFigure, type Figure } from './format';
import Logo from './Logo';
import type { TierInfo } from './tiers';

export interface Row {
  firm: Firm;
  /** The cities where this firm has offices in the current view. */
  places: string[];
}

interface Props {
  rows: Row[];
  logos: LogoIndex;
  /** Changes when the list is for a new view, so it scrolls back to the top and shows the first page again. */
  resetKey: string;
  /** The figure on the right of each row (AUM or funding by default). */
  metric?: (f: Firm) => Figure | null;
  /** Heading for the figure column. */
  column?: string;
  /** Firm under the pointer on the map; its row is highlighted. */
  hotId?: string | null;
  onSelect: (f: Firm) => void;
  onHover: (id: string | null) => void;
  /** Firm id → its tier, for a small badge after the name. */
  tiers?: Map<string, TierInfo>;
}

const PAGE = 60;

export default function FirmList({ rows, logos, resetKey, metric = sizeFigure, column = SIZE_LABEL, hotId, onSelect, onHover, tiers }: Props) {
  const tc = useThemedColor();
  const [limit, setLimit] = useState(PAGE);
  useEffect(() => {
    setLimit(PAGE);
  }, [resetKey]);

  if (!rows.length) return <p className="empty-note">No firms here.</p>;

  return (
    <>
      <div className="list-cols" aria-hidden="true">
        <span>Firm</span>
        <span>{column}</span>
      </div>
      <ul className="firm-list" onMouseLeave={() => onHover(null)}>
        {rows.slice(0, limit).map(({ firm, places }) => {
          const figure = metric(firm);
          const where = places.length ? places[0] + (places.length > 1 ? ` +${places.length - 1}` : '') : firm.hq_city;
          return (
            <li key={firm.id}>
              <button className={hotId === firm.id ? 'hot' : undefined} onClick={() => onSelect(firm)} onMouseEnter={() => onHover(firm.id)} onFocus={() => onHover(firm.id)}>
                <Logo firm={firm} logos={logos} size={30} />
                <span className="r-main">
                  <span className="r-name">
                    {firm.name}
                    {tiers?.get(firm.id) && (
                      <span className={`tier-badge mini t-${tiers.get(firm.id)!.rank}`} title={`Tier ${tiers.get(firm.id)!.tier} on the ${tiers.get(firm.id)!.board.toLowerCase()} tier list`}>
                        {tiers.get(firm.id)!.tier}
                      </span>
                    )}
                  </span>
                  <span className="r-sub">
                    <span className="swatch" style={{ background: tc(CAT[firm.category].color) }} />
                    {CAT[firm.category].short} · {where}
                  </span>
                </span>
                {figure && (
                  <span className={`r-aum${figure.listed ? ' listed' : ''}`} title={figure.title}>
                    {figure.text}
                    {figure.tag && <span className="r-tag">{figure.tag}</span>}
                  </span>
                )}
              </button>
            </li>
          );
        })}
      </ul>
      {rows.length > limit && (
        <button className="more" onClick={() => setLimit((l) => l + PAGE * 2)}>
          Show more ({(rows.length - limit).toLocaleString()} left)
        </button>
      )}
    </>
  );
}
