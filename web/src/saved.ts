import { useCallback, useEffect, useState } from 'react';
import { VERTICAL } from './vertical';

// Each dataset keeps its own shortlist (quant keeps the original keys). The combined view reads both and writes each
// firm back to its own dataset's list, so the three views always agree.
const STORES = VERTICAL.parts.map((v) => ({ sector: v.key, saved: `${v.storage}-saved`, status: `${v.storage}-status` }));
const KEYS = new Set(STORES.flatMap((s) => [s.saved, s.status]));
/** Which dataset each firm id is in, filled when the firms load (registerSectors). */
const sectorOf = new Map<string, string>();
/** A company merged across datasets (combined view): each copy's dataset and id there, by the entry's id. */
const copiesOf = new Map<string, { sector: string; id: string }[]>();
/** A copy's id, mapped to its merged entry's id. */
const entryOf = new Map<string, string>();
const REREAD = 'cg-firms-registered';
export const registerSectors = (firms: { id: string; sector: string; members?: { sector: string; id: string }[] }[]) => {
  for (const f of firms) {
    sectorOf.set(f.id, f.sector);
    if (!f.members) continue;
    copiesOf.set(f.id, f.members);
    for (const m of f.members) entryOf.set(m.id, f.id);
  }
  // The stores were read before the firms loaded: read them again, so a copy saved in a one-dataset view counts
  // for its merged entry.
  if (copiesOf.size) window.dispatchEvent(new Event(REREAD));
};
const canon = (id: string) => entryOf.get(id) ?? id;
/** Ids read from a store before the firms loaded remember where they came from. */
const origin = new Map<string, number>();
const storeOf = (id: string) => {
  const i = STORES.findIndex((s) => s.sector === sectorOf.get(id));
  return i >= 0 ? i : (origin.get(id) ?? 0);
};

/** Where the viewer is with a saved firm. No status means just interested. */
export type AppStatus = 'applied' | 'interviewing' | 'offer' | 'closed';
export const STATUSES: { key: AppStatus | ''; label: string }[] = [
  { key: '', label: 'Interested' },
  { key: 'applied', label: 'Applied' },
  { key: 'interviewing', label: 'Interviewing' },
  { key: 'offer', label: 'Offer' },
  { key: 'closed', label: 'Closed' },
];
export const statusLabel = (s?: AppStatus) => STATUSES.find((x) => x.key === (s ?? ''))?.label ?? 'Interested';
const isStatus = (v: unknown): v is AppStatus => STATUSES.some((x) => x.key && x.key === v);

function readSaved(): Set<string> {
  const out = new Set<string>();
  STORES.forEach((st, i) => {
    try {
      const v = localStorage.getItem(st.saved);
      const ids = v ? JSON.parse(v) : [];
      for (const id of Array.isArray(ids) ? ids : []) {
        if (typeof id !== 'string') continue;
        out.add(canon(id));
        if (!origin.has(id)) origin.set(id, i);
      }
    } catch {
      // Unreadable store: start that one empty.
    }
  });
  return out;
}

function readStatus(): Map<string, AppStatus> {
  const out = new Map<string, AppStatus>();
  STORES.forEach((st, i) => {
    try {
      const v = localStorage.getItem(st.status);
      const o = v ? JSON.parse(v) : {};
      for (const [id, s] of Object.entries(o && typeof o === 'object' ? o : {})) {
        if (!isStatus(s)) continue;
        out.set(canon(id), s);
        if (!origin.has(id)) origin.set(id, i);
      }
    } catch {
      // Unreadable store: start that one empty.
    }
  });
  return out;
}

function write(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Not persisted; the shortlist still works for this visit.
  }
}

/** The ids store i holds for these firms: a merged entry goes to every store it has a copy in, under that copy's id. */
function idsIn(i: number, id: string): string[] {
  const copies = copiesOf.get(id);
  if (copies) return copies.filter((c) => c.sector === STORES[i].sector).map((c) => c.id);
  return storeOf(id) === i ? [id] : [];
}

/** Write each store's share of the shortlist. */
function writeSaved(ids: Set<string>) {
  STORES.forEach((st, i) => write(st.saved, [...ids].flatMap((id) => idsIn(i, id))));
}
function writeStatus(m: Map<string, AppStatus>) {
  STORES.forEach((st, i) => write(st.status, Object.fromEntries([...m].flatMap(([id, s]) => idsIn(i, id).map((x) => [x, s])))));
}

/** The viewer's shortlist of firms and where they are with each, kept in this browser only (private mode or blocked
 *  storage: it just doesn't persist). */
export function useSaved() {
  const [saved, setSaved] = useState<Set<string>>(readSaved);
  const [status, setStatusMap] = useState<Map<string, AppStatus>>(readStatus);
  const toggle = useCallback((id: string) => {
    setSaved((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      writeSaved(next);
      return next;
    });
    // Unsaving a firm forgets its status.
    setStatusMap((prev) => {
      if (!prev.has(id)) return prev;
      const next = new Map(prev);
      next.delete(id);
      writeStatus(next);
      return next;
    });
  }, []);
  const setStatus = useCallback((id: string, s: AppStatus | '') => {
    setStatusMap((prev) => {
      const next = new Map(prev);
      if (s) next.set(id, s);
      else next.delete(id);
      writeStatus(next);
      return next;
    });
  }, []);
  // Keep several open tabs in step.
  useEffect(() => {
    const on = (e: StorageEvent) => {
      if (!e.key || !KEYS.has(e.key)) return;
      setSaved(readSaved());
      setStatusMap(readStatus());
    };
    const reread = () => {
      setSaved(readSaved());
      setStatusMap(readStatus());
    };
    window.addEventListener('storage', on);
    window.addEventListener(REREAD, reread);
    return () => {
      window.removeEventListener('storage', on);
      window.removeEventListener(REREAD, reread);
    };
  }, []);
  return { saved, toggle, status, setStatus };
}
