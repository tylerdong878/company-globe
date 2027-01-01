import { useEffect, useRef } from 'react';
import { startTour } from './explore';

const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform);

/** Every keyboard shortcut, grouped; App handles the keys themselves (see useShortcuts there). */
export const SHORTCUTS: { group: string; keys: { k: string[]; what: string }[] }[] = [
  {
    group: 'Anywhere',
    keys: [
      { k: ['/'], what: 'Search (on the List: filter the list)' },
      { k: [isMac ? '⌘' : 'Ctrl', 'K'], what: 'Search, even from inside a box' },
      { k: ['M'], what: 'Map' },
      { k: ['L'], what: 'List' },
      { k: ['T'], what: 'Tier list (where there is one)' },
      { k: ['G'], what: 'Stats: charts of the companies shown' },
      { k: ['R'], what: 'Surprise me: open a random company within the filters' },
      { k: ['?'], what: 'This list of shortcuts' },
      { k: ['Esc'], what: 'Close the open card, menu or dialog' },
    ],
  },
  {
    group: 'The open company',
    keys: [
      { k: ['S'], what: 'Save it to your shortlist, or remove it' },
      { k: ['C'], what: 'Add it to Compare, or take it out' },
      { k: ['Shift', 'C'], what: 'Open Compare' },
    ],
  },
  {
    group: 'Map',
    keys: [
      { k: ['0'], what: 'Zoom out to the whole globe' },
      { k: ['['], what: 'Hide or show the side panel' },
    ],
  },
  {
    group: 'List',
    keys: [
      { k: ['J'], what: 'Open the next company' },
      { k: ['K'], what: 'Open the previous company' },
    ],
  },
];

/** A dialog listing the keyboard shortcuts. */
export default function Shortcuts({ onClose }: { onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === '?') {
        e.preventDefault();
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', onKey, true);
    return () => {
      window.removeEventListener('keydown', onKey, true);
      before?.focus?.();
    };
  }, [onClose]);
  return (
    <div className="cmp-wrap keys-wrap" onClick={onClose}>
      <div className="keys panel" role="dialog" aria-modal="true" aria-labelledby="keys-title" onClick={(e) => e.stopPropagation()}>
        <header className="cmp-head">
          <h2 id="keys-title">Keyboard shortcuts</h2>
          <button ref={closeRef} className="icon-btn close" onClick={onClose} aria-label="Close">
            ×
          </button>
        </header>
        <div className="keys-grid">
          {SHORTCUTS.map((g) => (
            <section key={g.group}>
              <h3>{g.group}</h3>
              <dl>
                {g.keys.map((x) => (
                  <div key={x.what}>
                    <dt>
                      {x.k.map((k, i) => (
                        <span key={k}>
                          {i > 0 && <span className="plus">+</span>}
                          <kbd>{k}</kbd>
                        </span>
                      ))}
                    </dt>
                    <dd>{x.what}</dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}
        </div>
        <p className="fine">Single-letter keys work when you aren’t typing in a box.</p>
        <p className="fine">
          New here?{' '}
          <button
            className="link"
            onClick={() => {
              onClose();
              startTour();
            }}
          >
            Take the short tour again
          </button>
        </p>
      </div>
    </div>
  );
}
