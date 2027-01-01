# NOTES: bio_cov_world7, wave 60

## Renata (written)
- Own site renata-ltd.com is a script app; its public report API (renata-ltd.com/api/public/reports/?category=Annual%20Report, linked
  from the bundle's Annual Report Archive page) lists the report PDFs on sgp1.digitaloceanspaces.com/renata-ds (the firm's file store).
- Annual Report 2025-26 (dated Oct 2026): "Corporate Headquarters: Plot No. 1, Milk Vita Road, Section-7, Mirpur, Dhaka-1216";
  incorporated 1972 as Pfizer Laboratories (Bangladesh) Limited; listed on DSE 12 May 1979; manufacturing sites Mirpur, Rajendrapur
  (Gazipur) and Kashor (Bhaluka, Mymensingh); Pharma segment 77.4% of revenue (animal health the rest, with consumer/agro); products
  from its product list (Maxpro esomeprazole, Rolac ketorolac, Furocef cefuroxime, Orcef cefixime, Erpen ertapenem).
- Sustainability Report 2025-26: "Stable employment for 8,681 permanent employees" (notability by headcount; its market cap
  was BDT 56.0bn at 30 June 2025 per the AR peer table, well under USD 2bn).
- Pins are city centres (Dhaka from known_pins.tsv; Gazipur and Bhaluka Upazila from their English Wikipedia pages).

## Pharma Mar (written; rejected_before row rechecked on chart data)
- rejected_before had it at USD 0.98bn (Dec 2026). companiesmarketcap.com/pharma-mar/marketcap/ chart data peaks at m=20289,
  USD 2.03bn on 2026-05-09 (year-end table: 1.55B 2025, 0.97B 2026): passes the USD 2bn bar on one date in 2026, narrowly.
- pharmamar.com answered with a Sucuri cloudproxy JavaScript challenge (HTTP 307 "You are being redirected... Javascript is
  required"). t.py did not flag it; I added pharmamar.com to refused_hosts.txt by hand and sent it nothing more.
- Facts from English and Spanish Wikipedia (HQ "Avda. de los Reyes, 1 Pol. In. La Mina, 28770, Colmenar Viejo"; "headquartered
  in Colmenar Viejo"; founded 1986 as a Zeltia subsidiary; traded as BMAD: PHM; Yondelis marketed). HQ pinned via CartoCiudad
  (portal 1 matched, Avenida de los Reyes, 28770). Employees null: the infobox's 600 is from 2018 and cites the refused site.
- Founders left empty: the infobox calls José María Fernández Sousa-Faro "founder and CEO", but the text says the firm was
  founded as a subsidiary of Zeltia. A human may add him. Zepzelca and Aplidin are not named on the pages read, so only Yondelis.
- For a human: HQ rests on Wikipedia because the firm's own site refused us (allowed by the TASK for refused firms).

## Rejected (see rejected.tsv)
- HK inno.N (1,723 employees in 2025, own about page), Dompé (private, 1,100 employees, own homepage), Adcock Ingram (not absorbed:
  Bidvest majority, Natco minority, HQ Midrand; only undated "2430 permanent employees" or a floor, so notability not shown by a
  dated source; a human may accept the 2,430), Minapharm, Pharco and Procaps (robots.txt gave no answer: stay away).

## Method and sources
- Every request went through tools/t.py (get, pdf_text). Scripts in scripts/: pg.py and cmcmax.py (copied from wave 59 prior-tools,
  paths pointed here and checked with grep), js.py (greps a site's script bundle) and pdfg.py. rank2.py was written but NOT run
  (wrap-up order came first). No prior-tools script was run. Web searches used: 0. Raw downloads deleted.
- Renata's and Adcock's sites are script apps; their facts sit in the JS bundles (Adcock) and a public report API (Renata).
  Adcock's /api/financialresults needs a login token (HTTP 400): not pursued.
- Refused this wave: pharmamar.com (Sucuri JS challenge; added to refused_hosts.txt by hand). Robots no answer: minapharm.com,
  pharco.org, procapsgroup.com. iol.co.za's robots.txt bars the article Wikipedia cites for Adcock's headcount.

## Not reached
- Gap in the ranking walk: wave 59 walked companiesmarketcap only down to USD 1.5bn TODAY, so firms that passed USD 2bn on some
  2025-26 date but have since fallen below 1.5bn were never chart-checked (Pharma Mar, now USD 0.97bn, is one). scripts/rank2.py
  walks pharma pages 3-6 and biotech pages 2-5 for non-US/Canada rows at USD 0.4-1.6bn not in any known/rejected list and
  chart-checks each; run it next wave (point its sys.path at that wave's folder first).
- JW Pharmaceutical, Ildong, Boryung, Seikagaku (pages fetched, no headcount or market-cap figure found; probably under the bars),
  Beijing Wantai (HQ statement), Yunnan Baiyao (segment split: distribution may be largest), Caplin Point (market-cap source).
- Neuren: the ASX company API (asx.api.markitdigital.com) answers, but gives only a registered address c/o an Auckland law firm and
  a market cap of AUD 2.81bn today; no HQ statement, so not written.
- Rejected_before rows outside the US not yet chart-rechecked: Seegene and Stratec (probably far below).
- Renata offices beyond its three plants (sales depots not pinned); Pharma Mar's other sites (its site refused us).
