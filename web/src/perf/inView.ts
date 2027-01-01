import type { Firm, Office } from '../data';
import type { View } from '../MapView';

/**
 * The "in view" test, made cheap. Many offices share a point (a city's centre, a shared building), and MapView's
 * `contains` projects each point through the map, so the offices are indexed once per dataset by unique point and
 * each point is tested at most once per view. The answers are kept per view object, so a sort or filter change that
 * re-runs the list with the same camera costs no projections at all. Results are identical to calling
 * `view.contains` on every office.
 */
export interface PointIndex {
  /** Per firm: the point number of each of its offices, in office order. */
  ids: WeakMap<Firm, Int32Array>;
  lng: Float64Array;
  lat: Float64Array;
  /** Grids of point numbers by cell, one per cell size, built when first needed (see walkGrid). */
  grids: Map<number, Map<number, number[]>>;
}

export function buildPointIndex(firms: readonly Firm[]): PointIndex {
  const seen = new Map<string, number>();
  const lng: number[] = [];
  const lat: number[] = [];
  const ids = new WeakMap<Firm, Int32Array>();
  for (const f of firms) {
    const a = new Int32Array(f.offices.length);
    for (let i = 0; i < f.offices.length; i++) {
      const o = f.offices[i];
      const k = `${o.lng},${o.lat}`;
      let p = seen.get(k);
      if (p === undefined) {
        p = lng.length;
        seen.set(k, p);
        lng.push(o.lng);
        lat.push(o.lat);
      }
      a[i] = p;
    }
    ids.set(f, a);
  }
  return { ids, lng: Float64Array.from(lng), lat: Float64Array.from(lat), grids: new Map() };
}

// 0 not tested yet, 1 in view, 2 out of view; one array per (view, index) pair.
const memo = new WeakMap<View, { ix: PointIndex; vis: Uint8Array }>();

function visOf(ix: PointIndex, view: View): Uint8Array {
  let m = memo.get(view);
  if (!m || m.ix !== ix) {
    const vis = new Uint8Array(ix.lng.length);
    if (view.zoom >= GRID_ZOOM) walkGrid(ix, view, vis);
    if (CHECK) selfCheck(ix, view, vis);
    memo.set(view, (m = { ix, vis }));
  }
  return m.vis;
}

/** `?inviewcheck` (tests): compare the grid walk with testing every point, and count any difference. */
const CHECK = typeof location !== 'undefined' && /[?&]inviewcheck\b/.test(location.search);
function selfCheck(ix: PointIndex, view: View, vis: Uint8Array) {
  const w = window as unknown as { __inView?: { views: number; tested: number; wrong: number } };
  const s = (w.__inView ??= { views: 0, tested: 0, wrong: 0 });
  s.views++;
  for (let p = 0; p < vis.length; p++) {
    if (vis[p] === 0) continue;
    s.tested++;
    if ((vis[p] === 1) !== view.contains(ix.lng[p], ix.lat[p])) s.wrong++;
  }
}

/** From this zoom in, the visible part of the map is small and compact enough to find by walking a grid. */
const GRID_ZOOM = 4.5;
/** Give up walking (and test points one by one) past this many cells. */
const MAX_CELLS = 6000;

/**
 * Zoomed in, test only the points near the visible area: walk a grid of cells (an eighth of a tile wide at this
 * zoom) outward from the map's centre, through every cell with a corner, its middle or one of its points in view, and
 * test the points of those cells and of their neighbours. The visible area is one piece, several cells across, so
 * every cell it overlaps lies next to one that passes; the points of cells never reached are out of view. When
 * the walk can't start (nothing in view near the centre) or grows too big, every point is left to be tested as usual.
 */
function walkGrid(ix: PointIndex, view: View, vis: Uint8Array) {
  const size = 360 / 2 ** Math.floor(view.zoom) / 8;
  let grid = ix.grids.get(size);
  const nx = Math.round(360 / size);
  const ny = Math.ceil(180 / size);
  const cx = (lng: number) => ((Math.floor((lng + 180) / size) % nx) + nx) % nx;
  const cy = (lat: number) => Math.min(ny - 1, Math.max(0, Math.floor((lat + 90) / size)));
  if (!grid) {
    grid = new Map();
    for (let p = 0; p < ix.lng.length; p++) {
      const k = cy(ix.lat[p]) * nx + cx(ix.lng[p]);
      const list = grid.get(k);
      if (list) list.push(p);
      else grid.set(k, [p]);
    }
    ix.grids.set(size, grid);
  }
  const x0 = cx(view.lng);
  const y0 = cy(view.lat);
  const seen = new Set<number>([y0 * nx + x0]);
  const queue: [number, number, number][] = [[x0, y0, 0]];
  const tested: number[] = [];
  let hit = false;
  for (let qi = 0; qi < queue.length; qi++) {
    if (seen.size > MAX_CELLS) return;
    const [x, y, ring] = queue[qi];
    let inside = false;
    for (const p of grid.get(y * nx + x) ?? []) {
      const v = view.contains(ix.lng[p], ix.lat[p]);
      vis[p] = v ? 1 : 2;
      tested.push(p);
      if (v) inside = true;
    }
    if (!inside) {
      const lng = x * size - 180;
      const lat = y * size - 90;
      inside =
        view.contains(lng + size / 2, lat + size / 2) ||
        view.contains(lng, lat) ||
        view.contains(lng + size, lat) ||
        view.contains(lng, lat + size) ||
        view.contains(lng + size, lat + size);
    }
    if (inside) hit = true;
    // Until something in view turns up, keep looking around the centre for a few rings.
    if (!inside && (hit || ring >= 6)) continue;
    for (let dy = -1; dy <= 1; dy++)
      for (let dx = -1; dx <= 1; dx++) {
        const ny2 = y + dy;
        if (ny2 < 0 || ny2 >= ny) continue;
        const nx2 = (((x + dx) % nx) + nx) % nx;
        const k = ny2 * nx + nx2;
        if (seen.has(k)) continue;
        seen.add(k);
        queue.push([nx2, ny2, ring + 1]);
      }
  }
  if (!hit) {
    for (const p of tested) vis[p] = 0;
    return;
  }
  // Everything the walk didn't reach is out of view.
  for (let p = 0; p < vis.length; p++) if (vis[p] === 0) vis[p] = 2;
}

/** The firm's offices in the visible part of the map (all of them on a global view), in office order. */
export function officesInView(ix: PointIndex, view: View, f: Firm): Office[] {
  if (view.global) return f.offices;
  const ids = ix.ids.get(f);
  if (!ids) return f.offices.filter((o) => view.contains(o.lng, o.lat));
  const vis = visOf(ix, view);
  let out: Office[] | null = null;
  for (let i = 0; i < ids.length; i++) {
    const p = ids[i];
    let v = vis[p];
    if (v === 0) vis[p] = v = view.contains(ix.lng[p], ix.lat[p]) ? 1 : 2;
    if (v === 1) (out ??= []).push(f.offices[i]);
  }
  return out ?? EMPTY;
}

const EMPTY: Office[] = [];
