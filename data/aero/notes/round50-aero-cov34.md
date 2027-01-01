# aero_cov34 (wave 50) notes

Run from 11:34 UTC (by `date -u`). Every request went through work/lib.py (wave 49's wrapper copied; never-contact list rewritten as
whole-host / dot-suffix matching per the wave 50 brief; bot-check heuristic now looks at visible text only, so short Wikipedia
category pages are not flagged). robots.txt via t.robots before each host, curl without -L, each redirect hop checked against the
barred list and a domain-level refusal memory (work/refused.json). No background processes.
Web searches used: 1 of 2 (Powerus' own site).

## Progress log
- 11:36 Wikipedia category pages (Defence/Aerospace companies of Norway, Sweden, Finland, Denmark; Aerospace_companies_of_Finland and
  Defence_companies_of_Denmark are 404) plus wave 49's UAV-maker category rows: screened against known_*.tsv and prior rejected (work/scr.py).
- 11:38 Wikipedia infoboxes of the unheld UAV/Nordic names (work/wk.py, work/wk_rows.jsonl).
- 11:40 Written: Marine Alutech (Finnish naval boat builder, 70 employees 2023 per Wikipedia citing Taloussanomat/is.fi 2023-05-29).
- 11:42 Re-screened wave 49's Tectonic Defense and Payload Space title lists for funding/listing headlines since 2024 with unheld names.
  New: AEVEX (NYSE: AVEX, IPO 2026-04-17) and Powerus (Nasdaq: PUSA, listed 2026-10-01). BlackSea (acquired by AEVEX) rejected.
- 11:44 Written: AEVEX (HQ city only, see below).
- 11:45 Written: Powerus (HQ 885 Paragon Way, Rock Hill SC, from its own company page and IR FAQ; Census street match).
- 11:47 bulk article read of ~150 unheld headline names (work/bulk.py -> work/bulk_rows.jsonl), background task id bh229jkm7 (moved to background by the harness).
- 11:50 More Wikipedia category pages (defence companies of Turkey, India, South Korea, Poland, Czech Republic, Spain, Italy, Germany,
  Brazil; aerospace companies of Germany; Israel and Japan defence categories are 404) screened in work/cat_rows.jsonl.
- 11:52 Written: Hoffmann Propeller ("our team of more than 50 specialists" on its own team page; employees left null as a floor).
  MT-Propeller: robots.txt bars us. Condor (Non-Lethal) not re-contacted (earlier Cloudflare refusal).
- 11:54 Written: AnySignal (~80 employees at its Torrance facility per Payload 2026-09-09 quoting its CEO; USD 32M to date per Payload 2025-12-09).
- 11:56 Re-scanned the headline lists for listings/acquisitions: new listed firms Applied Aerospace & Defense (NYSE: AADX, Huntsville)
  and Lyntris (NYSE, Falls Church VA). Web search 2 of 2 used to find Applied's site (applied-ad.com).
- 11:58 Written: Applied Aerospace & Defense (11 locations from its own Our Company page; 9 Census street matches, Santa Ana city pin,
  Enfield CT dropped: no Census match and no pin) and Lyntris (corporate office + software/engineering sites from its own
  Locations page; Mullica Hill NJ, Clinton MA, Jessup MD, Carson City NV dropped: no Census match / no pin; Panama City FL
  "USV Integration & Testing" deliberately not pinned as a test site; Houston TX listed without detail, not pinned).
- 12:01 Told to wrap up. Companies House accounts PDFs for SSTL (01916260, full accounts to 2025-12-31) and Hybrid Air Vehicles
  (06270723, group accounts to 2025-12-31) were downloaded but not parsed; the downloads were deleted unread. Neither firm written.

## Records
- raw.jsonl: 7 (Marine Alutech, AEVEX, Powerus, Hoffmann Propeller, AnySignal, Applied Aerospace & Defense, Lyntris). check_raw_aero.py: 0 issues.
- rejected.tsv: see the line count in the final reply (Wikipedia category screens, headline screens, robots bars).
- No review.jsonl this wave.

## Sources and reliability
- Firms' own sites (high): marinealutech.com (about, contact, news), aevex.com and ir.aevex.com (Q4 investor site), power.us and
  ir.power.us (company page states founder, founding year, HQ street address), hoffmann-prop.com (history and team pages),
  anysignal.com (JSON-LD locality), applied-ad.com (Our Company page with 11 street addresses), lyntris.com (Locations page).
- tectonicdefense.com and payloadspace.com article bodies (medium-high trade press): listing dates and tickers, AEVEX founding year,
  AnySignal headcount (~80, CEO quoted, 2026-09-09) and USD 32M to date (2025-12-09).
- en.wikipedia.org (medium): category pages as lead lists; Marine Alutech's 70 employees (2023) cites Taloussanomat/is.fi (2023-05-29).
- US Census geocoder: street matches for Powerus, Applied (9 sites) and Lyntris (9 sites). Other pins are city centres from
  known_pins.tsv or the city's English Wikipedia page.
- Web searches: 2 of 2 (Powerus' site; Applied Aerospace & Defense's site). Search-result snippets were used only to find the URLs.

## For a human to check
- AEVEX: makes precision-strike and one-way attack drones (loitering munitions), so I followed the munitions rule and pinned only the
  HQ city (Solana Beach). Its own pages also name a Tampa manufacturing site and an Arlington VA office, plus facilities in Ohio;
  a human may decide whether those can be pinned. Its BlackSea acquisition (Baltimore) is not reflected as an office. Category
  defense_tech although founded 2007 and PE-backed; no headcount found (IR overview has none).
- Powerus: an IR FAQ in search results gave a West Palm Beach address, but the firm's own company page and IR FAQ as read now both say
  885 Paragon Way, Rock Hill SC (used). Interceptor drones are kinetic counter-UAS; I treated it as a drone maker, not a munitions
  maker, and pinned its HQ/factory street address.
- Marine Alutech: naval and workboat builder; category defense_prime by analogy with other held shipbuilders, though it is small.
  Its Port of Lappvik (Hanko) operations are not pinned (no coordinates parsed).
- Hoffmann Propeller: notability rests on "our team of more than 50 specialists" (own team page); employees left null as a floor.
  Wikipedia's 57 is undated. It also overhauls propellers (MRO), but design and manufacture are its main line.
- AnySignal: employees 80 copies "~80" (approximate). HQ Los Angeles from its own JSON-LD; Payload places its facility in Torrance.
  funding_usd_bn 0.032 is the "to date" total as of December 2025 (any later round unknown).
- Lyntris: NYSE ticker not read (funding_note says only "Listed on NYSE."). Category defense_tech is arguable (PE-backed roll-up of
  sensing hardware, software and manufacturing businesses). Founding year and headcount not found.
- Applied Aerospace & Defense: category propulsion_systems (subsystems and structures sold to primes). The Huntsville location is
  marked HQ because Tectonic calls it Huntsville-based and it is the only Huntsville site listed.
- SeAH Aerospace & Defense (rejected): aluminium materials maker owned by SeAH Besteel Holdings; criterion 4 may apply.
- Swarmer (rejected): listed on Nasdaq with ~500 staff after the Ratel merger, but swarmer.tech denied us by robots in wave 26.

## Not reached
- SSTL (Surrey Satellite Technology, Airbus subsidiary operating as a distinct brand; HQ Tycho House, Surrey Research Park,
  Guildford) and Hybrid Air Vehicles (239 Ampthill Road, Bedford MK42 9QG): both unheld; Companies House accounts located (see above)
  but headcounts not read. Next wave: parse those two accounts filings.
- Other unheld names from the UK/Canada/France/Netherlands/Australia category pages not checked: Conair Group, Socarenam,
  Hypersonix, Alba Orbital, Mission Control Space Services, NordSpace, STREIT Group, Defenture, KF Aerospace (MRO?), Top Aces.
- Samyang Comtech (listed, 511 employees Dec 2024 per Wikipedia): own site not read; category fit unclear.
- Eycore (Warsaw; parent Advanced Protection Systems, whose site bars us) and Aeromot (Brazil): not read.
- 3D Robotics, Flirtey and Iran Aircraft Manufacturing Industries (UAV category) not rejected or checked.
- Wingtra founding year and the Elroy Air / Quantum Space headcounts (wave 49 open items): not worked on.

## Refusals and blocks met
- www.mt-propeller.com: robots.txt bars us. No 403/429/bot-check/near-empty refusals were recorded by the wrapper this wave
  (work/refused.json stayed empty). Not contacted because of earlier refusals: www.condornaoletal.com.br (Condor), swarmer.tech,
  apsystems.tech. powerus.com redirects to an unrelated German job site (powerus.de), not used.
- Background process: one (bulk article read, task id bh229jkm7, moved to background by the harness); it completed on its own.
