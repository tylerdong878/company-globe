# Wave 18, offices_big_semi_aero6 (2026-12-19, started 05:40 UTC; deadline 05:52, then moved to 05:48)

I started 12 minutes before the deadline, which was then moved 4 minutes earlier. No records were written.
No web searches and no geocoders were used.

## What was tried
- NXP Semiconductors Workday board: I sent `t.workday('nxp.wd3.myworkdayjobs.com', 'nxp', site)` with the site
  names `careers`, `NXP_Careers` and `External`. Each one returned HTTP 422 (the board was not found), so I got no
  location facets. The right tenant and site name are unknown. Next round: open the careers link on nxp.com
  (round 17 got a 404 on its home page), or read the Workday root redirect, before calling the jobs API.

## Not reached (carry forward)
- Aerospace: Safran, HAL, Pratt & Whitney / RTX, Spirit AeroSystems, Mitsubishi Heavy Industries, Kawasaki
  Heavy Industries, IHI, Hanwha Aerospace, KAI. Tata Electronics.
- Semi: NXP (its board was not found), then Renesas, Microchip, Analog Devices, Texas Instruments, Samsung, SMIC,
  Tokyo Electron, Applied Materials, KLA.
- Airbus is at 23 of 25 sites. Its US worldwide-presence page (read in round 17) also names Denver, Fort Collins,
  Houston, Huntsville and Plano. That makes two easy additions.
- Still skipped: Thales (bot challenge) and STMicroelectronics (its robots.txt gave no answer).

## Record written after the first draft (review_aero.jsonl)
- Airbus +2 (Denver CO, Fort Collins CO). Source: the Airbus United States worldwide-presence page, re-read
  2026-12-19, which lists them among its Space and Defense locations (high; no street addresses). City-centre pins
  from known_pins.tsv. This takes Airbus to the 25-site cap; Houston, Huntsville and Plano are on the same page but
  were not added. Mobile, AL was left out because the page names it for military aircraft maintenance.
  known_aero.tsv shows 23 Airbus sites, so this makes 25.
- NXP, second try: the www.nxp.com careers page returned the same 745-byte 404 that round 17 got on the home page.
  It may be a bot filter, so I did not retry it. The Workday root returned 406. NXP stays unreached.

# Wave 18 continuation (05:43-05:47 UTC): review2_aero.jsonl
- Hanwha Aerospace +7: Melbourne AU, McLean VA, Warsaw PL, Hanoi VN (Hoa Lac Hi-Tech Park), Cheshire CT, Bucharest
  RO and Riyadh SA. Source: hanwhaaerospace.com/eng/whoweare/location/overseas.do, read 2026-12-19 (high; street
  addresses copied). The Cheshire pin is a US Census street match (5 MCKEE PL); McLean had no Census match, so it
  is a city pin; the rest are city pins from known_pins.tsv. Hanwha now has 12 sites.
  Left out from the domestic page (sensitive-site rule): Boeun (munitions, fuzes, propellant), Yeosu (propellant,
  high explosives) and the Yangju CS Center (maintenance and delivery of self-propelled guns and armoured
  vehicles). A human could add Yangju if a maintenance centre is acceptable. The Hanoi site is in Thach That
  District, about 30 km west of central Hanoi, and is pinned at the Hanoi centre.
- MHI Aircraft, Defense & Space: nothing added (see rejected.tsv). The Komaki South Plant (aircraft final assembly,
  Toyoyama) is for a human to decide: it shares Nagoya Airfield with an air base. The Nagoya Guidance & Propulsion
  Systems Works makes missiles and was not considered.
- Kawasaki Aerospace Systems Company: Akashi Works (1-1 Kawasaki-cho, Akashi) and Seishin Works (8-1 Takatsukadai
  2-chome, Nishi-ku, Kobe) are on global.kawasaki.com/en/corp/profile/network/index.html, but I found no text on
  that page tying them to the aerospace company. They are plausible aero-engine sites; a later round needs a
  page that says so.
- IHI Aerospace: its English sitemap has no office or plant page; not reached.
- Not reached: Safran, KAI, HAL, Spirit AeroSystems, and the semi firms. Renesas, Microchip, ADI, TEL, Applied
  and KLA hold 12-16 sites each against a cap of 25. Their Workday boards were not tried, and I did not have our
  office lists for them to avoid duplicates. review2_semi.jsonl was not written.
- Korea Aerospace Industries +9: Daejeon (Research Center), Fort Worth TX, Vienna VA, La Mirada CA, Everett WA,
  Warsaw, Jakarta, Cairo and Lima. Source: koreaaero.com/EN/Company/Facilities.aspx, read 2026-12-19 (high;
  street addresses copied). Fort Worth, Vienna and La Mirada are US Census street matches; the rest are city pins
  from known_pins.tsv. I removed Goseong after the checker said we already hold it.
  For a human:
  - Seoul Office (309 Teheran-ro, Gangnam-gu): add it if we don't hold it.
  - Sancheong Workplace and Blagnac (Toulouse aero-structure office): left out only because no city pin was
    ready in time.
  - Left out on purpose: Broughton (KAI office inside the Airbus plant), the Rotorcraft Flight Center in Jinju
    (flight test site) and Jongpo (in Sacheon, the HQ city).
- Safran: www.safran-group.com still returns 403; skipped as the task said.
- Update at 05:47: I added Sancheong and Blagnac to KAI after all. Their pins come from the English Wikipedia
  pages for Sancheong County and Blagnac; the Sancheong pin is the county's coordinate, not a town centre. KAI now
  has +11, which makes 13 sites. Final checker run on review2_aero.jsonl: 0 issues.
