# Wave 20, offices_big_semi8 (2026-12-19, 07:54-07:58 UTC; the deadline moved from 08:08 to 08:00)

Semi only. No web searches. Every request went through tools/t.py, which reads robots.txt first. Scripts are in work/.

## Records (review_semi.jsonl; checker: 0 issues)
- Tokyo Electron +4: Crawley GB (European HQ), Fremont CA, Albuquerque NM, North Chelmsford MA. This brings TEL to 25 sites, its cap.
  - Addresses: I re-read the TEL group-company pages (tee.html, tea.html, tmea.html under www.tel.com/about/locations/) on 2026-12-19. Reliability: high.
  - Pins: the three US addresses got street-and-number matches from the US Census geocoder (Public_AR_Current), stored as precision "address".
  - Crawley: the pin is the centre of unit postcode RH10 9QL from postcodes.io, also stored as "address". The page gives no street number ("Pioneer, Crawley Business Quarter, Fleming Way").
  - Vimercate IT (Via Energy Park 6, on tee.html) was left out because of the cap.

## For a human
- Check the Crawley pin. It is a postcode centre, not a street-and-number match, but it is stored as precision "address". The TASK allows postcodes.io for UK postcodes. Downgrade it to "city" if a strict street-and-number match is required.

## Blocked / dead ends (2026-12-19)
- analog.com: robots.txt gave no answer (ROBOTS_DENY(0)), so I stayed away.
- microchip.com/en-us/about/global-sites: 403.
- appliedmaterials.com/us/en/about/locations.html: 403.
- kla.com/company/locations: 200, but the static HTML has no text (the page is built by script).
- renesas.com/en/about/company/global-network: 404.
- smics.com/en/site/company_fab: 404.
- TI assembly-test page: names only Chengdu, Melaka and Kuala Lumpur. There is no per-site list for Baguio, Clark or Aguascalientes.

## Not reached
- Samsung: semiconductor.samsung.com/about-us/global-network/ answers 200 (about 27 KB of text) but was not parsed in time. It is the best lead for the next round.
- Also not reached: TI per-site pages, Renesas, Microchip, ADI, AMAT, KLA (a JSON source for the locations page), SMIC and the rest of targets.tsv.
