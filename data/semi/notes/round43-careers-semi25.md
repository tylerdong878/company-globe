# Semi careers, wave 47 (careers_semi25), 2026-12-26 UTC

Started 09:41 UTC. Told to wrap up at about 09:44 UTC. No web requests were sent after that. No web searches, no
background processes. Every request went through tools/g.py: wave 46's refusal-memory wrapper, with the wave 47
never-contact list added and Camtek also blocked. It does not follow redirects automatically. Raw page downloads
(dl/pages) were deleted after parsing.

## careers.jsonl (2 lines; each repeats the firm's existing fields)
- Kokusai Electric: the requirements page lists 5 experienced-hire (経験者採用) job pages: process, electrical,
  mechanical, software and production engineer. Every one names the Toyama site, and the production-engineer page
  also names Tonami. jobs_total = 5 and jobs_by_city = {Toyama: 5, Tonami: 1}. We already have both offices.
  New graduates apply through the 新卒エントリーマイページ, which gives no count, so jobs_early is null.
  careers_url now points at the requirements page.
- Everbright Photonics: the recruitment page's hidden page parameters say totalCount 12 (6 per page, 2 pages).
  jobs_total = 12. All 6 postings on page 1 are in Suzhou; one says "Suzhou or Chengdu". Page 2 was not read, so
  there are no per-city counts.

## review.jsonl: 0 records (check.py: 0 issues). rejected.tsv: header only.

## Read, but no line written
- Andes Technology: its Taiwan openings are on 104.com.tw, which is on the never-contact list. The careers page also
  lists a few North American roles (Vancouver hybrid, plus remote US/Canada roles). That is a partial board, so no
  count. The existing line is unchanged.
- Leeno Industrial: the careers page has only a "send resume" email link. There is no board, so no count.
- Global Mixed-mode Technology: its openings link goes to 104.com.tw (never-contact). Not read, so no count.
- All Ring Tech: careers.htm links to no job board.
- Taiwan Mask: the recruiting menu item (人才招募) is a javascript: link. I found no board URL.
- Hanmi Semiconductor: the careers page links to a job-info page (?module=Html&action=SiteComp&sSubNo=17). I did
  not fetch it before the wrap-up.
- Park Systems: the careers page links to /en/company/career/careerlist ("Explore Job"). I did not fetch it before
  the wrap-up.

## Refusals and dead ends met
- www.vanchip.com: /recruitment/index gave no answer (status 0). Treat it as no answer and stay away.
- No 403, 429, bot-check or near-empty pages were met. dl/refused.json is empty.

## For a human
- Kokusai: the count covers experienced hires only. The new-grad intake is open but has no posting count.
- Everbright: the total of 12 comes from the page's pagination parameter (totalCount 12). Page 1 shows 6 postings.

## Not reached
- Hanmi (sSubNo=17 page) and Park Systems (careerlist page): links found, pages not fetched.
- Wave 45's no-line homepage rows: Faraday, Gaonchips, Haesung DS, HiDeep, ICTK, Iron Device, LB Semicon, MOSPEC,
  Navitas, nepes ark, OXMIQ.
- PSK / PSK Holdings (jobflex loads by script), u-blox (loads by script), the board scan past wave 45's stopping
  point, Tokyo Electron's group count, Infineon's jobs_early, and the quantum firms.
- Qualcomm and Micron were skipped as told. MACOM, Sanan and Sony Semiconductor were skipped because they bar AI
  crawlers.
