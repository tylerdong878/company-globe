# careers_tech21, wave 52 (started 12:43 UTC, 2026-12-27; deadline 13:00)

Method: tools/t.py get() only. Scripts in work/ (p1-p5 read Phenom search-results pages; parsed summaries in
work/p2.jsonl, no raw pages saved). No web searches.

## careers.jsonl
- WEX: jobs_early 0 (all 85 postings paged through; no intern/graduate titles; type facet Full time 82, Unspecified 3).
  Other fields repeat the current line. Reliability: good.
- Scopely: jobs_early 2 (keyword search 'intern' lists Intern Art and Intern - Game Design (Slot), Royal Lounge
  Casino, Bangalore; posted 2026-12-10 and 2026-06-29; full paging found no others). Note: Phenom's paging order
  shifted between requests (one intern posting showed on two pages), so the keyword search was used to confirm.

## review.jsonl
- 0 records (Scopely's interns are in Bangalore; facets give countries only, no on-site city counts; WEX unchanged).

## rejected.tsv (7 rows)
- Weibo (weibo.com robots.txt bars us), Konami and Sega Sammy (unit-by-unit recruit pages only: partial, as the
  standing rule says), Sangfor (jobs API returns 401, needs a login token), Kingsoft Cloud (ksyun.com barred),
  Envestnet (careers host careers.envestnet.com barred), Tencent Music (script app with Tencent Cloud captcha;
  its static /social payload holds no job data).

## For a human
- WEX jobs_early 0 rests on titles: keyword 'intern'/'graduate' return one 'Software Development Engineer 1-2'
  posting in Bengaluru, which may be entry-level but is not titled as early-career.
- Scopely: one of its two intern postings was posted 2026-06-29 (within a year, so counted).

## Not reached
- Alibaba untouched (barred by name). Fanatics: nothing written.
- targets.tsv: every other firm is a prior dead end in prior-rejected-*.tsv or prior notes (checked by script:
  only Kingsoft Cloud and Envestnet were untried, both now rejected above).

Requests: about 50 through t.get (Phenom pages for WEX and Scopely, Konami, Sega Sammy, Sangfor, Envestnet,
Tencent Music, Weibo). No refusals recorded in refused_hosts.txt.
