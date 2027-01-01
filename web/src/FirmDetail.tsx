import { useRef, useState } from 'react';
import { CAT, cityCountOf, otherMembers, type Firm, type LogoIndex, type Office } from './data';
import { SECTOR_LABEL, VERTICAL } from './vertical';
import { displayAddress, fmtInt, hostOf, sizeFigure, sizeLabelOf, UNITS } from './format';
import Logo from './Logo';
import OfficeMix from './charts/OfficeMix';
import { monthLabel, viaLabel, type Careers } from './careers';
import { STATUSES, type AppStatus } from './saved';
import { shownTags } from './similar';
import { stabilityText, type TierInfo } from './tiers';
import { openCityOf } from './explore';
import { useThemedColor } from './theme/useTheme';
import './features.css';

interface Props {
  firm: Firm;
  logos: LogoIndex;
  /** Label for the close/back control, e.g. "Back to the list". */
  backLabel: string;
  onClose: () => void;
  onOffice: (o: Office) => void;
  /** Hovering an office row rings that office on the map. */
  onOfficeHover: (o: Office | null) => void;
  onShowAll: () => void;
  /** Label for onShowAll; by default "Show all N offices" (only shown for firms with several offices). */
  showAllLabel?: string;
  /** The firm's place in the tier list, if it has one. */
  tier?: TierInfo;
  /** Open the tier list (omitted when it's already showing). */
  onTiers?: () => void;
  /** On the viewer's shortlist. */
  saved?: boolean;
  onSave?: () => void;
  /** Where the viewer is with this firm, once saved. */
  status?: AppStatus;
  onStatus?: (s: AppStatus | '') => void;
  /** Careers links and open roles, when known. */
  careers?: Careers;
  /** When the open-role counts were taken. */
  careersChecked?: string;
  /** Firms like this one, with their tier, and what picking one does. */
  similar?: { firm: Firm; tier?: TierInfo }[];
  onFirm?: (f: Firm) => void;
  /** Search the list for a tag (the tags are buttons only when this is given). */
  onTag?: (query: string) => void;
  /** Picked to compare (the Compare tray), and a way to add or take it out. */
  inCmp?: boolean;
  onCmp?: () => void;
}

// Early programs listed before "Show all".
const PROGRAMS_SHOWN = 3;
// Office countries shown as chips before "+N more".
const COUNTRIES_SHOWN = 7;

const REGIONS = [
  { key: 'americas', label: 'Americas' },
  { key: 'emea', label: 'Europe, Middle East & Africa' },
  { key: 'apac', label: 'Asia-Pacific' },
] as const;

// By longitude, which is good enough for office cities (Dubai and Tel Aviv fall in EMEA, Mumbai in Asia-Pacific).
const regionOf = (o: Office) => (o.lng < -25 ? 'americas' : o.lng < 62 ? 'emea' : 'apac');

const CONFIDENCE: Record<Firm['confidence'], string> = {
  high: 'Confirmed by the firm’s own site plus a regulator or second source.',
  medium: 'Confirmed by one good source.',
  low: 'Thin evidence; not yet verified.',
};

/** A place card: sticky header (back, logo, name), an action row, then facts, description and offices. */
export default function FirmDetail({ firm, logos, backLabel, onClose, onOffice, onOfficeHover, onShowAll, showAllLabel, tier, onTiers, saved, onSave, status, onStatus, careers, careersChecked, similar, onFirm, onTag, inCmp, onCmp }: Props) {
  const [copied, setCopied] = useState(false);
  const tc = useThemedColor();
  // Narrow the office list to one country (firms with offices in several).
  const [inCountry, setInCountry] = useState<string | null>(null);
  const [allPrograms, setAllPrograms] = useState(false);
  const [allCountries, setAllCountries] = useState(false);
  const tierRef = useRef<HTMLDivElement>(null);
  const tags = shownTags(firm);
  const programs = careers?.programs ?? [];
  const cat = CAT[firm.category];
  // Offices per country, most first, for the country chips over the office list.
  const byCountry = [...firm.offices.reduce((m, o) => m.set(o.country, (m.get(o.country) ?? 0) + 1), new Map<string, number>())].sort(
    (a, b) => b[1] - a[1] || a[0].localeCompare(b[0]),
  );
  const listed = inCountry ? firm.offices.filter((o) => o.country === inCountry) : firm.offices;
  const hq = listed.filter((o) => o.is_hq);
  const rest = listed.filter((o) => !o.is_hq);
  // Open roles by office city, where the job board names cities (a careers snapshot).
  const rolesIn = (o: Office) => {
    const c = careers?.cities;
    if (!c) return 0;
    const city = o.city.toLowerCase();
    let n = 0;
    for (const [k, v] of Object.entries(c)) {
      const key = k.toLowerCase();
      if (key === city || key.startsWith(`${city} `) || key.startsWith(`${city},`) || key.startsWith(`${city} (`)) n += v;
    }
    return n;
  };
  const wiki = firm.sources.find((u) => /wikipedia\.org\/wiki\//.test(u));
  // Group the other offices by region once there are enough of them to need it (HQ always first).
  const groups = REGIONS.map((r) => ({
    label: r.label,
    offices: rest.filter((o) => regionOf(o) === r.key).sort((a, b) => a.country.localeCompare(b.country) || a.city.localeCompare(b.city)),
  })).filter((g) => g.offices.length);
  const grouped = rest.length >= 4 && groups.length > 1;
  const countries = new Set(firm.offices.map((o) => o.country)).size;
  const aum = sizeFigure(firm);
  const aumLabel = firm.aum_basis === 'regulatory' ? 'AUM (gross)' : firm.aum_basis === 'band_floor' ? 'AUM (at least)' : aum?.listed ? 'Ownership' : sizeLabelOf(firm);
  const stats: [string, string | null, string?][] = [
    ['Founded', firm.founded ? String(firm.founded) : null],
    // An AI firm's funding note is printed under the facts, so it needs no tooltip as well.
    [aumLabel, aum?.listed ? 'Public' : (aum?.text ?? null), firm.sector !== 'quant' && firm.funding_note ? undefined : aum?.title],
    ['Employees', fmtInt(firm.employees)],
    ...(firm.parent ? ([['Part of', firm.parent]] as [string, string][]) : []),
  ];

  // Short lists the sources name: what it sells, its model families, who started it.
  const facts = ([
    ['Products', firm.products],
    ['Models', firm.notable_models],
    [firm.founders?.length === 1 ? 'Founder' : 'Founders', firm.founders],
  ] as [string, string[] | undefined][]).filter((x): x is [string, string[]] => !!x[1]?.length);
  const approx = firm.offices.filter((o) => o.precision === 'city').length;

  const officeRow = (o: Office) => (
    <li key={`${o.city}|${o.country_code}|${o.site ?? ''}`} className="fx-office">
      <button
        onClick={() => onOffice(o)}
        onMouseEnter={() => onOfficeHover(o)}
        onFocus={() => onOfficeHover(o)}
        onBlur={() => onOfficeHover(null)}
        title="Zoom the map to this office"
      >
        <span className="office-city">
          <span className="oc-name">
            {o.city}
            {o.site ? ` · ${o.site}` : ''}
            {o.region && o.country_code === 'US' ? `, ${o.region}` : ''}
          </span>
          <span className="muted">, {o.country}</span>
          {o.is_hq && <span className="badge">HQ</span>}
          {rolesIn(o) > 0 && (
            <span className="office-roles" title={`Open roles in ${o.city} on the careers snapshot`}>
              {rolesIn(o).toLocaleString()} open
            </span>
          )}
        </span>
        {o.address && (
          <span className="office-addr">
            {displayAddress(o.address)}
            {o.precision === 'city' && (
              <span className="pin-approx" title="The pin sits at the city centre: this address hasn't been placed on the map yet">
                {' '}
                · approximate pin
              </span>
            )}
          </span>
        )}
      </button>
      {/* Every company with an office in this city (features.ts opens the city panel). */}
      <button className="fx-office-city" onClick={() => openCityOf(o)} aria-label={`Every company in ${o.city}`} title={`Every company with an office in ${o.city}`}>
        City
        <svg viewBox="0 0 12 12" aria-hidden="true">
          <path d="M4.5 2.5 8 6l-3.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </li>
  );

  const copyLink = async () => {
    const url = `${location.origin}${location.pathname}#firm=${encodeURIComponent(firm.id)}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      window.prompt('Copy this link', url);
    }
  };

  return (
    <div className="firm-body" aria-label={`${firm.name} details`}>
      <div className="firm-top">
        <button className="back-link" onClick={onClose}>
          ← {backLabel}
        </button>
        <div className="firm-head">
          <Logo firm={firm} logos={logos} size={44} />
          <div className="firm-title">
            <h2>{firm.name}</h2>
            {firm.native_name && <p className="native">{firm.native_name}</p>}
            <p className="cat">
              <span className="cat-item">
                <span className="swatch" style={{ background: tc(cat.color) }} />
                <span>
                  {VERTICAL.key === 'all' && <span className="fd-ds">{SECTOR_LABEL[firm.sector]}</span>}
                  {cat.label}
                </span>
              </span>
              {/* A company in several datasets (combined view) names its category in each. Each is its own unit, so a
                  wrapped line never starts with a separator. */}
              {otherMembers(firm).map((m) => (
                <span key={m.sector} className="cat-item cat-also" title={`Also in the ${SECTOR_LABEL[m.sector]} dataset`}>
                  <span className="swatch" style={{ background: tc(CAT[m.category].color) }} />
                  <span>
                    <span className="fd-ds">{SECTOR_LABEL[m.sector]}</span>
                    {CAT[m.category].label}
                  </span>
                </span>
              ))}
              {tier && (
                <button
                  className="tier-chip"
                  onClick={() => tierRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })}
                  title={`Tier ${tier.tier} on the ${tier.board.toLowerCase()} tier list: see why`}
                >
                  <span className={`tier-badge mini t-${tier.rank}`}>{tier.tier}</span>
                  {tier.board === 'Global' ? 'tier' : `${tier.board} tier`}
                </button>
              )}
            </p>
            <p className="fd-hq">
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M8 14.5s4.5-4.2 4.5-8a4.5 4.5 0 1 0-9 0c0 3.8 4.5 8 4.5 8Z" fill="none" stroke="currentColor" strokeWidth="1.4" />
                <circle cx="8" cy="6.5" r="1.6" fill="currentColor" />
              </svg>
              <span>
                <span className="sr-only">Headquarters: </span>
                {firm.hq_city}, {firm.hq_country}
              </span>
            </p>
          </div>
          <button className="icon-btn close" onClick={onClose} aria-label="Close">
            ×
          </button>
        </div>
      </div>

      <div className="firm-actions">
        {firm.website && (
          <a className="btn primary" href={firm.website} target="_blank" rel="noopener noreferrer" title={hostOf(firm.website)}>
            Website ↗
          </a>
        )}
        {careers?.careers && (
          <a className="btn" href={careers.careers} target="_blank" rel="noopener noreferrer">
            Careers ↗
          </a>
        )}
        {onSave && (
          <button className={`btn save${saved ? ' on' : ''}`} onClick={onSave} aria-pressed={!!saved} title={saved ? 'Remove from your shortlist' : 'Add to your shortlist (kept in this browser)'}>
            {saved ? '★ Saved' : '☆ Save'}
          </button>
        )}
        {saved && onStatus && (
          <select className={`btn status-select${status ? ` s-${status}` : ''}`} value={status ?? ''} onChange={(e) => onStatus(e.target.value as AppStatus | '')} aria-label="Your application status" title="Your application status (kept in this browser)">
            {STATUSES.map((s) => (
              <option key={s.key} value={s.key}>
                {s.label}
              </option>
            ))}
          </select>
        )}
        {onCmp && (
          <button className={`btn${inCmp ? ' on' : ''}`} onClick={onCmp} aria-pressed={!!inCmp} title={inCmp ? 'Take it out of Compare (C)' : 'Add it to Compare, to see it side by side with others (C)'}>
            {inCmp ? '✓ Comparing' : '+ Compare'}
          </button>
        )}
      </div>
      {/* Secondary actions: quieter, on one line under the main buttons. */}
      <div className="firm-links">
        {showAllLabel ? (
          <button onClick={onShowAll}>{showAllLabel}</button>
        ) : (
          firm.offices.length > 1 && <button onClick={onShowAll}>Show all {firm.offices.length} offices on the map</button>
        )}
        {wiki && (
          <a href={wiki} target="_blank" rel="noopener noreferrer" title="Its Wikipedia article (one of its sources)">
            Wikipedia ↗
          </a>
        )}
        <button onClick={copyLink} aria-live="polite">
          {copied ? 'Link copied' : 'Copy link'}
        </button>
      </div>

      {/* The key facts first, so the card can be scanned before it is read. */}
      <dl className="stats">
        {stats.map(([k, v, note]) => (
          <div key={k} className={k === 'Part of' ? 'wide' : undefined}>
            <dt>{k}</dt>
            <dd title={note}>
              {v ?? <span className="muted">—</span>}
              {v && note && <span className="note-mark"> ⓘ</span>}
            </dd>
          </div>
        ))}
      </dl>
      {firm.sector !== 'quant' && firm.funding_note && <p className="fine funding-note">{firm.funding_note}</p>}
      {firm.aum_usd_bn == null && firm.category === 'prop_trading' && (
        <p className="fine">Prop and market-making firms trade their own capital, so AUM doesn’t apply.</p>
      )}
      {firm.aum_basis === 'regulatory' && (
        <p className="fine">
          AUM is the SEC’s regulatory figure, which counts borrowed money too. A leveraged fund’s own capital can be a fraction of it.
        </p>
      )}
      {firm.aum_basis === 'band_floor' && <p className="fine">AUM is the bottom of the firm’s size band in China’s fund-manager register.</p>}

      <h3 className="fd-h">Overview</h3>
      <p className="desc">{firm.description}</p>
      {tags.length > 0 && (
        <ul className="tags" aria-label="What it trades">
          {tags.map((t) => (
            <li key={t.key}>
              {onTag ? (
                <button onClick={() => onTag(t.query)} title={`List every firm tagged “${t.label.toLowerCase()}”`}>
                  {t.label}
                </button>
              ) : (
                <span>{t.label}</span>
              )}
            </li>
          ))}
        </ul>
      )}
      {facts.length > 0 && (
        <dl className="kv">
          {facts.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>
                {v.map((x, i) => (
                  <span key={i}>
                    {i > 0 && ' · '}
                    {/* Keep each name on one line; long product names may still wrap. */}
                    <span className={x.length <= 28 ? 'kv-item' : undefined}>{x}</span>
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      )}

      {tier && (
        <div className="tier-line" ref={tierRef}>
          <span className={`tier-badge t-${tier.rank}`}>{tier.tier}</span>
          <p>
            <b>
              Tier {tier.tier} on the {tier.board.toLowerCase()} tier list.
            </b>{' '}
            {tier.why} <span className="muted">{stabilityText(tier)}</span>
            {tier.elsewhere.length > 0 && (
              <span className="muted"> Also {tier.elsewhere.map((x) => `${x.tier} in ${x.board}`).join(', ')}.</span>
            )}
            {onTiers && (
              <>
                {' '}
                <button className="link" onClick={onTiers}>
                  See the tier list
                </button>
              </>
            )}
          </p>
          {tier.facts.length > 0 && (
            <dl className="tier-facts">
              {tier.facts.map((x) => (
                <div key={x.label}>
                  <dt>{x.label}</dt>
                  <dd>
                    {x.text}{' '}
                    <a className="muted" href={x.url} target="_blank" rel="noopener noreferrer" title={x.note ?? undefined}>
                      {x.note ? `${x.note} · ` : ''}
                      {x.source}
                    </a>
                  </dd>
                </div>
              ))}
            </dl>
          )}
          <details>
            <summary>Where the sources place it</summary>
            <ul>
              {tier.evidence.map((e) => (
                <li key={e.url + e.placed}>
                  <a href={e.url} target="_blank" rel="noopener noreferrer">
                    {e.publisher}
                  </a>{' '}
                  <span className="muted">({e.date.slice(0, 4)})</span>: {e.placed}
                </li>
              ))}
            </ul>
          </details>
        </div>
      )}

      <h3 className="fd-h">
        {/* Several sites in one city: "27 in 24 cities, 12 countries" (distinct cities, not sites). */}
        Offices <span className="muted">{firm.offices.length}{cityCountOf(firm) < firm.offices.length
          ? ` in ${cityCountOf(firm)} ${cityCountOf(firm) === 1 ? 'city' : 'cities'}${countries > 1 ? `, ${countries} countries` : ''}`
          : countries > 1 ? ` in ${countries} countries` : ''}</span>
      </h3>
      {firm.offices.length >= 3 && <OfficeMix firm={firm} country={inCountry} onCountry={setInCountry} />}
      {byCountry.length > 1 && firm.offices.length >= 4 && (
        <div className="office-countries" role="group" aria-label="Show offices in one country">
          <button className={!inCountry ? 'on' : undefined} aria-pressed={!inCountry} onClick={() => setInCountry(null)}>
            All <span className="count">{firm.offices.length}</span>
          </button>
          {/* The countries with most offices; the rest behind "+N more" (the picked one always stays visible). */}
          {byCountry
            .filter(([c], i) => allCountries || i < COUNTRIES_SHOWN || c === inCountry)
            .map(([c, n]) => (
              <button key={c} className={inCountry === c ? 'on' : undefined} aria-pressed={inCountry === c} onClick={() => setInCountry(inCountry === c ? null : c)}>
                {c} <span className="count">{n}</span>
              </button>
            ))}
          {byCountry.length > COUNTRIES_SHOWN + 1 && (
            <button className="more-countries" onClick={() => setAllCountries((x) => !x)} aria-expanded={allCountries}>
              {allCountries ? 'Fewer' : `+${byCountry.length - COUNTRIES_SHOWN} more`}
            </button>
          )}
        </div>
      )}
      <ul className="offices" onMouseLeave={() => onOfficeHover(null)}>
        {hq.map(officeRow)}
        {grouped
          ? groups.map((g) => (
              <li key={g.label} className="office-group">
                <span className="office-region">{g.label}</span>
                <ul>{g.offices.map(officeRow)}</ul>
              </li>
            ))
          : groups.flatMap((g) => g.offices).map(officeRow)}
      </ul>
      {approx > 0 && (
        <p className="fine">
          {approx === firm.offices.length
            ? firm.offices.length === 1
              ? 'The pin sits at the city centre: the street address isn’t mapped yet.'
              : 'Pins sit at each city’s centre: street addresses aren’t mapped yet.'
            : `${approx} of these pins sit at the city centre, where the street address isn’t mapped yet.`}
        </p>
      )}

      {careers && (careers.jobs || careers.students || careers.opens || careers.programs?.length || careers.interview || careers.stated) && (
        <div className="hiring">
          <h3 className="fd-h">Hiring</h3>
          {/* Short labelled lines rather than paragraphs, so the counts and links can be read at a glance. */}
          <dl className="kv hire-kv">
            {careers.jobs ? (
              <div>
                <dt>Open roles</dt>
                <dd>
                  <b>{careers.jobs.toLocaleString()}</b>
                </dd>
              </div>
            ) : null}
            {careers.jobs && careers.early ? (
              <div>
                <dt>Early career</dt>
                <dd>
                  <b>{careers.early.toLocaleString()}</b> <span className="muted">internship or graduate</span>
                </dd>
              </div>
            ) : null}
            {careers.jobs && careers.cities && Object.keys(careers.cities).length > 1 ? (
              <div>
                <dt>Top cities</dt>
                <dd>
                  {Object.entries(careers.cities)
                    .slice(0, 3)
                    .map(([c, n], i) => (
                      <span key={c} className="kv-item">
                        {i > 0 && <span className="muted"> · </span>}
                        {c} <span className="muted">{n}</span>
                      </span>
                    ))}
                </dd>
              </div>
            ) : null}
            {(careers.careers || careers.students) && (
              <div>
                <dt>Apply</dt>
                <dd>
                  {careers.careers && (
                    <a className="kv-item" href={careers.careers} target="_blank" rel="noopener noreferrer">
                      Careers page ↗
                    </a>
                  )}
                  {careers.careers && careers.students && <span className="muted"> · </span>}
                  {careers.students && (
                    <a className="kv-item" href={careers.students} target="_blank" rel="noopener noreferrer">
                      Students and internships ↗
                    </a>
                  )}
                </dd>
              </div>
            )}
            {careers.opens && (
              <div>
                <dt>Internships open</dt>
                <dd title="When roles reached public internship trackers; the real opening can be a few weeks earlier">
                  {Object.entries(careers.opens)
                    .map(([year, ym]) => `${monthLabel(ym)} (for ${year})`)
                    .join('; ')}
                </dd>
              </div>
            )}
            {careers.newgrad && (
              <div>
                <dt>New-grad roles</dt>
                <dd>from {monthLabel(careers.newgrad)}</dd>
              </div>
            )}
            {careers.stated && (
              <div>
                <dt>Firm says</dt>
                <dd>{careers.stated}</dd>
              </div>
            )}
            {careers.interview && (
              <div>
                <dt>How they hire</dt>
                <dd>
                  {careers.interview}{' '}
                  {careers.interviewUrl && (
                    <a href={careers.interviewUrl} target="_blank" rel="noopener noreferrer">
                      The firm’s page ↗
                    </a>
                  )}
                </dd>
              </div>
            )}
          </dl>
          {programs.length > 0 && (
            <ul className="programs">
              {(allPrograms ? programs : programs.slice(0, PROGRAMS_SHOWN)).map((p) => (
                <li key={p.name}>
                  {p.url ? (
                    <a href={p.url} target="_blank" rel="noopener noreferrer">
                      {p.name} ↗
                    </a>
                  ) : (
                    p.name
                  )}
                  <span className="muted">{[p.for, p.when].filter(Boolean).join(', ')}</span>
                </li>
              ))}
              {programs.length > PROGRAMS_SHOWN && (
                <li className="more-li">
                  <button className="link" onClick={() => setAllPrograms((x) => !x)} aria-expanded={allPrograms}>
                    {allPrograms ? 'Show fewer programs' : `Show all ${programs.length} programs`}
                  </button>
                </li>
              )}
            </ul>
          )}
          {(careers.jobs || careers.opens) && (
            <p className="fine">
              {careers.jobs ? `Role counts: a snapshot${(careers.checked ?? careersChecked) ? ` of ${careers.checked ?? careersChecked}` : ''} from ${viaLabel(careers.via)}. ` : ''}
              {careers.opens ? 'Opening dates are when roles reached public internship trackers, which can be a few weeks late.' : ''}
            </p>
          )}
        </div>
      )}

      {similar && similar.length > 0 && onFirm && (
        <>
          <h3 className="fd-h">Similar {UNITS}</h3>
          <ul className="similar">
            {similar.map(({ firm: x, tier: xt }) => (
              <li key={x.id}>
                <button onClick={() => onFirm(x)}>
                  <Logo firm={x} logos={logos} size={28} />
                  <span className="sim-main">
                    <span className="sim-name">
                      {x.name}
                      {xt && <span className={`tier-badge mini t-${xt.rank}`}>{xt.tier}</span>}
                    </span>
                    <span className="muted">
                      {CAT[x.category].short} · {x.hq_city}
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </>
      )}

      {firm.aliases.length > 0 && (
        <>
          <h3 className="fd-h">Also known as</h3>
          <p className="aliases">{firm.aliases.join(' · ')}</p>
        </>
      )}

      <details className="sources">
        <summary>
          Sources ({firm.sources.length}) · confidence {firm.confidence}
        </summary>
        <p className="fine">{CONFIDENCE[firm.confidence]}</p>
        <ul>
          {firm.sources.map((s) => (
            <li key={s}>
              <a href={s} target="_blank" rel="noopener noreferrer">
                {hostOf(s)}
              </a>
            </li>
          ))}
        </ul>
      </details>
    </div>
  );
}
