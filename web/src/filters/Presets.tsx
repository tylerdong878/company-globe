import { useState } from 'react';
import { CATEGORIES, type CategoryKey } from '../data';
import { facetCount, NO_FACETS, readFacets, writeFacets, type Facets } from '../Facets';
import { VERTICAL } from '../vertical';
import './filters.css';

/** Saved filter sets ("presets"), kept in this browser: the datasets and categories, the shared facets and the tier
 *  filter, stored as the same parameters the URL hash uses. Shared by the map panel, the List and Stats, with the
 *  live number of companies the filters leave. */

interface Preset {
  name: string;
  q: string;
}
const KEY = `${VERTICAL.storage || 'cg-all'}-filter-presets`;
const CAT_KEYS = new Set<string>(CATEGORIES.map((c) => c.key));

const read = (): Preset[] => {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) ?? '[]');
    return Array.isArray(v) ? v.filter((p): p is Preset => typeof p?.name === 'string' && typeof p?.q === 'string').slice(0, 20) : [];
  } catch {
    return [];
  }
};
const write = (ps: Preset[]) => {
  try {
    localStorage.setItem(KEY, JSON.stringify(ps));
  } catch {
    // Storage blocked: presets last for this visit only.
  }
};

interface Props {
  cats: Set<CategoryKey>;
  onSetCats: (keys: Set<CategoryKey>) => void;
  onClearCats: () => void;
  facets: Facets;
  onFacets: (patch: Partial<Facets>) => void;
  tier?: string;
  onTier?: (t: string) => void;
  /** How many companies the filters in force leave, and of how many. */
  result?: number;
  total?: number;
}

export default function FilterPresets({ cats, onSetCats, onClearCats, facets, onFacets, tier = '', onTier, result, total }: Props) {
  const [presets, setPresets] = useState<Preset[]>(read);
  const [msg, setMsg] = useState('');
  const encode = () => {
    const p = writeFacets(facets);
    if (cats.size) p.set('cat', [...cats].join(','));
    if (tier) p.set('tier', tier);
    return p.toString();
  };
  const active = facetCount(facets) + Number(cats.size > 0) + Number(!!tier);
  const apply = (q: string) => {
    const p = new URLSearchParams(q);
    onFacets({ ...NO_FACETS, ...readFacets(p) });
    const keys = (p.get('cat') ?? '').split(',').filter((k) => CAT_KEYS.has(k)) as CategoryKey[];
    if (keys.length) onSetCats(new Set(keys));
    else onClearCats();
    onTier?.(p.get('tier') ?? '');
  };
  const save = () => {
    const name = window.prompt('Name this set of filters', '')?.trim();
    if (!name) return;
    const next = [...presets.filter((p) => p.name !== name), { name, q: encode() }].slice(-20);
    setPresets(next);
    write(next);
    setMsg(`Saved “${name}”`);
  };
  const remove = (name: string) => {
    const next = presets.filter((p) => p.name !== name);
    setPresets(next);
    write(next);
    setMsg(`Deleted “${name}”`);
  };
  return (
    <div className="fp" role="group" aria-label="Saved filter sets">
      {result != null && (
        <span className={`fp-result${result ? '' : ' zero'}`} aria-live="polite">
          {result ? `${result.toLocaleString('en-US')}${total != null && total !== result ? ` of ${total.toLocaleString('en-US')}` : ''} match` : 'No matches: loosen a filter'}
        </span>
      )}
      {presets.length > 0 && (
        <select
          value=""
          aria-label="Apply a saved set of filters"
          onChange={(e) => {
            const v = e.target.value;
            if (v.startsWith('del:')) remove(v.slice(4));
            else if (v) {
              const p = presets.find((x) => x.name === v);
              if (p) {
                apply(p.q);
                setMsg(`Applied “${p.name}”`);
              }
            }
          }}
        >
          <option value="">Saved filters…</option>
          <optgroup label="Apply">
            {presets.map((p) => (
              <option key={p.name} value={p.name}>
                {p.name}
              </option>
            ))}
          </optgroup>
          <optgroup label="Delete">
            {presets.map((p) => (
              <option key={`del:${p.name}`} value={`del:${p.name}`}>
                Delete “{p.name}”
              </option>
            ))}
          </optgroup>
        </select>
      )}
      {active > 0 && (
        <button className="link fp-save" onClick={save} title="Keep these filters in this browser to apply again later">
          Save these filters
        </button>
      )}
      <span className="sr-only" aria-live="polite">
        {msg}
      </span>
    </div>
  );
}
