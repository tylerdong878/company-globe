import { TIER_KEYS } from './tiers';

/** <option>s for a tier filter, one group per board (values as tierFilterOk reads them). */
export default function TierOptions({ boards }: { boards: string[] }) {
  return boards.map((b) => (
    <optgroup key={b} label={b === 'China' ? 'China board (by size)' : `${b} board`}>
      <option value={b}>Any {b} tier</option>
      {TIER_KEYS.map((t) => (
        <option key={t} value={`${b}:${t}`}>
          {b} tier {t}
        </option>
      ))}
    </optgroup>
  ));
}
