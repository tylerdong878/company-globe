# Semi careers, wave 45 (careers_semi23), 2026-12-26 UTC

Started 08:59 UTC; told to wrap up at about 09:16 UTC; no web requests after that. No web searches.
All requests went through tools/g.py (wave 44's refusal-memory wrapper with the wave 45 never-contact list added and
automatic redirects turned OFF: each redirect hop is checked against the never list, refusal memory and robots.txt
before it is followed). Refusal memory: dl/refused.json. Background processes: two runs of work/scan.py (wave 44's
ATS scan, seeded to skip every firm wave 44 scanned), PIDs 3193 (no count) and 3197 (no line); both stopped by PID at
wrap-up. Their output: work/scan_nc.jsonl (37 rows), work/scan_nl.jsonl (53 rows). Raw page downloads were deleted.

## careers.jsonl (9 lines; lines for firms that had one repeat their fields)
- Openchip: work-with-us page embeds openchip.com/openchip-factorial/, fed by its own jobs_api.php (Factorial
  postings): 24, Barcelona 14, Karlsruhe 3, Rome 3 (board 'Roma'), Limerick 3, Gdansk 1. All hybrid.
- Giantec Semiconductor: own list /zpgw (3 pages): 22 (12 experienced, 10 campus = jobs_early). 20 postings name
  Shanghai, Nanjing and Suzhou together; jobs_by_city counts them in each city. No posting dates.
- NuFlare Technology: nuflare.snar.jp list linked from its recruit page: 19 (7 are general open-position/casual
  interview entries), all Yokohama.
- Tazmo: own job search (8 pages): 22 (19 career, 3 part-time); Okayama 15, Ibara 8, Kasaoka 1.
- Toyo Gosei: experienced-hire requirements page lists 24 positions by site (Tonosho 9, Ichikawa 5, Tokyo 4, Awaji 4,
  Inzai 2). These are position entries under each site, not individually dated postings.
- Parade Technologies: own list: 21 (Shanghai 9, Nanjing 5, Beaverton 4, 'Taipei & Hsinchu' 2, San Jose 1).
- New lines: Eyeo (5 vacancies, no locations), Multibeam (3, Sunnyvale), Kepler Computing (link only).

## review.jsonl (4 records, 8 offices; check.py: 0 issues)
- Openchip: Karlsruhe (3 hybrid postings; the firm's footer also lists a Karlsruhe office).
- Giantec: Suzhou (2 Suzhou-only postings). Nanjing appears only in multi-city postings: not added.
- Toyo Gosei: Tonosho, Ichikawa, Awaji, Inzai (plants/lab with 2-9 listed positions each; addresses as the page gives
  them, in Japanese; city pins from the towns' English Wikipedia pages, 4 requests 3.2 s apart, no 429).
- Parade: Beaverton (4 postings), Nanjing (5 postings). Pins from known_pins.tsv.

## Refusals and dead ends met
- Grandit job_zh.html: no answer (status 0); not retried.
- ChipMOS: openings link goes to 104.com.tw (refuses us). Fitipower and PANJIT likewise link to 104 (scan; blocked
  by the never list, no request sent).
- Scan rows: Primarius Technologies careers page answered 403 (in refusal memory); robots.txt bars us at
  Yuanjie Semiconductor (yj-semitech.com recruit), Sino Wealth (/jobs), Fujian Jinhua, Impinj, Pixelworks,
  hyperaccel.career.greetinghr.com. Iluvatar CoreX and Anlogic use mokahr (never list), Zeus (globalzeus, never list),
  FADU, Lingsen, Melexis: never list, no request sent. www.neureality.ai robots redirect was refused (treated as no
  robots answer: stay away).
- A wrapper bug (robots redirect loop) gave a RecursionError for Gudeng Precision and a TypeError for NeuReality in
  the scan; fixed in tools/g.py mid-run (the running scans kept the old code). Those two rows have no data.
- Imagination Technologies: its vacancies list needs a nonce from the page script (not used).
- Scan refusal memory also caught www.holtek.com (bot-check page) and www.vis.com.tw (HTTP 403): no further requests.

## For a human
- Toyo Gosei's 24 are position entries listed per site on a requirements page, not dated postings; drop the count if
  only ATS-style postings should count. Its jobs_by_city says 'Tonosho' while the office record says 'Tōnoshō'.
- Giantec's and Parade's lists carry no dates; Longtu's list is all dated 2024-01-05, so no count was written for it.
- Tazmo's 22 include 3 part-time roles.

## Not reached
- Scan leads not followed: u-blox (script-loaded list), Espressif (page states 12 jobs, list by script),
  Montage Open_Positions, Jusung jobs board, PSK (psk.recruiter.co.kr), Alchip Careers/job, ESMT opportunity page,
  Axera join/2, Biren join page, Hanmi, Camtek (careers page body was 1 byte), Andes, Sitronix, Vanchip, Park
  Systems, Leeno, All Ring, GMT, Everbright, Taiwan Mask; no-line rows with homepage 200 but no careers link found
  (Faraday, Gaonchips, Haesung DS, HiDeep, Holtek, ICTK, Iron Device, LB Semicon, MOSPEC, Navitas, nepes ark, OXMIQ).
- Kokusai Electric's 5 experienced-hire category pages; SK keyfoundry and Nepes have no real postings on their lists.
- The scan stopped about 37 no-count and 53 no-line rows past wave 44's position; the rest of targets.tsv is unscanned.
- Tokyo Electron group count, Infineon jobs_early, Origin Quantum, SEEQC, Sparrow Quantum, Quantum Machines, Bose
  Quantum (carried from wave 44). Qualcomm and Micron skipped as told; MACOM, Sanan, Sony Semiconductor skipped.
