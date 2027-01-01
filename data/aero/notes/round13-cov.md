# aero_cov3, wave 13: notes

Stopped early on the coordinator's wrap-up order (about 14:12 UTC). `raw.jsonl` has 6 records (Companhia Brasileira de
Cartuchos, Instalaza, Romarm, IMBEL, Delair, Zbroyar), each with just the HQ office. `rejected.tsv` has 23 rows. I used no
web searches. All fetching went through `tools/t.py` on 2026-12-17.

## Sources and how reliable they were
- **en Wikipedia** infoboxes and text were the main source. IMBEL (1,912 staff, 2022, citing Brazil's state-owned
  enterprise reports) and Romarm (state-owned, subsidiaries Arsenal Reșița and Carfil) are solid. CBC's "CBC Global
  operations employ 3,500 skilled workers" comes from Wikipedia text and has no date. Delair's 120 staff comes from an infobox with no date (its
  footnote cites delair.aero/our-company-2), so I left `employees` null. Instalaza's 140 staff is from 2007 and Romarm's 7,300 from 2012:
  both are too old to show, so `employees` is null, but they still meet notability criterion 2.
- **Firm sites:** cbc.com.br/sobre-nos (founded 1926, plants in São Paulo and Rio Grande do Sul states) and instalaza.com (founded
  1943, Calle Monreal 27, 50002 Zaragoza) were readable. The germannaval.com profile and facts pages state no headcount.
- **Blocked:** romarm.ro robots.txt returned 503, so I stayed away. delair.aero returned 403 from a security service and siatt.com.br a Vercel
  checkpoint (429). I didn't bypass either.
- **Coordinates:** I geocoded Instalaza's address with Spain's CartoCiudad (portal 27 matched, precision "address"). The other offices use
  city centres from en Wikipedia city pages.

## Borderline calls for a human
- **Zbroyar** (Kyiv): en Wikipedia says its staff "increased to more than 80 people", with no date. It makes firearms. Under the
  Ukraine policy it gets an HQ city only. Its category is defense_prime, although it is small.
- **CBC:** the 3,500 headcount covers CBC Global, which includes subsidiaries such as MEN. It is undated.
- **IMBEL:** I copied founded 1934 from the infobox. The state_owned tag rests on Wikipedia citing Brazil's state-owned
  enterprise overview.
- **Delair:** category aircraft (UAVs). Notability rests on an undated 120-staff figure.
- **Beretta:** rejected because defense isn't shown to be its main business. A human may want to include it, as Heckler & Koch is held.

## Not reached
- The Montenegro (RS) plant for CBC; Instalaza products (C90, Alcotán); Romarm subsidiary sites.
- Condor Non-Lethal Technologies, STM (Turkey), BMC (Turkey), VMZ Sopot, Arsenal (Bulgaria), Mecar, Valhalla Turrets,
  Smart Shooter, Tomer, Dedrone (Axon), Unusual Machines, Air Space Intelligence, Turgis Gaillard, Privateer,
  World View: their en Wikipedia pages were 404 or empty under the titles I tried; check firm sites directly.
- Second batch fetched but not processed: Pipistrel (Textron), Vulcanair, Extra Aircraft, Griffon Aerospace, magniX,
  Mahindra Aerospace (could qualify under criterion 4), Arcturus UAV (AeroVironment), Dufour Aerospace.
- Polish Teldat (Bydgoszcz C4ISR), Kale Havacılık (a Kale Group unit), Farsight Vision, General Chereshnya, Practika, NordSpace,
  HyPrSpace, Swarmbotics, Pierce Aerospace, Sidereal Space, Max Space, Reaktor Space Lab, Defense News Top 100.
