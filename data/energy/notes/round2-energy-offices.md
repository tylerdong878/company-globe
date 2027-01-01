# wv68 energy_offices notes

Task: add offices to HQ-only energy firms (review.jsonl, add_offices). known_energy.tsv holds no employee figures for
these firms, so every firm is capped at 15 added offices. All pins are city centres (known_pins.tsv, or the city's
English Wikipedia page via wgCoordinates) with the firm's stated street address kept in `address`; no geocoder used.

## Sources
- OMV: https://www.omv.com/en/contact (Business Contacts, last updated Oct 6, 2026). Reliable: full addresses per country.
  Left out Burghausen (refinery site), Brazi (power plant), Tripoli (P.O. box); Baar, Tbilisi, Chisinau over the cap.
- Equinor: https://www.equinor.com/where-we-are/norway-how-to-find-us (undated). Offices only; supply bases, plants and
  terminals on the same page skipped. Harstad office left out (no coordinates fetched in time).
- Woodside: https://www.woodside.com/contact ("Office Locations") gives only the Perth street address: nothing to add.
- Dead ends (404): woodside.com/contact-us, enbridge.com/contact-us and /about-us/contact-us, vestas.com/en/about/contact-us
  and /en/contact-us, repsol.com/en/contact/index.cshtml, nexans.com/en/contact.html. slb.com/contact-us has no
  addresses; shell.com/contact-us.html redirects to a near-empty JS page.
- Enbridge: https://www.enbridge.com/contact (undated). Toronto (Enbridge Gas Ontario), Edmonton (Liquids Pipelines HQ),
  Houston (Louisiana Street), Superior WI (U.S. Liquids HQ). Chatham ON left out (P.O. box only); Houston Energy Center V
  left out (a second Houston site needs street pins for both; its line also sat after a stray "-->" in the page).
- Equinor foreign offices: equinor.com/where-we-are/<country> pages (undated). Added Houston, Washington D.C., Boston,
  Buenos Aires, Brussels, Rotterdam, Warsaw, Beijing, New Delhi. Tokyo left out (page says it closes by end of 2026).
  Over the 15 cap: Copenhagen, Mechelen, Gdańsk, Berlin, New York project office, Harstad, and UK offices (not read).
  The Netherlands page says "around 25,000 employees" (undated, so the cap stays 15).
- Eni: https://www.eni.com/en-IT/contacts.html gives the San Donato Milanese branch (Milan office). Its 18 country pages
  (eni.com/en-IT/actions/global-activities/<country>.html) carry no office addresses: dead end.
- ConocoPhillips: conocophillips.com.my/contact-us/ gives the Kuala Lumpur HQ (Petronas Twin Towers). Other country
  sites (.com.au, .ca, .com.cn, .no, .qa, .co.uk) have no /contact-us/ (404) and no address on their homepages.
- Constellation: /about/locations.html loads its list by script (filters: Corporate Office, Satellite Office,
  Generation Facility): nothing readable; not added. Southern Company's contact page gives only the Atlanta HQ.

## Borderline calls
- Equinor Porsgrunn (Hydroveien 67, Herøya) is listed by Equinor under "other offices"; it is Equinor's research centre
  site inside an industrial park. Kept as an office/R&D centre. Kristiansund office (Omagata 124) is a separate address
  from the Kristiansund supply base (Omagaten 122, bygg 9): kept.
- OMV Bucharest is OMV Petrom's head office (Petrom City), a listed subsidiary: added as an OMV office.
- No geocoder used: all pins are city centres with the street address kept.

## Refusals
- None this run (refused_hosts.txt was never created). No barred host contacted.

## Outputs
- review.jsonl: 5 records, 36 offices (OMV 15, Equinor 15, Enbridge 4, Eni 1, ConocoPhillips 1). check.py energy: 0 issues.
- raw.jsonl: none (offices task; no new firms). rejected.tsv: header only (no candidate firms checked for inclusion).

## Not reached
Shell (contact page is a near-empty script page), Petrobras, SLB, Repsol, Woodside (only Perth listed), Engie (contact
page has no addresses), RWE, Enel, Schneider Electric, ABB, GE Vernova, Vestas, Prysmian (Global Presence lists
countries only; country sites not read), Nexans, Legrand, NextEra, Duke, Southern, Constellation (script-loaded list).
Guessed contact URLs that answered 404 are listed above; next round should read each site's sitemap or footer links
for its locations page instead of guessing.
