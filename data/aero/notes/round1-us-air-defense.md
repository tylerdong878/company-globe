# us_air_defense, round 1: notes

**Output:** `raw.jsonl` has 83 records (28 defense_tech, 21 propulsion_systems, 17 defense_prime, 17 aircraft) with
276 offices, 44 of them geocoded to the building by the US Census geocoder; `rejected.tsv` has 84 rows.
`build.py` regenerates `raw.jsonl` from `specs_a.py` / `specs_b.py` (it rewrites the file, so it was written in one
pass rather than appended).

All fetching went through `t.py` (a copy of the shared fetcher with its cache moved inside this folder and a hard
block list for the barred and blocking hosts). robots.txt was read and obeyed for every host, at least 1.1 s per
host, User-Agent `company-globe-research/0.1`. Raw downloads (SIPRI xlsx, NatSec100 PDF) were parsed with
`python -I` and deleted; only parsed values are kept (`leads.json`, `natsec.json`, `wiki.json`, `sites.json`,
`bulk2.json`, `geo_cache.json`, `wtext_cache.json`). No web searches were used.

## Sources and how reliable they were

- **SIPRI Top 100, 2025 sheet** (`https://www.sipri.org/sites/default/files/SIPRI-Top-100-2002-2025.xlsx`,
  retrieved December 2026): clean. US companies on it are cited for criterion 1. General Atomics and Sierra
  Nevada are not on it (private, no data); they are in on headcount (GA states over 14,000 employees; SNC's
  Wikipedia infobox gives 5,000 for 2022, figure not copied because no dated citation could be read).
- **2026 NatSec100 report PDF** (`https://www.natsec100.org/s/2026-NatSec100-Report-WEB.pdf`): its company table
  gives HQ, founding year and **"Total Capital Raised"**. The PDF's text layer jumbles rows at each page break
  (rows 1-12 and the first row of each page mix values from neighbouring rows). Totals were copied only for rows
  whose line reads cleanly and repeats identically (Skydio, Hermeus, Epirus, CHAOS, Zipline,
  Defense Unicorns, Ursa Major, Firestorm, Divergent, Boom, Saildrone, Machina, Vannevar, Overland, Forterra,
  Onebrief, JetZero, X-Bow, Air/Govini). Not used for Anduril, Saronic, Shield AI or Castelion (jumbled rows).
  "Total capital raised" may include debt; the schema asks for equity, so a human may want to relabel or null
  these. The totals predate rounds announced later in 2026 (e.g. Hermeus's April 2026 Series C may or may not
  be included). Picogrid's NatSec total ($12M) contradicts its $45M Series A on FinSMEs; it is rejected anyway.
- **a16z American Dynamism 50 2026** (`https://a16z.com/american-dynamism-50-2026/`): HQ and founding years for
  Anduril, Castelion (2022), CHAOS (2022), Hadrian (2021), Mach (2023), Neros (2023), Forterra (2002).
- **FinSMEs** (`../fin_us.tsv` excerpts only; article pages not fetched): one round per funding_note, cited by
  post URL. The excerpt is the only evidence for HQ city of several startups.
- **Firm sites**: home, about, contact and locations pages (`sites.json`, `bulk2.json`). JSON-LD addresses used
  where present. Employee figures were taken only where the firm states them (Boeing, HII, Leidos, BWXT,
  Curtiss-Wright, General Atomics, Oshkosh Defense, Textron, Honeywell Aerospace, Joby).
- **data.sec.gov submissions JSON**: business address and ticker for listed firms (not www.sec.gov).
- **Job boards** (Greenhouse, Lever, Ashby APIs, read 2026-12-07): offices where 2+ non-remote postings name a
  city; `itar` tag where most postings require U.S. person status. Boards were accepted only when the postings
  name the firm (checked by text match). The Ashby board `boom` (9 Austin jobs) is not Boom Supersonic's and was
  ignored.
- **Wikipedia /wiki/ pages**: founded, founders, HQ, products and city-centre pins. Infobox employee figures were
  not copied unless the cited source could be read and was not a barred or blocking host (most cite 10-K filings
  on www.sec.gov, so they were left null).
- **US Census geocoder** for street addresses (exact house-number match only, benchmarks Public_AR_Current, then
  ACS2026 and Census2020); everything else is a city pin from the existing datasets' city pins or the city's
  English Wikipedia page.

## Blocked or not reachable

- northropgrumman.com, hexcel.com, triumphgroup.com: robots.txt disallows us. Northrop and Hexcel records use
  SEC, SIPRI and Wikipedia only (HQ office only).
- transdigm.com and hondajet.com: 403. heico.com: 202 bot challenge. divergent3d.com and cambium: robots.txt did
  not answer, so not fetched. Not retried, not worked around.
- lockheedmartin.com/en-us/index.html returned 301 without a final page; the root page loaded but lists no
  sites, so Lockheed has its HQ only.
- Big primes' locations pages are mostly script-rendered: Boeing, Lockheed, Northrop, L3Harris, GE Aerospace,
  Leidos, Textron and Howmet records carry the HQ (plus business-unit HQs where the firm names them: RTX, HII,
  GD's Groton). A later round could add plant lists from these firms' state/community pages.

## Borderline calls for a human

- **Palantir** (defense_tech, SIPRI 2025 #93) founded 2003; kept for its SIPRI listing and military software.
  Its HQ is the SEC business address in Aventura, FL (Wikipedia says Miami).
- **Leidos** kept as defense_prime (SIPRI #19) though much of it is IT services; CACI, SAIC, Booz Allen, KBR,
  Amentum, V2X and Parsons were rejected as services firms. Teledyne and Curtiss-Wright kept as defense_prime.
- **Oshkosh Defense** recorded as a division of Oshkosh Corporation (SIPRI #76) under criterion 4 by analogy.
- **Wisk Aero**: its own site still names Boeing as parent; Archer signed to buy Wisk, Insitu and SkyGrid in
  August 2026 with closing expected by end-2026. Update parent when it closes.
- **Shield AI** appears as "Shield" in its newer copy and on FinSMEs (Echodyne acquisition pending).
- **Govini** now presents itself as **Air** (air.ai, JSON-LD alternateName Govini); recorded as "Air".
- **Hermeus** HQ: JSON-LD gives 3401 Jack Northrop Ave, Hawthorne; Wikipedia says Atlanta, NatSec and FinSMEs
  say Los Angeles. Hawthorne used.
- **Defense Unicorns** HQ: NatSec100 2026 says Colorado Springs, FinSMEs (Jan 2026) says San Antonio.
  Colorado Springs used.
- **CHAOS Industries** HQ: NatSec and FinSMEs say Los Angeles; most job postings are in El Segundo (added as an
  office). Founded left null: NatSec says 2020, AD50 says 2022.
- **Vatn Systems** HQ Portsmouth, RI (FinSMEs); postings are in Bristol, RI (office).
- **Smack Technologies**: FinSMEs gave El Segundo (Mar 2026) then Austin (Aug 2026); Austin used.
- **Heaviside Industries**: no website identified (heaviside.com is an unrelated health firm); facts from its Ashby
  board and FinSMEs. website left null.
- **BWX Technologies**: the Erwin, TN fuel site was left out as sensitive. Onebrief's postings at military bases
  were not pinned. Merlin's Bedford, MA test site (Hanscom Field) was left out. X-Bow's Indian Head and Stennis
  mentions were left out.
- Anduril has no funding figure: no clean stated total in our sources.

## Notability evidence to confirm

Kept as clearly established manufacturers, but no stated headcount, total or listing was fetched for: Piper
Aircraft, MD Helicopters, Williams International, Continental Aerospace Technologies, AM General (Wikipedia gives
no headcount), Robinson Helicopter (Wikipedia: 1,300, undated), Honda Aircraft (Wikipedia: 1,200+ as of October
2014) and Sierra Nevada (Wikipedia: 5,000, 2022; citation not readable). Drop them if the rule is applied strictly.

Employee figures copied from Wikipedia infoboxes only where the cited source was readable and allowed: Anduril
7,000 (2026, nytimes.com), Cirrus 3,190+ (June 2026, duluthnewstribune.com), BETA 800 (October 2024,
sevendaysvt.com). Shield AI's 1,500 (March 2026) cites a Revelio Labs workforce estimate (profile-derived data), so
it was left null; Northrop's ~95,000 cites a 10-K on www.sec.gov, left null. Mach Industries' "approximately 500
employees" is from its own Greenhouse postings.

## Data problem found in an existing dataset

`data/ai/ai_firms.json`, Saronic's office "Franklin, LA" is pinned at 35.9252, -86.8689, which is Franklin,
Tennessee. Franklin, Louisiana is at 29.7917, -91.5083 (https://en.wikipedia.org/wiki/Franklin,_Louisiana). This
dataset's Saronic record uses the Louisiana pin.

## Not reached

Merlin (Boston, autonomous flight software; record drafted but dropped: no headcount, total or post-2023 round in our
sources), Red Cat Holdings (listed drone maker; HQ not found on its site), Kaman (private, Arcline), Triumph Group (site
blocked; ownership change not checked), Echodyne (pending sale to Shield AI), Shift5 and RED 6 (NatSec totals
$181M and $110M but no round since 2023 or headcount found), Warhound ($200M seed, Dallas) and Singularity ($80M
Series A, Los Angeles) (no website found without a search), Elroy Air, Natilus, Parker Aerospace, Bollinger,
AD50 2026 defense entries CX2, Nominal, Senra Systems, Specter, Ulysses and Perennial Autonomy, and the AIA
member list (fetched, not screened).

Space rows in `fin_us.tsv` (Stoke, CesiumAstro, True Anomaly, K2, Impulse, Vast, Astranis, Varda, Xona, Muon,
Starcloud, Apex, Firefly, Sierra Space, Voyager, Northwood, Turion, Reflect Orbital, Star Catcher, Ramon.Space,
Albedo, Skylo, HawkEye 360, LeoLabs, Slingshot, SpinLaunch, Lunar Outpost, Hubble Network, Cowboy Space,
Starfish, Aalyria, Inversion, Fortastra, Tomorrow.io) were left to `us_space`.

## Rerunning

The page-text caches were trimmed after the final build. Before rerunning `build.py`, delete `wtext_cache.json`
(it refetches the Wikipedia pages); otherwise its product check drops every product.
