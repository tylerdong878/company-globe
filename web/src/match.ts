import type { Firm } from './data';
import { compact } from './format';

/** How well a firm matches a search, shared by the map's search box and the List's name filter. */
export interface Match {
  /** Higher is better; 0 means no match. Ranks: exact name or alias (4), the name starts with the query (3), the same
   *  letters without spaces start it (2.5), initials (2.2), a word starts with it (2), anywhere in a name (1); the main
   *  name gets +0.5 over an alias. Products, models and founders score 1.2–1.6, tags (List only) below 1.2. */
  score: number;
  /** The other name, product or founder that matched, when it wasn't the main name. */
  alias: string | null;
  /** What `alias` is when it isn't a name ("product", "model", "founder", "tag"). */
  via?: string;
  /** No match, but one slip away from the start of a name ("citidel"): the map's search fills in with these. */
  close: boolean;
}

const SMALL = new Set(['and', 'of', 'the', 'for', 'de', 'la', 'le', 'et', 'co', 'llc', 'ltd', 'inc', 'lp', 'llp', 'plc', 'ag', 'sa', 'gmbh']);
/** "Hudson River Trading" → "hrt", "Chicago Trading Company" → "ctc". */
const initialsOf = (s: string) =>
  s
    .toLowerCase()
    .split(/[^\p{L}\p{N}]+/u)
    .filter((w) => w && !SMALL.has(w))
    .map((w) => w[0])
    .join('');

/** Edit distance between a and b (insert, delete, substitute, swap two neighbours), giving up above max. */
function within(a: string, b: string, max: number): boolean {
  if (Math.abs(a.length - b.length) > max) return false;
  let prev2: number[] = [];
  let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    let low = i;
    for (let j = 1; j <= b.length; j++) {
      let d = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d = Math.min(d, prev2[j - 2] + 1);
      cur.push(d);
      low = Math.min(low, d);
    }
    if (low > max) return false;
    prev2 = prev;
    prev = cur;
  }
  return prev[b.length] <= max;
}

/** Lower case with accents taken off, one character for one, so positions still line up with the text ("Zürich" and
 *  "zurich" match, and the match can be marked in the original). */
export const fold = (s: string) =>
  s.toLowerCase().replace(/[^\u0000-\u007f]/g, (ch) => ch.normalize('NFD').replace(/[\u0300-\u036f]/g, '').charAt(0) || ch);

/** One slip away from the start of `text` ("bostn" → Boston), for queries of four letters or more. */
export function nearStart(q: string, text: string): boolean {
  const c = compact(q);
  return c.length >= 4 && within(c, compact(text).slice(0, c.length), c.length >= 9 ? 2 : 1);
}

const wordStart = (text: string, k: number) => k === 0 || /[\s(\-&./]/.test(text[k - 1]);
/** Whether q starts a word anywhere in text (not only at its first occurrence: "street" in "Jane Streetwise Street"). */
function atWord(text: string, q: string): boolean {
  for (let k = text.indexOf(q); k >= 0; k = text.indexOf(q, k + 1)) if (wordStart(text, k)) return true;
  return false;
}

/** Score one firm against a query. `opts.tags` also searches the firm's tags (the List); `opts.loose` lets a product,
 *  model or founder match anywhere in it rather than at a word start (the List, which filters rather than suggests). */
export function matchFirm(f: Firm, query: string, opts: { tags?: boolean; loose?: boolean } = {}): Match {
  const n = fold(query.trim());
  const c = compact(n);
  let score = 0;
  let alias: string | null = null;
  let via: string | undefined;
  let close = false;
  if (!n) return { score, alias, close };
  const take = (sc: number, a: string | null, v?: string) => {
    if (sc > score) [score, alias, via] = [sc, a, v];
  };
  const names = [f.name, ...f.aliases, ...(f.native_name ? [f.native_name] : [])];
  names.forEach((name, i) => {
    const low = fold(name);
    const k = low.indexOf(n);
    const cn = compact(name);
    let sc = 0;
    if (low === n || (c.length >= 3 && cn === c)) sc = 4;
    else if (k === 0) sc = 3;
    // The same letters with the spaces and dots taken out ("janestreet", "deshaw").
    else if (c.length >= 3 && cn.startsWith(c)) sc = 2.5;
    // Initials ("hrt", "ctc") from the main name only, so short aliases don't flood the list.
    else if (i === 0 && c.length >= 2 && c.length <= 5 && initialsOf(name) === c) sc = 2.2;
    else if (k > 0) sc = atWord(low, n) ? 2 : 1;
    // Squashed letters inside a name only for longer queries ("ionq" mustn't find "duratION Quantitative").
    else if (c.length >= 5 && cn.includes(c)) sc = 0.8;
    // One slip ("citidel", "jane steet"): only against the start of each name, and only for longer queries.
    else if (c.length >= 5 && within(c, cn.slice(0, c.length), c.length >= 9 ? 2 : 1)) close = true;
    if (sc) take(sc + (i === 0 ? 0.5 : 0), i === 0 ? null : name);
  });
  // Products, models and founders find a firm too ("ChatGPT" → OpenAI), below any name match but a squashed one.
  if (n.length >= 3 && score < 1.6) {
    const extra: [string, string[] | undefined][] = [['product', f.products], ['model', f.notable_models], ['founder', f.founders]];
    for (const [what, list] of extra)
      for (const x of list ?? []) {
        const k = fold(x).indexOf(n);
        if (k < 0) continue;
        if (k === 0) take(1.6, x, what);
        else if (wordStart(x, k)) take(1.2, x, what);
        else if (opts.loose) take(0.6, x, what);
      }
  }
  if (opts.tags && score < 1.1)
    for (const t of f.tags) {
      const k = t.replace(/_/g, ' ').indexOf(n);
      if (k === 0) take(1.1, null, 'tag');
      else if (k > 0) take(0.7, null, 'tag');
    }
  return { score, alias, via, close: close && score === 0 };
}
