import { useSyncExternalStore } from 'react';
import type { Careers } from './careers';
import { cityKeyOf, type Office } from './data';
import { VERTICAL } from './vertical';

// The state of the explore features (the city panel, the saved-list panel and a shared list, the tour), kept outside
// React so any component can open them (a firm card's office row, the search box, the help dialog) without App
// passing callbacks down. App's hash writer adds `featureParams()` to the URL, so an open city or a shared list
// survives a reload and can be shared.

export interface FeatureState {
  /** The open city panel: a city key (`Boston|US`), or a bare name from a hand-written link. */
  city: string | null;
  /** A list someone shared (`#saved=a,b,c`): the ids, shown until closed. */
  shared: string[] | null;
  /** The viewer's own saved-list panel. */
  savedOpen: boolean;
  /** The first-visit tour (forced: reopened from the help). */
  tour: boolean;
}

const MAX_SHARED = 300;

/** `Boston,US` (the URL form) to `Boston|US`; a bare `Boston` stays a name. */
export const cityKeyFromParam = (s: string) => {
  const i = s.lastIndexOf(',');
  return i > 0 && /^[A-Za-z]{2}$/.test(s.slice(i + 1).trim()) ? `${s.slice(0, i).trim()}|${s.slice(i + 1).trim().toUpperCase()}` : s.trim();
};
export const cityParamOf = (key: string) => key.replace('|', ',');

function parse(hash: string) {
  const p = new URLSearchParams(hash.slice(1));
  const c = p.get('city');
  const s = p.get('saved');
  return {
    city: c ? cityKeyFromParam(c) : null,
    shared: s ? [...new Set(s.split(',').map((x) => x.trim()).filter(Boolean))].slice(0, MAX_SHARED) : null,
  };
}

const TOUR_KEY = 'cg-tour-done';
const read = (k: string) => {
  try {
    return localStorage.getItem(k);
  } catch {
    return null;
  }
};
const write = (k: string, v: string) => {
  try {
    localStorage.setItem(k, v);
  } catch {
    // Blocked storage: the tour may show again next visit.
  }
};

let state: FeatureState = { ...parse(location.hash), savedOpen: false, tour: false };
const subs = new Set<() => void>();
const set = (patch: Partial<FeatureState>) => {
  state = { ...state, ...patch };
  for (const f of subs) f();
};
const subscribe = (f: () => void) => {
  subs.add(f);
  return () => subs.delete(f);
};

/** The feature state, re-rendering on change. */
export const useFeatures = () => useSyncExternalStore(subscribe, () => state);

// A link pasted into an open tab (or the hash edited) can open a city or a shared list. It never closes one: Back
// after closing a firm card also changes the hash, and must not shut the panel the viewer is using.
const follow = () => {
  const h = parse(location.hash);
  const patch: Partial<FeatureState> = {};
  if (h.city && h.city !== state.city) patch.city = h.city;
  if (h.shared && h.shared.join() !== state.shared?.join()) patch.shared = h.shared;
  if (Object.keys(patch).length) set(patch);
};
// Registered before App's own listeners: a pasted link arrives as a popstate first, and App rewrites the hash from its
// state as soon as it re-renders, so read the new hash at the popstate.
window.addEventListener('popstate', follow);
window.addEventListener('hashchange', follow);

export const openCity = (key: string) => set({ city: key });
export const openCityOf = (o: Pick<Office, 'city' | 'country_code'>) => openCity(cityKeyOf(o));
export const closeCity = () => set({ city: null });
export const openSaved = () => set({ savedOpen: true });
export const closeSaved = () => set({ savedOpen: false });
export const closeShared = () => set({ shared: null });
/** Reopen the tour (from the help). */
export const startTour = () => set({ tour: true });
export const endTour = () => {
  write(TOUR_KEY, '1');
  set({ tour: false });
};
export const tourSeen = () => read(TOUR_KEY) === '1';

/** The hash parameters for the open features (App's writeHash adds them). */
export function featureParams(): [string, string][] {
  const out: [string, string][] = [];
  if (state.city) out.push(['city', cityParamOf(state.city)]);
  if (state.shared?.length) out.push(['saved', state.shared.join(',')]);
  return out;
}

/** A link to this view with the given ids as a shared list. */
export const sharedLink = (ids: string[]) => {
  const p = new URLSearchParams();
  p.set('saved', ids.join(','));
  return `${location.origin}${location.pathname}${location.search}#${p.toString().replace(/%2C/g, ',')}`;
};
/** A link to a city panel. */
export const cityLink = (key: string) => `${location.origin}${location.pathname}${location.search}#city=${encodeURIComponent(cityParamOf(key)).replace(/%2C/g, ',')}`;

/** Open roles in a city on a firm's careers snapshot (the job board's own city names, matched loosely). */
export function rolesInCity(c: Careers | undefined, city: string): number {
  const cs = c?.cities;
  if (!cs) return 0;
  const name = city.toLowerCase();
  let n = 0;
  for (const [k, v] of Object.entries(cs)) {
    const key = k.toLowerCase();
    if (key === name || key.startsWith(`${name} `) || key.startsWith(`${name},`) || key.startsWith(`${name} (`)) n += v;
  }
  return n;
}

/** Copy text, falling back to a prompt where the clipboard is blocked. */
export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    window.prompt('Copy this link', text);
    return false;
  }
}

/** The storage key prefix of this view (for anything else kept per view). */
export const VIEW_KEY = VERTICAL.storage || 'cg-all';
