import { cityKeyOf, firmWeight, hqOf, type Firm } from './data';
import type { TierInfo } from './tiers';

// Tags that say nothing a firm's category doesn't already, or that are bookkeeping rather than what it does.
const QUIET = new Set(['quant', 'systematic', 'quant_fund', 'division', 'prop_trading', 'listed', 'public', 'aif', 'nse_member', 'quant_research', 'algorithmic', 'algo_trading', 'algorithmic_trading']);

// Variant spellings the research rounds used for the same idea.
const SAME: Record<string, string> = {
  equity: 'equities',
  ai: 'ml',
  machine_learning: 'ml',
  market_making: 'market_maker',
  liquidity_provider: 'market_maker',
  managed_futures: 'cta',
  trend: 'trend_following',
  stat_arbitrage: 'stat_arb',
  statistical_arbitrage: 'stat_arb',
  multi_manager: 'pms',
  platform: 'pms',
  hf: 'hft',
  high_frequency: 'hft',
  low_latency: 'hft',
  equity_market_neutral: 'market_neutral',
  algo: 'algorithmic',
  defence: 'defense',
  edge_ai: 'edge',
  edge_inference: 'edge',
};

const LABEL: Record<string, string> = {
  stat_arb: 'Stat arb',
  hft: 'HFT / low latency',
  ml: 'Machine learning',
  cta: 'Managed futures',
  fx: 'FX',
  etf: 'ETFs',
  otc: 'OTC',
  defi: 'DeFi',
  pms: 'Multi-manager',
  market_maker: 'Market making',
  index_enhancement: 'Index enhancement',
  market_neutral: 'Market neutral',
  fpga: 'FPGA',
  power: 'Power',
  // AI companies
  llm: 'LLMs',
  api: 'API',
  gpu: 'GPUs',
  gpu_cloud: 'GPU cloud',
  devtools: 'Developer tools',
  open_weights: 'Open weights',
  vector_db: 'Vector database',
  '3d': '3D',
  '3d_generation': '3D generation',
  ocr: 'OCR',
  npu: 'NPUs',
  risc_v: 'RISC-V',
  hr: 'HR',
  nlp: 'NLP',
  mlops: 'MLOps',
  rna: 'RNA',
  ai_for_science: 'AI for science',
  on_device: 'On-device AI',
  edge: 'Edge AI',
  ecommerce: 'E-commerce',
  end_to_end: 'End-to-end driving',
  data_centres: 'Data centres',
  evals: 'Evaluations',
  // Aerospace and defense companies
  itar: 'ITAR',
  evtol: 'eVTOL',
  counter_uas: 'Counter-UAS',
  state_owned: 'State-owned',
  in_space_servicing: 'In-space servicing',
  in_space_transport: 'In-space transport',
  in_space_manufacturing: 'In-space manufacturing',
  orbital_data_centers: 'Orbital data centres',
};

export const canonTag = (t: string) => SAME[t] ?? t;

/** The firm's tags worth showing, deduplicated, as plain-language labels with the word to search for. */
export function shownTags(f: Firm): { key: string; label: string; query: string }[] {
  const seen = new Set<string>();
  const out: { key: string; label: string; query: string }[] = [];
  for (const raw of f.tags) {
    const key = canonTag(raw);
    if (seen.has(key) || QUIET.has(key)) continue;
    // The category chip already says these.
    if ((key === 'cta' && f.category === 'cta') || (key === 'multi_strategy' && f.category === 'multi_strategy') || (key === 'crypto' && f.category === 'crypto_quant')) continue;
    seen.add(key);
    const plain = key.replace(/_/g, ' ');
    out.push({ key, label: LABEL[key] ?? plain.charAt(0).toUpperCase() + plain.slice(1), query: raw.replace(/_/g, ' ') });
  }
  return out.slice(0, 8);
}

/** Great-circle distance in km. */
function distKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const r = Math.PI / 180;
  const a = Math.sin(((lat2 - lat1) * r) / 2) ** 2 + Math.cos(lat1 * r) * Math.cos(lat2 * r) * Math.sin(((lng2 - lng1) * r) / 2) ** 2;
  return 12742 * Math.asin(Math.min(1, Math.sqrt(a)));
}

/** Firms most like this one: same kind of firm, the same cities, a nearby HQ, the same strategies, a similar tier and size.
 *  It favours better-known firms, since the point is to suggest where else to look. */
export function similarFirms(f: Firm, all: Firm[], tiers: Map<string, TierInfo>, n = 6): Firm[] {
  const cities = new Set(f.offices.map(cityKeyOf));
  const tags = new Set(f.tags.map(canonTag).filter((t) => !QUIET.has(t)));
  const t = tiers.get(f.id);
  const w0 = firmWeight(f);
  const h0 = hqOf(f);
  const scored: { firm: Firm; s: number }[] = [];
  for (const x of all) {
    // Similar means the same kind of company: a quant firm's neighbours are quant firms.
    if (x.id === f.id || x.sector !== f.sector) continue;
    let s = x.category === f.category ? 3 : 0;
    const xc = new Set(x.offices.map(cityKeyOf));
    let shared = 0;
    for (const c of xc) if (cities.has(c)) shared++;
    s += (2.5 * shared) / Math.sqrt(cities.size * xc.size);
    const xt = new Set(x.tags.map(canonTag).filter((k) => !QUIET.has(k)));
    let both = 0;
    for (const k of xt) if (tags.has(k)) both++;
    const union = tags.size + xt.size - both;
    if (union) s += (3 * both) / union;
    // Tiers only compare on the same board (China's board measures size, not employers).
    const tx = tiers.get(x.id);
    if (t && tx && t.board === tx.board) s += Math.max(0, 2 - Math.abs(t.rank - tx.rank));
    else if (t || tx) s -= 0.5;
    if (x.hq_country === f.hq_country) s += 1.2;
    // A nearby headquarters counts beyond the country (the same metro area most).
    const hx = hqOf(x);
    if (h0 && hx) {
      const km = distKm(h0.lat, h0.lng, hx.lat, hx.lng);
      s += km < 60 ? 1.2 : km < 400 ? 0.6 : 0;
    }
    const wx = firmWeight(x);
    s += wx / 60 - Math.abs(wx - w0) / 40;
    if (s > 3) scored.push({ firm: x, s });
  }
  return scored
    .sort((a, b) => b.s - a.s)
    .slice(0, n)
    .map((x) => x.firm);
}
