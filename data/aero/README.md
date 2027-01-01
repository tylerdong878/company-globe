# Aerospace, space and defense dataset

**440 companies · 1,887 offices · 1,017 cities · 68 countries and territories** (11 research rounds, 2026-12-07 to 17)

Companies that design, build, launch or operate flight hardware, or build defense systems: launch providers,
satellite and spacecraft companies, aircraft and eVTOL makers, defense primes, venture-backed defense tech, and
engines and aerospace systems. `SCHEMA.md` has the inclusion rule. In short, a company must be notable, meaning any
of these:
- on SIPRI's or Defense News's top 100, or listed with aerospace or defense as its main business
- 50+ staff
- $50m+ raised with a round since 2023
- a named aerospace unit of a larger company

Airlines, MRO-only shops, government agencies and companies in Russia and Belarus are left out.

| File | What it is |
|---|---|
| `aero_firms.json` | Merged, deduplicated companies with all offices. The app loads it with `?vertical=aero`. |
| `aero_offices.csv` | One row per office. |
| `careers.json` | Careers links, job boards and open-role counts (built from `careers/careers.jsonl`). |
| `raw/*.jsonl` | Research records, one company per line, by round and region. |
| `review/*.jsonl` | Corrections applied after the merge, in filename order (same format as the other datasets). |
| `rejected/*.tsv` | Candidates and sites checked and left out, with the reason, so later rounds don't re-check them. |
| `notes/` | Each agent's research notes, with what was blocked and the calls left for a human. |

Rebuild: `python scripts/merge_firms.py --vertical aero --report`, then
`python scripts/build_careers.py --vertical aero` and `python scripts/fetch_logos.py --vertical aero`.

## Coverage

| Category | Companies |
|---|---|
| `spacecraft` | 115 |
| `defense_prime` | 114 |
| `propulsion_systems` | 64 |
| `aircraft` | 59 |
| `defense_tech` | 54 |
| `launch` | 34 |

HQ countries: US 168, China 28, India 23, France 22, Germany 22, Japan 20, UK 17, South Korea 17, Canada 12,
Spain 9, Turkey 9, others below 9.

Quality: 257 high / 182 medium / 1 low confidence. 65 records are units of larger companies or companies with a
controlling owner (`parent` set), such as Wing (Alphabet), Kawasaki's and Subaru's aerospace companies, Leonardo DRS
and Grob Aircraft (Helsing).

Fields: websites for 429 companies, headcount for 226, founding years for 387, founders for 193, products for 307,
native names for 75. 152 are listed. 57 carry the `itar` tag: at least 15% (or 20) of their job postings require US
citizenship, US-person status or a clearance.

Pins: 308 offices (148 of them HQs) are at street level, matched by an official geocoder: the US Census geocoder,
Japan GSI, Hong Kong ALS, NRCan, postcodes.io, IGN Géoplateforme, CartoCiudad, geo.admin.ch or UrbIS. The rest are
city centres from the city's English Wikipedia page.

**Sensitive sites.** No military base, naval yard, government arsenal, test range or launch site is pinned. Where a
firm runs a government-owned plant it names publicly (Lockheed's Fort Worth, Marietta and Palmdale, RTX's Tucson),
or a division sits next to an air base or arsenal (HAL's Nashik and Kanpur, Leonardo DRS in Huntsville), the office
is at the city centre only. Ukrainian and Israeli defense plants beyond the HQ are left out, as are Chinese defense
groups' non-public sites.

## Round 1 (2026-12-07)

Four agents worked by region: US space, US aircraft and defense, Europe and the rest of the world, and Asia-Pacific.
Seeds came from GCAT (Jonathan McDowell's catalogue of active space organisations), FinSMEs funding posts of USD 30m+
from 2024 to 2026 (screened from the REST API's excerpts), SIPRI's Top 100 (the US agents) and English, Chinese,
Japanese and Korean Wikipedia. Round 1 found 322 companies and rejected 261 candidates. Round 2's world agent added
the Defense News 2026 Top 100.

## Round 2 (2026-12-07 to 08)

- **Coverage:** 18 more US companies (Leonardo DRS, Triumph, Kaman, Stratolaunch, Wing, SpinLaunch, LeoLabs, Heart
  Aerospace, Havoc AI, Auterion) and 46 elsewhere (Saudi Arabian Military Industries, MKE, ARCA, WB Group, Exail,
  Terma, FN Herstal, Heckler & Koch, Aernnova, Martin-Baker, Space42, Pivdenmash, Motor Sich).
- **Sites:** 327 plants, engineering centres and offices for 50 big firms, at most 15 each, from the firms' location
  pages and Wikipedia.
- **Careers:** careers links for 202 firms, open-role counts for 77 from Greenhouse, Ashby, Lever, Personio, Gem,
  Workable and Pinpoint; 80 offices from on-site postings; 19 `itar` tags.
- **Figures:** 40 headcounts and 9 founding years, mostly from the firms' own pages and annual reports.

## Round 3 (2026-12-08)

- **Asia-Pacific coverage:** 19 more companies (NEC Space Technologies, Chang Guang Satellite, KT SAT, Korean Air's
  aerospace division, Interstellar Technologies, Jamco, Munitions India, Paras Defence).
- **Asia-Pacific fill:** careers links for 50 of round 1's 78 Asia-Pacific companies, 49 offices, and headcounts for
  Austal, AVIC, Satrec and Terra Drone.

## Round 4 (2026-12-08)

- **Figures:** 16 headcounts from annual, sustainability and BRSR reports and the firms' pages (Woodward, Astronics,
  Hanwha Aerospace, Hanwha Systems, Dassault, ASC).
- **Sites:** 77 more sites for 12 firms (Leonardo DRS, Latécoère, Saab, Chemring, HAL).
- **Careers:** links for 54 of the 83 companies rounds 2 and 3 added; 4 more `itar` tags.
- **Profiles:** products for 178 companies (144 from English Wikipedia, each name found word for word in the page;
  34 from the firms' own product menus) and founders for 37. Firms formed by mergers or spin-offs (Safran, L3Harris,
  KNDS, COMAC, RTX) have no founders listed.
- **Street addresses:** 69 offices, 57 of them HQs, from the firms' contact, legal and imprint pages and UK
  Companies House registered offices, each matched street-and-number by the country's official geocoder.

## Round 5 (2026-12-09)

Four agents; the two coverage agents were asked to stop early to stay under a usage cap.
- **Coverage, outside Asia-Pacific:** 16 companies from the leads earlier rounds named but didn't check, and the
  AIA member list (272 names, screened by script). The new firms: Schiebel, INVISIO, ASMAR, ELT Group (Elettronica),
  Bittium, Theon International, Sonaca, ThinKom, Parker Aerospace, Panasonic Avionics, AAC Clyde Space, Hemeria,
  Elixir Aircraft, Draganfly, Skyeton and Fire Point. 58 candidates were rejected: ExoAnalytic is now part of
  Anduril, Honeybee Robotics part of Blue Origin, DOK-ING part of Rheinmetall and Deimos part of Indra.
- **Coverage, Asia-Pacific:** 8 companies: JOUAV, Data Patterns, Ananth Technologies, SNT Dynamics, ADASpace,
  PIESAT, and the units Mitsubishi Electric Space Systems and DefTech (DRB-HICOM). The agent also re-added Hanwha
  Ocean and Poongsan, but round 1 had rejected both because defense isn't their main business, so they stay out.
- **Figures:** 7 headcounts (MHI's and Kawasaki's aerospace segments from their 有価証券報告書, SKY Perfect JSAT,
  IHI Aerospace, ArkEdge, Shield AI, X-Bow), 12 founding years (10 from GLEIF, each matched by legal name and city)
  and 5 funding totals (Kepler, Hubble Network, Pixxel, Muon Space, Hadrian). Japanese report PDFs need
  `pdftotext -enc UTF-8`.
- **Careers:** open-role counts for 42 more companies, read from the enterprise portals' public search APIs:
  - **Workday** (15): its total stops at 2,000, so big boards use a facet's sum (Airbus 2,869).
  - **Others:** SuccessFactors (9), Rippling (5), Radancy (L3Harris 2,179, Boeing 1,082), Phenom (Thales 3,562),
    Oracle HCM (Honeywell Aerospace, Howmet) and a few smaller systems.
  - **Also:** careers links for 8 companies that had none, and 14 offices from postings (Howmet 3, AeroVironment 11).

## Round 6 (2026-12-09)

Two agents, run alongside AI round 10 and quant round 17:
- **Offices:** 164 more offices for 55 companies that we held at one or two sites. All are city pins, with the
  street address kept where the source gave one. `notes/round6-offices.md` has the details.
  - **From the firms' own location, contact and about pages (most of them):** GMV 12, Loar Group 15 (its operating
    companies), Beyond Gravity 11, ELT Group 8, Jamco 6, Bittium 6, Aernnova 6 and Senior plc 5.
  - **From job boards:** Leidos 14 from its Workday location facet (capped at 15), Destinus 7 from Workable, and
    Oshkosh Defense, Reflex Aerospace, HyImpulse, Overland AI, PDW and others.
  - **Left out:** sites next to bases (Annapolis Junction, Odenton, Fort Meade), airfields and test or launch sites
    (Payerne, Valkenburg, Mojave, Esrange), Ukrainian plants, India's ordnance factories and offices inside embassies.
- **Coverage:** 11 companies from round 5's leads:
  - **Units:** Crane Aerospace & Electronics, Albany Engineered Composites, Barnes Aerospace and NanoAvionics (77%
    Kongsberg).
  - **Others:** Satlantis, Spacebel, ISISPACE, Scanway (NewConnect), DCX Systems (listed in India), Merlin Labs
    (Nasdaq) and Volatus Aerospace (TSX).
  - **Rejected:** 32 candidates, among them Servotronics (now TransDigm's) and ExPace (CASIC's). Bollinger and
    Astronautics are still without a headcount.

## Round 7 (2026-12-14)

Three agents, run alongside semiconductor round 3, AI round 11 and quantum round 1:
- **Offices:** 37 more for 12 companies, found by reading the sitemaps the firms list in robots.txt (wave 6 read
  homepage links only) and German, Japanese and English Wikipedia: SSC Space 12 (ground stations and offices),
  ORBCOMM 8, Parry Labs 4, WB Group 3, De Havilland Canada 3, and Hyundai Rotem, Subaru, Heckler & Koch's Columbus
  plant, Geespace, Contec, Spacebel and Zastava. Four are street pins from the US Census geocoder.
  - **Left out:** Diehl Defence's two ammunition plants (Röthenbach, Nonnweiler) as sensitive sites, SSC's Si Racha
    station (inside a Thai government space-agency park), and Esrange and SSC's Kiruna office (a launch range).
- **Headcount:** 14 more (CETC 239,000, Moog 13,500, Cochin Shipyard 3,542, Ducommun 2,130, EOS 436, APT Satellite
  127, Kraken Technology 59 from Companies House) and founding years for Star Catcher and TCab. Albany Engineered
  Composites' 4,400 is left out: the page may count all of Albany International.
- **Careers:** 28 lines with counts (14,055 postings), among them RTX 3,579, Leidos 2,342 (a facet sum past Workday's
  2,000 cap), Blue Origin 1,920, Rolls-Royce 540 (its professional site only), Relativity 400, Joby 134 and Tekever
  123, plus 16 offices from them (Blue Origin 9, Kaman 7; none at launch sites). 157 companies now have a count
  (42,953 postings).
  - **Not merged:** Northrop Grumman (3,472), Rocket Lab (569), Isar Aerospace (149) and Hexcel (165), whose own sites
    bar us; their boards were found by name on the job-board host, which round 5 chose not to use. Helsing's boards
    (165 postings) stay out for the same reason.

## Round 8 (2026-12-15)

Offices (`review/r8-offices.jsonl`, notes `notes/round8-offices.md`): 66 sites for 14 firms (Viasat 26 from its
careers locations page, KNDS 13, Hispasat 5, Terra Drone 4, DJI, Saildrone and Teledyne 3 each), all city-centre
pins but one Census street match. Ammunition subsidiaries, test and launch sites and a site hosting an Air Force
research unit were left out (`rejected/r8_offices.tsv`). KNDS's Versailles office is next to the Satory military
camp, so it sits at the city centre. Bombardier and Eutelsat job data are barred by robots.txt.

## Round 9 (2026-12-15)

- **Headcount** (`review/r9-figures.jsonl`, notes `notes/round9-figures.md`): PIESAT 1,488 (2025 annual report on
  cninfo) and ADASpace 353 (its November 2026 Hong Kong prospectus). Native-language Wikipedia infoboxes were read
  for 115 non-US firms, but none of their figures had a citation we could use (`rejected/r9_figures.tsv`).
- **Careers** (`careers/careers.jsonl`, notes `notes/round9-careers.md`): 14 lines, 4 with counts (QinetiQ 194,
  Crane Aerospace & Electronics 135 from its parent's Workday board filtered to that unit, Terra Drone 29, Volatus
  Aerospace 10) and 10 new careers links. Boards add MBDA's Bacoli and Madrid sites and Volatus's Edmonton office
  (`review/r9-careers.jsonl`). The 272 firms checked without result are in `rejected/r9_careers.tsv`.
- **Offices** (`review/r9-offices.jsonl`, notes `notes/round9-offices.md`): 23 sites for 7 HQ-only firms: FACC 10
  (its 2025 annual report), Hanwha Systems 5 (its business-sites page, including the Jeju satellite plant; its six
  field-support centres serve military bases and were left out), ideaForge 3, Kawasaki Aerospace 2, Zen Technologies,
  Nara Space and Tecnam 1 each. Avibras's Lorena site was dropped because its role isn't stated.

## Round 10 (2026-12-16)

- **Careers** (`careers/careers.jsonl`, notes `notes/round10-careers.md`): open-role counts for HII 992 (its two job
  sites, covering all three divisions), MTU Aero Engines 372, Dassault Aviation 115 and Kongsberg 67 (its listed
  vacancies), and 18 offices from their boards and Embraer's US board (`review/r10-careers2.jsonl`). Locations that
  may be bases or customer sites were not pinned.

## Round 11 (2026-12-17)

- **Street-level pins** (`review/r11-pins-*.jsonl`): 40 offices whose address we held, through official geocoders (US Census, Japan GSI, postcodes.io, NRCan, IGN, CartoCiudad, geo.admin.ch, ALS), each a street-and-number match within 30 km of the old pin.
- **Offices** (`review/r11-offices4.jsonl`, notes `notes/round11-offices4.md`): Héroux-Devtek's 13 production sites
  (Wikipedia), Pindad's Jakarta office and H55's Montreal engineering office.
- **Headcount** (`review/r11-figures2.jsonl`, notes `notes/round11-figures2.md`): EchoStar 12,100, Raphe mPhibr,
  ideaForge, EnduroSat, Air Industries and DCX Systems. GRSE's figure was left out because its own site bars us.
- **Profiles and careers:** founders for Viasat and Motor Sich and three founding years (`review/r11-profiles.jsonl`;
  RTX's merged-company founders were left out), and Saildrone's 44 open roles.

## Gaps

- **Offices:** 133 companies hold only their HQ. L3Harris, Teledyne, Viasat, KNDS, Bombardier, ST
  Engineering and the Korean, Japanese and Chinese primes publish no site list we could read (script-built pages,
  or Wikipedia names only countries). Northrop Grumman's and Roketsan's sites bar us; BAE Systems, Safran, ASC and
  EDGE refused us. Teledyne's group Workday board (`flir`) isn't linked from any page we can read.
- **Headcount:** missing for 206 companies. Most venture-backed firms don't state one; Kratos, AeroVironment,
  TransDigm, HEICO, Archer and Planet's investor sites refused us or list their reports only through scripts.
  The Subaru and ShinMaywa report PDFs give no text.
- **Careers:** 93 companies have no careers line (robots bans, bot walls, or no careers link on their sites), and
  181 of the 347 with one have no count. Most of those either show no board in their HTML (General Dynamics,
  Rheinmetall, Rolls-Royce) or use a system with no public count (iCIMS, ADP, Cornerstone, Taleo, BrassRing).
  RTX's Phenom search answers 403, and robots.txt bars Lockheed Martin's Eightfold board.
- **Street addresses:** Japan GSI's robots.txt didn't answer in round 4, so the 16 Japanese offices with addresses
  on their firms' pages are still city pins (`notes/round4-addresses.md` lists them). Wallonia (John Cockerill, FN
  Herstal) has no geocoder we may use.
- **Coverage not reached:**
  - **Asia-Pacific:** Kuang-Chi Technologies, XAG, Astrobase, HEAD Aerospace and Viettel's units, plus most GCAT
    seeds, screened by name only.
  - **Elsewhere:** PPG Aerospace. Comtech, GEOVIS, Premier Explosives and Inovor are left for a human
    (`notes/round6-coverage.md`).
  - `notes/round5-*.md` and `notes/round6-coverage.md` list the rest.

## Open questions

- **Firms in both the AI and aerospace datasets:** Anduril, Shield AI, Saronic, Skydio, Zipline, Helsing, Agon,
  Forterra, Overland AI, Reliable Robotics and Scout AI have a record in each. The combined view merges each pair
  into one entry (see web/README.md), and where the two records disagree it shows this dataset's figures, so a fix
  to one should be copied to the other.
- **HQ checks** (none were moved):
  - Job postings suggest Los Angeles for K2 Space, Hadrian and Hermeus, Playa Vista for Inversion, Denver for True
    Anomaly and Palo Alto for Wing (we hold Mountain View).
  - Wikipedia gives Cedar Park for Firefly (we hold Leander). Red Cat's press releases give San Juan, Puerto Rico
    (we hold South Salt Lake, Utah).
  - The firms' own legal pages give Issy-les-Moulineaux for Eutelsat (we hold Paris), Massy for Exotrail
    (Palaiseau), Alcobendas for Hispasat (Madrid), Les Mureaux for ArianeGroup and Arianespace, Hawthorne for CHAOS
    and El Segundo for Northwood.
- **Pending deals:** Shield AI is buying Echodyne (not closed as of 2026-12-09; add its Kirkland and Woodinville
  offices when it closes). A headline seen only in search results says Safran agreed on 2026-12-03 to buy Theon
  International; fold Theon into Safran if that closes.
- **Round 5 calls:** Bittium's defense share of sales isn't confirmed (medium confidence); Skyeton's HQ is Kyiv from
  a news mention of its Kyiv office; Fire Point and Theon have no website because both sites bar us; Kawasaki's
  aerospace headcount counts the parent company only, while MHI's is consolidated.
- **Round 6 calls:**
  - **Merlin Labs:** its Nasdaq listing comes only from stockanalysis.com; its own site says it is public without
    naming the exchange.
  - **Possible folds:** Volatus may be mainly a services company, NanoAvionics could fold into Kongsberg, and Barnes
    Aerospace into one Barnes Group record.
  - **HQs, unchanged:** Paramount's site names Nicosia as its HQ (added as an office), and Loar Group's site data
    gives New York while its Companies page gives White Plains.
  - **Undated or third-party:** ISISPACE's headcount.
- **Notability on weaker evidence** (kept; each notes file lists the evidence): Kaman and Triumph (no sourced
  headcount), GIDS (undated Wikipedia headcount), several Chinese launch startups (rounds before 2023), Space42 (its
  listing isn't confirmed on a page we could read).
- **Unconfirmed:** Electro Optic Systems' ASX listing; Cambridge Aerospace's Companies House match (name and
  industry code only); Bombardier's and Dassault's report headcounts seen only in search extracts.
- **Round 7 calls:** Cochin Shipyard's 3,542 is its "total workforce" including non-permanent staff (2,140
  permanent). Kraken Technology's 59 is its operating subsidiary's average. lanteris.com serves an unrelated page, so
  Lanteris's website field may be wrong. SSC's Colina, Mingenew and Stockholm teleport sites are commercial ground
  stations.
