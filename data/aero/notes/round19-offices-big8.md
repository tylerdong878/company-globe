# Wave 19, offices_big_aero7 (2026-12-19, 07:48-07:52 UTC; deadline 08:14, moved to 08:00)

No web searches, no geocoders. Every request went through tools/t.py (robots.txt first, 1.1 s per host).
Scripts are in work/: page.py and probe.py (copied from prior-tools/wave18-work with the path changed), plus
l3.py/l3b.py, kw.py, hal.py and hal2.py.

## Record (review_aero.jsonl, checker: 0 issues)
- IHI Aerospace +1: Yokohama. Source: https://www.ihi.co.jp/ia/en/company/outline/index.html (read 2026-12-19; high).
  Its history line says "2025 : Founded Yokohama Office". No street address is given, so the city pin comes from
  known_pins.tsv. The same page lists the Tomioka Plant (held) as the only factory. The Aioi Test Center and the
  Rocket Test Center were left out because they are test sites.
  For a human: the page says "2024 : Head office move to Tomioka". We still hold Tokyo, which may be the old head
  office; consider removing it.

## Dead ends (don't repeat)
- Dassault Aviation: the worldwide-presence page gives no sites. The sites history page names Argenteuil (moved to
  Cergy in 2025), Biarritz, Mérignac and Saint-Cloud, all held or in held cities. dassaultfalcon.com/contact gives
  no addresses.
- L3Harris: the contact-us page gives only the Melbourne FL HQ and country names (h4 headings with no links or
  cities): Australia, Canada, India, Italy, Poland, South Korea, Taiwan, UK. Not tried: its careers board.
- Kawasaki: the /en/mobility/air/ page names no works, and /en/mobility/air/aero_engines/ returns 404. Akashi and
  Seishin are still not tied to aerospace.
- HAL: the home page is rendered by JavaScript (no anchors), and sitemap.xml only lists the home page. Unreached.
- GKN Aerospace (Melrose): www.gknaerospace.com returns 403. Treated as a block.

## Not reached
- Spirit AeroSystems (not in known_aero.tsv), Pratt & Whitney/RTX, and the rest of the aero targets: AVIC, CETC,
  CSSC, CASIC, ST Engineering, PGZ, General Atomics, Aselsan, Daher, BWXT, CSG, EchoStar, TKMS, Kongsberg and others.
  Safran and Thales were skipped as instructed.
