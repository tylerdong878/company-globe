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
