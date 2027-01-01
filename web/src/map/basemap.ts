import type { ExpressionSpecification, Map as MlMap } from 'maplibre-gl';

/** The base map's look: OpenFreeMap's dark style recoloured to the app's navy (the default), or a light paper-and-
 *  blue variant for the light theme. Colours are swapped in place with setPaintProperty, so a theme change doesn't
 *  reload the style, its tiles or the app's own layers. The theme is read from <html data-theme> (set by
 *  theme/theme.ts), and followed with a MutationObserver so any code that flips the attribute is obeyed. */

export type MapTheme = 'dark' | 'light';

export const mapTheme = (): MapTheme => (document.documentElement.dataset.theme === 'light' ? 'light' : 'dark');

type Paint = Record<string, string | number | ExpressionSpecification>;
interface Palette {
  /** Base style layers: paint property → value. */
  base: Record<string, Paint>;
  /** Label colours by layer-id prefix (first match wins), with their halo. */
  labels: [string, string][];
  halo: string;
  /** The app's own layers (MapView, density.ts) where the colour depends on the theme. */
  own: Record<string, Paint>;
  sky: Record<string, string | number | ExpressionSpecification>;
}

const atmosphere: ExpressionSpecification = ['interpolate', ['linear'], ['zoom'], 0, 1, 5, 1, 7, 0];

const DARK: Palette = {
  base: {
    background: { 'background-color': '#15233a' },
    water: { 'fill-color': '#08142a' },
    waterway: { 'line-color': '#0a182e' },
    landcover_wood: { 'fill-color': '#15283a' },
    landcover_ice_shelf: { 'fill-color': '#1a283d' },
    landcover_glacier: { 'fill-color': '#1a283d' },
    landuse_park: { 'fill-color': '#15293a' },
    landuse_residential: { 'fill-color': '#1b2b43' },
    building: { 'fill-color': '#1c2b43', 'fill-outline-color': '#253753' },
    'aeroway-area': { 'fill-color': '#1a2940' },
    'aeroway-runway': { 'line-color': '#23344d' },
    'aeroway-runway-casing': { 'line-color': '#15233a' },
    'aeroway-taxiway': { 'line-color': '#1f2e46' },
    road_area_pier: { 'fill-color': '#15233a' },
    road_pier: { 'line-color': '#15233a' },
    'boundary_country_z0-4': { 'line-color': '#4a6089' },
    'boundary_country_z5-': { 'line-color': '#4a6089' },
    boundary_state: { 'line-color': '#2b3c59' },
    highway_path: { 'line-color': '#1f2e46' },
    highway_minor: { 'line-color': '#23344e' },
    highway_major_casing: { 'line-color': '#0e1727' },
    highway_major_inner: { 'line-color': '#2d405f' },
    highway_major_subtle: { 'line-color': '#273853' },
    highway_motorway_casing: { 'line-color': '#0e1727' },
    highway_motorway_inner: { 'line-color': '#384f74' },
    highway_motorway_subtle: { 'line-color': '#2b3d5c' },
    railway: { 'line-color': '#27374f' },
    railway_transit: { 'line-color': '#27374f' },
    railway_minor: { 'line-color': '#27374f' },
    railway_dashline: { 'line-color': '#15233a' },
    railway_transit_dashline: { 'line-color': '#15233a' },
    railway_minor_dashline: { 'line-color': '#15233a' },
  },
  labels: [
    ['place_country', '#9aa8bd'],
    ['place_city', '#b4c0d2'],
    ['place_town', '#8593a9'],
    ['place_state', '#6f7e96'],
    ['water_name', '#5a7aa6'],
    ['highway_name', '#7c8aa0'],
    ['place_', '#74839a'],
  ],
  halo: '#08101c',
  own: {
    points: { 'circle-stroke-color': ['case', ['==', ['get', 'cp'], 1], ['get', 'c'], '#0a111c'], 'circle-color': ['case', ['==', ['get', 'cp'], 1], '#0d1117', ['get', 'c']] },
    'point-labels': { 'text-color': '#f4f7fb', 'text-halo-color': '#08101c' },
    'focus-labels': { 'text-color': '#ffffff', 'text-halo-color': '#08101c' },
    'focus-sites': { 'text-color': '#ffffff', 'text-halo-color': '#08101c' },
    hover: { 'circle-stroke-color': '#ffffff' },
    'density-heat': {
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
    },
  },
  sky: {
    'sky-color': '#060c17',
    'horizon-color': '#1a4c8c',
    'fog-color': '#0b1a30',
    'sky-horizon-blend': 0.7,
    'horizon-fog-blend': 0.5,
    'fog-ground-blend': 0.6,
    'atmosphere-blend': atmosphere,
  },
};

const LIGHT: Palette = {
  base: {
    background: { 'background-color': '#eef1f5' },
    water: { 'fill-color': '#b3cde6' },
    waterway: { 'line-color': '#b3cde6' },
    landcover_wood: { 'fill-color': '#d8e7d6' },
    landcover_ice_shelf: { 'fill-color': '#f8fafc' },
    landcover_glacier: { 'fill-color': '#f8fafc' },
    landuse_park: { 'fill-color': '#d6e8d4' },
    landuse_residential: { 'fill-color': '#e3e7ed' },
    building: { 'fill-color': '#dde2ea', 'fill-outline-color': '#c9d0db' },
    'aeroway-area': { 'fill-color': '#e2e6ec' },
    'aeroway-runway': { 'line-color': '#cdd3dc' },
    'aeroway-runway-casing': { 'line-color': '#eef1f5' },
    'aeroway-taxiway': { 'line-color': '#d8dde4' },
    road_area_pier: { 'fill-color': '#eef1f5' },
    road_pier: { 'line-color': '#eef1f5' },
    'boundary_country_z0-4': { 'line-color': '#9aa6b9' },
    'boundary_country_z5-': { 'line-color': '#9aa6b9' },
    boundary_state: { 'line-color': '#c6cdd8' },
    highway_path: { 'line-color': '#ffffff' },
    highway_minor: { 'line-color': '#ffffff' },
    highway_major_casing: { 'line-color': '#d2d8e1' },
    highway_major_inner: { 'line-color': '#ffffff' },
    highway_major_subtle: { 'line-color': '#e0e4ea' },
    highway_motorway_casing: { 'line-color': '#dcc79f' },
    highway_motorway_inner: { 'line-color': '#fbe7bf' },
    highway_motorway_subtle: { 'line-color': '#e8dcc5' },
    railway: { 'line-color': '#c9cfd8' },
    railway_transit: { 'line-color': '#c9cfd8' },
    railway_minor: { 'line-color': '#c9cfd8' },
    railway_dashline: { 'line-color': '#eef1f5' },
    railway_transit_dashline: { 'line-color': '#eef1f5' },
    railway_minor_dashline: { 'line-color': '#eef1f5' },
  },
  labels: [
    ['place_country', '#4a5669'],
    ['place_city', '#243042'],
    ['place_town', '#445063'],
    ['place_state', '#7a8597'],
    ['water_name', '#4f76a0'],
    ['highway_name', '#6b7586'],
    ['place_', '#5f6b7d'],
  ],
  halo: '#ffffff',
  own: {
    points: { 'circle-stroke-color': ['case', ['==', ['get', 'cp'], 1], ['get', 'c'], '#ffffff'], 'circle-color': ['case', ['==', ['get', 'cp'], 1], '#ffffff', ['get', 'c']] },
    'point-labels': { 'text-color': '#172133', 'text-halo-color': '#ffffff' },
    'focus-labels': { 'text-color': '#101a2b', 'text-halo-color': '#ffffff' },
    'focus-sites': { 'text-color': '#101a2b', 'text-halo-color': '#ffffff' },
    hover: { 'circle-stroke-color': '#172133' },
    // White-hot on a dark map disappears on paper: the light ramp runs blue → teal → amber → deep red.
    'density-heat': {
      'heatmap-color': [
        'interpolate', ['linear'], ['heatmap-density'],
        0, 'rgba(60,110,200,0)',
        0.08, 'rgba(60,120,220,0.35)',
        0.25, 'rgba(38,150,214,0.65)',
        0.45, '#1fa39a',
        0.65, '#e9b22f',
        0.82, '#e86a2c',
        1, '#b8213d',
      ],
    },
  },
  sky: {
    'sky-color': '#d9e6f4',
    'horizon-color': '#9fc0e6',
    'fog-color': '#e6eef7',
    'sky-horizon-blend': 0.6,
    'horizon-fog-blend': 0.5,
    'fog-ground-blend': 0.6,
    'atmosphere-blend': atmosphere,
  },
};

const set = (map: MlMap, id: string, prop: string, value: unknown) => {
  if (!map.getLayer(id)) return;
  try {
    map.setPaintProperty(id, prop as 'fill-color', value as string);
  } catch {
    // A layer of another type in a future style version: leave it as the style draws it.
  }
};

/** Recolour the base map and the app's own theme-dependent layers. */
export function applyMapTheme(map: MlMap, theme: MapTheme): void {
  const pal = theme === 'light' ? LIGHT : DARK;
  for (const [id, paint] of Object.entries(pal.base)) for (const [prop, v] of Object.entries(paint)) set(map, id, prop, v);
  for (const l of map.getStyle().layers) {
    if (l.type !== 'symbol') continue;
    const hit = pal.labels.find(([prefix]) => l.id.startsWith(prefix));
    if (!hit) continue;
    set(map, l.id, 'text-color', hit[1]);
    set(map, l.id, 'text-halo-color', pal.halo);
  }
  for (const [id, paint] of Object.entries(pal.own)) for (const [prop, v] of Object.entries(paint)) set(map, id, prop, v);
  map.setSky(pal.sky as Parameters<MlMap['setSky']>[0]);
}

/** One-time changes to the base style that don't depend on the theme: English place names, label zoom ranges and
 *  slightly larger, spaced-out city names so they read next to the office bubbles. */
export function tuneBaseLabels(map: MlMap): void {
  // Admin-1 names ("Nenets Autonomous District") only from region zoom; street names only at street zoom.
  const zoomRange: [string, number][] = [
    ['place_state', 5.5],
    ['highway_name_other', 12],
    ['highway_name_motorway', 11],
    ['water_name', 3],
  ];
  for (const [id, minzoom] of zoomRange) if (map.getLayer(id)) map.setLayerZoomRange(id, minzoom, 24);
  const english: ExpressionSpecification = ['coalesce', ['get', 'name:en'], ['get', 'name:latin'], ['get', 'name']];
  for (const l of map.getStyle().layers) {
    if (l.type !== 'symbol') continue;
    if (l.id.startsWith('place_') || l.id === 'water_name') {
      map.setLayoutProperty(l.id, 'text-field', english);
      try {
        map.setPaintProperty(l.id, 'text-halo-width', 1.4);
        map.setPaintProperty(l.id, 'text-halo-blur', 0.4);
      } catch {
        // Some label layers may not take these; fine.
      }
    }
  }
  // Big cities a touch larger at region zoom, so "London" reads beside its bubble.
  const city: ExpressionSpecification = ['interpolate', ['linear'], ['zoom'], 3, 11, 6, 13.5, 10, 16];
  for (const id of ['place_city_large', 'place_city']) {
    if (!map.getLayer(id)) continue;
    try {
      map.setLayoutProperty(id, 'text-size', id === 'place_city' ? ['interpolate', ['linear'], ['zoom'], 4, 10.5, 8, 12.5, 12, 14.5] : city);
      map.setLayoutProperty(id, 'text-padding', 6);
    } catch {
      // Fine: keep the style's size.
    }
  }
}

/** Follow the theme: calls fn whenever <html data-theme> changes. Returns a disconnect. */
export function watchMapTheme(fn: (t: MapTheme) => void): () => void {
  let last = mapTheme();
  const mo = new MutationObserver(() => {
    const t = mapTheme();
    if (t === last) return;
    last = t;
    fn(t);
  });
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  return () => mo.disconnect();
}
