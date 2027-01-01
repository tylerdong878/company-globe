import type { GeoJSONSource, Map as MlMap, ExpressionSpecification } from 'maplibre-gl';
import { CAT, firmWeight, type Firm } from '../data';
import { SECTOR_LABEL, VERTICAL } from '../vertical';
import type { Density } from './densityMode';

/** The heat map and 3D column layers, and the switch between them and the default pins and bubbles. */

export const HEAT = 'density-heat';
export const COLUMNS = 'density-columns';
const empty = { type: 'FeatureCollection' as const, features: [] };
const M_PER_DEG = 111_320;

/** The column grid's square size in degrees of latitude, coarser as the map zooms out. */
export function cellDeg(zoom: number): number {
  if (zoom < 2.2) return 3;
  if (zoom < 3.4) return 1.8;
  if (zoom < 4.6) return 0.9;
  if (zoom < 5.8) return 0.45;
  if (zoom < 7) return 0.2;
  if (zoom < 8.4) return 0.09;
  if (zoom < 9.8) return 0.04;
  return 0.018;
}

/** A square's side in words for the legend ("330 km", "4 km"). */
export function cellSize(zoom: number): string {
  const km = cellDeg(zoom) * 111;
  return km >= 10 ? `${Math.round(km / 10) * 10} km` : `${Math.max(1, Math.round(km))} km`;
}

/** What a colour stands for: the dataset in the combined view, the category in a single one. */
function colourLabel(f: Firm): string {
  const c = CAT[f.category];
  return VERTICAL.key === 'all' ? SECTOR_LABEL[c.sector] : c.label;
}

/** Offices binned into squares (equal ground width at every latitude), one column per square: height grows with the
 *  square root of the count, colour is the most common dataset (or category) there. */
export function columnFeatures(firms: Firm[], deg: number) {
  const r = Math.PI / 180;
  const cells = new Map<string, { row: number; col: number; lw: number; n: number; colours: Map<string, number>; firms: Map<string, { name: string; w: number }>; label: Map<string, string> }>();
  for (const f of firms) {
    const c = CAT[f.category].color;
    const w = firmWeight(f);
    for (const o of f.offices) {
      const row = Math.floor((o.lat + 90) / deg);
      const latc = -90 + (row + 0.5) * deg;
      const lw = deg / Math.max(0.15, Math.cos(latc * r));
      const col = Math.floor((o.lng + 180) / lw);
      const key = `${row}:${col}`;
      let cell = cells.get(key);
      if (!cell) cells.set(key, (cell = { row, col, lw, n: 0, colours: new Map(), firms: new Map(), label: new Map() }));
      cell.n++;
      cell.colours.set(c, (cell.colours.get(c) ?? 0) + 1);
      if (!cell.label.has(c)) cell.label.set(c, colourLabel(f));
      if (!cell.firms.has(f.id)) cell.firms.set(f.id, { name: f.name, w });
    }
  }
  let maxN = 1;
  for (const c of cells.values()) maxN = Math.max(maxN, c.n);
  const maxH = deg * M_PER_DEG * 5;
  const features = [];
  for (const cell of cells.values()) {
    const latc = -90 + (cell.row + 0.5) * deg;
    const lngc = -180 + (cell.col + 0.5) * cell.lw;
    const hy = deg * 0.4;
    const hx = cell.lw * 0.4;
    let best = '';
    let bestN = -1;
    for (const [c, n] of cell.colours) if (n > bestN) [best, bestN] = [c, n];
    const top = [...cell.firms.values()].sort((a, b) => b.w - a.w);
    features.push({
      type: 'Feature' as const,
      geometry: {
        type: 'Polygon' as const,
        coordinates: [[[lngc - hx, latc - hy], [lngc + hx, latc - hy], [lngc + hx, latc + hy], [lngc - hx, latc + hy], [lngc - hx, latc - hy]]],
      },
      properties: {
        n: cell.n,
        nf: cell.firms.size,
        c: best,
        d: cell.label.get(best) ?? '',
        h: Math.max(0.05, Math.sqrt(cell.n / maxN)) * maxH,
        t: top.slice(0, 4).map((x) => x.name).join('\u0001'),
        lng: lngc,
        lat: latc,
      },
    });
  }
  return { type: 'FeatureCollection' as const, features };
}

function pointFeatures(firms: Firm[]) {
  const features = [];
  for (const f of firms) for (const o of f.offices) features.push({ type: 'Feature' as const, geometry: { type: 'Point' as const, coordinates: [o.lng, o.lat] }, properties: {} });
  return { type: 'FeatureCollection' as const, features };
}

const heatOpacity = (dim: boolean): ExpressionSpecification => ['interpolate', ['linear'], ['zoom'], 8.5, dim ? 0.3 : 0.92, 11.5, 0];

export interface DensityFx {
  mode(): Density;
  setMode(mode: Density, animate: boolean): void;
  setFirms(firms: Firm[]): void;
  /** After the camera settles: re-bin the columns when the zoom calls for another square size. */
  update(): void;
  setDim(dim: boolean): void;
}

/** Adds the density layers below the first label layer of the base map (so place names stay on top). `pinLayers` are
 *  the default view's layers with their normal zoom ranges; heat and columns hand over to them at street zoom. */
export function createDensity(map: MlMap, pinLayers: [string, number, number][]): DensityFx {
  // Above the roads and buildings (the style's first symbol layer, water names, comes before them: roads drawn over
  // the heat read as dark scratches), below the place and road names.
  const layers = map.getStyle().layers;
  const firstLabel = layers.find((l) => l.type === 'symbol' && l.id !== 'water_name' && !l.id.startsWith('road_oneway'))?.id;
  // Columns go above the borders too, or border lines cut across them.
  const firstPlace = layers.find((l) => l.type === 'symbol' && l.id.startsWith('place_'))?.id ?? firstLabel;
  map.addSource('offices-raw', { type: 'geojson', data: empty });
  map.addSource('columns', { type: 'geojson', data: empty });
  map.addLayer(
    {
      id: HEAT,
      type: 'heatmap',
      source: 'offices-raw',
      maxzoom: 12,
      layout: { visibility: 'none' },
      paint: {
        'heatmap-weight': 1,
        // Tuned so only the very densest cores (Manhattan, the City of London) reach the top of the ramp, at every zoom.
        'heatmap-intensity': ['interpolate', ['linear'], ['zoom'], 0, 0.05, 2, 0.08, 4, 0.12, 6, 0.24, 9, 0.7, 11, 1.1],
        'heatmap-radius': ['interpolate', ['linear'], ['zoom'], 0, 4, 2, 6, 4, 10, 7, 16, 10, 26],
        'heatmap-color': [
          'interpolate', ['linear'], ['heatmap-density'],
          0, 'rgba(20,40,90,0)',
          0.08, 'rgba(38,78,168,0.45)',
          0.25, 'rgba(51,140,237,0.8)',
          0.45, '#22b8c9',
          0.65, '#8fdc6a',
          0.82, '#f2d243',
          1, '#fde68a',
        ],
        'heatmap-opacity': heatOpacity(false),
      },
    },
    firstLabel,
  );
  map.addLayer(
    {
      id: COLUMNS,
      type: 'fill-extrusion',
      source: 'columns',
      maxzoom: 12.5,
      layout: { visibility: 'none' },
      paint: {
        'fill-extrusion-color': ['get', 'c'],
        'fill-extrusion-height': ['get', 'h'],
        'fill-extrusion-base': 0,
        'fill-extrusion-opacity': 0.9,
        'fill-extrusion-vertical-gradient': true,
      },
    },
    firstPlace,
  );

  let mode: Density = 'pins';
  let firms: Firm[] = [];
  let heatDirty = true;
  let colDeg = 0;
  let pitchTimer = 0;

  const refreshHeat = () => {
    if (!heatDirty) return;
    heatDirty = false;
    (map.getSource('offices-raw') as GeoJSONSource).setData(pointFeatures(firms));
  };
  const refreshColumns = (force = false) => {
    const deg = cellDeg(map.getZoom());
    if (!force && deg === colDeg) return;
    colDeg = deg;
    (map.getSource('columns') as GeoJSONSource).setData(columnFeatures(firms, deg));
  };

  const fx: DensityFx = {
    mode: () => mode,
    setMode(next, animate) {
      const prev = mode;
      mode = next;
      map.setLayoutProperty(HEAT, 'visibility', next === 'heat' ? 'visible' : 'none');
      map.setLayoutProperty(COLUMNS, 'visibility', next === 'columns' ? 'visible' : 'none');
      // Heat and columns take over the bubbles and dots until street zoom, where the dots (and chips) come back.
      const from = next === 'heat' ? 9 : next === 'columns' ? 11.5 : null;
      for (const [id, min, max] of pinLayers) {
        if (!map.getLayer(id)) continue;
        map.setLayerZoomRange(id, from == null ? min : Math.max(min, from), max);
      }
      if (next === 'heat') refreshHeat();
      if (next === 'columns') refreshColumns(true);
      // Columns read best tilted: allow pitch (right-drag or two fingers) while they're on, and level the map after.
      window.clearTimeout(pitchTimer);
      if (next === 'columns' && prev !== 'columns') {
        map.setMaxPitch(60);
        map.dragRotate.enable();
        map.touchPitch.enable();
        if (animate) map.easeTo({ pitch: 34, duration: 1100 });
        else map.setPitch(34);
      } else if (prev === 'columns' && next !== 'columns') {
        map.dragRotate.disable();
        map.touchPitch.disable();
        const level = () => map.setMaxPitch(0);
        if (animate && (map.getPitch() > 0 || map.getBearing() !== 0)) {
          map.easeTo({ pitch: 0, bearing: 0, duration: 700 });
          pitchTimer = window.setTimeout(level, 760);
        } else {
          map.setBearing(0);
          level();
        }
      }
    },
    setFirms(fs) {
      firms = fs;
      heatDirty = true;
      if (mode === 'heat') refreshHeat();
      if (mode === 'columns') refreshColumns(true);
      else colDeg = 0;
    },
    update() {
      if (mode === 'columns') refreshColumns();
    },
    setDim(dim) {
      map.setPaintProperty(HEAT, 'heatmap-opacity', heatOpacity(dim));
      map.setPaintProperty(COLUMNS, 'fill-extrusion-opacity', dim ? 0.28 : 0.9);
    },
  };
  return fx;
}
