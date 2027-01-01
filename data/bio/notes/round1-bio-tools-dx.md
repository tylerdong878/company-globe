# bio_tools_dx, wave 53 (round 1 of the bio dataset)

## Sources and reliability
- companiesmarketcap.com `/<slug>/marketcap/` pages: market caps "as of December 2026" for every listed firm written (notability criterion 1). Reliable, current only (no 2025 history read).
- English Wikipedia infoboxes (3.2 s spacing, no 429s): founded, founders, HQ city for firms whose own sites refused us. HQ-city coordinates from `../known_pins.tsv` or the city's English Wikipedia page.
- Firms' own sites where they answered: Illumina (about page: ~8,600 staff, 2025), Sartorius (~14,000 staff in 2025), Guardant (global locations page with addresses), GRAIL (about page: HQ Sunnyvale and locations), Exact Sciences (about/history), bioMérieux (who we are, legacy), Eurofins, Tecan, Quest, Labcorp, DiaSorin, Sysmex, Werfen.
- Headcounts: US firms' Wikipedia figures are mostly 10-K figures (SEC-only), so left null; floors left null (Thermo "more than 120,000", Labcorp "more than 71,000", Eurofins "over 65,000", Quest "nearly 50,000").

## Refused or blocked this wave (refused_hosts.txt)
- HTTP 403: agilent.com, revvity.com, bio-rad.com, waters.com, danaher.com, natera.com, qiagen.com. HTTP 429: 10xgenomics.com. HTTP 406: www.mt.com (Mettler-Toledo; t.py does not mark 406, treated as a refusal, not retried).
- www.bio-techne.com: robots.txt gave no answer (status 0): stay away.
- Records for the 403/429 firms come from Wikipedia + companiesmarketcap only, HQ office only (confidence medium). A human may prefer to hold them until their own sites can be read.
- Also refused mid-run: veracyte.com (investor.veracyte.com answered 403 after two www pages were read; the two pages read are used).
- www.bgi.com: robots.txt disallows us (BGI Genomics left out).

## Output (raw.jsonl: 29 records, checker 0 issues; rejected.tsv: 16)
Named slice firms written (24): Thermo Fisher Scientific, Danaher, Illumina, Agilent Technologies, Waters Corporation, Bio-Rad
Laboratories, Qiagen, Sartorius, Revvity, Avantor, Bruker, Mettler Toledo, 10x Genomics, Exact Sciences, Guardant Health,
Natera, GRAIL, bioMérieux, Sysmex, DiaSorin, Quest Diagnostics, Labcorp, Eurofins Scientific, Tecan.
Extra firms found in the slice (5): Shimadzu (USD 9.24bn), Repligen (USD 11.55bn), Veracyte (USD 2.73bn), Caris Life Sciences
(USD 4.82bn), Eppendorf (private; "more than 4,000 people" on its own about page meets the 2,000-staff bar; employees left null as a floor).
Pins: 21 street-level (US Census geocoder for US addresses; geo.admin.ch for Tecan HQ; GSI for Shimadzu HQ), the rest city centres
from known_pins.tsv or English Wikipedia city pages. No animal-research, breeding or BSL-3/4 sites are pinned (all pins are HQs,
offices, clinical labs or manufacturing plants named on the firms' own pages).

## Borderline calls for a human
- Category calls (largest segment decides): Quest Diagnostics and Labcorp as tools_dx (clinical diagnostic labs; Labcorp also has
  central-lab/biopharma services, tagged cro); Eurofins as tools_dx (testing labs across food, environment, biopharma and clinical;
  could be cdmo_cro); Mettler Toledo as tools_dx (lab instruments taken as largest line from general knowledge of its segments;
  no segment source read: its site answered 406); Shimadzu as tools_dx (analytical and measuring instruments; it also makes
  medical, industrial and aircraft equipment; no segment-share source read); Danaher as tools_dx per the schema text.
- Exact Sciences: its own site's footer reads "© 2026 Abbott" and companiesmarketcap shows only a "last known" market cap (USD
  20.02bn), so it is written as a subsidiary with parent "Abbott" (tag division). It still runs its own brand and HQ (Madison).
  A human should confirm the acquisition closed and that it recruits under its own brand.
- Records built from Wikipedia + companiesmarketcap only, because the firm's own site refused us (HQ office only, confidence
  medium): Danaher, Agilent, Waters, Bio-Rad, Qiagen, Revvity, 10x Genomics, Natera, Mettler Toledo. Thermo, Avantor and Bruker
  sites answered but gave no usable text, so they are also HQ-only from Wikipedia.
- Founded years copied as the source states them: Revvity 2023 (Wikipedia infobox: the 2023 renaming of PerkinElmer's life-science
  and diagnostics business), Danaher 1969 (as DMG), GRAIL 2016 (its own page: "January 2016: GRAIL is founded"; Wikipedia says 2015).
  Mettler Toledo and Veracyte founded left null (no clear source).
- Founders from Wikipedia infoboxes; Labcorp's infobox founder ("Matthew Benger") looked doubtful and was left out. Mettler Toledo's
  infobox lists founders of its two predecessor firms: left empty.
- Headcounts written only where the firm states one: Illumina ~8,600 (about page, as of 2025), Sartorius ~14,000 (2025), Shimadzu
  14,649 (group, 31 March 2026). Wikipedia figures for US firms (mostly 10-K) and undated/uncited ones left null; Sysmex's
  11,457 (Wikipedia, 31 March 2025) left null because its cited source was not read.
- Repligen HQ: its locations page gives Waltham (41 Seyon Street); its about page says "headquartered in Boston". Waltham used.
- Guardant's Long Island City lab is filed under city "New York" (Queens) with its street pin.
- Market caps are companiesmarketcap "as of December 2026" figures (notability criterion 1 needs a 2025-26 date: met).

## Not reached
- Offices beyond HQ for the large firms (Thermo, Danaher, Agilent, Waters, Bio-Rad, Qiagen, Revvity, Avantor, Bruker, Mettler,
  bioMérieux, Sysmex, DiaSorin, Labcorp, Eurofins, Sartorius): their sites refused us or list locations only through scripts.
  bioMérieux's worldwide page and DiaSorin's worldwide page load offices by script (DiaSorin's mixes in distributors).
- Cytiva (no separate Wikipedia page; homepage had no facts), Werfen (no headcount found), Oxford Nanopore, MGI Tech, Snibe,
  Miltenyi Biotec (notability figures not confirmed), BillionToOne (HQ not stated on pages reached). See rejected.tsv.
- Danaher operating companies Beckman Coulter, Cepheid and Leica Microsystems were checked and held (no stated headcount; see rejected.tsv).
- Further candidates not checked: Siemens Healthineers
  diagnostics (medtech parent), Bio-Techne follow-up, JEOL, Horiba, Azenta, Myriad Genetics, Element Biosciences, Ultima Genomics,
  Promega, Autobio, Mindray (medtech), Seegene, SD Biosensor, Stratec.
- No web searches were used.
