# profiles_semi_t, wave 51 - notes

Started 12:18 UTC (deadline 12:40). Fetcher: tools/t.py (barred_hosts.txt check, robots.txt per RFC 9309, no
automatic redirects). scripts/hc.py wraps it with a whole-domain refusal memory (work/refusals.tsv, also loads
wave 50's refusals.tsv), checked before every request and every redirect hop; 403/429/430/202/no answer and
near-empty or bot-check HTML pages are recorded as refusals. scripts/one.py reads one page; scripts/add.py appends
a review line. Web searches used: 2 of 2 (Beneq founded year, Raith founded year; both limited to the firm's own
domain, and each answer was checked by reading the cited page with t.py).

## Sources (all read 2026-12-27)
- Beneq own "Our Story" page: reliable, gives the start date of the company (May 1, 2005) and the three founders by
  first name only (JP, Sampo and Tommi): founders not written (no full names).
- RAITH own news post on Hermann Raith's death (March 20, 2025): names him founder, gives 1980 and "he and a few
  fellows founded Raith KG".
- Headcount scan (hc.py, the 93 firms wave 50 did not reach, work/rem.tsv, split r0-r4, logs work/h0-h4.log): own
  home page plus up to 5 about/profile/IR/careers links per firm.
- Takatori own outline page (company/informaiton/, note the site's spelling) gives 従業員数 約240人 as of 1 Oct 2023;
  its history page names the founder only in Japanese script (not romanised, not written). Its /english/ index has
  427 characters of text and no history.
- Stella Chemifa own outline page: 創業 1916, 設立 1944 (ours is 1944); no headcount; no founder in Latin script.

## Records (review.jsonl; checker: 0 issues; 5 records)
- Founded (2): Beneq 2005, Raith 1980.
- Founders (1): Raith, Hermann Raith and others.
- Employees (3): Global Unichip 874 (2025), SEALSQ 175, Takatori 240 (Oct 2023).

## Headcount scan results (93 firms, all reached; 87 home pages read)
- Usable stated headcounts: Global Unichip, SEALSQ (both above). Takatori came from a follow-up read.
- Not usable: LFoundry "1300 + Employees" (floor), Lumilens "100+ staff years" (not headcount), Mirae (rules text
  only), PSK Holdings "726 PSK Group Employees" (see below). The other firms' home and about pages state no headcount.
- Refusals met (work/refusals.tsv; none contacted again): xintec.com.tw, techwing.co.kr, sfasemicon.com,
  telechips.com (near-empty home pages, about 2.2 KB of script with under 200 characters of text), stathera.com
  (/company near-empty), silicon-box.com (/virtual-factory near-empty), pixart.com (HTTP 202 on its company-profile
  page), zhaoxin.com (no answer on its about page). Robots.txt gave no answer: niko-sem.com, neosem.com (only the
  robots.txt request was sent).
- The scan matches English, Chinese, Korean and Japanese headcount phrases, but only on pages linked from each home
  page with about/company/profile/IR-type paths; outline pages with other names (as at Takatori) can be missed.

## Borderline calls for a human
- SEALSQ: "Employees ~175 total" and Takatori "約240人" are approximate figures as the firms state them (not ranges or
  floors), so I wrote them; drop them if approximate figures should stay null.
- Global Unichip: 874 is the "Total number of employees in the prevailing year" (2025) in a training table on its
  policy page, not a dedicated headcount statement.
- PSK Holdings vs PSK: pskholding.com's home page shows "726 PSK Group Employees"; our PSK (PSK Inc., pskinc.com)
  record already has 726. PSK Inc. and PSK Holdings are separate listed firms, so one of the two may hold the
  other's figure. Nothing written.
- Raith: the founder post says "he and a few fellows founded Raith KG" in 1980; today's firm is RAITH GmbH, and the
  post calls him "our previous owner and founder", so I treat Raith KG as the same firm; "and others" stands for the
  unnamed fellows.
- Beneq: the company officially started 1 May 2005; other Beneq pages trace its lineage to 1984 (Lohja's ALD
  factory). I used 2005. The three founders are named only as "JP, Sampo and Tommi": not written.

## Wrap-up
Background processes: h1-h4 (PIDs 2743-2746) and the one-firm test (PID 1942) all finished on their own; no
other process touched. Tool calls: about 35. Finished at 12:29 UTC.

## Not reached
- Founders for Stella Chemifa and Takatori: their own pages give names only in Japanese script; needs a source that
  gives the names in Latin script.
- Products for ISC, Neosem (robots.txt no answer), Exicon, KCTech, Techwing (refused this wave): not attempted.
- Founding years for Etched, EdgeQ, Lumilens, Eridu, Corintis, FMC, Southchip: not attempted this wave (earlier
  waves found no own-page statement).
- Japanese and other outline pages whose paths do not look like about/company pages (see the Takatori case): a
  second pass reading each site's sitemap for 会社概要/outline pages could find more headcounts.
