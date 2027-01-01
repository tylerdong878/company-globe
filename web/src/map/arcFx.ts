import type { GeoJSONSource, Map as MlMap } from 'maplibre-gl';

/** The selected firm's motion: its HQ-to-office arcs draw outward on selection, a light travels along each arc from
 *  the HQ to the office, and the HQ pulses. Everything stops on deselection, while another page covers the map, and
 *  (apart from the arcs themselves, drawn at once) for people who ask for reduced motion. */

type Line = [number, number][];
export interface ArcSet {
  type: 'FeatureCollection';
  features: { type: 'Feature'; geometry: { type: 'LineString'; coordinates: Line }; properties: Record<string, unknown> }[];
}

export interface ArcFx {
  /** Show these arcs (null: none). `intro` draws them outward from the HQ first. */
  set(arcs: ArcSet | null, intro: boolean): void;
  stop(): void;
}

const empty = { type: 'FeatureCollection' as const, features: [] };
const INTRO_MS = 1100;
const TRIP_MS = 2600;
const PULSE_MS = 1900;
const FRAME_MS = 33;

/** The point a fraction `t` of the way along a line (its points are evenly spaced along the great circle). */
function along(line: Line, t: number): [number, number] {
  if (line.length < 2) return line[0] ?? [0, 0];
  // A frame's timestamp can come before the animation start, so t can be slightly negative.
  const x = Math.min(1, Math.max(0, t)) * (line.length - 1);
  const i = Math.max(0, Math.min(line.length - 2, Math.floor(x)));
  const u = x - i;
  const a = line[i];
  const b = line[i + 1];
  return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u];
}

/** The first fraction `t` of a line. */
function head(line: Line, t: number): Line {
  if (t >= 1) return line;
  const x = Math.max(0, t) * (line.length - 1);
  const i = Math.floor(x);
  return [...line.slice(0, i + 1), along(line, t)];
}

const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

export function createArcFx(map: MlMap, opts: { reduced: boolean; paused: () => boolean }): ArcFx {
  let lines: Line[] = [];
  let props: Record<string, unknown>[] = [];
  let offsets: number[] = [];
  let raf = 0;
  let t0 = 0;
  let introDone = true;
  let last = 0;

  const arcSrc = () => map.getSource('arcs') as GeoJSONSource | undefined;
  const dotSrc = () => map.getSource('arc-dots') as GeoJSONSource | undefined;
  const arcsAt = (t: number) => ({
    type: 'FeatureCollection' as const,
    features: lines.map((l, i) => ({ type: 'Feature' as const, geometry: { type: 'LineString' as const, coordinates: head(l, t) }, properties: props[i] })),
  });

  const frame = (now: number) => {
    raf = requestAnimationFrame(frame);
    if (now - last < FRAME_MS || opts.paused()) return;
    last = now;
    // A frame's timestamp is when it began, which on a slow frame can be before t0.
    const el = Math.max(0, now - t0);
    if (!introDone) {
      const p = Math.min(1, el / INTRO_MS);
      arcSrc()?.setData(arcsAt(easeOut(p)));
      if (p >= 1) introDone = true;
    }
    // Lights start once the arcs have mostly drawn, each on its own schedule so they don't move in lockstep.
    const tl = el - INTRO_MS * 0.6;
    const dots = [];
    if (tl > 0) {
      for (let i = 0; i < lines.length; i++) {
        const ph = (tl / TRIP_MS + offsets[i]) % 1;
        dots.push({
          type: 'Feature' as const,
          geometry: { type: 'Point' as const, coordinates: along(lines[i], ph) },
          properties: { o: Math.sqrt(Math.sin(Math.PI * ph)), c: props[i].c },
        });
      }
    }
    dotSrc()?.setData({ type: 'FeatureCollection', features: dots });
    const k = (el % PULSE_MS) / PULSE_MS;
    if (map.getLayer('focus-pulse')) {
      map.setPaintProperty('focus-pulse', 'circle-radius', 9 + 26 * easeOut(k));
      map.setPaintProperty('focus-pulse', 'circle-stroke-opacity', 0.75 * (1 - k));
    }
  };

  const stop = () => {
    cancelAnimationFrame(raf);
    raf = 0;
    dotSrc()?.setData(empty);
  };

  return {
    set(arcs, intro) {
      lines = arcs ? arcs.features.map((f) => f.geometry.coordinates) : [];
      props = arcs ? arcs.features.map((f) => f.properties) : [];
      // A fixed spread of start points per arc (golden-ratio steps), stable across redraws.
      offsets = lines.map((_, i) => (i * 0.618034) % 1);
      if (!arcs) {
        stop();
        arcSrc()?.setData(empty);
        return;
      }
      if (opts.reduced) {
        arcSrc()?.setData(arcs);
        if (map.getLayer('focus-pulse')) {
          map.setPaintProperty('focus-pulse', 'circle-radius', 15);
          map.setPaintProperty('focus-pulse', 'circle-stroke-opacity', 0.55);
        }
        return;
      }
      if (intro) {
        introDone = false;
        t0 = performance.now();
        arcSrc()?.setData(arcsAt(0));
      } else {
        introDone = true;
        arcSrc()?.setData(arcs);
      }
      if (!raf) raf = requestAnimationFrame(frame);
    },
    stop,
  };
}
