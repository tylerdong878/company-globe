import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import type { Careers } from './careers';
import CityPanel from './CityPanel';
import type { Firm, LogoIndex } from './data';
import { closeCity, closeSaved, closeShared, endTour, openSaved, tourSeen, useFeatures } from './explore';
import Onboarding from './Onboarding';
import SavedPanel from './SavedPanel';
import type { AppStatus } from './saved';
import type { TierFact, TierInfo } from './tiers';
import { UNIT } from './format';
import './features.css';

interface Props {
  firms: Firm[] | null;
  /** The companies passing every filter in force (Surprise me picks among them). */
  shown: Firm[];
  /** Whether a company's dataset or category is shown (the category chips). */
  isShown: (f: Firm) => boolean;
  byId: Map<string, Firm>;
  logos: LogoIndex;
  saved: Set<string>;
  onToggleSaved: (id: string) => void;
  status: Map<string, AppStatus>;
  onStatus: (id: string, s: AppStatus | '') => void;
  jobs: Map<string, Careers>;
  tiers: Map<string, TierInfo>;
  pay: Record<string, TierFact[]>;
  selectedId: string | null;
  /** The page showing ('map', 'list', 'tiers'…). */
  page: string;
  wide: boolean;
  /** Room taken on the right by an open firm card (List and Tier-list pages, desktop). */
  rightInset: number;
  /** Room taken on the left by the map's side panel (desktop). */
  leftInset: number;
  onOpen: (f: Firm) => void;
  onFly: (lng: number, lat: number) => void;
  /** Rewrite the URL hash (App's writer adds the open city or shared list). */
  onHash: () => void;
  onCompareSaved: () => void;
  /** The tour starts: the first-visit hint isn't needed as well. */
  onTourStart: () => void;
  /** Show the map (the tour points at the map page). */
  onMapPage: () => void;
  /** Another dialog is open (Compare, shortcuts, the search dialog, the poster): keys and the tour wait. */
  blocked: boolean;
}

const DiceIcon = () => (
  <svg viewBox="0 0 20 20" aria-hidden="true">
    <rect x="3" y="3" width="14" height="14" rx="3" fill="none" stroke="currentColor" strokeWidth="1.6" />
    <circle cx="7" cy="7" r="1.3" fill="currentColor" />
    <circle cx="13" cy="13" r="1.3" fill="currentColor" />
    <circle cx="10" cy="10" r="1.3" fill="currentColor" />
  </svg>
);

/** The explore features layered over every page: the Saved and Surprise-me buttons, the city panel, the saved-list
 *  dialog (and a list shared by link), and the first-visit tour. */
export default function Features(p: Props) {
  const st = useFeatures();
  const { firms, page, wide, blocked, onHash } = p;
  const [autoTour, setAutoTour] = useState(false);
  // Phones: opening a company from the city panel tucks the panel away behind a "back to the city" button.
  const [cityMin, setCityMin] = useState(false);
  const [surpriseMsg, setSurpriseMsg] = useState('');
  const lastPick = useRef<string | null>(null);
  // The latest props, for callbacks and timers that shouldn't restart on every render of App.
  const pRef = useRef(p);
  pRef.current = p;

  // The open city and a shared list are part of the URL.
  useEffect(onHash, [st.city, st.shared, onHash]);
  useEffect(() => setCityMin(false), [st.city]);

  const surprise = useCallback(() => {
    const p = pRef.current;
    const pool = p.shown.filter((f) => f.id !== p.selectedId && f.id !== lastPick.current);
    if (!pool.length) {
      setSurpriseMsg(`No other ${UNIT} matches these filters.`);
      return;
    }
    const f = pool[Math.floor(Math.random() * pool.length)];
    lastPick.current = f.id;
    setSurpriseMsg(`Surprise: ${f.name}`);
    p.onOpen(f);
  }, []);

  // R: Surprise me (off while typing or with a dialog open).
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || /INPUT|TEXTAREA|SELECT/.test(t.tagName) || t.isContentEditable) return;
      if (blocked || st.savedOpen || st.shared || st.tour || autoTour) return;
      if (e.key === 'r' || e.key === 'R') {
        e.preventDefault();
        surprise();
      } else if (e.key === 'Escape' && st.city && !pRef.current.selectedId) {
        closeCity();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [blocked, st, autoTour, surprise]);

  // The first visit: the tour, once the map and its data are up and nothing else is open.
  useEffect(() => {
    if (tourSeen() || autoTour || !firms || page !== 'map' || p.selectedId || st.city || st.shared || blocked) return;
    const t = window.setTimeout(() => {
      setAutoTour(true);
      pRef.current.onTourStart();
    }, 1400);
    return () => window.clearTimeout(t);
  }, [firms, page, p.selectedId, st.city, st.shared, blocked, autoTour]);
  // Reopened from the help: on the map, where it points.
  useEffect(() => {
    if (st.tour && page !== 'map') pRef.current.onMapPage();
  }, [st.tour, page]);
  const tourOn = (autoTour || st.tour) && !!firms && page === 'map' && !blocked;
  const finishTour = useCallback(() => {
    setAutoTour(false);
    endTour();
  }, []);

  if (!firms) return null;

  const cityStyle: CSSProperties | undefined = wide ? { right: 12 + p.rightInset } : undefined;
  const openFromCity = (f: Firm) => {
    if (!wide) setCityMin(true);
    p.onOpen(f);
  };

  return (
    <>
      <div
        className={`fx-tools${wide ? '' : ' phone'}${page === 'map' ? ' on-map' : ''}`}
        style={wide && page === 'map' ? { left: p.leftInset + 12 } : undefined}
        role="group"
        aria-label="Saved companies and surprise"
      >
        <button className={`fx-tool${p.saved.size ? ' has' : ''}`} onClick={openSaved} aria-haspopup="dialog" aria-label={`Saved companies: ${p.saved.size}`} title="Your saved companies">
          <span aria-hidden="true">{p.saved.size ? '★' : '☆'}</span>
          <span className="fx-tool-n">{p.saved.size}</span>
        </button>
        <button className="fx-tool" onClick={surprise} aria-label="Surprise me: open a random company within the filters (R)" title="Surprise me: a random company within the filters (R)">
          <DiceIcon />
          {(wide || page !== 'map') && <span className="fx-tool-label">Surprise me</span>}
        </button>
      </div>
      <div className="sr-only" aria-live="polite">
        {surpriseMsg}
      </div>

      {st.city && !cityMin && (
        <CityPanel
          cityKey={st.city}
          firms={firms}
          isShown={p.isShown}
          logos={p.logos}
          saved={p.saved}
          onToggleSaved={p.onToggleSaved}
          jobs={p.jobs}
          selectedId={p.selectedId}
          onOpen={openFromCity}
          onClose={closeCity}
          onFly={(lng, lat) => {
            if (!wide) setCityMin(true);
            p.onFly(lng, lat);
          }}
          style={cityStyle}
          phone={!wide}
        />
      )}
      {st.city && cityMin && (
        <div className="fx-city-pill">
          <button onClick={() => setCityMin(false)}>‹ Back to {st.city.split('|')[0]}</button>
          <button onClick={closeCity} aria-label="Close the city">
            ×
          </button>
        </div>
      )}

      {(st.savedOpen || st.shared) && (
        <SavedPanel
          mode={st.shared ? 'shared' : 'mine'}
          ids={st.shared ?? [...p.saved]}
          byId={p.byId}
          logos={p.logos}
          saved={p.saved}
          onToggleSaved={p.onToggleSaved}
          onSaveAll={(ids) => ids.forEach(p.onToggleSaved)}
          status={p.status}
          onStatus={p.onStatus}
          csv={{ tiers: p.tiers, jobs: p.jobs, pay: p.pay }}
          onOpen={(f) => {
            if (st.shared) closeShared();
            else closeSaved();
            p.onOpen(f);
          }}
          onCompare={() => {
            closeSaved();
            p.onCompareSaved();
          }}
          onClose={() => (st.shared ? closeShared() : closeSaved())}
        />
      )}

      {tourOn && <Onboarding phone={!wide} onDone={finishTour} />}
    </>
  );
}
