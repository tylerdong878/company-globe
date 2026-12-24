# ai_cov55, wave 39 (2026-12-22; 13:02-13:12 UTC)

## Outcome
- `raw.jsonl`: 1 record (Beacon Biosignals). `python -I ../check_raw_ai.py raw.jsonl` -> 0 issues.
- `rejected.tsv`: 46 lines plus header. It covers all 37 General Catalyst candidates that wave 38 left unjudged, plus the
  wave-35 A-C names (1001 AI, Accordance, AgentMail, Arga Labs, Aries, Autoscience, Bindwell, Bolna, Bridge Neurotech).
  beautiful.ai was not re-listed because wave 34 already rejected it.
- Web searches: 2 of 2 ("Manas AI total funding raised to date seed extension $50 million"; "Mandl Nirvana Insurance
  Vega Cooper General Catalyst funding total employees"). I used the summaries only to find leads. No figure in any
  record or rejection comes from them: the aggregator totals they quoted (Caplight, StartupIntros, CB Insights,
  Village.do, Simplify) were not used.
- Background processes: each launched once from this folder, and both exited on their own (`work/p1.py` PID 1753 for
  home, about and careers probes; `work/p2.py` PID 1754 for FinSMEs REST searches). The other scripts in `work/`
  (m1-m7) ran in the foreground.
  No raw downloads kept (`dl/` holds only robots files). `work/p1.jsonl` and `work/p2.jsonl` hold short extracts.

## Sources and reliability
- Beacon Biosignals (General Catalyst's "Beacon", beacon.bio; not the "Beacon Software" that wave 31 rejected):
  - beacon.bio/careers (fetched 2026-12-22): "headquartered in Boston with additional offices in Paris and New York";
    the locations list gives 22 Boston Wharf Rd, 17-21 Rue Saint-Fiacre Paris, 200 Broadway New York and 4415 Euclid
    Ave Cleveland.
  - Geocoding: the US Census geocoder matched all three US addresses by street and number. IGN Géoplateforme matched
    17 Rue Saint-Fiacre, 75002 Paris (housenumber, score 0.96).
  - beacon.bio/about: Jacob Donoghue (CEO & Co-Founder) and Jarrett Revels (CTO & Co-Founder). Its employee counter
    is drawn by JavaScript ("0 +") and is a floor anyway, so employees is null.
  - Own press releases: Nov 13, 2025 ($86M Series B; "total funding to more than $121 million") and Apr 6, 2026
    (Series B upsized to $97M; "cumulative funding to over $132 million").
  - Notability: criterion 3. The total is a floor ("over"), so funding_usd_bn is null and the figure is in
    funding_note, as wave 38 did for Deploy.
  - Not found: the founding year (null). A Greenhouse board `beaconbiosignals` exists (16 roles: Boston/Remote 11,
    New York 1, Chicago/Remote 1, Remote 3), but it is not linked from the careers page and was not needed.
- FinSMEs WordPress REST search (excerpts only, article pages not opened): reliable for round sizes, but several same-
  name hits were other firms. Octane (NYC fintech; SF cybersecurity seed), Nexus Additive, Nurix Therapeutics, Spiral
  Therapeutics and "Aries" (an S&P item) were ignored.
- The firms' own sites gave most rejection facts (Different $48M seed; Highlight $40M Series A; Graylark $10.7M;
  Transfyr $25M seed; Human Behavior $5M; Dryft $5M; Bindwell $6M).
- generalcatalyst.com/companies/<slug> pages gave website links for Accordance, Bindwell, Beacon, Autoscience and 1001 AI.

## Borderline calls for a human
- Beacon Biosignals scope: it calls itself a neurotechnology company "powering AI-driven diagnostics" and says it
  trains AI on millions of hours of EEG data. It also sells the FDA-cleared Waveband device and clinical-trial EEG
  services. I listed it as applied_ai with confidence medium. If it counts as "AI as a layer on a data or diagnostics
  business" (the SOPHiA GENETICS rule), drop it.
- Manas AI was rejected. Its own news shows a $24.6M seed (Jan 2025) and a $26M seed extension (Sep 23, 2025); the
  sum would be about $50.6M, but no source I fetched states a total, and the rules forbid adding rounds. If a human
  finds solid news stating "$50M+ total", it qualifies: AI drug discovery, HQ New York, co-founders Siddhartha
  Mukherjee, Reid Hoffman and Ujjwal Singh, site manasai.co.
- Mandl (parent of Nirvana Insurance, Vega and Cooper) was rejected on scope, as an AI-native insurer and claims and agency
  operator. Wave 31 rejected Gyde on the same grounds. Nirvana's own blog (Dec 18, 2025) gives a preemptive $100M
  Series D led by Valor, which alone passes criterion 3, and the blog list shows a $57M Series B (Oct 2023).
  Mandl JSON-LD: Mandl, Inc., 201 Spear Street Suite 220, San Francisco, founder Rushil Goel; open roles in SF and
  New York.
- NuPlay AI (formerly Nurix; nurix.ai redirects to nuplay.ai) was rejected. It has a $27.5M Series A (Aug 2025), "about
  20 people" in a 2025 news item, and acquired Verloop.io in July 2026. It announced an "Axon" model family in Dec
  2026; whether Epoch lists it was not checked.
- Highlight ($40M Series A) and Different ($48M seed, Oct 2026) are just under the $50M bar. Recheck them if they
  raise again.
- My home-page probe flagged highlightai.com/careers and spiraldb.com/careers as possible bot checks (it found
  captcha or challenge text in a 200 page). Those hosts were not contacted again.

## Blocked or not fetched
- endohealth.ai: robots.txt bars us.
- loci.ai and lume.ai: robots.txt gave no answer, so I stayed away.
- latentspace.co redirects to x.com, which bars us.
- please.ai careers goes to LinkedIn (barred). ranger.net careers redirects to jobs.lever.co (robots-denied).

## Not reached
- Aries and Bridge Neurotech: no website found (both backed by General Catalyst in 2026).
- Founded year for Beacon Biosignals.
- Story Health (storyhealth.com): only the home page answered; /about and /careers gave 404.
- The rest of the General Catalyst D-Z portfolio was outside this slice: wave 34 found it can't be reached past
  client-side paging, and only the 68 wave-37 candidates were known.
