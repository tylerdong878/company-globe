# aero_cov35 (wave 51) notes

Run from 12:18 UTC (by `date -u`). Every request went through tools/t.py (barred_hosts.txt check, robots.txt per RFC 9309, no
automatic redirects). The two Companies House PDF downloads used a small curl loop in work/pdf2.py that checked each redirect hop
(find-and-update.company-information.service.gov.uk -> s3.eu-west-2.amazonaws.com) against t.barred and t.robots before fetching.
No background processes. Web searches used: 0.

## Progress log
- 12:19 Companies House overview and accounts lists for SSTL (01916260) and Hybrid Air Vehicles (06270723); own sites read.
- 12:21 Both latest accounts PDFs downloaded: scanned images (PDF 1.1, images only, no fonts); pdftotext gives ~40 characters. No OCR
  tool, so no headcount. Downloads deleted. No iXBRL version is offered on either filing list.
- 12:22 SSTL own pages (about, locations, management-ownership, careers, statutory/s172) and Wikipedia: no dated headcount (Wikipedia
  350 undated). HAV own pages (about/our-vision, investors overview, production-site news) and Wikipedia: no headcount, no funding total.
- 12:23 Wikipedia infoboxes: Socarenam, Streit Group (no infobox), Top Aces, Alba Orbital, Defenture, Samyang Comtech.
- 12:25 Written: Samyang Comtech (KRX-listed defence firm; own site samyangct.com for HQ address and sites).
- 12:26 Defenture (own company/contact pages, Wikipedia) and Alba Orbital (own about/contact pages, YC profile): neither meets the bar,
  rejected. streitgroup.com redirects to hugedomains.com (barred); not followed, STREIT Group not checked further.
- 12:27 Socarenam own homepage (socarenam.com/fr/): 5 sites (Calais, Boulogne-sur-Mer, Etaples-sur-Mer, Saint-Malo, Dunkerque),
  'Fondée en 1940' (Wikipedia says 1961), no headcount; left rejected. Aeromot: aeromot.com.br robots.txt denies us; rejected.
- 12:28 Wrapped up.

## Records
- raw.jsonl: 1 (Samyang Comtech). check_raw_aero.py: 0 issues.
- rejected.tsv: 7 (SSTL, Hybrid Air Vehicles, Socarenam, Top Aces, Alba Orbital, Defenture, Aeromot).
- No review.jsonl this wave.

## Sources and reliability
- samyangct.com (the firm's own English site, high): HQ street address (footer and Location page), the four sites (Seoul
  headquarters, Anseong, Gumi and Gwangju factories; the Location page says Gwangju (Gyeonggi)), "Since 1962", business lines.
- en.wikipedia.org/wiki/Samyang_Comtech (medium): KRX 484590 listing, founded 1962-12-22, 511 employees (December 2024), defence
  contractor designation in 1973, former name Oriental Industry (1962-2006), native name.
- Companies House (high, but the two accounts PDFs are image scans): registered offices, incorporation dates, SIC codes, status.
- sstl.co.uk and hybridairvehicles.com (own sites, high): addresses and ownership (SSTL "wholly owned subsidiary of Airbus").
- www.ycombinator.com company page (high for team size): Alba Orbital team size 10.
- City pins: known_pins.tsv (Seoul 37.5665/126.978; Anseong; Gumi; Gwangju, Gyeonggi 37.367/127.283). No Korean official geocoder is on
  the allowed list, so all Samyang sites are city precision with the street address kept for the HQ only.

## For a human to check
- Samyang Comtech category: set to defense_prime (established, listed defence contractor; largest line is ballistic protection).
  With 511 staff it is small for "prime"; propulsion_systems (it also sells aircraft and satellite composite structures) is the
  alternative. Body armour and vehicle armour are not munitions, so its factories are pinned at city level.
- Samyang Comtech parent left null: Wikipedia's infobox names "Samyang Chemical Industry" as parent but also lists Zeo Holdings as
  44.69% owner; the firm's own Affiliated Companies page was not read.
- Samyang Comtech employees 511 rests on Wikipedia's infobox (dated December 2024); the firm's own site states no headcount.
- SSTL is clearly notable in practice (Airbus's small-satellite unit since 2009) but no stated or dated headcount was found; the
  Companies House accounts to 2025-12-31 (filed 2026-10-01, 36 pages) would give the average headcount if a human reads the scan:
  https://find-and-update.company-information.service.gov.uk/company/01916260/filing-history (category accounts).
- Hybrid Air Vehicles: same; group accounts to 2025-12-31 (filed 2026-06-02) at
  https://find-and-update.company-information.service.gov.uk/company/06270723/filing-history (category accounts).

## Not reached
- From wave 50's list: Conair Group, Hypersonix (rejected earlier), Mission Control Space Services, NordSpace, STREIT Group (its old
  domain is parked), KF Aerospace (MRO?); Eycore; 3D Robotics, Flirtey, Iran Aircraft Manufacturing Industries.
- Socarenam and Top Aces own sites (only Wikipedia read; rejected for now on headcount/scope).
- Wingtra founding year and Elroy Air / Quantum Space headcounts: not retried (wave 49 and 50 dead ends).
- TASK's earlier leads (VMZ Sopot, STM, Dedrone, Condor, Extra Aircraft, Vulcanair, magniX): handled or barred in earlier waves
  (magnix.aero is on the wave 51 never-contact list; Condor refused earlier); not revisited.

## Refusals and blocks met
- www.aeromot.com.br: robots.txt denies us. finance.naver.com: robots.txt denies the stock page (not used). streitgroup.com 302 to hugedomains.com (barred; not followed).
  No 403/429/bot-check refusals met. No background processes.
