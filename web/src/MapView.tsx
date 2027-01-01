import { useEffect, useRef, useState, type MutableRefObject } from 'react';
import {
  LngLatBounds,
  Map as MlMap,
  Marker,
  GeolocateControl,
  NavigationControl,
  Popup,
  type ExpressionSpecification,
  type GeoJSONSource,
  type MapGeoJSONFeature,
  type MapMouseEvent,
} from 'maplibre-gl';
import { STYLE } from './maplibre';
import { homeCamera } from './camera';
import { CAT, CATEGORIES, firmWeight, hqOf, logoSrc, type Firm, type LogoIndex, type Office } from './data';
import { esc, initials, labelName } from './format';
import { createArcFx, type ArcFx } from './map/arcFx';
import { cellSize, COLUMNS, createDensity, type DensityFx } from './map/density';
import type { Density } from './map/densityMode';
import { attachSpace } from './map/space';
import DensityControl from './map/DensityControl';
import { applyMapTheme, mapTheme, tuneBaseLabels, watchMapTheme } from './map/basemap';

export interface View {
  zoom: number;
  lat: number;
  lng: number;
  /** Zoomed out to the globe: the whole dataset counts as "in view". */
  global: boolean;
  /** Whether a point is in the visible part of the map (inside the panel padding, on the near side of the globe). */
  contains: (lng: number, lat: number) => boolean;
}

export interface Camera {
  lng: number;
  lat: number;
  zoom: number;
}

export interface MapApi {
  flyTo(lng: number, lat: number, zoom: number): void;
  /** Frame every office of a firm (or turn the globe to face them all when they span the world). */
  showFirm(f: Firm): void;
  /** Frame a set of points, e.g. a country's offices. */
  fitPoints(points: [number, number][], maxZoom?: number): void;
  reset(): void;
}

export interface Padding {
  top: number;
  right: number;
  bottom: number;
  left: number;
}

interface Props {
  firms: Firm[];
  logos: LogoIndex;
  selected: Firm | null;
  /** Firm hovered in the list: its offices get a ring. */
  hoverId: string | null;
  /** Office hovered in the firm details. */
  hoverOffice: Office | null;
  padding: Padding;
  start: Camera;
  apiRef: MutableRefObject<MapApi | null>;
  onSelect: (id: string) => void;
  /** Several firms share the clicked spot (same building, or city-level locations). */
  onPickMany: (ids: string[], place: string) => void;
  onView: (v: View) => void;
  /** A single firm under the pointer on the map (or null), so the list can highlight its row. */
  onHoverFirm: (id: string | null) => void;
  /** The first time someone drags, zooms or clicks the map. */
  onInteract: () => void;
  /** Another page covers the map: don't spin the globe. */
  paused?: boolean;
  /** Pins and bubbles (default), a heat map, or 3D columns. */
  density?: Density;
  onDensity?: (d: Density) => void;
}

export const GLOBAL_ZOOM = 2.6;
const CLUSTER_MAX_ZOOM = 9;
const CHIP_ZOOM = 10.5;
const MAX_MARKERS = 90;
const empty = { type: 'FeatureCollection' as const, features: [] };
// Cluster rings are split by colour: six categories in a single view, one colour per sector in the combined view.
const RING = [...new Set(CATEGORIES.map((c) => c.color))];
const CAT_INDEX = Object.fromEntries(CATEGORIES.map((c) => [c.key, RING.indexOf(c.color)]));
const FONT_BOLD = ['Noto Sans Bold'];

function officeFeatures(firms: Firm[]) {
  const features = [];
  for (const f of firms) {
    const c = CAT[f.category].color;
    const w = firmWeight(f);
    for (const o of f.offices) {
      features.push({
        type: 'Feature' as const,
        geometry: { type: 'Point' as const, coordinates: [o.lng, o.lat] },
        properties: { f: f.id, n: f.name, c, k: CAT_INDEX[f.category], w, city: o.city, st: o.site ?? '', cp: o.precision === 'city' ? 1 : 0 },
      });
    }
  }
  return { type: 'FeatureCollection' as const, features };
}

/** Points along the great circle from a to b, longitudes unwrapped so the line never jumps across the antimeridian. */
function greatCircle(a: [number, number], b: [number, number]): [number, number][] {
  const r = Math.PI / 180;
  const v = ([lng, lat]: [number, number]) => [Math.cos(lat * r) * Math.cos(lng * r), Math.cos(lat * r) * Math.sin(lng * r), Math.sin(lat * r)];
  const va = v(a);
  const vb = v(b);
  const d = Math.acos(Math.min(1, Math.max(-1, va[0] * vb[0] + va[1] * vb[1] + va[2] * vb[2])));
  if (d < 1e-6) return [a, b];
  const n = Math.max(8, Math.ceil(d / r / 2));
  const out: [number, number][] = [];
  let prev = a[0];
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const s = Math.sin((1 - t) * d) / Math.sin(d);
    const u = Math.sin(t * d) / Math.sin(d);
    const x = va[0] * s + vb[0] * u;
    const y = va[1] * s + vb[1] * u;
    const z = va[2] * s + vb[2] * u;
    let lng = Math.atan2(y, x) / r;
    while (lng - prev > 180) lng -= 360;
    while (lng - prev < -180) lng += 360;
    prev = lng;
    // Web-mercator tiles stop at ±85°; a route over the pole is drawn just short of it.
    out.push([lng, Math.max(-84, Math.min(84, Math.asin(z) / r))]);
  }
  return out;
}

/** How much bigger MapLibre draws the globe when centred at this latitude, in zoom levels (it matches mercator). */
const latBoost = (lat: number) => Math.log2(1 / Math.cos((Math.min(Math.abs(lat), 75) * Math.PI) / 180));

/** The point on the globe facing a set of offices (mean of unit vectors); null when they're too spread out to face
 *  at once (mean vector shorter than minLen). */
function sphericalCentre(pts: Office[], minLen = 0.35): [number, number] | null {
  const r = Math.PI / 180;
  let x = 0;
  let y = 0;
  let z = 0;
  for (const o of pts) {
    x += Math.cos(o.lat * r) * Math.cos(o.lng * r);
    y += Math.cos(o.lat * r) * Math.sin(o.lng * r);
    z += Math.sin(o.lat * r);
  }
  const len = Math.hypot(x, y, z);
  if (len / pts.length < minLen) return null;
  return [Math.atan2(y, x) / r, Math.max(-60, Math.min(70, Math.asin(z / len) / r))];
}

/** A gently bowed line from a to b that never crosses the antimeridian, for arcs on the flat world map. */
function bowedLine(a: [number, number], b: [number, number]): [number, number][] {
  const [dx, dy] = [b[0] - a[0], b[1] - a[1]];
  const len = Math.hypot(dx, dy);
  if (len < 1e-6) return [a, b];
  // Bow toward the pole so arcs fan out above the cities rather than across them.
  let [nx, ny] = [-dy / len, dx / len];
  if (ny < 0) [nx, ny] = [-nx, -ny];
  const c = [(a[0] + b[0]) / 2 + nx * len * 0.16, (a[1] + b[1]) / 2 + ny * len * 0.16];
  const out: [number, number][] = [];
  for (let i = 0; i <= 24; i++) {
    const t = i / 24;
    const u = 1 - t;
    const lat = u * u * a[1] + 2 * u * t * c[1] + t * t * b[1];
    out.push([u * u * a[0] + 2 * u * t * c[0] + t * t * b[0], Math.max(-84, Math.min(84, lat))]);
  }
  return out;
}

function officePoints(f: Firm, offices = f.offices) {
  const c = CAT[f.category].color;
  return {
    type: 'FeatureCollection' as const,
    features: offices.map((o) => ({
      type: 'Feature' as const,
      geometry: { type: 'Point' as const, coordinates: [o.lng, o.lat] },
      properties: { f: f.id, n: f.name, c, city: o.site ? `${o.city} · ${o.site}` : o.city, s: o.site ? 1 : 0, hq: o.is_hq ? 1 : 0, cp: o.precision === 'city' ? 1 : 0 },
    })),
  };
}

function arcFeatures(f: Firm, flat: boolean) {
  const c = CAT[f.category].color;
  const hq = hqOf(f);
  const line = flat ? bowedLine : greatCircle;
  return {
    type: 'FeatureCollection' as const,
    features: f.offices
      .filter((o) => o !== hq)
      .map((o) => ({
        type: 'Feature' as const,
        geometry: { type: 'LineString' as const, coordinates: line([hq.lng, hq.lat], [o.lng, o.lat]) },
        properties: { c },
      })),
  };
}

/** One small canvas for every donut, kept on the CPU (willReadFrequently): reading pixels back from a GPU canvas
 *  stalls the page, and a zoom can ask for dozens of new donuts at once (profiled at over 6 s of getImageData
 *  during one world-to-city flight). */
let donutCtx: CanvasRenderingContext2D | null = null;

/** Cluster icon: a ring split by colour share (fixed order), dark centre for the count. */
function donutImage(id: string) {
  const shares = id.slice(6).split(',').map(Number);
  const total = shares.reduce((a, b) => a + b, 0) || 1;
  const size = 64;
  if (!donutCtx) {
    const cv = document.createElement('canvas');
    cv.width = cv.height = size;
    donutCtx = cv.getContext('2d', { willReadFrequently: true })!;
  }
  const ctx = donutCtx;
  ctx.clearRect(0, 0, size, size);
  const c = size / 2;
  ctx.beginPath();
  ctx.arc(c, c, 31, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(8,12,19,0.55)';
  ctx.fill();
  let a = -Math.PI / 2;
  shares.forEach((s, i) => {
    if (!s) return;
    const b = a + (s / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.arc(c, c, 26, a, b);
    ctx.strokeStyle = RING[i];
    ctx.lineWidth = 8;
    ctx.stroke();
    a = b;
  });
  ctx.beginPath();
  ctx.arc(c, c, 21.5, 0, Math.PI * 2);
  ctx.fillStyle = '#0d1117';
  ctx.fill();
  return ctx.getImageData(0, 0, size, size);
}

/** Firm names fade in over half a zoom level as the map reaches region zoom, rather than popping in. */
const labelFade = (k: number): ExpressionSpecification => ['interpolate', ['linear'], ['zoom'], 5, 0, 5.6, k];
const share = (i: number): ExpressionSpecification => ['to-string', ['round', ['*', 12, ['/', ['get', `k${i}`], ['get', 'point_count']]]]];
const DONUT_ID = ['concat', 'donut:', ...RING.flatMap((_, i) => (i ? [',', share(i)] : [share(i)]))] as unknown as ExpressionSpecification;

interface Placed {
  marker: Marker;
  el: HTMLElement;
  sig: string;
}

function logoEl(firm: Firm, logos: LogoIndex): HTMLElement {
  const logo = document.createElement('span');
  const rec = logos[firm.id];
  const mono = () => {
    logo.className = 'logo logo-mono';
    logo.textContent = initials(firm.name);
  };
  if (rec && rec.px >= 32) {
    logo.className = 'logo';
    const img = document.createElement('img');
    img.src = logoSrc(rec.file);
    img.alt = '';
    img.onerror = mono;
    logo.append(img);
  } else mono();
  return logo;
}

/** A street-level marker: full chip (logo + short name), or logo-only bubble that shows the name on hover.
 *  `extra` > 0 adds a "+N" badge for other firms in the same building. */
function markerElement(firm: Firm, logos: LogoIndex, tier: 'full' | 'logo', side: 'l' | 'r', extra: number, site?: string | null): HTMLElement {
  const el = document.createElement('button');
  el.type = 'button';
  el.tabIndex = -1;
  el.className = `pin pin-${tier} pin-${side}`;
  el.style.setProperty('--c', CAT[firm.category].color);
  const name = document.createElement('span');
  name.className = 'pin-name';
  name.textContent = labelName(firm);
  el.append(logoEl(firm, logos), name);
  // One of the firm's several sites in this city ("Kendall Square"): a small second line on the full chip.
  if (site && tier === 'full') {
    const s = document.createElement('span');
    s.className = 'pin-site';
    s.textContent = site;
    name.append(s);
  }
  if (extra > 0) {
    const b = document.createElement('span');
    b.className = 'pin-more';
    b.textContent = `+${extra}`;
    el.append(b);
  }
  const at = site ? ` · ${site}` : '';
  el.title = extra > 0 ? `${firm.name}${at} and ${extra} more in this building` : `${firm.name}${at}: ${CAT[firm.category].label}`;
  return el;
}

/** The site name of this office when it is one of the firm's several labelled sites in the city, else null. */
function sameFirmSite(firm: Firm, o: Office): string | null {
  const near = (x: Office) => Math.abs(x.lat - o.lat) < 6e-5 && Math.abs(x.lng - o.lng) < 6e-5;
  const mine = firm.offices.find((x) => x.site && near(x));
  return mine?.site ?? null;
}

const pointOf = (f: MapGeoJSONFeature) => (f.geometry as unknown as { coordinates: [number, number] }).coordinates;

function tipHtml(feats: MapGeoJSONFeature[]): string {
  const byFirm = new Map<string, { n: string; c: string }>();
  for (const f of feats) byFirm.set(f.properties.f, { n: f.properties.n, c: f.properties.c });
  const list = [...byFirm.values()];
  // "Cambridge · Kendall Square" when the spot is one of a firm's several labelled sites in the city.
  const sites = new Set(feats.map((f) => f.properties.st).filter(Boolean));
  const city0 = String(feats[0].properties.city);
  // The selected firm's dots (focus layer) already carry "City · Site".
  const city = sites.size === 1 && !city0.includes(' · ') ? `${city0} · ${[...sites][0]}` : city0;
  const shown = list.slice(0, 6);
  const more = list.length - shown.length;
  const cityLevel = feats.every((f) => f.properties.cp === 1);
  return `<div class="tip-title">${list.length === 1 ? esc(list[0].n) : `${list.length} firms`} <span>${esc(city)}</span></div>
    ${list.length > 1 ? `<ul class="tip-list">${shown.map((x) => `<li><i style="background:${x.c}"></i>${esc(x.n)}</li>`).join('')}${more > 0 ? `<li class="muted">+${more} more</li>` : ''}</ul>` : ''}
    ${cityLevel ? '<div class="tip-hint">Only the city is known, not the street address.</div>' : ''}
    <div class="tip-hint">Click for details</div>`;
}

/** A 3D column's tooltip: its office count, biggest firms and main dataset. */
function columnTip(p: Record<string, unknown>): string {
  const top = String(p.t ?? '').split('\u0001').filter(Boolean);
  const more = Number(p.nf) - top.length;
  return `<div class="tip-title">${Number(p.n).toLocaleString()} offices <span>${Number(p.nf).toLocaleString()} ${Number(p.nf) === 1 ? 'firm' : 'firms'}</span></div>
    <ul class="tip-list">${top.map((n) => `<li>${esc(n)}</li>`).join('')}${more > 0 ? `<li class="muted">+${more} more</li>` : ''}</ul>
    <div class="tip-hint">Mostly ${esc(String(p.d))} · click to zoom in</div>`;
}

export default function MapView(props: Props) {
  const { firms, logos, selected, hoverId, hoverOffice, padding, start, apiRef } = props;
  const el = useRef<HTMLDivElement>(null);
  const mapRef = useRef<MlMap | null>(null);
  const readyRef = useRef(false);
  const spinRef = useRef(!matchMedia('(prefers-reduced-motion: reduce)').matches);
  const cb = useRef(props);
  cb.current = props;
  const placed = useRef(new Map<string, Placed>());
  const layoutMarkers = useRef<() => void>(() => {});
  const clusterTips = useRef(new Map<number, string>());
  // True while a firm with offices all over the world is shown on the flat map instead of the globe.
  const flatRef = useRef(false);
  const setFlatRef = useRef<(flat: boolean) => void>(() => {});
  const spinFn = useRef<() => void>(() => {});
  // The selected firm's animated arcs and HQ pulse, and the Pins / Heat / 3D columns switch.
  const arcFx = useRef<ArcFx | null>(null);
  const densFx = useRef<DensityFx | null>(null);
  const [ownDensity, setOwnDensity] = useState<Density>('pins');
  const density = props.density ?? ownDensity;
  const densityRef = useRef(density);
  densityRef.current = density;
  const [cell, setCell] = useState(() => cellSize(start.zoom));

  useEffect(() => {
    const node = el.current!;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const map = new MlMap({
      container: node,
      style: STYLE,
      center: [start.lng, start.lat],
      zoom: start.zoom,
      minZoom: 0,
      maxZoom: 17.5,
      maxPitch: 0,
      dragRotate: false,
      attributionControl: { compact: true },
    });
    map.touchZoomRotate.disableRotation();
    map.keyboard.disableRotation();
    map.addControl(new NavigationControl({ showCompass: false }), 'bottom-right');
    // "Firms near me": one location fix, then frame the area (the browser asks for permission first).
    const geo = new GeolocateControl({ positionOptions: { enableHighAccuracy: false }, trackUserLocation: false, fitBoundsOptions: { maxZoom: 11 } });
    geo.on('geolocate', () => {
      spinRef.current = false;
    });
    map.addControl(geo, 'bottom-right');
    // MapLibre opens the compact attribution on load, where it covers pins (and, on phones, sits under the view tabs):
    // fold it to its (i) button as soon as it has opened (the spinning globe never goes idle). It opens again on a click.
    const foldAttrib = () => {
      const a = node.querySelector('.maplibregl-ctrl-attrib');
      if (!a?.classList.contains('maplibregl-compact-show')) return;
      a.classList.remove('maplibregl-compact-show');
      a.removeAttribute('open');
      map.off('styledata', foldAttrib);
      map.off('sourcedata', foldAttrib);
    };
    map.on('styledata', foldAttrib);
    map.on('sourcedata', foldAttrib);
    mapRef.current = map;
    attachSpace(map, node, reduced);
    // ?debug exposes the map for inspection from the console.
    if (location.search.includes('debug')) (window as unknown as { __map: MlMap }).__map = map;
    const popup = new Popup({ closeButton: false, closeOnClick: false, offset: 14, className: 'tip-popup', maxWidth: '280px' });

    let interacted = false;
    const onUser = () => {
      spinRef.current = false;
      if (!interacted) {
        interacted = true;
        cb.current.onInteract();
      }
    };
    for (const ev of ['mousedown', 'touchstart', 'wheel', 'dragstart'] as const) map.on(ev, onUser);
    const spin = () => {
      if (!spinRef.current || cb.current.paused || flatRef.current || map.getZoom() > 3 || map.isMoving()) return;
      const c = map.getCenter();
      c.lng += 4;
      map.easeTo({ center: c, duration: 2400, easing: (t) => t });
    };
    spinFn.current = spin;

    const emitView = () => {
      const c = map.getCenter();
      const zoom = map.getZoom();
      const r = Math.PI / 180;
      const sinC = Math.sin(c.lat * r);
      const cosC = Math.cos(c.lat * r);
      const W = node.clientWidth;
      const H = node.clientHeight;
      const p = cb.current.padding;
      const flat = flatRef.current;
      cb.current.onView({
        zoom,
        lat: c.lat,
        lng: c.lng,
        global: zoom < GLOBAL_ZOOM,
        contains: (lng, lat) => {
          // Behind the globe's limb (more than ~80° from the centre) or outside the uncovered part of the screen.
          if (!flat && sinC * Math.sin(lat * r) + cosC * Math.cos(lat * r) * Math.cos(lng * r - c.lng * r) < 0.17) return false;
          const pt = map.project([lng, lat]);
          return pt.x >= p.left && pt.x <= W - p.right && pt.y >= p.top && pt.y <= H - p.bottom;
        },
      });
    };

    // Street-level markers. Offices in the same building share one marker; the most prominent firms get a full chip,
    // then a logo bubble where a chip won't fit, and the rest stay as dots. Bigger firms win when space runs out.
    layoutMarkers.current = () => {
      const live = placed.current;
      const { firms: fs, logos: lg, selected: sel, padding: pad } = cb.current;
      const keep = new Set<string>();
      if (readyRef.current && map.getZoom() >= CHIP_ZOOM) {
        const b = map.getBounds();
        const { clientWidth: W, clientHeight: H } = node;
        const groups = new Map<string, { o: Office; members: { firm: Firm; w: number }[] }>();
        for (const f of fs) {
          const w = firmWeight(f) + (sel?.id === f.id ? 1e6 : 0);
          for (const o of f.offices) {
            if (o.precision !== 'address' || !b.contains([o.lng, o.lat])) continue;
            const key = `${o.lat.toFixed(4)},${o.lng.toFixed(4)}`;
            let g = groups.get(key);
            if (!g) groups.set(key, (g = { o, members: [] }));
            g.members.push({ firm: f, w });
          }
        }
        const list = [...groups.entries()].map(([key, g]) => {
          g.members.sort((a, c) => c.w - a.w);
          return { key, ...g, w: g.members[0].w };
        });
        list.sort((a, c) => c.w - a.w);
        const boxes: { x: number; y: number; w: number; h: number }[] = [];
        const hits = (x: number, y: number, w: number, h: number) =>
          x < pad.left + 4 || x + w > W - pad.right - 4 || y < pad.top + 4 || y + h > H - pad.bottom - 4 ||
          boxes.some((r) => x < r.x + r.w + 3 && x + w + 3 > r.x && y < r.y + r.h + 3 && y + h + 3 > r.y);
        for (const g of list) {
          if (keep.size >= MAX_MARKERS) break;
          const top = g.members[0].firm;
          const extra = g.members.length - 1;
          const p = map.project([g.o.lng, g.o.lat]);
          // The selected firm's sites are labelled under their dots (focus-sites); other firms' on the chip.
          const site = top.id === sel?.id ? null : sameFirmSite(top, g.o);
          const fullW = 38 + Math.min(130, Math.max(labelName(top).length * 6.8, site ? site.length * 5.6 : 0)) + (extra ? 26 : 0);
          const tries: ['full' | 'logo', 'l' | 'r', number, number][] = [
            ['full', 'r', fullW, site ? 36 : 30],
            ['full', 'l', fullW, site ? 36 : 30],
            ['logo', 'r', 30 + (extra ? 24 : 0), 30],
            ['logo', 'l', 30 + (extra ? 24 : 0), 30],
          ];
          const fit = tries.find(([, side, w, h]) => !hits(side === 'r' ? p.x + 7 : p.x - 7 - w, p.y - h / 2, w, h));
          if (!fit) continue;
          const [tier, side, w, h] = fit;
          boxes.push({ x: side === 'r' ? p.x + 7 : p.x - 7 - w, y: p.y - h / 2, w, h });
          keep.add(g.key);
          const on = g.members.some((m) => m.firm.id === sel?.id);
          const sig = `${top.id}|${tier}|${side}|${extra}|${site ?? ''}`;
          const cur = live.get(g.key);
          if (cur && cur.sig === sig) {
            cur.el.classList.toggle('on', on);
            continue;
          }
          cur?.marker.remove();
          const elx = markerElement(top, lg, tier, side, extra, site);
          elx.classList.toggle('on', on);
          const ids = g.members.map((m) => m.firm.id);
          elx.dataset.ids = ids.join(' ');
          elx.addEventListener('click', (e) => {
            e.stopPropagation();
            if (ids.length === 1) cb.current.onSelect(ids[0]);
            else cb.current.onPickMany(ids, g.o.city);
          });
          elx.addEventListener('mouseenter', () => cb.current.onHoverFirm(ids.length === 1 ? ids[0] : null));
          elx.addEventListener('mouseleave', () => cb.current.onHoverFirm(null));
          const marker = new Marker({ element: elx, anchor: side === 'r' ? 'left' : 'right', offset: [side === 'r' ? 7 : -7, 0] })
            .setLngLat([g.o.lng, g.o.lat])
            .addTo(map);
          live.set(g.key, { marker, el: elx, sig });
        }
      }
      for (const [k, v] of live) {
        if (!keep.has(k)) {
          v.marker.remove();
          live.delete(k);
        }
      }
      node.classList.remove('zooming');
      markHot(node, live, cb.current.hoverId);
    };

    // Cluster donuts are drawn on demand, one image per category mix. Icons the base style asks for but its sprite
    // lacks (circle-11, wood-pattern) get a blank pixel, which keeps the console quiet.
    map.setMissingStyleImageResolver((id) => {
      if (map.hasImage(id)) return;
      if (id.startsWith('donut:')) map.addImage(id, donutImage(id), { pixelRatio: 2 });
      else map.addImage(id, { width: 1, height: 1, data: new Uint8Array(4) });
    });

    map.on('style.load', () => {
      // A firm opened from a link before the style loaded may already have asked for the flat map.
      map.setProjection({ type: flatRef.current ? 'mercator' : 'globe' });
      // English names and readable city labels; the colours (dark or light theme) are applied once our layers exist.
      tuneBaseLabels(map);
      const clusterProperties = Object.fromEntries(
        RING.map((_, i) => [`k${i}`, ['+', ['case', ['==', ['get', 'k'], i], 1, 0]]]),
      );
      map.addSource('offices', {
        type: 'geojson',
        data: officeFeatures(cb.current.firms),
        cluster: true,
        clusterRadius: 46,
        clusterMaxZoom: CLUSTER_MAX_ZOOM,
        clusterProperties,
      });
      map.addSource('arcs', { type: 'geojson', data: empty });
      map.addSource('focus', { type: 'geojson', data: empty });
      map.addSource('hover', { type: 'geojson', data: empty });

      // Clusters: a donut of category shares, sized by office count.
      map.addLayer({
        id: 'clusters',
        type: 'symbol',
        source: 'offices',
        filter: ['has', 'point_count'],
        layout: {
          'icon-image': DONUT_ID,
          'icon-size': ['interpolate', ['linear'], ['get', 'point_count'], 2, 0.7, 10, 0.82, 50, 1, 200, 1.22, 800, 1.5],
          // Always drawn, but they claim their space so the base map's place names move out from under them.
          'icon-allow-overlap': true,
          'icon-ignore-placement': false,
          'text-field': ['get', 'point_count_abbreviated'],
          'text-font': FONT_BOLD,
          'text-size': ['interpolate', ['linear'], ['get', 'point_count'], 2, 10.5, 200, 12.5, 800, 14],
          'text-allow-overlap': true,
          'text-ignore-placement': false,
        },
        paint: { 'text-color': '#eef2f7' },
      });
      map.addLayer({
        id: 'points',
        type: 'circle',
        source: 'offices',
        filter: ['!', ['has', 'point_count']],
        paint: {
          'circle-color': ['case', ['==', ['get', 'cp'], 1], '#0d1117', ['get', 'c']],
          'circle-stroke-color': ['case', ['==', ['get', 'cp'], 1], ['get', 'c'], '#0d1117'],
          'circle-stroke-width': ['case', ['==', ['get', 'cp'], 1], 2, 1.2],
          'circle-radius': ['interpolate', ['linear'], ['zoom'], 2, 4, 10, 5, 15, 6.5],
        },
      });
      // Firm names for single offices between region and street zoom (the markers take over from CHIP_ZOOM).
      map.addLayer({
        id: 'point-labels',
        type: 'symbol',
        source: 'offices',
        filter: ['!', ['has', 'point_count']],
        minzoom: 5,
        maxzoom: CHIP_ZOOM,
        layout: {
          'text-field': ['get', 'n'],
          'text-font': FONT_BOLD,
          'text-size': ['interpolate', ['linear'], ['zoom'], 5, 10.5, 8, 11.5, 10, 12],
          // Right of the dot first, then left, above or below: more names fit in a busy city before one gives way.
          'text-variable-anchor': ['left', 'right', 'top', 'bottom'],
          'text-radial-offset': 0.75,
          'text-justify': 'auto',
          'text-max-width': 12,
          'text-padding': 3,
          'symbol-sort-key': ['-', 0, ['get', 'w']],
        },
        paint: { 'text-color': '#ffffff', 'text-halo-color': '#0a0f17', 'text-halo-width': 1.5, 'text-opacity': labelFade(1) },
      });
      // A soft glow under each arc, then the arc itself.
      map.addLayer({
        id: 'arcs-glow',
        type: 'line',
        source: 'arcs',
        layout: { 'line-cap': 'round', 'line-join': 'round' },
        paint: {
          'line-color': ['get', 'c'],
          'line-width': ['interpolate', ['linear'], ['zoom'], 1, 6, 8, 9],
          'line-blur': ['interpolate', ['linear'], ['zoom'], 1, 4, 8, 6],
          'line-opacity': ['interpolate', ['linear'], ['zoom'], 3, 0.22, 6, 0.12, 9, 0],
        },
      });
      map.addLayer({
        id: 'arcs',
        type: 'line',
        source: 'arcs',
        layout: { 'line-cap': 'round', 'line-join': 'round' },
        paint: {
          'line-color': ['get', 'c'],
          'line-width': ['interpolate', ['linear'], ['zoom'], 1, 1.5, 8, 2.2],
          // Long routes are context on the globe and clutter at street level.
          'line-opacity': ['interpolate', ['linear'], ['zoom'], 3, 0.85, 6, 0.5, 9, 0.1],
        },
      });
      // Lights travelling out along the arcs (see map/arcFx.ts): a coloured glow round a white core.
      map.addSource('arc-dots', { type: 'geojson', data: empty });
      const dotFade = (k: number): ExpressionSpecification => ['interpolate', ['linear'], ['zoom'], 3, ['*', k, ['get', 'o']], 7, ['*', k * 0.6, ['get', 'o']], 9, 0];
      map.addLayer({
        id: 'arc-dots-glow',
        type: 'circle',
        source: 'arc-dots',
        paint: { 'circle-color': ['get', 'c'], 'circle-radius': 10, 'circle-blur': 1, 'circle-opacity': dotFade(1) },
      });
      map.addLayer({
        id: 'arc-dots',
        type: 'circle',
        source: 'arc-dots',
        paint: { 'circle-color': '#ffffff', 'circle-radius': 2.8, 'circle-blur': 0.3, 'circle-opacity': dotFade(1) },
      });
      // The HQ's pulse: a ring that grows and fades (map/arcFx.ts animates it).
      map.addLayer({
        id: 'focus-pulse',
        type: 'circle',
        source: 'focus',
        filter: ['==', ['get', 'hq'], 1],
        paint: {
          'circle-color': 'rgba(0,0,0,0)',
          'circle-stroke-color': ['get', 'c'],
          'circle-stroke-width': 2.5,
          'circle-radius': 12,
          'circle-stroke-opacity': 0,
          'circle-pitch-alignment': 'map',
        },
      });
      map.addLayer({
        id: 'focus-halo',
        type: 'circle',
        source: 'focus',
        paint: { 'circle-color': ['get', 'c'], 'circle-opacity': 0.3, 'circle-blur': 0.5, 'circle-radius': ['case', ['==', ['get', 'hq'], 1], 18, 13] },
      });
      map.addLayer({
        id: 'focus',
        type: 'circle',
        source: 'focus',
        paint: {
          'circle-color': ['get', 'c'],
          'circle-stroke-color': '#ffffff',
          'circle-stroke-width': 2,
          'circle-radius': ['case', ['==', ['get', 'hq'], 1], 7.5, 5.5],
        },
      });
      // City names on the selected firm's offices, so its footprint reads at globe zoom.
      map.addLayer({
        id: 'focus-labels',
        type: 'symbol',
        source: 'focus',
        maxzoom: CHIP_ZOOM,
        layout: { 'text-field': ['get', 'city'], 'text-font': FONT_BOLD, 'text-size': 12, 'text-anchor': 'top', 'text-offset': [0, 1] },
        paint: { 'text-color': '#ffffff', 'text-halo-color': '#0a0f17', 'text-halo-width': 1.6 },
      });
      // At street zoom, where the chips take over from the city names: label each of the firm's several sites in a
      // city ("Cambridge · Kendall Square") under its dot, so two GSK chips a mile apart read as two sites.
      map.addLayer({
        id: 'focus-sites',
        type: 'symbol',
        source: 'focus',
        minzoom: CHIP_ZOOM,
        filter: ['==', ['get', 's'], 1],
        layout: {
          'text-field': ['get', 'city'],
          'text-font': FONT_BOLD,
          'text-size': 11.5,
          'text-anchor': 'top',
          // Clear of the chip beside the dot (30 px tall, centred on it).
          'text-offset': [0, 1.5],
          'text-max-width': 14,
        },
        paint: { 'text-color': '#ffffff', 'text-halo-color': '#0a0f17', 'text-halo-width': 1.6 },
      });
      map.addLayer({
        id: 'hover',
        type: 'circle',
        source: 'hover',
        paint: { 'circle-color': 'rgba(0,0,0,0)', 'circle-stroke-color': '#ffffff', 'circle-stroke-width': 2.5, 'circle-radius': 11 },
      });
      arcFx.current = createArcFx(map, { reduced, paused: () => !!cb.current.paused });
      densFx.current = createDensity(map, [
        ['clusters', 0, 24],
        ['points', 0, 24],
        ['point-labels', 5, CHIP_ZOOM],
      ]);
      densFx.current.setFirms(cb.current.firms);
      densFx.current.setMode(densityRef.current, false);
      applyMapTheme(map, mapTheme());
      readyRef.current = true;
      applySelection(map, cb.current.selected, flatRef.current, arcFx.current, densFx.current);
      emitView();
      layoutMarkers.current();
      spin();
    });

    const hitLayers = ['focus', 'points'];
    let hoverCluster: number | null = null;
    let lastHoverFirm: string | null = null;
    const setHoverFirm = (id: string | null) => {
      if (id !== lastHoverFirm) cb.current.onHoverFirm((lastHoverFirm = id));
    };
    // Hit-testing runs at most once per frame: a fast mouse fires several mousemoves per frame, and each query walks
    // the rendered tiles.
    let moveEv: MapMouseEvent | null = null;
    let moveRaf = 0;
    map.on('mousemove', (e) => {
      moveEv = e;
      if (!moveRaf) moveRaf = requestAnimationFrame(() => {
        moveRaf = 0;
        if (moveEv) onMove(moveEv);
      });
    });
    const onMove = (e: MapMouseEvent) => {
      if (!readyRef.current) return;
      const pad = 5;
      const box: [[number, number], [number, number]] = [[e.point.x - pad, e.point.y - pad], [e.point.x + pad, e.point.y + pad]];
      const pts = map.queryRenderedFeatures(box, { layers: hitLayers });
      const cl = pts.length ? [] : map.queryRenderedFeatures(e.point, { layers: ['clusters'] });
      const col = pts.length || cl.length || densityRef.current !== 'columns' ? [] : map.queryRenderedFeatures(e.point, { layers: [COLUMNS] });
      map.getCanvas().style.cursor = pts.length || cl.length || col.length ? 'pointer' : '';
      if (pts.length) {
        const ids = new Set(pts.map((f) => f.properties.f as string));
        setHoverFirm(ids.size === 1 ? [...ids][0] : null);
        popup.setLngLat(pointOf(pts[0])).setHTML(tipHtml(pts)).addTo(map);
      } else if (cl.length) {
        setHoverFirm(null);
        const id = cl[0].properties.cluster_id as number;
        const n = cl[0].properties.point_count as number;
        const at = pointOf(cl[0]);
        const show = (topList: string) =>
          popup
            .setLngLat(at)
            .setHTML(`<div class="tip-title">${n.toLocaleString()} offices</div>${topList}<div class="tip-hint">Click to zoom in</div>`)
            .addTo(map);
        const cached = clusterTips.current.get(id);
        if (cached !== undefined) show(cached);
        else if (hoverCluster !== id) {
          hoverCluster = id;
          show('');
          // The bubble's biggest firms, looked up once per bubble.
          (map.getSource('offices') as GeoJSONSource)
            .getClusterLeaves(id, 5000, 0)
            .then((leaves) => {
              const best = new Map<string, { n: string; c: string; w: number }>();
              for (const l of leaves) {
                const p = l.properties!;
                if (!best.has(p.f)) best.set(p.f, { n: p.n, c: p.c, w: p.w });
              }
              const list = [...best.values()].sort((a, b) => b.w - a.w);
              const html = `<ul class="tip-list">${list
                .slice(0, 5)
                .map((x) => `<li><i style="background:${x.c}"></i>${esc(x.n)}</li>`)
                .join('')}${list.length > 5 ? `<li class="muted">+${list.length - 5} more firms</li>` : ''}</ul>`;
              clusterTips.current.set(id, html);
              if (hoverCluster === id) show(html);
            })
            .catch(() => {});
        }
      } else if (col.length) {
        setHoverFirm(null);
        const p = col[0].properties;
        popup.setLngLat([p.lng, p.lat]).setHTML(columnTip(p)).addTo(map);
      } else {
        setHoverFirm(null);
        popup.remove();
      }
      if (!cl.length) hoverCluster = null;
    };
    map.on('mouseout', () => {
      cancelAnimationFrame(moveRaf);
      moveRaf = 0;
      moveEv = null;
      popup.remove();
      setHoverFirm(null);
    });

    map.on('click', (e) => {
      if (!readyRef.current) return;
      onUser();
      const pad = 6;
      const box: [[number, number], [number, number]] = [[e.point.x - pad, e.point.y - pad], [e.point.x + pad, e.point.y + pad]];
      const pts = map.queryRenderedFeatures(box, { layers: hitLayers });
      if (pts.length) {
        popup.remove();
        const ids = [...new Set(pts.map((f) => f.properties.f as string))];
        if (ids.length === 1) cb.current.onSelect(ids[0]);
        else cb.current.onPickMany(ids, pts[0].properties.city);
        return;
      }
      const cl = map.queryRenderedFeatures(e.point, { layers: ['clusters'] });
      if (cl.length) {
        popup.remove();
        const src = map.getSource('offices') as GeoJSONSource;
        const center = pointOf(cl[0]);
        src.getClusterExpansionZoom(cl[0].properties.cluster_id).then((z) => map.easeTo({ center, zoom: Math.min(z + 0.3, 16), duration: 700 }));
        return;
      }
      // A 3D column: zoom in on its square.
      const col = densityRef.current === 'columns' ? map.queryRenderedFeatures(e.point, { layers: [COLUMNS] }) : [];
      if (col.length) {
        popup.remove();
        const p = col[0].properties;
        map.easeTo({ center: [p.lng, p.lat], zoom: Math.min(map.getZoom() + 2, 12), duration: 800 });
      }
    });

    // Markers are laid out for one zoom; hide them while zooming and lay them out again when the map settles.
    map.on('zoomstart', () => {
      if (map.getZoom() >= CHIP_ZOOM - 1) node.classList.add('zooming');
    });
    map.on('moveend', () => {
      if (!readyRef.current) return;
      emitView();
      layoutMarkers.current();
      densFx.current?.update();
      setCell(cellSize(map.getZoom()));
      spin();
    });

    const ro = new ResizeObserver(() => map.resize());
    ro.observe(node);
    // The light theme gets a light base map; recoloured in place, no style reload.
    const unwatchTheme = watchMapTheme((t) => {
      if (readyRef.current) applyMapTheme(map, t);
    });

    const pad = () => cb.current.padding;
    // Firms with offices around the world can't be seen at once on a globe, so they get the flat world map;
    // everything else (and closing the firm) goes back to the globe.
    const setFlat = (flat: boolean) => {
      if (flatRef.current === flat) return;
      flatRef.current = flat;
      node.classList.toggle('flat', flat);
      // Before the style loads, MapLibre throws on setProjection; style.load applies flatRef instead.
      if (!readyRef.current) return;
      map.setProjection({ type: flat ? 'mercator' : 'globe' });
      const sel = cb.current.selected;
      if (sel) arcFx.current?.set(arcFeatures(sel, flat), false);
    };
    setFlatRef.current = setFlat;
    apiRef.current = {
      flyTo(lng, lat, zoom) {
        spinRef.current = false;
        setFlat(false);
        map.flyTo({ center: [lng, lat], zoom, duration: 1600, essential: true, padding: pad() });
      },
      showFirm(f) {
        spinRef.current = false;
        const hq = hqOf(f);
        const lngs = f.offices.map((o) => o.lng);
        const span = Math.max(...lngs) - Math.min(...lngs);
        const centre = sphericalCentre(f.offices, 0.75);
        const global = f.offices.length > 1 && span > 140 && !centre;
        setFlat(global);
        if (f.offices.length === 1) {
          map.flyTo({ center: [hq.lng, hq.lat], zoom: hq.precision === 'address' ? 13 : 10, duration: 1600, padding: pad() });
        } else if (span > 140 && centre) {
          // Spread out but all on one side of the globe (e.g. Europe and the Gulf plus New York): face them.
          const zoom = (node.clientWidth > 760 ? 1.55 : 0.9) - latBoost(centre[1]);
          map.flyTo({ center: centre, zoom, duration: 1800, padding: pad() });
        } else {
          const b = new LngLatBounds();
          for (const o of f.offices) b.extend([o.lng, o.lat]);
          map.setPadding(pad());
          map.fitBounds(b, { padding: global ? 40 : 70, maxZoom: 12.5, duration: 1600 });
        }
      },
      fitPoints(points, maxZoom = 9) {
        spinRef.current = false;
        setFlat(false);
        const b = new LngLatBounds();
        for (const p of points) b.extend(p);
        map.setPadding(pad());
        map.fitBounds(b, { padding: 60, maxZoom, duration: 1400 });
      },
      reset() {
        setFlat(false);
        const h = homeCamera(node.clientWidth > 760);
        map.flyTo({ center: [h.lng, h.lat], zoom: h.zoom, duration: 1600, padding: pad() });
      },
    };

    return () => {
      ro.disconnect();
      unwatchTheme();
      cancelAnimationFrame(moveRaf);
      arcFx.current?.stop();
      arcFx.current = null;
      densFx.current = null;
      apiRef.current = null;
      readyRef.current = false;
      placed.current.clear();
      map.remove();
      mapRef.current = null;
    };
    // The map is created once; later prop changes are pushed in by the effects below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !readyRef.current) return;
    (map.getSource('offices') as GeoJSONSource).setData(officeFeatures(firms));
    densFx.current?.setFirms(firms);
    clusterTips.current.clear();
    layoutMarkers.current();
  }, [firms]);

  // Rebuild the markers with the new logos once the index arrives.
  useEffect(() => {
    for (const v of placed.current.values()) v.marker.remove();
    placed.current.clear();
    layoutMarkers.current();
  }, [logos]);

  useEffect(() => {
    if (!props.paused && readyRef.current) spinFn.current();
  }, [props.paused]);

  useEffect(() => {
    const fx = densFx.current;
    if (!fx || !readyRef.current || fx.mode() === density) return;
    fx.setMode(density, !matchMedia('(prefers-reduced-motion: reduce)').matches);
    layoutMarkers.current();
  }, [density]);
  const setDensity = (d: Density) => {
    if (props.onDensity) props.onDensity(d);
    else setOwnDensity(d);
  };

  useEffect(() => {
    const map = mapRef.current;
    el.current?.classList.toggle('has-sel', !!selected);
    if (!map || !readyRef.current) return;
    if (!selected) setFlatRef.current(false);
    applySelection(map, selected, flatRef.current, arcFx.current, densFx.current);
    layoutMarkers.current();
  }, [selected]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !readyRef.current) return;
    const f = hoverId ? firms.find((x) => x.id === hoverId) : undefined;
    let data: ReturnType<typeof officePoints> | typeof empty = empty;
    if (hoverOffice && selected) data = officePoints(selected, [hoverOffice]);
    else if (f) data = officePoints(f);
    (map.getSource('hover') as GeoJSONSource).setData(data);
    if (el.current) markHot(el.current, placed.current, hoverId);
  }, [hoverId, hoverOffice, firms, selected]);

  const { top, right, bottom, left } = padding;
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    // A camera move already under way carries its own padding; don't cut it short.
    if (map.isMoving()) return;
    map.easeTo({ padding: { top, right, bottom, left }, duration: 400 });
  }, [top, right, bottom, left]);

  return (
    <>
      <div ref={el} className="map" />
      <DensityControl mode={density} onChange={setDensity} cell={cell} />
    </>
  );
}

/** Ring the street-level marker of the firm hovered in the list, and fade the others a little. */
function markHot(node: HTMLElement, live: Map<string, Placed>, id: string | null | undefined) {
  let any = false;
  for (const v of live.values()) {
    const hot = !!id && (v.el.dataset.ids ?? '').split(' ').includes(id);
    v.el.classList.toggle('hot', hot);
    any ||= hot;
  }
  node.classList.toggle('has-hot', any);
}

function applySelection(map: MlMap, selected: Firm | null, flat: boolean, fx: ArcFx | null, dens: DensityFx | null) {
  (map.getSource('focus') as GeoJSONSource).setData(selected ? officePoints(selected) : empty);
  // The arcs draw outward from the HQ, then lights travel along them (map/arcFx.ts).
  fx?.set(selected ? arcFeatures(selected, flat) : null, true);
  dens?.setDim(!!selected);
  const dim = selected ? 0.3 : 1;
  map.setPaintProperty('points', 'circle-opacity', dim);
  map.setPaintProperty('points', 'circle-stroke-opacity', dim);
  map.setPaintProperty('point-labels', 'text-opacity', labelFade(selected ? 0.25 : 1));
  map.setPaintProperty('clusters', 'icon-opacity', selected ? 0.22 : 1);
  map.setPaintProperty('clusters', 'text-opacity', selected ? 0 : 1);
}
