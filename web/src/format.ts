import { VERTICAL, type Sector } from './vertical';
export function fmtAum(bn: number | null): string | null {
  if (bn == null) return null;
  if (bn >= 100) return `$${Math.round(bn)}bn`;
  if (bn >= 1) return `$${bn.toFixed(1).replace(/\.0$/, '')}bn`;
  const m = bn * 1000;
  return m >= 1 ? `$${Math.round(m)}m` : '<$1m';
}

export const fmtInt = (n: number | null) => (n == null ? null : n.toLocaleString('en-US'));

export function hostOf(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}

export function esc(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
}

export function initials(name: string): string {
  const words = name
    .replace(/\(.*?\)/g, '')
    .split(/[\s\-&./]+/)
    .filter((w) => w && !/^(the|of|and|llc|lp|ltd|inc|co)$/i.test(w));
  const letters = words.slice(0, 2).map((w) => [...w][0]);
  return letters.join('').toUpperCase() || name.slice(0, 1).toUpperCase();
}

export const plural = (n: number, word: string) =>
  `${n.toLocaleString('en-US')} ${n === 1 ? word : /[^aeiou]y$/.test(word) ? `${word.slice(0, -1)}ies` : `${word}s`}`;
/** What one entry is called: quant "firms", otherwise "companies" (AI companies, or both datasets together). */
export const UNIT = VERTICAL.key === 'quant' ? 'firm' : 'company';
export const UNITS = VERTICAL.key === 'quant' ? 'firms' : 'companies';

const SUFFIX =
  /\s+(asset management|investment management|capital management|fund management|private fund management|private funds?|management|technologies|technology|investments?|advisors|advisers|associates|partners|group|capital|holdings|securities|company|co\.?|llc|l\.?p\.?|ltd\.?|limited|inc\.?|corp(oration)?\.?)$/i;

/** A firm's name without generic suffixes, for tight labels: "Balyasny Asset Management" -> "Balyasny".
 *  Keeps the full name when stripping would leave a tiny fragment ("Man Group" stays). */
export function shortName(name: string): string {
  let s = name.replace(/\s*\(.*?\)\s*/g, ' ').trim();
  for (let i = 0; i < 3; i++) {
    // Drop the suffix and anything it leaves dangling ("Qube Research &", "D. E. Shaw &").
    const next = s.replace(SUFFIX, '').replace(/[\s,&]+$/, '').trim();
    // Short leftovers survive only as acronyms (AQR, PDT), not as fragments ("Man").
    if (next === s || (next.length < 4 && !/^[A-Z0-9&]{2,}$/.test(next))) break;
    s = next;
  }
  return s;
}

/** The label used on the map: the curated short name when the dataset has one (CFM, SIG, HRT), else shortName(). */
export const labelName = (f: { name: string; short_name?: string | null }) => f.short_name || shortName(f.name);

export type AumBasis = 'regulatory' | 'band_floor' | 'reported';

export interface Figure {
  text: string;
  /** A small qualifier shown after the figure, e.g. "gross". */
  tag?: string;
  /** Tooltip explaining what the figure is. */
  title?: string;
  /** A listed company, which has shareholders rather than a funding total. */
  listed?: boolean;
}

const AUM_HELP: Record<AumBasis, string | undefined> = {
  regulatory:
    'SEC regulatory AUM (Form ADV): gross assets, including borrowed money. The firm’s own capital (net AUM) is usually much lower for leveraged funds.',
  band_floor: 'Lower bound: the bottom of the firm’s size band in China’s AMAC register. The real figure is higher.',
  reported: undefined,
};

/** AUM with its basis made visible: "≥$1.4bn" for a size-band floor, "$207bn gross" for SEC regulatory AUM. */
export function aumFigure(f: { aum_usd_bn: number | null; aum_basis?: AumBasis | null; aum_note?: string | null }): Figure | null {
  const text = fmtAum(f.aum_usd_bn);
  if (!text) return null;
  const basis = f.aum_basis ?? 'reported';
  const title = [AUM_HELP[basis], f.aum_note].filter(Boolean).join('\n\n') || undefined;
  if (basis === 'band_floor') return { text: `≥${text}`, title };
  if (basis === 'regulatory') return { text, tag: 'gross', title };
  return { text, title };
}

/** Total funding raised (AI vertical), with what the figure is in the tooltip. */
export function fundingFigure(f: { funding_usd_bn?: number | null; funding_note?: string | null; parent?: string | null }): Figure | null {
  const text = fmtAum(f.funding_usd_bn ?? null);
  if (text) return { text, title: f.funding_note || 'Total funding raised, as reported.' };
  // Listed companies keep no funding total; their note starts "Public: listed on…" or says "public company".
  if (!f.parent && f.funding_note && LISTED.test(f.funding_note)) return { text: 'Public', title: f.funding_note, listed: true };
  return null;
}
const LISTED = /^(now )?public\b|^listed on\b|\bpublic company\b/i;

/** A firm's money figure: AUM for quant firms, funding raised for AI companies. */
export const sizeFigure = (f: Parameters<typeof aumFigure>[0] & Parameters<typeof fundingFigure>[0] & { sector: Sector }) =>
  f.sector !== 'quant' ? fundingFigure(f) : aumFigure(f);
export const sizeValue = (f: { aum_usd_bn: number | null; funding_usd_bn?: number | null; sector: Sector }) =>
  f.sector !== 'quant' ? (f.funding_usd_bn ?? null) : f.aum_usd_bn;
/** Column and stat label for that figure. */
export const SIZE_LABEL = VERTICAL.size === 'funding' ? 'Funding' : VERTICAL.size === 'mixed' ? 'AUM / funding' : 'AUM';
/** A firm's own label for its figure (a card shows one firm, so it can be exact). */
export const sizeLabelOf = (f: { sector: Sector }) => (f.sector !== 'quant' ? 'Funding raised' : 'AUM');

/** An address without trailing research notes: legal-entity names, "(also 660 Fifth Avenue)", "(licensed 2026)". */
export function displayAddress(a: string): string {
  let s = a.replace(/;\s*also\b.*$/i, '').trim();
  const m = s.match(/\s*[(（](?:[^()（）]*[(（][^()（）]*[)）])*[^()（）]*[)）]$/);
  if (m && /\b(limited|ltd|llp|llc|b\.v\.|gmbh|dmcc|co\.|inc|office|also|licensed|dateline|registered|former)\b|有限公司/i.test(m[0])) {
    s = s.slice(0, m.index).trim();
  }
  return s.replace(/,$/, '');
}

// Letters and digits only, accents dropped: "D. E. Shaw" and "deshaw" meet, as do "Société" and "societe".
export const compact = (s: string) =>
  s
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, '');
