# bio_us_mid (wave 53): US-listed biotechs and pharma at USD 2-10bn

## What was done
- Candidate list: companiesmarketcap.com's pharmaceuticals list (robots.txt allows it; its biotech-category URLs 404,
  and the pharma list includes biotechs), pages 1-3, filtered to country USA and USD ~2-10.5bn on 2026-12-28.
  Market caps in `funding_note` are that page's values on 2026-12-28 (pages 1 and 2 of
  /pharmaceuticals/largest-pharmaceutical-companies-by-market-cap/).
- Each firm: its own homepage, /contact, /contact-us, /about, /about-us (through tools/t.py), for HQ address,
  other offices, meta description, founding year and marketed brands (® marks on the firm's own pages).
- US street addresses geocoded with the US Census geocoder (street-and-number matches only); everything else uses
  city-centre pins from ../known_pins.tsv or the city's English Wikipedia page (Basel, Boulogne-Billancourt,
  Rapperswil-Jona, Guildford, Warren Township NJ, Bridgewater Township NJ).
- Wikipedia infoboxes (3.2 s spacing, no 429s) for founding years and HQ where the firm's site was silent.
- No web searches used. No employee counts written: none of the firms' own pages gave a dated exact figure
  (Rhythm says "more than 400", a floor), and Wikipedia's figures for these US filers trace to 10-Ks.

## Sources and reliability
- Firms' own sites: good for HQ and office addresses; brand names only where the site shows them.
- companiesmarketcap.com: market caps and tickers; one row looked wrong (Supernus, ticker SUPN, links to the Indivior
  page), so Supernus was not written.
- Wikipedia: founding years for Cytokinetics (1997), PTC (1998), Corcept (1998), Arrowhead (2004), Amylyx (2013),
  Organon (1923); HQ for Corcept (Redwood City), Arrowhead (Pasadena) and Amylyx (Cambridge MA).

## Refused / barred (recorded in refused_hosts.txt or by robots)
- HTTP 403: liquidia.com, ionis.com, xerispharma.com.
- robots.txt bars us: discmedicine.com, damoratx.com, trevitherapeutics.com, sellaslifesciences.com.
- robots.txt gave no answer: vericel.com (stayed away).

## Borderline calls for a human
- Organon: category generics_specialty (women's health, biosimilars, established brands); founded 1923 per Wikipedia
  ("as NV Organon"); the current company was spun off from Merck & Co. in 2021. Employees left null (Wikipedia "c. 10,000").
- Amneal: generics_specialty. Organon and Amneal are US specialty/generics firms, taken here because the
  companiesmarketcap pharma list placed them in this slice's cap range and no other slice covers US generics.
- Relay Therapeutics sent to rejected as other slice (bio_techbio): computational "Dynamo" platform company. If the
  techbio agent does not take it, it belongs here (HQ 60 Hampshire Street, Cambridge MA 02139, per relaytx.com).
- Legend Biotech: Nasdaq-listed, global HQ Bridgewater NJ per its site, with sites in Nanjing, Ghent and Dublin;
  written here, not left to bio_china.
- HQ taken from the first or only address on the firm's contact page, not labelled "headquarters": TG Therapeutics
  (Morrisville NC), MBX Biosciences (Carmel IN; also Burlington MA), Celldex (Hampton NJ; also New Haven, Fall River,
  Needham), Cogent (Waltham MA; also Boulder CO), Parabilis (Cambridge MA), Lycia ("Corporate Office", South San Francisco), Enliven (Burlingame CA, footer address),
  Immunovant (Durham NC, first of its two "company locations"; the other is Basel), Spyre (Waltham MA), Kodiak (Palo Alto).
- Acadia lists a "West Coast HQ" (San Diego) and an "East Coast HQ" (Princeton NJ); San Diego used as HQ.
- Protagonist's homepage shows ICOTYDE®, which J&J markets under licence; products left empty.
- Products left empty although the firm sells approved drugs whose brand names were not on the pages read: Axsome
  ("3 approved medicines"), PTC Therapeutics, Mirum lists only LIVMARLI of its "4 approved medicines", Harmony
  Biosciences, Corcept also announces Clirlivie (not added).
- Vera Therapeutics: TRUTAKNA® appears on its own site; added as its product (confidence medium).
- Arrowhead Pharmaceuticals: confidence low. Its site renders by script; only the meta description was readable.
  HQ (Pasadena, city pin) and founding year (2004) are from Wikipedia.
- Denali Therapeutics: HQ South San Francisco from its GLEIF record (LEI 549300ZTQ2HO18L3Q830, registration LAPSED, so
  city pin only; GLEIF gives 161 Oyster Point Blvd); description from its own homepage; products empty.
- Corcept: HQ Redwood City from Wikipedia (its contact page gave no readable address), city pin.

## Not reached
- Dyne Therapeutics (no address on the pages read; Wikipedia page 404; no GLEIF match for "Dyne Therapeutics, Inc.").
- Hemab Therapeutics Holdings (Cambridge MA and Frederiksberg,
  Denmark; no HQ named), Braveheart Bio and Definium Therapeutics (no address found; Definium's companiesmarketcap row
  links to the MindMed page), Supernus (data mismatch above).
- Ultragenyx (USD 1.90bn on 2026-12-28, just under this slice's floor today; it likely meets the 2025-2026 USD 2bn
  bar from another dated source) and firms below USD 2bn on page 3.
- Second-level office pages (plants and R&D sites beyond contact pages) for the larger commercial firms (Organon's
  plants, Amneal's India and Ireland sites, PTC, Acadia's Oakville and Baar offices).

## Outputs (19:43 UTC)
- raw.jsonl: 49 records (47 biotech, 2 generics_specialty; confidence 28 high, 20 medium, 1 low), 106 offices,
  18 records with products; `python ../check_raw_bio.py raw.jsonl` reports 0 issues.
- rejected.tsv: 15 lines (6 other slice, 7 refused or robots-barred, 2 cap range).
- Working files: cmc_rows.tsv (companiesmarketcap rows), extract.jsonl (page extracts), geo.jsonl (Census matches),
  wiki.jsonl (infobox fields), scr/ (scripts). Page text downloads in dl/txt were deleted after parsing.
