# NOTES: bio_cov_private5, wave 58 (stopped early on the coordinator's wrap-up call, about 06:48 UTC)

## Output
- raw.jsonl: 2 records (PiSA Farmacéutica, Getz Pharma). `python ../check_raw_bio.py raw.jsonl`: 0 issues.
- rejected.tsv: 18 candidates (plus the header line).
- No web searches used. No background processes started.

## Sources and reliability
- FinSMEs leads from wave 57's "Not reached" list, probed on their own sites through tools/t.py: Pheon, Seawolf,
  Atavistik, Judo, Nilo, Pathalys, Navigator and Glycomine give round sizes only (no company total of USD 200m+; rounds
  not added). Callio's news page only links GlobeNewswire (barred). Obsidian's IR host answered 403 (domain refused).
  OTR answered a near-empty page (refused). BrainChild Bio's robots.txt denies us.
- Aktis Oncology is listed (Nasdaq: AKTS). companiesmarketcap.com weekly chart data: units are USD 100k (the last point,
  9190, matches the page's "$0.91 Billion USD" on 29 Dec 2026); peak 17556 (about USD 1.76bn, 4 Jul 2026). Below the bar.
- PiSA Farmacéutica: its homepage says "alrededor de 30, 000 colaboradores" and "14 plantas de producción" in Mexico;
  the WordPress REST record of that page shows modified 2025-11-18. Employees left null (approximate key figure).
  "Corporativo CAB de Grupo PiSA", Avenida España #1840, Guadalajara, is on its locations page and used as HQ. Plants
  (Guadalajara, Tlajomulco de Zúñiga, Mexico City/Coyoacán) and the Bogotá office are from that page. City pins only
  (Mexico and Colombia have no allowed geocoder). Founded year not on the pages read.
- Getz Pharma: about page "8,000 + Employees" (a floor, so employees null); WordPress REST gives that page modified
  2024-12-04. Contact page names the "Astola Facility (Head Office)", 1, Sector 25, Korangi Industrial Area, Karachi, plus
  regional offices; Yangon and Colombo were left out (no pin in known_pins.tsv and no time to fetch Wikipedia).
  No English Wikipedia page (404). Founded year not stated (the page says "30 + Years").

## Borderline calls (for a human)
- PiSA and Getz pass the bar only on the firms' own headcount statements (PiSA "around 30,000", page modified Nov 2025;
  Getz "8,000+", page modified Dec 2024). Wave 57 rejected Medochemie for an undated "2,000" key figure; these figures
  are far above the bar and dated by the page's modified date, so I wrote them. Drop them if that is not enough.
- PiSA has a hormonal plant; I did not check whether it makes or sells abortion medication (misoprostol or
  mifepristone). If it does, it should keep its HQ city only. PiSA also runs a large distribution network in Mexico;
  manufacturing is taken as its core (14 plants).
- Getz's newsletter mentions sales in Russia and Belarus; the firm is Pakistani, so it is not excluded.
- Grupo Sanfer: "more than 12,000" staff but its lines include animal health and poultry genetics; largest line not
  stated, so rejected for now.
- www.schwabe.com is a US law firm, not Dr. Willmar Schwabe (same-name trap); Schwabe was not reached.

## Blocked this wave
- obsidiantx.com (403 from ir.obsidiantx.com), otrtx.com (near-empty page). Robots deny: brainchildbio.com,
  libbs.com.br, nobelilac.com.tr.

## Not reached
- Remaining FinSMEs candidates: ARTBIO (HQ c/o Alexandria LaunchLabs, Cambridge MA, on its homepage; no total found yet),
  Delix, Create Medicines (its releases sit on GlobeNewswire), Slate, Pelage, Claris Bio (HQ moved to San Francisco in
  Sep 2026), Oricell, Axonis, Expedition, Coultreon, Epana, Ritzey, Caldera, Tortugas, Ambrosia, D3 Bio (HQ still not
  found; its /about is 404).
- Private pharma groups not checked yet: Dr. Willmar Schwabe, Bionorica, Megalabs (megalabs.global answers), Normon,
  Cinfa, USV, Septodont, Cristália (site answers; no headcount seen), JGL (financial reports page has PDFs), Elpen,
  Orifarm, Medice, Klosterfrau, Sato Pharmaceutical, Tecnoquímicas.
