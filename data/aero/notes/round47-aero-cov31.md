# aero_cov31 (wave 47) notes

Run 09:41-09:45 UTC (by `date -u`). The coordinator called wrap-up at about 09:45 (usage budget), so I stopped fetching at once and
stopped my one background process (task b87df51va, a crawl of four firm sites) by its ID before it printed any page data.
Every request went through work/lib.py (wave 46's wrapper, path changed, wave-47 refusal list added to the barred list): robots.txt via
t.robots before each host, curl without -L, each redirect hop checked against the barred list and the domain-level refusal memory
(work/refused.json). Web searches used: 0 of 2. Wikipedia: none. dl/ holds only the robots cache; no pages were saved.

## Records
- raw.jsonl: 0 (no firm's own site was read before wrap-up, so nothing could be verified).
- review.jsonl: none.
- rejected.tsv: 3 rows (1AU Technologies, Cambridge Aerospace, Foundry Robotics: all barred or refusing us).

## defenserounds.com sweep (done)
- work/dr.py read all 22 pages of defenserounds.com/deals/ (robots.txt allowed; every page HTTP 200) into work/dr_rows.jsonl:
  218 rows, Dec 26 back to about July 2026. work/flt.py filters equity rounds of USD 50M+ and screens names against ../known_*.tsv,
  prior rejected files and prior outputs (note: its name normaliser gave false matches "Cambridge Aerospace" -> known_pins "Cambridge"
  and "Foundry Robotics" -> known_ai "Mithril"; both firms are barred anyway).
- Already held: Auterion, Method Security (ai), Kepler Communications, Quandela (quantum), Agon (ai), Ramon.Space, Tiberius Aerospace,
  Uforce, Gallatin AI, Mach Industries, ICEYE, Kraken Technology Group, Amca, Overland AI. Funds (JFL Equity Investors VII, AE Ventures
  Fund III) skipped. TAT Technologies, Onodrim Industries, Senra Systems, Antares are in rejected_before and were not re-checked.

## Not reached (start here; leads with source facts already read on defenserounds.com deal pages, 2026-12-26)
- **Elroy Air** (elroyair.com, robots.txt fetched and allows us): SPAC merger with Inflection Point VII closed 2026-12-02, trading on
  Nasdaq as ELRY from 2026-12-03 (deal page cites elroyair.com/company/news/press-releases/elroy-air-and-inflection-point-complete-
  business-combination). Listing with aerospace as main business meets criterion 1 now (earlier waves rejected it for no headcount or
  funding total). An earlier wave saw HQ "415 East Grand Ave #201, South San Francisco" in its JSON-LD. Category aircraft (Chaparral
  hybrid-electric VTOL cargo drone). Read the press release and the site's JSON-LD, then write it.
- **Quantum Space** (own site is www.quantumspaceinc.com, robots.txt fetched and allows us; earlier waves tried www.quantum.space, which
  redirects elsewhere): SPAC merger with Inflection Point VI set to close 2026-11-23, NYSE listing as QSPC; Ranger maneuverable
  spacecraft. Confirm the close on its own site (blog post quantum-space-a-leading-space-defense-and-orbital-mobility-company-to-go-
  public-via-merger-with-inflection-point-acquisition-corp-vi) and its HQ.
- **Westmag** (westmag.com, robots.txt fetched and allows us): South San Francisco maker of drone motors and robot actuators; $80M
  Series A co-led by a16z and Lightspeed announced 2026-12-14, "Total raised $94M since 2025" (defenserounds deal page, source
  westmag.com/series-a), so criterion 3 looks met. Likely category propulsion_systems. Read westmag.com/series-a for the total and HQ.
- **Arxis** (aerospace and defense components, listed; Arcline affiliates sold 17.1M shares at $52 on 2026-12-09). The deal page's only
  source is an SEC 8-K (not usable); its own site (arxis.com?) was not contacted.
- **Xage Security** ($65M growth equity led by GI Partners, 2026-12-09): scope not checked (likely a cybersecurity firm, not flight
  hardware).
- **Atomic Industries** ($1.125B conditional loan commitment, 2026-12-18): debt, not equity; scope not checked.
- Norwegian legal-name screen (Eidsvoll Electronics, Vinghøg, Nordic Air Defence): not started.
- From earlier waves, still open: Covenant's own website (Business Wire release not read), VMZ Sopot headcount, Wingtra founding year.

## For a human to check
- Nothing written this wave. The three leads above (Elroy Air, Quantum Space, Westmag) look like solid records for the next agent.

## Refusals and blocks met
- None. defenserounds.com answered 24 requests normally; robots.txt for elroyair.com, westmag.com and www.quantumspaceinc.com was
  fetched without problems (no page requests reached them before the stop). work/refused.json gained no entries.
