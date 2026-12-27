# AI careers, wave 45 (careers_ai14), 2026-12-26 UTC

I started at 08:59 UTC. The coordinator asked for wrap-up at about 09:10 UTC, and nothing was fetched after that.

## Method
- No web searches were made, and no background processes were started.
- Every request went through tools/t.py, called by work/b45.py. That wrapper is wave 44's board44.py with these changes:
  - It adds the wave-45 BRIEF bars.
  - Automatic redirects are off. Each hop is checked against the refusal memory and the barred list, and logged in work/redirects.log.
  - robots.txt redirects are also followed by hand, hop by hop. Before this patch, seven hosts had their 3xx robots answer cached as "no rules": app.reve.com, reve.com, codemetal.ai, lighton.ai, www.cassetteai.com, www.datacanvas.com and www.ubtrobot.com. I deleted those cache files and re-read each robots.txt. www.ubtrobot.com, lighton.ai, www.datacanvas.com and codemetal.ai all allow the sitemap and careers paths that were requested. Only sitemap requests had reached these hosts, and no data from them was used.
- Scripts (all foreground, each run once):
  - work/s1.py: Nimble's careers page, three Wikipedia city pages (3.5 s apart, no 429s), and follow-up pages that wave 44 saw but did not open.
  - work/s2.py and work/s3.py: the seven never-tried "no line" firms, plus Greenhouse, Ashby and Teamtailor boards.
  - work/sm45.py: a sitemap scan of 80 "no line" firms. Earlier waves had not used sitemaps for these. It skipped firms with refusals in prior-rejected.
  - work/s4.py to s6.py: the careers pages that the sitemap scan found, Adaption's careers.md, and the JSON-LD on Omilia's page.
- Raw scan output is in work/*.jsonl. No raw pages were saved.

## Results
careers.jsonl has 17 lines.
- **Lines with a count:**
  - Tessera Labs 31 (Ashby)
  - Omilia 16 (the Workable postings in its careers page's JSON-LD)
  - Blue River Technology 10 (Greenhouse 'bluerivertech'; the same 10 postings are listed on its own page through gh_jid links)
  - Adaption Labs 9 (its own careers page and careers.md)
  - Domyn 8 (its own roles page, which links to Deel)
  - Veesion 8 (Teamtailor)
  - Sema4.ai 5 (Ashby)
  - Arbiter 2 (Ashby)
  - Trillion Labs 1
  - Hypha 0 (Ashby; the board is linked from the homepage)
- **Lines with a careers page and no count:** Sardine, Unique, Flagler Health, Motion, Partly, Neolix and Noetix Robotics.

review.jsonl has 2 records with 5 offices, and check.py reports 0 issues:
- **Nimble:** Haslet TX (7 postings), South San Francisco (3) and Cypress TX (2). The pins are city centres from each city's English Wikipedia page.
- **Tessera Labs:** New York (5 hybrid postings at 'New York City Office') and San Francisco (3 at 'San Francisco Office'). The pins come from known_pins.tsv.

rejected.tsv has 9 rows.

## For a human
- **Counts read from a firm's own page:** Domyn, Trillion Labs, Adaption Labs, Omilia and Veesion. These are not API counts.
  - Omilia's 16 include a talent-pool entry and a voice-talent casting call. All of its postings are remote and located by country only, so the line has no jobs_by_city.
  - Veesion's page says '8 offres', but my link parse found 7 anchors. The 8 come from the page text.
- **Arbiter:** the Ashby API lists 2 postings (one of them 'General Interest'). Its careers page links 3 roles plus the general-interest form. I used the API's 2.
- **Hypha:** this is a 0-count line, following the Fathom precedent. Wave 44 instead left zero-posting boards with no count, so a human should pick one rule. careers_status is null because jobs.ashbyhq.com is barred, so the page was not loaded.
- **Tessera Labs:** postings located only by country (Brazil, Argentina, Chile, Mexico, Colombia, India) are left out of jobs_by_city.
- **Adaption Labs:** ats is 'ashby' with no slug, because the board slug is not named on the page.
- **Nimble, South San Francisco:** the postings there include 'Operations Supervisor (San Francisco, CA)'. The site may be close to its San Francisco HQ, but the TASK asked for this office to be added.

## Refusals met
- **damo.alibaba.com:** /sitemap.xml matched the bot-check test, so the host was treated as refusing.
- **veritone.wd1.myworkdayjobs.com:** robots.txt disallows us, and Veritone's careers page redirects there. Veritone has no line.
- **jobs.ashbyhq.com (barred):** Hypha's homepage links there. It was not fetched, and only api.ashbyhq.com was read.
- **Greenhouse 'instabase':** the API still gave no postings list.

## Not reached
- **jl45.py, which was not run:** a planned scan of about 100 "no count" careers pages for JSON-LD JobPosting blocks, gh_jid or ashby_jid links and careers.md copies. Omilia shows that this works.
- **Boards of firms that now have a line but no count:** Sardine, Unique and Motion render their lists by script. Partly's open-roles page is empty.
- **Still out:** firms whose earlier waves met refusals, Chinese Moka, Feishu, Zhiye and Hotjob boards, big-parent divisions, and the script-rendered lists the TASK names.
