import type { CSSProperties } from 'react';
import type { Firm, LogoIndex } from './data';
import Logo from './Logo';

export const CMP_MAX = 4;

interface Props {
  firms: Firm[];
  logos: LogoIndex;
  style?: CSSProperties;
  onOpen: () => void;
  onRemove: (id: string) => void;
  onClear: () => void;
  /** Save the compared companies as a CSV file. */
  onDownload?: () => void;
}

/** The companies picked to compare (any companies, not only saved ones), floating over the page until compared. */
export default function CompareTray({ firms, logos, style, onOpen, onRemove, onClear, onDownload }: Props) {
  if (!firms.length) return null;
  return (
    <div className="cmp-tray" style={style} role="region" aria-label="Companies to compare">
      <ul>
        {firms.map((f) => (
          <li key={f.id}>
            <button className="cmp-tray-firm" onClick={() => onRemove(f.id)} title={`Take ${f.name} out of Compare`} aria-label={`Take ${f.name} out of Compare`}>
              <Logo firm={f} logos={logos} size={26} />
              <span className="x" aria-hidden="true">
                ×
              </span>
            </button>
          </li>
        ))}
        {Array.from({ length: Math.max(0, 2 - firms.length) }, (_, i) => (
          <li key={`gap${i}`} className="cmp-tray-gap" aria-hidden="true" />
        ))}
      </ul>
      <button className="btn primary" onClick={onOpen} disabled={firms.length < 2} title={firms.length < 2 ? 'Add one more company to compare (C on an open card)' : 'Compare these side by side (Shift+C)'}>
        Compare {firms.length}
      </button>
      {onDownload && (
        <button className="link" onClick={onDownload} title="Download these companies as a spreadsheet (CSV)">
          Download CSV
        </button>
      )}
      <button className="link" onClick={onClear}>
        Clear
      </button>
    </div>
  );
}
