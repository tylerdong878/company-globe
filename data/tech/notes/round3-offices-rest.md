# Wave 9c: offices for tech firms held at one or two sites (tech_offices_rest)

Checked 2026-12-15. Output: `review.jsonl` (12 update records, 109 `add_offices`; `python ../check.py review.jsonl tech`: 0 issues),
`rejected.tsv` (28 firms checked and left out). Scripts in `work/` (`fetch.py`, `fetch2.py`, `fetch3.py` probes; `look*.py`
reads; `build.py` copied from prior-tools with this folder's path; `dec.py` holds the choices and reasons). Page text in
`out/pages/`, probe results in `out/*.json`, Wikipedia pins in `out/wikicoords.json`. No background processes. No web searches.

## Added
- Zalando +6 (careers 'Where we work': tech hubs Dortmund, Dublin, Helsinki, Stockholm, Zurich; Bucharest multi-purpose site).
- Klarna +14 (careers 'Our locations': 6 main offices, 10 others; Shanghai left out for the 15-site cap).
- Procore +13 and Allegro +5: the wave 9b leads (careers.procore.com/homepage, jobs.allegro.eu), page text reused from
  `r9b/tech_offices_new/out/pages/` (read 2026-12-15), not refetched.
- AVEVA +14 (Workday tenant 'aveva', 188 postings; top on-site cities). Visma +15 (its own locations list, cities with 3+ sites).
- HelloFresh +7, Flix +2, Veepee +5 (Greenhouse/Lever boards, 2+ on-site postings, office-type titles).
- Acronis +13, Comarch +14 (own contact/offices pages, street addresses kept in `address`), Entain +1 (London main office).

## Sources and reliability
Own pages (Zalando, Klarna, Procore, Allegro, Visma, Acronis, Comarch, Entain): first-party, current, good. Boards: postings
name the firm; HelloFresh and Flix postings link to their own careers domains. robots.txt checked for each firm's own site
(all allow). All pins `precision: "city"` (repo gazetteer or the city's English Wikipedia page); no geocoder.

## Borderline calls for a human
- Live data changed mid-run: HelloFresh (now 3 offices) and Flix (now 9) had been updated in `tech_firms.json` by another
  merge; I rebuilt both against the new file, so only Manila, Sydney, Warsaw, Amsterdam, Copenhagen, Dublin, Paris (HelloFresh)
  and New York, Zagreb (Flix) remain.
- Visma: the page lists ~250 sites of Visma and its owned companies; my parse of that page is rough (counts per city may be off
  by one or two). Chosen rule: cities with 3+ listed sites. Includes smaller towns (Oulu, Lillehammer, Helsingborg) and
  Santiago (six sites, incl. 'Visma Group', whose header parse failed and was mapped from the address text).
- Comarch: the worldwide page lists ~45 foreign offices with no role labels; the 14 chosen (one per major market, Lviv first)
  are my judgement. Polish offices besides Krakow are not on that page (not reached).
- AVEVA: Brisbane and Calgary chosen alphabetically among four cities tied at 4 postings (Perth, Singapore left out). London
  filed with 'Cannon Street, London'. The board is tenant-named; I did not confirm the link from aveva.com.
- Acronis Paris office address is in Levallois-Perret; Istanbul is Teknopark Istanbul (Pendik). Filed under Paris and Istanbul.
- Veepee: 'Paris' (14 postings) is separate from the Saint-Denis HQ in the board's location field; kept as an office.
- HelloFresh Manila: customer-care and IT-operations postings (an operations hub, not a production site).
- Entain: London is the 'UK Main Office' on the group contact page; our HQ stays Douglas (registered office).

## Blocked or not reached
cgm.com locations page (robots disallow), hexagon.com (403), ifs.com (429), sage.com, playtech.com, evolution.com,
softwareag.com contact pages (404), experianplc.com and amadeus.com contact pages (script-loaded, empty). Workday guesses for
Hexagon, Experian, Akamai (422) and Flutter (404). Not reached: Chinese firms (JD.com, Huawei, OPPO, vivo, Hikvision, Dahua),
Ericsson, Delivery Hero, LY Corporation, Dassault, Prosus, Embracer, Edenred, Sage, Experian, Mercado Libre, ByteDance and most
of the US list.
