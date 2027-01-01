# profiles_semi_a, wave 25 - notes

Method: scripts/site.py (PID 772, 10 threads) fetches each target firm's homepage and first same-host about/company link via tools/t.py (robots obeyed), saving JSON-LD foundingDate/founder, founded/established sentences and product-link texts to site.jsonl. Records hand-picked from those extracts.

## Outcome (03:13 UTC)
- site.jsonl: 239/239 targets crawled (homepage + first about link). scripts/peekall.py then read 101 about pages of
  founder-needing firms for "Founder / Co-Founder / 创始人" context. Records only where the page names the person.
- wiki.jsonl: scripts/wiki.py (adapted from prior wikibulk.py, 3.2 s spacing, 60 s backoff on 429; PID 1949, stopped
  at 03:13) read 48 Wikipedia pages for founders/founded; no 429s, but nothing new usable. Many guessed titles 404.
- Python with -I ignores PYTHONIOENCODING: use sys.stdout.reconfigure(encoding="utf-8") in show scripts.

## For a human to check
- ASR Microelectronics: founder is named only in Chinese (戴保家); "Dai Baojia" is our romanisation.
- nEye, Speedata, Mythic, EFFECT Photonics: founders end with "and others" because the page names one or two people as
  co-founders; the full founder list was not confirmed.
- Ichor: en.wikipedia "Ichor_Systems" shows an infobox for a different firm (Francisco Partners: founders Dipanjan
  Deb, Sanford Robertson...; 116 employees). A same-name trap: make sure no merge copies it.
- Employees from undated firm pages (ams OSRAM 18,500; Siltronic 4,300; Dolphin 132): dated by fetch day only.
- Realtek, Silergy, Sunplus, 3ALogics products are chip part numbers from homepage feature links (they rotate).

## Blocked / dead ends
- robots.txt denied: ht-tech.com (Huatian), diodes.com, macom.com, hanamicron.com. 403: umc.com, hitachi-hightech.com,
  huahonggrace.com. 404 homepage: nxp.com (root). ymtc.com, jjwdz.com: no answer.
- Most homepages give only generic product types (MOSFETs, LEDs, etch, PVD); Japanese/Chinese/Korean sites list
  types in local language. Named product lines would need each firm's product-family pages (not reached).
- 03:15: scripts/prod2.py read the first same-host "product" link page of 120 firms still missing products and pulled
  ™/® names; products added for Skyworks, Entegris, Kokusai Electric and Parade from those pages. Samco (Aqua Plasma),
  VIA Labs (VL320) and Gigaphoton (Fabscape) had only one named line each: left out.
- Final: review.jsonl 26 records (products 8, founders 14, employees 4); rejected.tsv covers the other 213 targets.
  check.py: 0 issues. Not reached: product-family pages of Japanese/Chinese/Korean firms; founded for firms with none
  (Inari Amertron, Unisem, X-FAB, Ultra Clean, Bosch Semiconductors and others: no year on homepage or about page).
