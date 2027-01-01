# Semi careers, wave 46 (careers_semi24), 2026-12-26 UTC

Started 09:23 UTC. Told to wrap up at about 09:29 UTC, and sent no web requests after that. No web searches, no
background processes. Every request went through tools/g.py, wave 45's refusal-memory wrapper with the wave 46
never-contact list added. It does not follow redirects automatically: each hop is checked against the never list,
the refusal memory and robots.txt. Raw page downloads (dl/pages) were deleted after parsing.

## careers.jsonl (3 lines; lines for firms that already had one repeat their fields)
- Montage Technology: the English Open_Positions page embeds its job list in the page script: 8 experienced-hire
  postings, none under campus. Johns Creek GA 4, Shanghai 3, Kunshan 3, Xi'an 1, Seattle 1. A posting that names
  several cities is counted in each one. The postings have no dates. The Chinese page was not read.
- Espressif Systems: the zh-hans job search says '找到 75 个职位' (75 found); the English one says '12 Jobs Found'.
  jobs_total = 75. The list loads by script, so there are no per-city counts.
- Gudeng Precision (new line, link only): the talent page links to 104.com.tw for openings. 104 refuses us, so there
  is no count.

## review.jsonl: 0 records (check.py: 0 issues)

## Refusals and dead ends met
- zhaopin.axera-tech.com: robots.txt gave no answer (stay away).
- Biren uses app.mokahr.com (never list); no request sent.
- ESMT and Gudeng send openings to 104.com.tw (never list).
- Camtek: not contacted (wave 45 got a 1-byte body).
- NeuReality: on the never list; skipped.
- No new 403, 429 or bot-check pages were met.

## For a human
- Espressif: the Chinese and English job searches give different totals (75 and 12). If the English roles are not
  also in the Chinese list, the true total is higher. The page's default filter may be 'Experienced' (the English
  page's title says so), so interns and graduates may not be counted.
- Montage: Johns Creek, GA has 4 on-site postings. I did not check whether we already have that office, so no
  review record was written.

## Not reached
- PSK: psk.recruiter.co.kr loads its list by script (Next.js 'jobflex'). PSK Holdings likewise.
- Kokusai Electric: 5 experienced-hire category pages under /recruit/information/requirements/ (process,
  electricity, machine, soft, productionengineer).
- u-blox: the list loads by script; the Gatsby page-data has no job data.
- Not fetched at all: Hanmi, Andes, Park Systems, Leeno, All Ring, GMT, Everbright, Taiwan Mask, Vanchip; wave 45's
  no-line homepage rows (Faraday, Gaonchips, Haesung DS, HiDeep, ICTK, Iron Device, LB Semicon, MOSPEC, Navitas,
  nepes ark, OXMIQ).
- The board scan past wave 45's stopping point.
- Carried over: Tokyo Electron group count, Infineon jobs_early and the quantum firms. Qualcomm and Micron were
  skipped as told; MACOM, Sanan and Sony Semiconductor were skipped because they bar AI crawlers.
