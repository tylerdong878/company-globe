import { useEffect, useRef, useState } from 'react';
import { CAT, firmWeight, type Firm, type LogoIndex } from './data';
import { csvOf, downloadCsv, type CsvContext } from './csv';
import { copyText, sharedLink } from './explore';
import { plural, sizeFigure, UNIT, UNITS } from './format';
import Logo from './Logo';
import { STATUSES, type AppStatus } from './saved';
import './features.css';

interface Props {
  /** 'mine': the viewer's saved companies; 'shared': a list from a link (`#saved=`). */
  mode: 'mine' | 'shared';
  ids: string[];
  byId: Map<string, Firm>;
  logos: LogoIndex;
  saved: Set<string>;
  onToggleSaved: (id: string) => void;
  /** Save every company of a shared list. */
  onSaveAll?: (ids: string[]) => void;
  status: Map<string, AppStatus>;
  onStatus: (id: string, s: AppStatus | '') => void;
  csv: Omit<CsvContext, 'saved' | 'status'>;
  onOpen: (f: Firm) => void;
  onCompare?: () => void;
  onClose: () => void;
}

/** A dialog listing saved companies: open, remove or set a status on each; download them as CSV; or copy a link that
 *  carries the list, for someone else (or another browser) to open. */
export default function SavedPanel({ mode, ids, byId, logos, saved, onToggleSaved, onSaveAll, status, onStatus, csv, onOpen, onCompare, onClose }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);
  const firms = [...new Set(ids.map((id) => byId.get(id)).filter((f): f is Firm => !!f))];
  // The viewer's own list is in the order of size; a shared list keeps its sender's order.
  if (mode === 'mine') firms.sort((a, b) => firmWeight(b) - firmWeight(a));
  const missing = ids.length - firms.length;
  const unsaved = firms.filter((f) => !saved.has(f.id));

  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        onClose();
      } else if (e.key === 'Tab' && boxRef.current) {
        // Keep the focus inside the dialog.
        const els = [...boxRef.current.querySelectorAll<HTMLElement>('button, select, a[href], input')].filter((x) => !x.hasAttribute('disabled'));
        if (!els.length) return;
        const first = els[0];
        const last = els[els.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey, true);
    return () => {
      window.removeEventListener('keydown', onKey, true);
      before?.focus?.();
    };
  }, [onClose]);

  const share = async () => {
    if (await copyText(sharedLink(firms.map((f) => f.id)))) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  const title = mode === 'mine' ? 'Saved companies' : 'A shared list';
  return (
    <div className="fx-modal-wrap" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="fx-modal panel" ref={boxRef} role="dialog" aria-modal="true" aria-labelledby="fx-saved-title">
        <header className="fx-modal-head">
          <div>
            <h2 id="fx-saved-title">
              {mode === 'mine' ? '★ ' : ''}
              {title} <span className="muted">{firms.length}</span>
            </h2>
            <p className="fine">
              {mode === 'mine'
                ? 'Kept in this browser only. Copy the link to open the list somewhere else, or to send it to someone.'
                : `Someone shared ${plural(firms.length, UNIT)} with you.${missing > 0 ? ` ${missing} aren’t in this view.` : ''}`}
            </p>
          </div>
          <button ref={closeRef} className="icon-btn close" onClick={onClose} aria-label="Close">
            ×
          </button>
        </header>
        {firms.length > 0 && (
          <div className="fx-modal-actions">
            {mode === 'shared' && onSaveAll && (
              <button className="btn primary" onClick={() => onSaveAll(unsaved.map((f) => f.id))} disabled={!unsaved.length}>
                {unsaved.length ? `Save all ${unsaved.length} to my list` : 'All saved'}
              </button>
            )}
            <button className="btn" onClick={() => downloadCsv(csvOf(firms, { ...csv, saved, status }), mode === 'mine' ? 'saved' : 'shared')}>
              Download CSV
            </button>
            {mode === 'mine' && (
              <button className="btn" onClick={share} aria-live="polite" title="A link that opens this list">
                {copied ? 'Link copied' : 'Copy share link'}
              </button>
            )}
            {mode === 'mine' && onCompare && firms.length >= 2 && (
              <button className="btn" onClick={onCompare}>
                Compare side by side
              </button>
            )}
          </div>
        )}
        {firms.length ? (
          <ul className="fx-saved-list">
            {firms.map((f) => {
              const size = sizeFigure(f);
              return (
                <li key={f.id}>
                  <button className="fx-row" onClick={() => onOpen(f)}>
                    <Logo firm={f} logos={logos} size={32} />
                    <span className="fx-row-main">
                      <span className="fx-row-name">{f.name}</span>
                      <span className="muted fx-row-sub">
                        {CAT[f.category].short} · {f.hq_city}
                        {size ? ` · ${size.listed ? 'Public' : size.text}` : ''}
                        {` · ${plural(f.offices.length, 'office')}`}
                      </span>
                    </span>
                  </button>
                  {mode === 'mine' ? (
                    <>
                      <select
                        className={`fx-status${status.get(f.id) ? ` s-${status.get(f.id)}` : ''}`}
                        value={status.get(f.id) ?? ''}
                        onChange={(e) => onStatus(f.id, e.target.value as AppStatus | '')}
                        aria-label={`Your status with ${f.name}`}
                      >
                        {STATUSES.map((x) => (
                          <option key={x.key} value={x.key}>
                            {x.label}
                          </option>
                        ))}
                      </select>
                      <button className="fx-remove" onClick={() => onToggleSaved(f.id)} aria-label={`Remove ${f.name}`} title="Remove from your saved companies">
                        ×
                      </button>
                    </>
                  ) : (
                    <button
                      className={`fx-star${saved.has(f.id) ? ' on' : ''}`}
                      onClick={() => onToggleSaved(f.id)}
                      aria-pressed={saved.has(f.id)}
                      aria-label={saved.has(f.id) ? `Remove ${f.name} from your saved companies` : `Save ${f.name}`}
                    >
                      {saved.has(f.id) ? '★' : '☆'}
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
        ) : (
          <div className="fx-empty">
            <p>{mode === 'mine' ? `No saved ${UNITS} yet.` : `None of these ${UNITS} are in this view.`}</p>
            {mode === 'mine' && <p className="muted">Star a company (☆) on its card, in the List or on the Tier list, or press S with its card open.</p>}
          </div>
        )}
      </div>
    </div>
  );
}
