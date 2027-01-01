import { useCallback, useEffect, useState } from 'react';
import { VERTICAL } from './vertical';

// The companies opened most recently, newest first, kept in this browser. Each view keeps its own list (a one-dataset
// view's ids may name a copy the combined view merged).
const KEY = `${VERTICAL.storage || 'cg-all'}-recent`;
const MAX = 12;

function read(): string[] {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) ?? '[]');
    return Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string').slice(0, MAX) : [];
  } catch {
    return [];
  }
}

function write(ids: string[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(ids));
  } catch {
    // Private mode or blocked storage: the list lasts for this visit only.
  }
}

/** The recently viewed companies (ids, newest first), a way to add one, and a way to forget them all. */
export function useRecent() {
  const [recent, setRecent] = useState<string[]>(read);
  const push = useCallback((id: string) => {
    setRecent((prev) => {
      if (prev[0] === id) return prev;
      const next = [id, ...prev.filter((x) => x !== id)].slice(0, MAX);
      write(next);
      return next;
    });
  }, []);
  const clear = useCallback(() => {
    write([]);
    setRecent([]);
  }, []);
  // Keep several open tabs in step.
  useEffect(() => {
    const on = (e: StorageEvent) => e.key === KEY && setRecent(read());
    window.addEventListener('storage', on);
    return () => window.removeEventListener('storage', on);
  }, []);
  return { recent, push, clear };
}
