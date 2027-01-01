# NOTES: bio_cov_private9, wave 63 (stopped on the coordinator's wrap-up call, about 20:23 UTC)

## Output
- raw.jsonl: 4 records (Apollo Therapeutics, Rakuten Medical, Arbor Biotechnologies, Nobel İlaç). `python ../check_raw_bio.py raw.jsonl`: 0 issues.
- rejected.tsv: 28 candidates (plus the header line).
- No web searches used. Background jobs: FinSMEs sweeps (scripts/fq.py) all finished on their own. dl/ holds only robots files; the Nobel PDF text extract was deleted.

## Sources and reliability
- Apollo Therapeutics: own contact page (HQ 50-60 Station Road, Cambridge CB1 2JH; Boston 33 Arch St; Chicago 167 N Green St),
  about page (founded 2016 as a university/pharma joint venture, so no individual founders; $260M Series C closed 2023),
  own release of 2 Jan 2024 ("raised a total of over $450m since its inception": a floor, so funding_usd_bn left null and the
  figure put in funding_note). Oxford from its homepage ("located in Cambridge and Oxford, UK"), city pin. US offices geocoded by Census.
- Rakuten Medical: own location page (San Diego headquarters 6885 Flanders Drive Suite 100; Tokyo; Taipei; Medlight SA in
  Ecublens; Mumbai), about page (founded 2010 as Aspyrian Therapeutics), press releases via its WordPress press_releases API:
  $100M Series F (7 Jan 2026), $119M Series E (6 Mar 2024), and Dec 2018 "bringing the total amount raised to $284 million".
  No current total stated, so funding_usd_bn null. Akalux (approved in Japan) is its product. Geocoded: Census (San Diego),
  GSI (Tokyo, 2-21-1 Tamagawa match), geo.admin.ch (Ecublens address match).
- Arbor Biotechnologies: own releases ($215M Series B Nov 2021 "has raised over $300 million to date"; $73.9M Series C Mar 2025),
  founders page (Feng Zhang, David Walt, David Scott, Winston Yan). Founding year not found (null).
- Nobel İlaç: contact page names "NOBEL TÜRKİYE MERKEZ OFİS" in Ümraniye, Istanbul and the milestones page calls it the
  Genel Merkez (moved 2007); about page: entered pharma in 1964. Sustainability Report 2024-2025 PDF (own site) employee table
  for 2025: white collar 2,422, blue collar 850, interns 29; men 1,954, women 1,347. No total is printed, so employees is null;
  notability rests on the stated 2,422 white-collar staff (2025). Both splits sum to 3,301, a human may accept that as the headcount.

## Borderline calls (for a human)
- Arbor's HQ rests on its own boilerplate "a next-generation gene editing company based in Cambridge, MA" (no page says
  "headquarters"); confidence medium.
- Nobel İlaç: employees left null (see above); only HQ and the Çerkezköy factory pinned (city pins from known_pins.tsv). Its Düzce
  plant, Gebze MARTEK biotech plant, Nobel AFF (Kazakhstan) and Nobel Pharmsanoat (Uzbekistan) are not pinned: no pin source read.
  Products left empty (no brand list read). Category generics_specialty.
- Outpace Bio: own release says the Series B "brings the total capital raised ... to approximately $200 million"; I rejected it as
  not clearly $200M+. A human may accept it.
- Loyal: total over $250M (own release, Feb 2026) but no page states an HQ (dateline San Francisco, remote-only board): rejected.
- Rakuten Medical: notability from stated figures ($284M total by Dec 2018, rounds in 2024 and 2026); no current total.

## Process slip (fixed)
- A copied GSI script (prior-tools/wave61-scripts/gsi.py) kept the wave 61 tools path on its first run, so wave 61's t.py
  wrote one robots file (dl/robots/msearch.gsi.go.jp.json) into wv61/bio_cov_private8. I deleted that file (it was new: the
  directory mtime matched its creation) and fixed the path. No other foreign-folder writes (grep of scripts/ finds no other wave paths).

## Blocked this wave
- solvetx.com: HTTP 202 on the first request (domain refused). abdiibrahim.com.tr: robots deny (already known).
  businesswire.com is barred (ILiAD's releases sit there).

## Not reached
- Nobel İlaç's other sites (Düzce, Gebze, Kazakhstan, Uzbekistan pins) and its product brands.
- Other private groups not held: Bilim İlaç (Turkey), Farmak, Darnitsa, Arterium, Yuria-Pharm (Ukraine), Lunan Pharmaceutical,
  Xiuzheng (China), Cristália (Brazil), Vianex (Greece), Bio Products Laboratory (UK).
- Named slice groups (Mundipharma, Helsinn, Dr. Falk, Biological E., Micro Labs, Macleods, Incepta, Bagó) were all rejected in
  wave 55; this wave's retries found script-rendered sites (Macleods, Biological E.) and an image-only Micro Labs 2022-23 annual report.
- FinSMEs regional sweep (scripts/fq4.log): only the first queries were triaged (Shanghai, Suzhou, Hangzhou gave medtech only).
- Not checked: Delfi Diagnostics newsroom (WordPress search found no posts), MEDIPOST US, Primo Biotechnology.
- fq4.log later hits not checked: RQ Bio (£85.5M Series A, 2026) and Myricx Bio (£90M Series A, 2024), both probably under the $200M total bar; the rest were medtech, acquired or not biotech.
