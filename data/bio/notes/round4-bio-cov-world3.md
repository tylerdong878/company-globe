# NOTES: bio_cov_world3, wave 56

## Output
- raw.jsonl: 3 records (Snibe, China Resources Sanjiu, Vimian Group). `python ../check_raw_bio.py raw.jsonl`: 0 issues.
- rejected.tsv: 11 rows plus the header.
- Every request went through tools/t.py (get, pdf_text). Scripts are in scripts/ (batch.py, show.py, build.py); no prior-tools
  script was run. 1 of 2 web searches was used, to find Vimian's companiesmarketcap slug (vimian-group-ab).
- The work ran past the 00:05 UTC deadline (the clock read 01:31 UTC when the records were written).

## Notability (companiesmarketcap.com chart data, highest weekly point in 2025-2026)
Snibe 7.54bn (2025-09-13); China Resources Sanjiu 7.91bn (2025-01-31); Vimian 2.52bn (2025-05-31); Huadong 11.17bn (2025-08-23, not written).

## Sources
- snibe.com/en/about/ (founded December 1995, National Biological Industry Park, Shenzhen; product lines from its menu).
- 999.com.cn/ContactUs (HQ address, Longhua District, Shenzhen).
- Vimian Annual Report 2025 on storage.mfn.se, linked from vimian.com's reports page: "Headquartered in Stockholm", founded 2021,
  about 1,300 employees at end of December 2025, revenue split Specialty Pharma 43%, MedTech 37%, Veterinary Services 15%, Diagnostics 5%.
- City centres from ../known_pins.tsv; all pins are city precision. No geocoder was used.

## Items for a human to check
- Vimian: category generics_specialty (animal_health) because Specialty Pharma is its largest segment (43%). Employees 1,300 is an
  "approximately" figure from the annual report.
- China Resources Sanjiu: category generics_specialty (consumer_health). Founding year, products and segment split were not read.
  Since 2025 it has controlled Tasly Pharmaceutical (from memory, not checked). Products left empty because no Latin-script brand source was read.
- Snibe: the HQ street address was not on the pages read (the park name and district are kept).

## Blocked
- No robots.txt answer (status 0, so stayed away): www.jbcpl.com, www.walvax.com, www.bettapharma.com, www.eastchinapharm.com, www.thdb.com.

## Not reached
- Livzon (Zhuhai HQ stated; headcount in its ESG PDFs on en.livzon.com.cn not read), Cohance (HQ stated; no market-cap source),
  Pien Tze Huang (revenue split), Huadong (segment split; maybe cninfo annual report), Beijing Wantai, NewAmsterdam, Yunnan Baiyao,
  Tasly, and offices beyond HQ for the three records written.
