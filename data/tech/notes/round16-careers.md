# careers_tech, wave 22 (deadline moved to 11:35 UTC; run cut short)

Method: work/disc.py (robots-aware t.get, 16 threads) loaded each target's homepage (or its existing careers_url),
took careers-like anchors from the raw HTML, loaded the careers page and up to two "open roles" pages, and scanned
them for job-board links (Greenhouse, Lever, Ashby, Workday, SmartRecruiters, Workable, Personio, Recruitee,
Eightfold, Avature, SuccessFactors, Oracle HCM, Dayforce and others). work/api.py (board API readers) was written
but never ran: the deadline moved before discovery finished, so **no open-role counts were read this round**.

Results: careers.jsonl holds link-only lines (jobs_total null) for "no line" firms whose careers page was linked
from the homepage HTML and loaded with HTTP 200. review.jsonl is empty (no board data, so no offices from boards).
rejected.tsv lists every firm the discovery reached, with the reason.

Firms whose own site bars our agents in robots.txt (or redirects to a host that does) were left out:
Amazon, Baidu, Canva, CompuGroup Medical, Genesys, Mercado Libre, Nintendo, SAP, KE Holdings (bj.ke.com),
Spotify (open.spotify.com); Acer, Kuaishou, Unisplendour returned no robots.txt answer (stay away).
403 homepages (Oracle, Delivery Hero, Hexagon, Revolut, Allegro, Flink, Swiggy, Coolblue): not retried.

For a human / next round:
- Boards seen on careers pages but not read: Epic Systems -> Avature 'epic'; Dayforce -> jobs.dayforcehcm.com
  'mydayforce'; Worldline -> SuccessFactors; Visma -> Lever 'silverfin' and Teamtailor (subsidiaries, not Visma-wide).
- Many homepages are script-rendered, so anchor scanning missed their careers links (JD.com, Xiaomi, Experian,
  Zalando, Amadeus, Veeam, Entain and others). Next round: try /careers and careers./jobs. subdomains directly.
- Check each link-only line's careers_url in work/flag.txt (link text is in evidence).
- LinkedIn skipped (blocked host). Century Huatong and Guazi have no website in targets.tsv.
Not reached: everything after the rows discovery finished before the stop (see work/disc.jsonl for the reached set).
