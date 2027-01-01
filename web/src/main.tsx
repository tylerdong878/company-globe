// MapLibre's stylesheet first, then ours, which overrides some of its controls: in the page's <head> as before, so
// the first paint is styled.
import 'maplibre-gl/dist/maplibre-gl.css';
import './styles.css';
// Sets <html data-theme> (dark or light) before the first paint.
import './theme/theme';
import { loadFirms } from './data';

// Start fetching the firm data at once, in parallel with the app's code (most of it MapLibre), rather than after it
// has downloaded and run. This entry stays tiny; start.tsx renders the app.
loadFirms().catch(() => {
  // App shows the error when it asks for the same load.
});
// The map's code (MapLibre, most of the weight) loads alongside when the first page is the map, and the app renders
// once both are in, so the map starts up while the data is still arriving (as when they were one bundle; mounting it
// later competes with parsing the data and delays the first rows). A List or tier-list link leaves the map's code for
// later: App fetches it once that page is up, or when the map is opened.
const mapFirst = !/^(list|tiers)$/.test(new URLSearchParams(location.hash.slice(1)).get('v') ?? '');
const map = mapFirst ? import('./MapView').catch(() => null) : null;
void Promise.all([import('./start'), map]).then(([m]) => m.render());
