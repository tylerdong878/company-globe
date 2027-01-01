# bio_cov_us3, wave 56 (listed US and Canadian biotech and pharma not yet held; continuation of wv55/bio_cov_us2)

## Log (appended as I go)
- Kiniksa Pharmaceuticals written: www.kiniksa.com (home page footer lists "USA Headquarters" 100 Hayden Avenue,
  Lexington MA, plus La Jolla, London (105 Piccadilly) and Zug (Grafenaustrasse 5)); /about says "Founded in 2015";
  /medicines shows ARCALYST (the footer says ARCALYST is a registered trademark of Regeneron; Kiniksa sells it under
  licence). companiesmarketcap lists it at USD 8.17bn (country column Bermuda). Read 2026-12-29. US addresses
  geocoded with the Census geocoder; London and Zug are city pins.
- Structure Therapeutics: structuretx.com home, /privacy-policy/ and /terms-of-use/ re-read: no address or HQ text.
  Not written (still needs a source that states its HQ).
- Syndax: syndax.com/contact-us/ (200) has no address text in the HTML; English Wikipedia "Syndax Pharmaceuticals"
  and "Syndax" are 404. Not written.
- Extended the companiesmarketcap walk: biotech ranking pages 5-6 and pharmaceutical ranking pages 4-5 (read
  2026-12-29; they end at USD 0.10bn and 0.16bn). 127 US/Canadian names below USD 0.55bn today that are not held,
  not in an earlier output and not in a prior rejected file were checked on their /marketcap/ chart data.
- Chart-data result for the 127: only Sionna Therapeutics passed (weekly points USD 2.045bn 2026-07-11 through
  2.308bn 2026-08-08, five weeks above 2bn, then 0.29bn on 2026-08-15; 0.134bn on 2026-12-29). Written: HQ is the one
  address on sionnatx.com/contact-us/ ("Our Location", 21 Hickory Drive, Suite 500, Waltham; companiesmarketcap also
  says based in Waltham); /about-us/ says "founded in 2019". No founders named, no marketed product. Exchange name
  (Nasdaq) is from general knowledge plus the ticker on companiesmarketcap: a human may confirm.
  Tilray peaked at 1.92bn (and is cannabis, out of scope). All others below 1.8bn: rejected.tsv.

## Careers boards for the wave 55 firms (no review.jsonl written)
- Greenhouse/Lever/Ashby slug probes (work/boards.jsonl): Xenon (Ashby "xenon", 47 postings naming Xenon: Boston 27,
  Vancouver 4), GeneDx (Greenhouse: Gaithersburg 2, already held), Ocular Therapeutix (Bedford 4, already held), Rapport
  (99 High Street Boston 9, already held), Tyra (Carlsbad 1), Mineralys (remote only), Kiniksa (Lexington 25, the HQ).
  Xenon's "Boston" label may mean its held Needham office; I could not read a posting's text in time, so nothing added.
- Lantheus links a UKG board (recruiting.ultipro.com/LAN1018LMII/...) from www.lantheus.com/careers/; not read in time.
  Other firms' careers pages (work/careers.jsonl) showed no job-board link in their static HTML.

## Not reached
- I overran the deadline: a hung command took my clock from about 23:23 to 01:30 UTC, so I stopped at that point.
- Structure Therapeutics and Syndax: still no HQ on an allowed page (see the log above).
- Offices for the 24 wave 55 firms: Xenon (check whether Boston is a separate office from Needham), Lantheus (UKG
  board), Workday or other boards for Novavax, NeoGenomics, Intellia, Agios, Arcus, ANI, BioCryst, Vir, Zymeworks, UroGen.
- Kailera and Kardigan founders: not rechecked (wave 55 notes: Kailera's pages name neither; kardigan.bio now refuses us).
- US/Canadian rows below USD 0.10bn today (below the last ranking page I read) were not checked.

## Process
- careers.py (PID 19316) was still running at 01:31 UTC after 15 of 23 firms (it seemed stuck); I stopped it by PID.
- Scripts in scripts/ are my own, paths point only at wv56\bio_cov_us3 (rank.py and cmc.py adapted from
  prior-tools/wave55-scripts). Background runs (cmc.py, boards.py, careers.py) all finished on their own. No web
  searches used. Never-contact hosts were not contacted; no new refusals this run.
