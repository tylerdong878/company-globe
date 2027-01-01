import type { ReactElement } from 'react';
import { DENSITIES, type Density } from './densityMode';
import { VERTICAL } from '../vertical';
import './graphics.css';

interface Props {
  mode: Density;
  onChange: (d: Density) => void;
  /** The column grid's square size in words, for the legend. */
  cell: string;
}

/** Touch screens tilt with two fingers, mice with the right button. */
const touch = typeof matchMedia !== 'undefined' && matchMedia('(pointer: coarse)').matches;

const ICONS: Record<Density, ReactElement> = {
  pins: (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <circle cx="5" cy="6" r="2.2" />
      <circle cx="11" cy="5" r="1.6" />
      <circle cx="9.5" cy="11" r="2.6" />
    </svg>
  ),
  heat: (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <circle cx="8" cy="8" r="6.2" opacity="0.35" />
      <circle cx="8" cy="8" r="3.8" opacity="0.6" />
      <circle cx="8" cy="8" r="1.6" />
    </svg>
  ),
  columns: (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <rect x="1.8" y="8" width="3" height="6.5" rx="0.6" />
      <rect x="6.5" y="2.5" width="3" height="12" rx="0.6" />
      <rect x="11.2" y="6" width="3" height="8.5" rx="0.6" />
    </svg>
  ),
};

/** Pins, Heat or 3D columns, with a compact legend for the last two. */
export default function DensityControl({ mode, onChange, cell }: Props) {
  const what = VERTICAL.key === 'all' ? 'dataset' : 'category';
  return (
    <div className="density">
      <div className="density-seg" role="group" aria-label="How offices are drawn on the map">
        {DENSITIES.map((d) => (
          <button
            key={d.key}
            type="button"
            className={mode === d.key ? 'on' : ''}
            aria-pressed={mode === d.key}
            title={d.title}
            onClick={() => onChange(d.key)}
          >
            {ICONS[d.key]}
            <span>{d.label}</span>
          </button>
        ))}
      </div>
      {mode === 'heat' && (
        <div className="density-legend" aria-live="polite">
          <div className="dl-ramp" aria-hidden="true" />
          <div className="dl-ends">
            <span>Fewer offices</span>
            <span>More</span>
          </div>
        </div>
      )}
      {mode === 'columns' && (
        <div className="density-legend" aria-live="polite">
          <div className="dl-row">
            <span className="dl-bars" aria-hidden="true">
              <i style={{ height: 5 }} />
              <i style={{ height: 9 }} />
              <i style={{ height: 14 }} />
            </span>
            <span>
              Height: offices per {cell} square <span className="dl-muted">(square-root scale)</span>
            </span>
          </div>
          <div className="dl-row dl-muted">Colour: the {what} with most offices there. {touch ? 'Drag with two fingers to tilt.' : 'Right-drag to tilt.'}</div>
        </div>
      )}
    </div>
  );
}
