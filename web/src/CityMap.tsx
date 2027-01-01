import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Map as MlMap } from 'maplibre-gl';
import { STYLE } from './maplibre';
import { CAT, CATEGORIES, firmWeight, type CategoryKey, type City, type Firm, type LogoIndex, type Office } from './data';
import { assign, chooseFrame, type Frame } from './labelLayout';
import Logo from './Logo';
import { useThemedColor } from './theme/useTheme';

const MARGIN = 14;
const MAX_LABELS = 36;

/** Points within 3 median absolute deviations of the median in both directions (all of them when there are few). */
function trimOutliers<T extends { lat: number; lng: number }>(pts: T[]): T[] {
  if (pts.length < 8) return pts;
  const med = (xs: number[]) => {
    const v = [...xs].sort((a, b) => a - b);
    return v[v.length >> 1];
  };
  const mLat = med(pts.map((p) => p.lat));
  const mLng = med(pts.map((p) => p.lng));
  // A floor on the spread (about 1.5 km) so a tight downtown doesn't throw out its own fringe.
  const dLat = Math.max(0.014, med(pts.map((p) => Math.abs(p.lat - mLat))));
  const dLng = Math.max(0.018, med(pts.map((p) => Math.abs(p.lng - mLng))));
  const kept = pts.filter((p) => Math.abs(p.lat - mLat) <= 3 * dLat && Math.abs(p.lng - mLng) <= 3 * dLng);
  return kept.length >= pts.length * 0.8 ? kept : pts;
}
const TRAY_H = 46;
const ATTRIBUTION_H = 26;

interface Props {
  city: City;
  /** All offices in the city, before the category filter (for the legend counts). */
  allItems: City['items'];
  cats: Set<CategoryKey>;
  onToggleCat: (k: CategoryKey) => void;
  selectedId: string | null;
  rightInset: number;
  logos: LogoIndex;
  onSelect: (firmId: string) => void;
  onClose: () => void;
}

/** A firm with at least one street-level office here. The primary office gets the chip and leader line. */
interface Pinned {
  firm: Firm;
  primary: Office;
  others: Office[];
}

interface Layout {
  frame: Frame;
  /** firm id -> slot index */
  slotOf: Map<string, number>;
}

function elbow(side: string, x: number, y: number): [number, number] {
  if (side === 'l') return [x + 10, y];
  if (side === 'r') return [x - 10, y];
  return [x, y + 10];
}

export default function CityMap({ city, allItems, cats, onToggleCat, selectedId, rightInset, logos, onSelect, onClose }: Props) {
  const wrap = useRef<HTMLDivElement>(null);
  const tc = useThemedColor();
  const mapEl = useRef<HTMLDivElement>(null);
  const headEl = useRef<HTMLElement>(null);
  // The header wraps on narrow screens, so the chips start below its measured height.
  const [headH, setHeadH] = useState(100);
  const mapRef = useRef<MlMap | null>(null);
  const [ready, setReady] = useState(false);
  const [, setTick] = useState(0);
  const [layout, setLayout] = useState<Layout | null>(null);
  const [hover, setHover] = useState<string | null>(null);

  // Firms with a street address here go on the map. City-level offices only say "somewhere in this city", so they
  // sit in the tray instead of pointing a leader line at a made-up spot.
  const { pinned, unpinned } = useMemo(() => {
    const byFirm = new Map<string, { firm: Firm; offices: Office[] }>();
    for (const { firm, office } of city.items) {
      if (!byFirm.has(firm.id)) byFirm.set(firm.id, { firm, offices: [] });
      byFirm.get(firm.id)!.offices.push(office);
    }
    const pinned: Pinned[] = [];
    const unpinned: Firm[] = [];
    for (const { firm, offices } of byFirm.values()) {
      const exact = offices.filter((o) => o.precision === 'address');
      if (!exact.length) {
        unpinned.push(firm);
        continue;
      }
      const primary = exact.find((o) => o.is_hq) ?? exact[0];
      pinned.push({ firm, primary, others: exact.filter((o) => o !== primary) });
    }
    const byWeight = (a: Firm, b: Firm) => firmWeight(b) - firmWeight(a);
    pinned.sort((a, b) => byWeight(a.firm, b.firm));
    unpinned.sort(byWeight);
    return { pinned, unpinned };
  }, [city]);

  const box = useCallback(() => {
    const el = wrap.current!;
    return {
      width: el.clientWidth,
      height: el.clientHeight,
      top: headH,
      right: MARGIN + rightInset,
      bottom: MARGIN + (unpinned.length ? TRAY_H : 0) + ATTRIBUTION_H,
      left: MARGIN,
    };
  }, [rightInset, unpinned.length, headH]);

  const relayout = useCallback(() => {
    const map = mapRef.current;
    if (!map || !wrap.current) return;
    const b = box();
    // At most ~36 labels: a poster with more turns into a thicket of crossing leader lines.
    const frame = chooseFrame(b, Math.min(pinned.length, MAX_LABELS));
    const visible = pinned
      .map((e) => ({ e, p: map.project([e.primary.lng, e.primary.lat]) }))
      .filter(({ p }) => p.x >= 0 && p.x <= b.width - b.right && p.y >= b.top - 20 && p.y <= b.height - b.bottom);
    const labelled = visible.slice(0, Math.min(frame.slots.length, MAX_LABELS));
    // Order labels around the pins' own middle, not the frame's: offices bunch in a downtown that is rarely
    // centred, and ordering around an empty point is what made the leader lines cross.
    const mid = (xs: number[]) => [...xs].sort((a, b) => a - b)[xs.length >> 1] ?? 0;
    const slotOf = assign(
      labelled.map(({ e, p }) => ({ id: e.firm.id, x: p.x, y: p.y })),
      frame.slots,
      labelled.length ? mid(labelled.map(({ p }) => p.x)) : (frame.inner.l + frame.inner.r) / 2,
      labelled.length ? mid(labelled.map(({ p }) => p.y)) : (frame.inner.t + frame.inner.b) / 2,
    );
    setLayout({ frame, slotOf });
  }, [box, pinned]);

  const relayoutRef = useRef(relayout);
  relayoutRef.current = relayout;

  const fitCity = useCallback(() => {
    const map = mapRef.current;
    if (!map || !wrap.current) return;
    const pts = pinned.flatMap((e) => [e.primary, ...e.others]);
    if (!pts.length) {
      map.jumpTo({ center: [city.lng, city.lat], zoom: 11 });
      return;
    }
    const b = box();
    const f = chooseFrame(b, pinned.length);
    let [w, s, e, n] = [180, 90, -180, -90];
    // Frame the cluster, not the one office out in the suburbs: drop pins far outside the middle spread.
    const core = trimOutliers(pts);
    for (const o of core) {
      w = Math.min(w, o.lng);
      e = Math.max(e, o.lng);
      s = Math.min(s, o.lat);
      n = Math.max(n, o.lat);
    }
    const pad = 0.004;
    map.fitBounds(
      [
        [w - pad, s - pad],
        [e + pad, n + pad],
      ],
      {
        padding: { top: f.inner.t, bottom: b.height - f.inner.b, left: f.inner.l, right: b.width - f.inner.r },
        maxZoom: 15,
        animate: false,
      },
    );
  }, [box, pinned, city.lat, city.lng]);

  useEffect(() => {
    const map = new MlMap({
      container: mapEl.current!,
      style: STYLE,
      center: [city.lng, city.lat],
      zoom: 11,
      attributionControl: { compact: true },
      dragRotate: false,
      pitchWithRotate: false,
    });
    map.touchZoomRotate.disableRotation();
    mapRef.current = map;
    let raf = 0;
    const onMove = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setTick((t) => t + 1));
    };
    map.on('move', onMove);
    map.on('moveend', () => relayoutRef.current());
    map.on('load', () => setReady(true));
    const ro = new ResizeObserver(() => map.resize());
    ro.observe(mapEl.current!);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      map.remove();
      mapRef.current = null;
    };
    // The map is created once per city; App keys CityMap by city.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const el = headEl.current!;
    const ro = new ResizeObserver(() => setHeadH(Math.max(100, el.offsetHeight + 8)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (ready) fitCity();
  }, [ready, fitCity]);

  // The side panel opened or closed: re-run the layout without moving the map.
  useEffect(() => {
    if (ready) relayout();
  }, [ready, relayout]);

  const counts = useMemo(() => {
    const c = new Map<CategoryKey, Set<string>>();
    for (const { firm } of allItems) {
      if (!c.has(firm.category)) c.set(firm.category, new Set());
      c.get(firm.category)!.add(firm.id);
    }
    return c;
  }, [allItems]);

  const map = mapRef.current;
  const project = (o: Office) => (map ? map.project([o.lng, o.lat]) : { x: -999, y: -999 });
  const labelledCount = layout?.slotOf.size ?? 0;
  const active = hover ?? selectedId;
  const firmCount = pinned.length + unpinned.length;
  const hoverProps = (id: string) => ({
    onMouseEnter: () => setHover(id),
    onMouseLeave: () => setHover(null),
    onFocus: () => setHover(id),
    onBlur: () => setHover(null),
  });

  return (
    <div className="citymap" ref={wrap}>
      <div ref={mapEl} className="citymap-map" />
      <svg className="citymap-overlay" aria-hidden="true">
        {layout &&
          pinned.map((e) => {
            const si = layout.slotOf.get(e.firm.id);
            if (si == null) return null;
            const s = layout.frame.slots[si];
            const p = project(e.primary);
            const [ex, ey] = elbow(s.side, s.ax, s.ay);
            return (
              <polyline
                key={e.firm.id}
                className={active === e.firm.id ? 'leader on' : 'leader'}
                style={{ stroke: CAT[e.firm.category].color }}
                points={`${s.ax},${s.ay} ${ex},${ey} ${p.x},${p.y}`}
              />
            );
          })}
        {pinned.map((e) =>
          [e.primary, ...e.others].map((o, i) => {
            const p = project(o);
            const on = active === e.firm.id;
            const labelled = layout?.slotOf.has(e.firm.id);
            const r = (o.is_hq ? 5.5 : 4.5) + (on ? 2 : 0) - (labelled ? 0 : 1.5);
            return (
              <circle
                key={`${e.firm.id}-${i}`}
                cx={p.x}
                cy={p.y}
                r={r}
                className={o.is_hq ? 'dot hq' : 'dot'}
                fill={CAT[e.firm.category].color}
              />
            );
          }),
        )}
      </svg>

      {/* Offices without a chip still get a hit target and a tooltip. */}
      {pinned
        .filter((e) => layout && !layout.slotOf.has(e.firm.id))
        .map((e) => {
          const p = project(e.primary);
          return (
            <button
              key={e.firm.id}
              className="dot-hit"
              style={{ left: p.x - 7, top: p.y - 7 }}
              title={`${e.firm.name} · ${CAT[e.firm.category].label}`}
              aria-label={e.firm.name}
              onClick={() => onSelect(e.firm.id)}
              {...hoverProps(e.firm.id)}
            />
          );
        })}

      {layout &&
        pinned.map((e) => {
          const si = layout.slotOf.get(e.firm.id);
          if (si == null) return null;
          const s = layout.frame.slots[si];
          return (
            <button
              key={e.firm.id}
              className={`chip${layout.frame.compact ? ' compact' : ''}${active === e.firm.id ? ' on' : ''}`}
              style={{ left: s.x, top: s.y, width: s.w, height: s.h, ['--cat' as string]: CAT[e.firm.category].color }}
              onClick={() => onSelect(e.firm.id)}
              {...hoverProps(e.firm.id)}
              title={`${e.firm.name}${e.primary.is_hq ? ' (HQ)' : ''} · ${CAT[e.firm.category].label}\n${e.primary.address ?? ''}`}
            >
              <Logo firm={e.firm} logos={logos} size={layout.frame.compact ? 16 : 20} />
              <span className="chip-name">{e.firm.name}</span>
            </button>
          );
        })}

      {unpinned.length > 0 && (
        <div className="tray" style={{ right: MARGIN + rightInset, bottom: MARGIN + ATTRIBUTION_H }}>
          <span className="tray-label">
            Exact address unknown <span className="count">{unpinned.length}</span>
          </span>
          <div className="tray-chips">
            {unpinned.map((f) => (
              <button
                key={f.id}
                className={`chip compact static${active === f.id ? ' on' : ''}`}
                style={{ ['--cat' as string]: CAT[f.category].color }}
                onClick={() => onSelect(f.id)}
                {...hoverProps(f.id)}
                title={`${f.name} · ${CAT[f.category].label}\nOffice in ${city.name}; street address not known`}
              >
                <Logo firm={f} logos={logos} size={16} />
                <span className="chip-name">{f.name}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      <header ref={headEl} className="citymap-head" style={{ paddingRight: 16 + rightInset }}>
        <button className="back" onClick={onClose}>
          <span aria-hidden="true">←</span> Map
        </button>
        <div className="citymap-title">
          <h1>
            {city.name} <span>{city.country}</span>
          </h1>
          <p>
            {firmCount} firm{firmCount === 1 ? '' : 's'} · {city.items.length} office{city.items.length === 1 ? '' : 's'}
            {layout && labelledCount < pinned.length && (
              <span className="muted">
                {' '}
                · {labelledCount} biggest labelled, zoom in for more
              </span>
            )}
          </p>
        </div>
        <div className="legend" role="group" aria-label="Filter by category">
          {CATEGORIES.filter((c) => counts.has(c.key)).map((c) => (
            <button
              key={c.key}
              className={`legend-item${cats.has(c.key) ? '' : ' off'}`}
              onClick={() => onToggleCat(c.key)}
              aria-pressed={cats.has(c.key)}
            >
              <span className="swatch" style={{ background: tc(c.color) }} />
              {c.label}
              <span className="count">{counts.get(c.key)!.size}</span>
            </button>
          ))}
        </div>
      </header>
    </div>
  );
}
