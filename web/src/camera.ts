import type { Camera } from './MapView';

/** Where the globe starts and where "zoom out" returns to. Kept apart from MapView so the app can place the camera
 *  without loading MapLibre (the List can open first, and the map's code loads only when it is needed). */
// MapLibre's globe grows with the centre's latitude (it matches mercator's scale there), so these zooms are picked to
// show the whole disc: about 750 px across on desktop and 350 px on a phone.
export const homeCamera = (wide: boolean): Camera => (wide ? { lng: -38, lat: 35, zoom: 1.9 } : { lng: -40, lat: 30, zoom: 0.9 });
