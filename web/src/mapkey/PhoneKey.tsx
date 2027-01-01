import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { CATEGORIES, type Firm } from '../data';
import { SECTOR_COLOR, sectorRing, VERTICAL } from '../vertical';
import './mapkey.css';

/** The map key on a phone: a floating legend button in the left tool column that opens a bottom sheet with the ring,
 *  the colour legend and the pin shapes. (On desktop the key lives in the panel header.) The swatches keep the map's
 *  own colours so they match the rings. Escape, the close button or a tap outside closes it; focus moves into the
 *  sheet on open and back to the button on close. */
export default function PhoneKey({ firms }: { firms: Firm[] | null }) {
  const [open, setOpen] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    // preventScroll: focusing inside the sheet must not scroll the app under it.
    closeBtn.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        setOpen(false);
        btn.current?.focus({ preventScroll: true });
      }
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [open]);
  const close = () => {
    setOpen(false);
    btn.current?.focus({ preventScroll: true });
  };
  const all = VERTICAL.key === 'all';
  const legend = all
    ? VERTICAL.parts.map((v) => ({ key: v.key, label: v.label, color: SECTOR_COLOR[v.key as keyof typeof SECTOR_COLOR] }))
    : CATEGORIES.map((c) => ({ key: c.key, label: c.label, color: c.color }));
  return (
    <>
      <button
        ref={btn}
        className="pk-btn"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="pk-sheet"
        aria-label="Map key"
        title="Map key"
      >
        <svg viewBox="0 0 20 20" aria-hidden="true">
          {/* A legend: three swatches, each with a line of text. */}
          <circle cx="4.5" cy="5" r="2" fill="currentColor" />
          <circle cx="4.5" cy="10" r="2" fill="currentColor" />
          <circle cx="4.5" cy="15" r="2" fill="currentColor" />
          <path d="M9 5h8M9 10h8M9 15h6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      </button>
      {open &&
        createPortal(
          <>
            <div className="pk-scrim" onClick={close} aria-hidden="true" />
        <div id="pk-sheet" className="pk-sheet" role="dialog" aria-modal="true" aria-labelledby="pk-title">
          <div className="pk-head">
            <h2 id="pk-title">Map key</h2>
            <button ref={closeBtn} className="btn btn-icon" onClick={close} aria-label="Close the map key">
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </button>
          </div>
          <p className="pk-row">
            <i className="k-donut" style={all && firms ? { background: sectorRing(firms) } : undefined} />
            <span>
              A group of offices. The ring shows the mix of {all ? 'datasets' : 'categories'}; the number counts offices. Tap
              to zoom in.
            </span>
          </p>
          <ul className="key-legend" aria-label={all ? 'Dataset colours' : 'Category colours'}>
            {legend.map((x) => (
              <li key={x.key}>
                <span className="swatch" style={{ background: x.color }} />
                {x.label}
              </li>
            ))}
          </ul>
          <p className="pk-row">
            <i className="k-dot" /> <span>An office at a known street address.</span>
          </p>
          <p className="pk-row">
            <i className="k-ring" /> <span>Only the city is known, so it sits at the city centre.</span>
          </p>
        </div>
          </>,
          document.body,
        )}
    </>
  );
}
