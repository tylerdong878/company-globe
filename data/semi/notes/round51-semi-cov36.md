# semi_cov36 wave 56: remaining semiconductor leads (continuation of wv55/semi_cov35)

Started 23:15 UTC on 29 December. The last date check, taken while I was waiting on a PDF fetch, read 01:30 UTC on
30 December, past the 00:05 deadline, so I stopped at once and wrapped up. Every request went through tools/t.py
(get(), census(), pdf_text()), called from small scripts in scripts/ (f2.py, gp.py, lk.py, geo.py, pdfg.py; w_*.py write
the records). Every path points at this folder. Page-text extracts are in work/pg.jsonl, no raw pages were saved, and
dl/ holds only t.py's robots cache. Web searches: 0 used. No background processes.

## Sources and reliability
- Firms' own sites (komico.com, pointeng.co.kr, aem.com.sg, frontken.com, pillar.co.jp, umsgroup.com.sg): reliable
  for addresses, founding years and business descriptions.
- stockanalysis.com company profiles: used for exchange and ticker. Its employee counts carry no date, so I did not
  use them (KoMiCo 990, Point Engineering 184, PILLAR 1,308).
- US Census geocoder: street-and-number matches for KoMiCo Austin (201 Michael Angelo Way), KoMiCo Mesa
  (7300 E Hampton Ave) and AEM Carlsbad (1916 Palomar Oaks Way). KoMiCo Hillsboro (6231 NE Croeni Ave) did not match,
  so it has a city pin. All other pins come from ../known_pins.tsv.
- AEM's 2025 annual report PDF (investors.aem.com.sg) came back empty from t.pdf_text (LEN 0): not used.

## Records written (raw.jsonl)
- KoMiCo (equipment; KOSDAQ 183300; Anseong). Precision cleaning and coating of chip-equipment chamber parts.
  HUMAN CHECKS: (1) Founded: its own global-network page gives 1999 for KoMiCo LTD; stockanalysis gives 1996. I used
  1999. (2) Category: equipment, as a service supplier for chip-equipment parts. Left out: TaMiCo Kumamoto (its
  listed address is in Chiyoda, Tokyo), TaMiCo Zatec (its listed address is in Prague), KoMiCo Huanggang (no pin in
  known_pins) and the MiCo Ceramics subsidiary sites (Mico Ceramics' site is on the refused list).
- Point Engineering (equipment; KOSDAQ 256630, listed in 2019 per its history page; Asan). It makes anodized parts
  (diffusers, susceptors) for semiconductor and display equipment and has run a MEMS probe-pin foundry since 2022.
  HUMAN CHECK: no page I read gave the split of sales between display and semiconductor work.
- AEM Holdings (equipment, test; Singapore global HQ). Offices come from its contact page; offices with no pin in
  known_pins were skipped by the script. HUMAN CHECKS: (1) No page I read names its exchange, so funding_note is null.
  Its notability rests on being listed (it has an investor site with annual reports). (2) founded and employees are
  null.

## Not reached
- Techno Quartz (domain not found), YIK, DIT, Contrel, Allied Supreme, Ampoc, Pentamaster, Mi Technovation and UWC:
  unheld names from my screen (scripts/screen.py against known_*.tsv and prior rejections). Hanyang Digitech.
- Frontken's semiconductor share of sales (its annual report would settle it). PILLAR's segment split. UMS Integration.
