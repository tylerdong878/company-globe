# NOTES: bio_cov_world6, wave 59 (stopped early on the coordinator's wrap-up order, 15:23 UTC)

## Method
- Every request went through tools/t.py (get, pdf_text). New scripts are in scripts/: rank.py, diff.py, chk.py, pg.py and dbg.py.
  cmcmax.py, pdfg.py and links.py were copied from prior-tools with their paths pointed at this folder (checked with grep).
  No prior-tools script was run. Web searches used: 0. Raw downloads deleted. dl/pages/rank.tsv (the parsed ranking rows) is kept.

## Ranking walk (companiesmarketcap.com), finished this wave
- /pharmaceuticals/largest-pharmaceutical-companies-by-market-cap/ pages 1-8 (all 729 rows), /biotech/largest-companies-by-market-cap/
  pages 1-3, /healthcare/largest-healthcare-companies-by-market-cap/ pages 1-2. The TASK's /biotech/largest-biotech-companies-by-market-cap/
  path answers 404 (as in wave 55).
- Every name outside the US and Canada at USD 1.5bn or more today is already in a known_*.tsv or a prior rejected file. Some are
  there under other spellings (Daiichi Sankyō, Richter Gedeon, Rovi and Jamjoom are held). Huadong is the only exception: its own site
  gave no robots answer in wave 57 (stay away). The healthcare list adds only hospitals, insurers, pharmacies, wholesalers and medtech,
  which are all out of scope.
- The STAR/A-share and Indian names checked (Onesource, Blue Jet, Caplin, Zelgen, Dizal, Mabwell, Sinocelltech, Chipscreen,
  Bio-Thera, Hisun, Tasly and Boya) have no companiesmarketcap page: the guessed slugs answered 404.

## Biotest (written)
- Source: its own overview page (HQ "Unternehmenshauptsitz in Dreieich", founded 1946 in Frankfurt as Biotest Serum-Institut GmbH)
  and its 2025 annual report (biotest.com/de/files/pdf9/biotest-geschaeftsbericht-2025.pdf).
- Employees 2,698 is the group's 2025 figure counted in FULL-TIME EQUIVALENTS ("2.698 Personen (umgerechnet auf Vollzeitstellen)").
  The headcount in persons is at least that high, so the 2,000-staff bar is met. The overview page's "mehr als 2.800" is a floor and
  was not used. A human may prefer to leave employees null.
- Parent: Grifols holds 99.25% of the voting rights (June 2025). Biotest was delisted from Frankfurt in June 2025 and is now
  Biotest GmbH & Co. KGaA. It recruits under its own brand from Dreieich (own careers portal), so it gets its own record with parent set.
  The companiesmarketcap chart (BIO.F) peaked at only USD 1.65bn (2025-05-24), so notability rests on headcount.
- Products are brands marked ® in the 2025 report (Yimmugo, Intratect, Cytotect, Zutectra, Pentaglobin). Not checked product by product.
- The HQ pin is the Dreieich city centre from ../known_pins.tsv. Germany has no allowed geocoder. Only the HQ is pinned: there was
  no time for the subsidiaries page (Austria, Switzerland, Hungary, Czechia). Plasma collection centres were not pinned.

## Blocked
- www.mt-pharma.co.jp (Tanabe Pharma, formerly Mitsubishi Tanabe) answered HTTP 403. It is now refused in refused_hosts.txt.

## Items for a human
- Biotest: the FTE-based headcount (above), and whether a Grifols-controlled subsidiary should be a record while Grifols itself is not held.
- The Indian listed subsidiaries GSK Pharmaceuticals India, Pfizer Ltd and Sanofi India were not written, following the Abbott India
  precedent ("listed subsidiary, not a separate brand"). They are not in rejected.tsv because they were not checked.

## Not reached
- Caplin Point: the annual-report page links only subsidiary accounts, and no BRSR PDF was found. Beijing Wantai: the chart still
  passes (USD 12.17bn on 2025-05-31) but no HQ statement was found, and there is no zh.wikipedia article at 万泰生物. Tasly: tasly.com
  is the holding group's site (which also has a liquor business), and no link to the listed company was found. Yunnan Baiyao, Boryung,
  Huadong.
- Unchecked leads (in neither known nor rejected): Adamed, Cristália, União Química, Biolab Sanus, Libbs, Roemmers, Renata,
  HK inno.N, JW Pharmaceutical, Ildong, Pharco, Minapharm, Seikagaku, Megalabs, Procaps, Gador, Uriach, Dompé, Adcock Ingram
  (check whether Natco absorbed it).
