import { setWorkerUrl } from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url';

// MapLibre 6 loads its worker by URL; let Vite bundle it.
setWorkerUrl(workerUrl);

export const STYLE = 'https://tiles.openfreemap.org/styles/dark';
