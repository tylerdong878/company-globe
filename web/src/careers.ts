import { firmsReady, MERGED } from './data';
import { VERTICAL } from './vertical';

/** A firm's careers links and a snapshot of its open roles (built by scripts/build_careers.py). */
export interface Careers {
  careers: string | null;
  /** Students, campus or early-careers page. */
  students: string | null;
  jobs: number | null;
  /** Internship, graduate and other early-career roles among them. */
  early: number | null;
  /** Where the count came from: the firm's job board (greenhouse, lever, ashby) or Kadoa's dataset. */
  via: string | null;
  cities?: Record<string, number>;
  /** Month internship applications opened, per internship year: {"2026": "2025-07"}. */
  opens?: Record<string, string>;
  /** Early programs for first- and second-year students. */
  programs?: { name: string; for: string | null; when: string | null; url: string | null }[];
  /** How the firm describes its interview process, and where. */
  interview?: string;
  interviewUrl?: string | null;
  /** Month new-grad roles first appeared in the trackers. */
  newgrad?: string;
  /** The firm's own statement of its application window. */
  stated?: string;
  /** This firm's snapshot date, when older than the file's `checked` (always set after loading). */
  checked?: string;
}

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

/** "2025-07" -> "July 2025". */
export const monthLabel = (ym: string) => {
  const [y, m] = ym.split('-').map(Number);
  return m >= 1 && m <= 12 ? `${MONTHS[m - 1]} ${y}` : ym;
};

export interface CareersData {
  checked: string;
  about: string;
  firms: Map<string, Careers>;
}

export async function loadCareers(): Promise<CareersData | null> {
  const parts = await Promise.all(
    VERTICAL.parts.map(async (v) => {
      try {
        if (!v.careersUrl) return null;
        const res = await fetch(v.careersUrl);
        if (!res.ok) return null;
        return await res.json();
      } catch {
        return null;
      }
    }),
  );
  const got = parts.filter(Boolean);
  if (!got.length) return null;
  const firms = new Map<string, Careers>();
  // Each firm carries its own snapshot date, so a card shows when its own board was read.
  for (const j of got) {
    for (const [id, c] of Object.entries(j.firms as Record<string, Careers>)) firms.set(id, { ...c, checked: c.checked ?? j.checked });
  }
  // A company merged across datasets uses whichever copy's careers data there is.
  await firmsReady;
  for (const [id, to] of MERGED) if (!firms.has(to) && firms.has(id)) firms.set(to, firms.get(id)!);
  const checked = got.map((j) => j.checked as string).sort().at(-1) ?? '';
  return { checked, about: got[got.length - 1].about, firms };
}

const BOARDS: Record<string, string> = {
  greenhouse: 'Greenhouse',
  lever: 'Lever',
  ashby: 'Ashby',
  workday: 'Workday',
  smartrecruiters: 'SmartRecruiters',
  workable: 'Workable',
  icims: 'iCIMS',
  personio: 'Personio',
  moka: 'Moka',
  successfactors: 'SAP SuccessFactors',
  'sap successfactors': 'SAP SuccessFactors',
  phenom: 'Phenom',
  eightfold: 'Eightfold',
  oracle: 'Oracle',
  taleo: 'Taleo',
  teamtailor: 'Teamtailor',
};

/** Where a role count came from, for the snapshot line. */
export const viaLabel = (via: string | null) => {
  if (via === 'kadoa') return 'Kadoa’s open quant jobs data';
  const name = via ? BOARDS[via.toLowerCase()] : undefined;
  return name ? `the firm’s job board (${name})` : 'the firm’s own job board';
};
