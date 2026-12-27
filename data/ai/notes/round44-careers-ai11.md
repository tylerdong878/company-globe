# AI careers, wave 42 (careers_ai11), 2026-12-25 UTC

Started 04:24 UTC. The coordinator asked for wrap-up at 04:31 UTC, and no requests were sent after that. No web searches.
Every request went through tools/t.py (robots-aware, 1.1 s per host, User-Agent company-globe-research/0.1), wrapped
in work/board42.py's G(). That is wave 41's board41.py with the wave-42 BRIEF list added (bluehost, stockx, wpnews,
medium.com, go.ai as an exact host, xiangdixian, houmo.ai, glenfly, TuringQ and the others). It keeps a per-host
refusal memory in work/refused.txt: after a host's first 403, 429, 430, bot-check page or empty 202, it sends that host
nothing more. Only api.ashbyhq.com was used for Ashby. jobs.ashbyhq.com was never contacted.

## Sweep (work/run42.py, launched once at 04:26 UTC from work/, background PID 4231)
- 67 tasks in 6 threads:
  - 5 ATS-feed probes: Dover (Resemble AI), HiBob (Primer), Rippling (Lyte), Phenom (AIQ) and SuccessFactors (Core42).
  - Re-reads of 10 boards that answered 0 earlier.
  - 9 firms with no careers line whose homepages no earlier wave had scanned.
  - 43 firms with no open-role count whose careers pages wave 40 had not scanned.
- The sweep finished on its own at 04:27:01, and no copy is left running.
- Follow-up probes (work/probe42.py, probe42b/c/d.py) ran once each in the foreground and read:
  - Rippling's public board API (api.rippling.com) for 'lyte' and 'capacity';
  - Lyte's posting pages, to check that they name the firm;
  - Alice's public Comeet page;
  - the Superhuman, Core42 and Moonvalley/Essential AI leads.
- Pages were parsed in memory. No raw pages were saved.

## Results (2026-12-25)
careers.jsonl has 7 lines:
- **Arcee AI: 3.** greenhouse 'arceeai', San Francisco 3. Its last line said 0.
- **Lyte: 70.** rippling 'lyte'. jobs_by_city: Sunnyvale 42, Bucharest 15, Remote 2, Singapore 1, Sydney 1. It leaves out 8 'Taiwan' and 1 'Vietnam - Northern Region' postings, which give only a country or region.
- **Gradial: 25.** No line before. Greenhouse 'gradial', linked from gradial.com/join-us. Seattle 20, Remote 5.
- **InstaLILY: 22.** No line before. Greenhouse 'instalilyai', linked from instalily.ai/careers.
- **Surf AI: 2.** No line before. Greenhouse 'surfai', linked from the homepage. Tel Aviv 2.
- **Capacity: 2.** No line before. Rippling 'capacity', linked from the homepage. Both postings are Remote (Brazil).
- **Alice: 32.** No line before. Comeet company-uid D5.005, embedded on alice.io/careers.
  - Read from the public page www.comeet.com/jobs/ActiveFence/D5.005, where every posting's company name is 'Alice'.
  - The Comeet token on alice.io was not used.

review.jsonl has 2 records, and check.py reports 0 issues:
- InstaLILY adds Toronto: 2 on-site Greenhouse postings, both Software Engineer roles in Toronto.
- Lyte adds Bucharest: 15 Bucharest postings, none marked remote.
- Both pins are city centres from known_pins.tsv.

Other on-site cities the boards showed are already in ai_offices.csv:
- Gradial: Seattle
- InstaLILY: New York and London
- Surf AI: Tel Aviv
- Arcee AI: San Francisco
- Alice: Ramat Gan and New York

rejected.tsv has 60 rows.

## Refusals met
- **ats.rippling.com: HTTP 403** at 04:29:20 on the 17th Lyte posting page. Nothing more was sent to it. api.rippling.com, a separate host, had already answered and was not refused.
- **app.dover.com: robots.txt disallows the careers-page API.** Nothing was fetched from it.
- No other host sent a 403, 429, 430, bot check or empty 202.

## For a human
- **Lyte:**
  - Its careers page is a script-rendered Base44 app and names no board in its HTML. Wave 22 saw a Rippling link.
  - The board was kept because all 15 posting pages read before the refusal name Lyte ('About Lyte ... headquartered in Sunnyvale, California'). That is 15 of the 70 postings, so the 60% rule rests on a sample.
- **Alice:** the Comeet widget is configured with company-name 'ActiveFence', the firm's former name (it is in known_ai.tsv as an alias).
  - The count includes 5 'Freelancer' postings, all Remote.
- **Zero-posting boards:**
  - Jasper, Definely and Fiddler AI still answer 0 postings on boards their own careers pages link. Wave 34 chose null for these, so their lines were left unchanged.
  - Fathom, Deep Genomics, Daydream, OpenHands, Tolan and SSI also still show 0.
  - OpenHands' homepage now announces that it is joining micro1.
- **Gradial and InstaLILY:** jobs_by_city merges the board's 'New York City' into 'New York'.

## Not reached
- **Resemble AI:** Dover's API is barred by robots.
- **Primer:** its HiBob board has no static postings.
- **AIQ:** no Phenom host is linked.
- **Core42:** its SuccessFactors results are script-only.
- **Superhuman:** its Ashby embed has no slug in the HTML.
- **Moonvalley and Essential AI:** their Ashby boards answer 404 on api.ashbyhq.com.
- **Daytona** (Notion board) and **RBC Borealis** (its parent's Workday).
- **Others:**
  - EvenUp
  - Chinese ATS firms (Moka, Feishu, Zhiye, Hotjob)
  - Japanese and Korean-site firms (HRMOS/HERP-style boards were planned but not started before the wrap-up)
  - divisions with parent boards (Samsung Research and Sony AI on parent Workday boards)
  - every barred or robots-refusing firm
- **The 9 Lyte postings located only by country:** there is no office for Taiwan.
