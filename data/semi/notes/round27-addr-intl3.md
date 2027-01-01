# addr_intl3, wave 31: notes

Short run (08:28-08:39 UTC). Reused wave 30's crawler and build (work/run.py, work/build.py; robots-aware tools/t.py).
Changes: firms named in either earlier rejected file count as tried; never-reached firms got all 14 contact/location
paths plus their sitemap; tried firms got ten new paths only (/en/contact-us, /company/offices, /global-offices,
/about-us/offices, /contact/locations, /office-locations, /en/company/locations, /en/about-us/contact,
/worldwide-offices, /en/offices). Yield was almost nil: the new paths mostly gave 404, and the only text hit
(Visma, three multi-address blocks) was left out again, as in wave 30.

Why the earlier waves never reached some firms: targets.tsv has no website for Theon International, Prometheus,
Escribano Mechanical & Engineering, Cambridge Aerospace, Volta Infrastructure, H55, Kraken Technology, Liquid Capital
Group, Silver Valley Management, Yue Kun Research and White Circle, so the crawler skipped them. They were handled by
hand this time (3 web searches used out of 4).

Added work/hk.py: Hong Kong ALS (www.als.gov.hk/lookup, XML) with a building-number range and street-name match.
It works (tested on Konami's "Tsim Sha Tsui Centre, 66 Mody Road": ALS score 100, 22.29779, 114.17783).

## Output
- review_aero.jsonl: 2 firms, 3 set_coords (H55 Sion and Montreal, EM&E Alcala de Henares), all precision "city"
  with the street address recorded. check.py: 0 issues.
- review_quant.jsonl: 1 firm, 1 set_coords (Liquid Capital Group Hong Kong, precision "address" from HK ALS).
  check.py: 0 issues.
- review_semi.jsonl: 1 firm, 1 set_coords (Codasip Barcelona, precision "city", address recorded). 0 issues.
- rejected.tsv: 840 rows (pages with no address, robots bans, and the hand-checked firms below).
- No raw downloads kept (the FINRA PDF was deleted after pdftotext); dl/robots/ holds only robots.txt copies.

## For a human to check
- Liquid Capital Group Hong Kong: the address comes from a FINRA BrokerCheck report on Liquid Capital Markets, LLC
  (files.brokercheck.finra.org, report (c)2024), which lists the Hong Kong subsidiaries at 21st Floor, The Center,
  99 Queen's Road Central; that affiliate entry's effective date is 11/06/2008, so the office may have moved.
  The firm's own website is unknown to us (liquidcapital.com gave no robots answer).
- H55 Montreal: the contact page's Canadian office is in Longueuil (6485 rue Eugene-Heroux), not Montreal itself.
  City pin kept. H55 Sion is "Route Chandoline 25E"; geo.admin.ch has 25a and 25b only, so no match.
- EM&E (Escribano) Alcala de Henares: corporate HQ address from its contact page (Av. Punto Es 10, 28805); it is a
  defence manufacturer, so only the address text was recorded at city precision (CartoCiudad had no match anyway).
- Konami Hong Kong (merged in wave 30 at city precision) could be upgraded with the ALS result above; not repeated
  here because the line was already merged.
- Snowflake Toronto, MongoDB Toronto, MDA Brampton/Richmond (merged earlier at city precision) may match NRCan with
  a cleaned "<number> <street>, <city>" query; not retried.

## Robots bans found this wave
Theon International (theon.com), Cambridge Aerospace (cambridgeaerospace.com), Yue Kun Research (ykresearch.com),
White Circle (whitecircle.ai), Kraken Technology (krakentechnologygroup.com /contact). Silver Valley Management:
silvervalley.ca bars us but may not be the firm's site.

## Not reached
Adyen, Anaplan, Astera Labs, Broadridge Financial Solutions, Datadog, Plaid, Procore, SiPearl and Snowflake: the
crawler finished ("DONE") but wrote neither a hit nor a rejection for these never-reached firms (the cause was not
found in time; suspect an exception swallowed in a worker or a slow sitemap). A quick probe found no address on
adyen.com/contact or plaid.com/contact; datadoghq.com/about/offices, snowflake.com/en/company/contact,
procore.com/en-gb/contact-us, broadridge.com/about/locations and anaplan.com/company/offices return 404.
Prometheus (London, Zurich) and Volta Infrastructure (London): no website known; not reached.
SAP and Strava are robots-barred per the task and were skipped.
