import type { Map as MlMap } from 'maplibre-gl';
import './graphics.css';

/** The space behind the globe: a faint, static star field drawn once on a canvas (a seeded random, so every visit
 *  sees the same sky), shown through the map's transparent canvas. It drifts a little as the globe turns, and fades
 *  out as the map zooms in and fills the screen. */

let cached: string | null = null;

function starTile(): string {
  if (cached) return cached;
  const size = 768;
  const cv = document.createElement('canvas');
  cv.width = cv.height = size;
  const ctx = cv.getContext('2d');
  if (!ctx) return '';
  let seed = 7;
  const rnd = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  const tints = ['255,255,255', '200,220,255', '255,236,210', '210,230,255'];
  for (let i = 0; i < 420; i++) {
    const x = rnd() * size;
    const y = rnd() * size;
    const m = rnd();
    // Mostly faint specks, a few brighter stars with a soft glow.
    const r = m > 0.985 ? 1.5 : m > 0.93 ? 1.05 : 0.6;
    const a = m > 0.985 ? 0.9 : m > 0.93 ? 0.6 : 0.22 + rnd() * 0.3;
    const tint = tints[Math.floor(rnd() * tints.length)];
    if (r > 1.2) {
      const g = ctx.createRadialGradient(x, y, 0, x, y, r * 4);
      g.addColorStop(0, `rgba(${tint},${a * 0.45})`);
      g.addColorStop(1, `rgba(${tint},0)`);
      ctx.fillStyle = g;
      ctx.fillRect(x - r * 4, y - r * 4, r * 8, r * 8);
    }
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${tint},${a})`;
    ctx.fill();
  }
  try {
    cached = `url(${cv.toDataURL('image/png')})`;
  } catch {
    cached = '';
  }
  return cached;
}

/** Puts the star field behind the map and keeps its drift and fade in step with the camera. */
export function attachSpace(map: MlMap, node: HTMLElement, reduced: boolean): void {
  const tile = starTile();
  if (!tile) return;
  node.classList.add('space');
  node.style.setProperty('--stars', tile);
  let raf = 0;
  const apply = () => {
    raf = 0;
    const z = map.getZoom();
    // Fully visible on the globe, gone by the time the map fills the screen.
    node.style.setProperty('--stars-o', String(Math.max(0, Math.min(1, (4.6 - z) / 1.6))));
    if (reduced) return;
    const c = map.getCenter();
    node.style.setProperty('--stars-x', `${(-c.lng * 1.6).toFixed(1)}px`);
    node.style.setProperty('--stars-y', `${(c.lat * 1.6).toFixed(1)}px`);
  };
  apply();
  map.on('move', () => {
    if (!raf) raf = requestAnimationFrame(apply);
  });
}
