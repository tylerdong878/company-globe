import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import './features.css';

interface Step {
  /** Where to point (the first visible match); none visible: the note sits in the middle. */
  target: string[];
  title: string;
  text: string;
}

const STEPS = (phone: boolean): Step[] => [
  {
    target: ['.panel.main .search', '.page-search-box .search'],
    title: 'Search',
    text: `Find a company, a city or a country. ${phone ? 'Drag to spin the globe and pinch to zoom.' : 'Press / to jump here; drag to spin the globe, scroll to zoom.'}`,
  },
  {
    target: ['.panel.main .cat-chips', '.page .cat-chips'],
    title: 'Filters',
    text: 'Show only some datasets or categories. More filters (place, size, founded, hiring) sit under Filters in the list.',
  },
  {
    target: ['.view-tabs'],
    title: 'Views',
    text: 'Switch between the globe, a sortable List and the Tier list. Your filters follow you from one to the next.',
  },
  {
    target: phone ? ['.panel.main'] : ['.panel.main .firm-list', '.panel.main'],
    title: 'Company cards',
    text: 'Pick a company for its card: offices, size, open roles, similar companies. Star it (S) to save it (the ★ button lists your saved ones), pick “City” on an office for every company there, or roll the dice (R) for a surprise.',
  },
];

interface Props {
  phone: boolean;
  onDone: () => void;
}

type Box = { x: number; y: number; w: number; h: number } | null;

function findBox(sels: string[]): Box {
  for (const s of sels) {
    for (const el of document.querySelectorAll<HTMLElement>(s)) {
      const r = el.getBoundingClientRect();
      if (r.width < 4 || r.height < 4 || r.bottom < 0 || r.top > innerHeight) continue;
      // Clip to the screen (a long list runs off the bottom).
      const y = Math.max(4, r.top);
      const h = Math.min(innerHeight - 4, r.bottom) - y;
      return { x: Math.max(4, r.left), y, w: Math.min(innerWidth - 8, r.width), h: Math.min(h, innerHeight * 0.5) };
    }
  }
  return null;
}

/** A short first-visit tour: four coach marks, each a highlighted part of the screen with a note. Esc or "Skip"
 *  ends it for good (it can be reopened from the help). */
export default function Onboarding({ phone, onDone }: Props) {
  const steps = useMemo(() => STEPS(phone), [phone]);
  const [i, setI] = useState(0);
  const [box, setBox] = useState<Box>(null);
  const [tick, setTick] = useState(0);
  const nextRef = useRef<HTMLButtonElement>(null);
  const noteRef = useRef<HTMLDivElement>(null);
  const [noteH, setNoteH] = useState(150);
  const step = steps[i];

  useLayoutEffect(() => {
    const b = findBox(step.target);
    // Only a real change re-renders (a new object every time would loop).
    setBox((cur) => (cur && b && cur.x === b.x && cur.y === b.y && cur.w === b.w && cur.h === b.h ? cur : b));
    if (noteRef.current) setNoteH(noteRef.current.offsetHeight);
  }, [step, tick]);

  useEffect(() => {
    const on = () => setTick((t) => t + 1);
    window.addEventListener('resize', on);
    // Layout may still settle (fonts, logos) just after a step shows.
    const t = window.setTimeout(on, 350);
    return () => {
      window.removeEventListener('resize', on);
      window.clearTimeout(t);
    };
  }, [i]);

  useEffect(() => {
    nextRef.current?.focus({ preventScroll: true });
  }, [i]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        onDone();
      } else if (e.key === 'ArrowRight' && i < steps.length - 1) setI(i + 1);
      else if (e.key === 'ArrowLeft' && i > 0) setI(i - 1);
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [i, steps.length, onDone]);

  // The note goes below the highlight when it fits, else above, else over the middle of the screen.
  const W = Math.min(320, innerWidth - 24);
  let left = innerWidth / 2 - W / 2;
  let top = innerHeight / 2 - noteH / 2;
  if (box) {
    left = Math.min(Math.max(12, box.x + box.w / 2 - W / 2), innerWidth - W - 12);
    if (box.y + box.h + 12 + noteH < innerHeight - 8) top = box.y + box.h + 12;
    else if (box.y - 12 - noteH > 8) top = box.y - 12 - noteH;
    else {
      // A tall target (the phone's sheet): sit inside it, near its top.
      top = Math.min(innerHeight - noteH - 12, box.y + 12);
    }
  }
  const last = i === steps.length - 1;
  return (
    <div className="fx-tour" aria-live="polite">
      {box ? <div className="fx-tour-spot" style={{ left: box.x - 4, top: box.y - 4, width: box.w + 8, height: box.h + 8 }} /> : <div className="fx-tour-dim" />}
      <div ref={noteRef} className="fx-tour-note" role="dialog" aria-modal="false" aria-labelledby="fx-tour-title" aria-describedby="fx-tour-text" style={{ left, top, width: W }}>
        <p className="fx-kicker">
          Tour · {i + 1} of {steps.length}
        </p>
        <h2 id="fx-tour-title">{step.title}</h2>
        <p id="fx-tour-text">{step.text}</p>
        <div className="fx-tour-dots" aria-hidden="true">
          {steps.map((_, k) => (
            <span key={k} className={k === i ? 'on' : undefined} />
          ))}
        </div>
        <div className="fx-tour-actions">
          <button className="link" onClick={onDone}>
            Skip tour
          </button>
          <span className="fx-grow" />
          {i > 0 && (
            <button className="btn" onClick={() => setI(i - 1)}>
              Back
            </button>
          )}
          <button ref={nextRef} className="btn primary" onClick={() => (last ? onDone() : setI(i + 1))}>
            {last ? 'Done' : 'Next'}
          </button>
        </div>
      </div>
    </div>
  );
}
