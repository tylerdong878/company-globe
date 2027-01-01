# aero_profiles (wave 11): founders, products, founded for aero targets

## Method
- `work/wk.py` read the English Wikipedia `/wiki/<name>` page (then `<name> (company)` and up to two of our aliases)
  for each row of `targets.tsv` in order, through `tools/t.py` (robots-aware, >=1.2 s per request; added back-off
  of 10 s then 20 s on HTTP 429). It parsed the infobox rows Founded / Founder(s) / Products / Website and
  sentences in the first paragraphs with "founded ... by".
- A page counted only when its infobox website had the same registered domain as ours (or the same brand label,
  e.g. chemring.co.uk vs chemring.com), or had no website but read as an aerospace/defence firm.
- `work/pp.py` filtered: founders = person names only (companies, governments, "named after" dropped); founders never
  on rows with a parent (divisions); products only named products (generic categories such as "Munitions",
  "Radars", segment names such as "Structural Solutions" dropped), at most 5; founded only where ours is empty.
- Every accepted value was then checked by hand (`work/accept.json`); `work/mk.py` writes review.jsonl / rejected.tsv.
- Northrop Grumman, Rocket Lab, Isar Aerospace, Hexcel and Helsing were skipped as instructed.

## Findings
- Wikipedia infoboxes of primes and state groups list product categories, not named products, and seldom list
  founders (mergers/state foundations). Yield is therefore low; most rejections are "generic categories only".
- Many mid-size firms (Jamco, Firstec, Cohort, Theon, EOS, Data Patterns, ELT Group, INVISIO, Victek, MilDef,
  Loar, ...) have no English Wikipedia article under our name or aliases.
- Wikipedia returned HTTP 429 for a stretch around 00:39 UTC (shared IP with other agents); those rows were
  dropped from the cache and re-read after back-off was added.

## Results (00:52 UTC)
- 281 target rows read (all except the five excluded firms); 6 review records (founders 3, founded 4), 275 rejected.
- Accepted: RTX founders (infobox lists Bush, Marshall, Smith for Raytheon and Rentschler for United Technologies;
  a human may prefer only the Raytheon founders), Viasat founders + founded 1986, Motor Sich founders,
  CSSC founded 1982 (infobox date of the original CSSC; the 2019 CSSC/CSIC merger kept the name),
  Kawasaki Aerospace Systems Company founded 1918, Bittium founded 1985.
- No products were accepted: every infobox "Products" field was generic categories or segment names.

## Borderline / rejected by hand
- HII: infobox says "Named after Collis Potter Huntington and Robert Ingersoll Ingalls Sr." - not founders.
- ASC Pty Ltd, Naval Group, Israel Shipyards, MKE, APT Satellite: infobox founders are companies/governments.
- Contec: our name redirects to China Aerospace International Holdings (same-name trap), founder "Alex Au" dropped.
- Albany Engineered Composites (1895) and Parker Aerospace (1917): the page is the parent's, so its founding year
  was not copied to the division.
- Thales and Indra matched non-company pages (philosopher, deity); "Thales Group"/"Indra Sistemas" not retried.
- Lead-sentence founder capture found nothing (leads of these articles don't name founders); the History sections
  were not mined - a next round could parse "founded by" in the History section or the firms' own about pages.
