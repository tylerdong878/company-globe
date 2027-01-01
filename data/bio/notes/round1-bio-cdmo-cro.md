# bio_cdmo_cro, wave 53 (round 1 of the bio dataset)

Slice: CDMO and CRO firms named in TASK.md. known_bio.tsv was empty; none of the slice firms appear in any other known_*.tsv.

## Method
- Wikipedia /wiki/ article infoboxes (founded, founders, HQ, dated headcount, listing) fetched through tools/t.py at 3.1 s spacing (work/wiki.py).
- Firms' own homepages scanned for location/site links (work/home.py), then their locations pages read for HQ, R&D and plant cities.
- City-centre coordinates from ../known_pins.tsv, else the city's English Wikipedia page (wgCoordinates).

## Output (2026-12-28, 19:23-19:47 UTC)
- raw.jsonl: 25 records, all category cdmo_cro; ../check_raw_bio.py reports 0 issues.
- rejected.tsv: 9 firms.
- Beyond TASK's named list, added CDMOs whose own pages gave HQ, sites and a notability figure: Vetter Pharma, Almac Group, Cambrex, Curia, PCI Pharma Services, CordenPharma (HQ Basel, Aeschenvorstadt 71; "more than 3500 employees").
- Coordinates are all city-level (precision "city"): known_pins.tsv first, else the city's English Wikipedia page (wgCoordinates, or the page's geo span). No geocoder was used; street addresses are kept in `address` as the firm's page gives them.

## Sources and reliability
- Firms' own locations/about pages (good, current 2026 pages): Samsung Biologics, WuXi AppTec, IQVIA (about only: its locations page lists countries, not cities), ICON (office locator is JS: HQ only), Syneos, Fortrea, Medpace, Pharmaron, Siegfried, Bachem, Recipharm, Divi's, Syngene, AGC Biologics, Porton, Evotec (sites map is JS: HQ only), Vetter, Almac, Cambrex, Curia, PCI.
- en.wikipedia.org infoboxes: founded, founders, HQ and dated headcounts for Lonza, Samsung Biologics, WuXi AppTec, IQVIA, ICON, Charles River, Syneos, Parexel, Fortrea, Medpace, Evotec, Divi's, Recipharm, Cambrex. Citation targets behind the infobox figures were not opened.
- companiesmarketcap.com (Dec 2026): Samsung Biologics USD 53bn, WuXi AppTec USD 76bn, Divi's USD 36bn, Bachem USD 5.62bn, Siegfried USD 3.67bn.

## Headcount calls
- Set only where a figure is stated, not a floor: IQVIA 93,000 ("approximately", own about page), WuXi AppTec 39,000 (own about page, undated), Samsung Biologics 5,300 (Wikipedia, 2025), Lonza 18,000 (Wikipedia, 2023), Recipharm 5,200 (Wikipedia, 2024; own JSON-LD says "over 5,000"), Divi's 13,884 (Wikipedia, 2020: old), Cambrex 2,000 (own JSON-LD "a team of 2,000 experts").
- Left null as floors (they still prove the 2,000 notability bar): Medpace "over 6,600", Pharmaron "over 29,000", Evotec "more than 4,800", Porton "over 4,400" (June 2026), Bachem "2'500+", AGC Biologics "+2800" counter, Vetter "7400+", Almac "over 7,900", Curia "3,000+", PCI "over 8000 people", Parexel "24,000+" (Wikipedia).
- Left null because the Wikipedia figure is probably from a 10-K/20-F (SEC-only rule) for US-filers: ICON (40,100, 2025), Charles River (19,700, 2025), Syneos (28,000, 2022), Fortrea (~14,300, 2025). These figures were used only for the notability check. A human may confirm from a non-SEC source.
- Syngene's about page gives "a talent pool of 5656 scientists": used only for notability (scientists alone exceed 2,000); employees left null.

## Borderline calls for a human
- Lonza, Charles River, Parexel: their own sites answered HTTP 403 (refusals, not robots bans), so these are HQ-only records built from Wikipedia (website field from the infobox). Confidence medium. Drop them if a 403 should count like a robots ban.
- Recipharm HQ: Wikipedia says Stockholm; Recipharm's own about page says "headquartered in Switzerland" and its locations page lists "Switzerland HQ | Baar HQ". Record uses Baar.
- Curia lists two "Corporate Headquarters" (Albany NY, 24 Corporate Circle; Raleigh NC, 305 Church at North Hills St). Record uses Albany (listed first, "West Campus and Corporate"); Raleigh is an office. Confidence medium.
- AGC Biologics: "headquartered in Seattle, Washington" (own page), founded in Bothell in 2018. HQ set to Seattle as stated. Parent AGC Inc.; it recruits under its own brand.
- Syngene: parent set to Biocon (majority holder); it has its own listing and brand. Wikipedia's Syngene article shows Biocon's infobox, so nothing was taken from it.
- Divi's Laboratories: an API maker (generic APIs plus custom synthesis); kept in cdmo_cro as TASK assigns it. Could be generics_specialty by largest segment. Its Unit 3 (Ontimamidi, Kakinada district) was left out (no town for a pin).
- Evotec kept in cdmo_cro (drug discovery services, Just - Evotec Biologics manufacturing); could be argued techbio.
- Labcorp rejected: largest segment is diagnostics lab testing; may belong to bio_tools_dx or be excluded as a lab-services provider.
- Porton: the site lists both Chongqing and Shanghai under "Headquarters"; record uses Chongqing (listed first as "Headquarters, R&D Center").
- Sensitive sites left out on purpose: Pharmaron's Beijing TSP (GLP safety assessment), Ningbo Campus III (in vivo), San Diego (animal models/toxicology) and Exton (DMPK); WuXi AppTec's Cranbury DMPK/pre-clinical site; Sai Life's Pune DMPK site. Clinical research units/phase I clinics (Fortrea Dallas, Daytona Beach, Madison, San Antonio; Syneos Miami and Quebec City; Pharmaron Baltimore) are clinical-trial sites and were not pinned. Charles River has HQ only.
- Vetter's "new" Des Plaines and Saarlouis sites were not pinned (may not be open yet).
- Medpace's "Dallas, TX" office is at an Irving, TX address: pinned as Irving.

## Blocked / refused
- robots.txt bars us: wuxibiologics.com (WuXi Biologics), catalent.com (Catalent). Left out.
- robots.txt no answer: tigermedgrp.com (Tigermed). Left out.
- No answer: wuxixdc.com (WuXi XDC).
- HTTP 403: lonza.com, criver.com, parexel.com. HTTP 202: psi-cro.com. All in refused_hosts.txt.
- robots.txt 503: aenova-group.com (Aenova). Left out.

## Not reached (leads)
- Asymchem (asymchem.com is JavaScript-rendered; try its HKEX/SZSE annual report for HQ Tianjin and headcount).
- WuXi XDC (site did not answer; HKEX filings could serve).
- Fujifilm Diosynth / FUJIFILM Biotechnologies: check whether it recruits under its own brand.
- Novotech (HQ Singapore since 2026, founded 1997 in Australia per novotech-cro.com/about-us/our-story; no headcount or valuation found), Sai Life Sciences (sailife.com: founded 1999, listed NSE/BSE 2024; no stated HQ or notability figure found), SK pharmteco and Lotte Biologics (no headcount on their pages).
- Aragen Life Sciences (aragen.com: Global HQ 28 A, IDA Nacharam, Hyderabad; no headcount found) and Olon (olonspa.com: no facts in HTML).
- Other CDMO/CROs not tried: Rentschler Biopharma, Aenova, Piramal Pharma Solutions, Aragen, Jubilant, Frontage, Medicilon, Worldwide Clinical Trials, Precision for Medicine.
- More offices for the HQ-only records (IQVIA country pages, ICON's 80-office locator, Evotec's site map) and WuXi AppTec's Asian and European sites (its location page's other tabs are loaded by JavaScript).

## Housekeeping
- Page-text extracts in work/pages/ were deleted after parsing; work/ keeps the scripts, spec files (the exact field values written), logs and the city-coordinate cache.
