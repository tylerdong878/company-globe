import type { Careers } from './careers';
import { CAT, catsOf, type Firm } from './data';
import { statusLabel, type AppStatus } from './saved';
import { payOf, type TierFact, type TierInfo } from './tiers';
import { SECTOR_LABEL, VERTICAL } from './vertical';

export interface CsvContext {
  tiers: Map<string, TierInfo>;
  jobs: Map<string, Careers>;
  pay: Record<string, TierFact[]>;
  saved: Set<string>;
  status: Map<string, AppStatus>;
}

/** One CSV field: its header, the List column it belongs to (null: always exported) and its value. */
type Field = [string, string | null, (f: Firm, c: CsvContext) => unknown];

const join = (xs: string[] | undefined) => (xs ?? []).join('; ');

function fields(): Field[] {
  const money: Field[] =
    VERTICAL.size === 'funding'
      ? [['funding_usd_bn', 'aum', (f) => f.funding_usd_bn], ['parent', 'aum', (f) => f.parent]]
      : VERTICAL.size === 'mixed'
        ? [['aum_usd_bn', 'aum', (f) => f.aum_usd_bn], ['aum_basis', 'aum', (f) => f.aum_basis], ['funding_usd_bn', 'aum', (f) => f.funding_usd_bn], ['parent', 'aum', (f) => f.parent]]
        : [['aum_usd_bn', 'aum', (f) => f.aum_usd_bn], ['aum_basis', 'aum', (f) => f.aum_basis]];
  return [
    ['name', null, (f) => f.name],
    ['native_name', null, (f) => f.native_name],
    // A company in several datasets lists each, with its category there.
    ...(VERTICAL.size === 'mixed' ? [['sector', null, (f) => (f.members ?? [f]).map((m) => SECTOR_LABEL[m.sector]).join('; ')] as Field] : []),
    ['category', null, (f) => catsOf(f).map((k) => CAT[k].label).join('; ')],
    ['tier', 'tier', (f, c) => c.tiers.get(f.id)?.tier],
    ['hq_city', null, (f) => f.hq_city],
    ['hq_country', null, (f) => f.hq_country],
    ['founded', null, (f) => f.founded],
    ['founders', 'founders', (f) => join(f.founders)],
    ...money,
    ['employees', null, (f) => f.employees],
    ['products', 'products', (f) => join(f.products)],
    ['models', 'products', (f) => join(f.notable_models)],
    ['offices', null, (f) => f.offices.length],
    ['countries', 'countries', (f) => new Set(f.offices.map((o) => o.country)).size],
    ['office_cities', null, (f) => [...new Set(f.offices.map((o) => o.city))].join('; ')],
    ['website', null, (f) => f.website],
    ['careers_url', null, (f, c) => c.jobs.get(f.id)?.careers],
    ['open_roles', null, (f, c) => c.jobs.get(f.id)?.jobs],
    ['early_career_roles', 'early', (f, c) => c.jobs.get(f.id)?.early],
    ['grad_pay', 'grad', (f, c) => payOf(c.pay[f.id]).grad?.text],
    ['grad_pay_kind', 'grad', (f, c) => payOf(c.pay[f.id]).grad?.kind],
    ['intern_pay_hourly_usd', 'intern', (f, c) => payOf(c.pay[f.id]).intern?.usd],
    ['your_status', null, (f, c) => (c.saved.has(f.id) ? statusLabel(c.status.get(f.id)) : '')],
  ];
}

const cell = (v: unknown) => {
  const s = v == null ? '' : String(v);
  return /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

/** The firms as CSV, in the order given. With `shown`, only the always-exported fields and those of the columns it
 *  accepts (the List's visible columns); without it, every field. */
export function csvOf(rows: Firm[], ctx: CsvContext, shown?: (col: string) => boolean): string {
  const fs = fields().filter(([, col]) => !col || !shown || shown(col));
  const lines = rows.map((f) => fs.map(([, , get]) => cell(get(f, ctx))).join(','));
  return [fs.map(([h]) => h).join(','), ...lines].join('\r\n');
}

/** Save the CSV as company-globe-<view>-<yyyy-mm-dd>.csv (local date). */
export function downloadCsv(text: string, view: string) {
  const d = new Date();
  const ymd = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  // The byte-order mark makes Excel read the file as UTF-8.
  const blob = new Blob(['\uFEFF' + text], { type: 'text/csv;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `company-globe-${view}-${ymd}.csv`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
