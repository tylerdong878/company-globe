# bio_cov_us, wave 54 (US and Canadian biotech and pharma not yet held)

## Output
- `raw.jsonl`: 12 records (Viatris, Zoetis, Elanco, IDEXX Laboratories, Phibro Animal Health, Ultragenyx Pharmaceutical,
  QuidelOrtho, Schrödinger, Eton Pharmaceuticals, Kailera Therapeutics, Kardigan, Revolution Medicines).
  `python ../check_raw_bio.py raw.jsonl` -> 0 issues.
- `rejected.tsv`: 16 candidates checked and left out.

## Notability (companiesmarketcap.com weekly chart points, `data = [{"d":epoch,"m":value}]` in the page script)
Chart values are in units of USD 100,000 (Schrödinger's last point 18199 = the page's "$1.81 B" for 2026). Highest weekly
market cap in 2025-2026, from each firm's `/marketcap/` page (read 2026-12-29):
- Viatris 23.87bn (2026-11-14); Zoetis 77.34bn (2025-02-08); Elanco 14.05bn (2026-12-12); IDEXX 60.23bn (2025-11-29);
  Revolution Medicines 45.01bn (2026-09-05); Phibro 2.35bn (2026-04-11); Ultragenyx 4.19bn (2025-02-08);
  QuidelOrtho 3.14bn (2025-01-04); Schrödinger 2.27bn (2026-10-03); Eton 2.13bn (2026-12-19); Kailera 3.26bn
  (2026-05-02); Kardigan 2.20bn (2026-07-11); Dyne 4.90bn (2026-08-08, not written: no stated HQ).
- Below the bar: Ginkgo 0.96bn, Absci 1.97bn (2026-07-04, just under), PacBio 0.81bn, ADARx 1.95bn (2026-10-03, just
  under), MapLight 1.78bn. Phibro and Eton pass only narrowly on single weekly points (a human may want to confirm).

## Sources and reliability
- Firms' own pages via tools/t.py (contact, locations, about): HQ addresses and office lists. Reliable.
- Workday boards linked from the firms' own careers pages (viatris.wd5 /External, elanco.wd5 /External_Career,
  zoetis.wd5 /zoetis, orthoclinical.wd1 /Search linked from quidelortho.com careers): location facets with 2+ postings
  were used as offices (remote entries dropped). Read 2026-12-29.
- Wikipedia infoboxes (founded, founders, employees, HQ city for Phibro): Viatris, Zoetis (14,500, 2025), Elanco
  (9,450, 2026), IDEXX, Phibro, Ultragenyx (1,371, 2025), QuidelOrtho (7,100, Dec 31 2023), Schrödinger (850 full-time,
  Feb 3 2026; Wikipedia cites the 10-K). City-centre coordinates for towns not in ../known_pins.tsv from their English
  Wikipedia pages (Scarborough ME, Roswell GA, Wetherby, Kornwestheim, Huningue, Clinton IN, St. Albans VT, Inverin,
  Komárom, Châtillon-sur-Chalaronne, Morgantown WV, Troisdorf, Sandwich, Kalamazoo, Lincoln NE, Union City CA).
- GLEIF (api.gleif.org): Revolution Medicines LEI 549300JU3X0LBCQ65892, HQ 700 Saginaw Drive, Redwood City; the record is
  LAPSED, so the HQ is a city pin with the street address kept. companiesmarketcap.com's profile says the firm is
  "based in Redwood City, California".
- US Census geocoder: street pins where street and number matched. 450 Elanco Circle (Indianapolis), 240 Innovation Way
  (Scarborough) and 703 Waterford Way (Miami) did not match: city pins with the address kept.
- Two web searches used (Revolution Medicines HQ); results were aggregators and barred/refusing hosts, so only GLEIF
  and companiesmarketcap were used.

## Borderline calls for a human
- Revolution Medicines: revmed.com, gcs-web.com (its IR host) and globenewswire.com all refused us, so the record rests
  on companiesmarketcap.com and GLEIF only; products left empty (a search snippet mentions RASONQUE/daraxonrasib approval,
  not read on an allowed page). Founded year not written.
- Phibro Animal Health: pahc.com's robots.txt gave no answer (stay away), so the record is from Wikipedia (HQ Teaneck,
  city pin) and companiesmarketcap only; employees null (Wikipedia's 1,400 is undated). Category generics_specialty
  (medicated feed additives, nutritional specialties, vaccines for livestock); a human may judge whether its feed-additive
  business makes it an animal-feed maker (excluded) rather than animal health.
- Eton Pharmaceuticals: put in generics_specialty (rare-disease specialty pharma that builds its portfolio by
  acquisition and licensing); biotech is arguable. Main office has a suite number (#235) as its contact page gives it.
- Kardigan: contact page lists "West Coast" (South San Francisco) and "East Coast" (Princeton) without naming an HQ;
  South San Francisco (listed first) used as HQ.
- Viatris: employees null (Wikipedia says "More than 30,000", a floor), so offices capped at 15 plus HQ. HQ is the
  "Pittsburgh Global Center" at 1000 Mylan Blvd., Canonsburg (own contact page). Dublin pin stands for the Northern
  Cross, Baldoyle and Damastown postings.
- IDEXX: Wikipedia's "c. 11,000" is approximate, so employees null and offices capped at 15 plus HQ. Memphis
  (distribution) and the Hoofddorp distribution centre were left out.
- Elanco: board cities with possible animal or vaccine-testing facilities were left out to respect the sensitive-site
  rule: Elwood KS (41 postings), Cuxhaven (13) and Fort Dodge IA (10). Greenfield IN not pinned.
- Zoetis: Richland MI (6 postings; Zoetis research site) and the "Milham Road Facility" were left out under the
  sensitive-site rule; Kalamazoo, Lincoln NE and Charles City IA are city pins from board postings (plants and offices).
  Its board covers US postings only, so no non-US offices.
- QuidelOrtho: founded 1979 and founder David H. Katz are Quidel's (Wikipedia); the firm took its current form in 2022.
- Schrödinger: products LiveDesign and PyMOL are software brands (Wikipedia infobox and own site).

## Blocked / refused this wave
- globenewswire.com (403), gcs-web.com (403), retro.bio (429), dyne-tx.com (403 on investors.dyne-tx.com): domains now in refused_hosts.txt.
- pahc.com: robots.txt gave no answer (status 0), so nothing was fetched.

## Process incident
- My first geocoder copy (scripts/geo.py from prior-tools) still pointed at wv53\bio_us_private\tools and its
  work\geo.tsv. Before I stopped it (PID 2400, after about 30 s), it appended 11 geocoder lines (Census results for the
  first 11 addresses, 1000 Mylan Blvd to 7000 Shoreline Ct) to
  ..\..\wv53\bio_us_private\work\geo.tsv, and it used wv53's t.py, so it may have written robots files under
  wv53\bio_us_private\dl\robots\. I did not edit wv53 further; a human may remove those trailing lines. The script was
  fixed and the rest ran from this folder.

## Not reached / skipped
- Skipped per TASK (rows in rejected_before.tsv for reasons other than market cap): Matchpoint, Avenzo, Engrail, Celea,
  Latigo, AltruBio, Mammoth, insitro, Hemab (bio_europe slice).
- Braveheart Bio, Santa Ana Bio and Alys Pharmaceuticals were checked late and rejected (see rejected.tsv).
- More offices for Zoetis outside the US, QuidelOrtho's other sites (Raritan NJ, Pompano Beach), Viatris plants not in
  board facets, Kailera/Kardigan founders and founding years.
