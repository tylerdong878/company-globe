/** How the map draws offices: pins and bubbles (the default), a heat map, or 3D columns. Kept apart from the
 *  MapLibre code so App can read and write it in the URL hash (`density=heat`) without loading the map. */
export type Density = 'pins' | 'heat' | 'columns';

export const DENSITIES: { key: Density; label: string; title: string }[] = [
  { key: 'pins', label: 'Pins', title: 'Pins and bubbles: every office, grouped when zoomed out' },
  { key: 'heat', label: 'Heat', title: 'Heat map: where offices are densest' },
  { key: 'columns', label: '3D', title: '3D columns: offices per square, taller where there are more' },
];

export const readDensity = (p: URLSearchParams): Density => {
  const v = p.get('density');
  return v === 'heat' || v === 'columns' ? v : 'pins';
};
