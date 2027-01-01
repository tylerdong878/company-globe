# Wave 9 tech_careers2: open-role counts for tech firms with a careers link but no count (2026-12-15)

Web searches: 0. Every request through `tools/t.py` (robots.txt for ClaudeBot, anthropic-ai, Claude-Web and `*` first, 1.1 s per
host, one lock per host across threads). Script: `tools/probe.py` (PID 40184, launched once) probes the job systems named
below and appends compact results to `work/res.jsonl`; no raw pages kept.

Method: for each firm, (1) the firm's own site robots.txt must allow us; (2) the board must be linked from the firm's careers
page (tenant-specific URL found in the page) or 60%+ of sampled postings must name the firm (Workday: 5 posting details;
Greenhouse/Lever: all postings); (3) Workday totals that cap at 2,000 are replaced by the sum of a single-choice facet.

## Outputs

- `careers.jsonl`: 27 lines (`match` = our exact name, `checked` 2026-12-15), 15,983 open roles, 464 early-career, 17 with
  `jobs_by_city`. 21 firms had a line with a link but no count (the line repeats their fields and appends to `evidence`);
  6 are new lines (Cisco, Mastercard, Adobe, Global Payments: careers_url = their Workday board, HTTP 200; Chewy: its Phenom
  site, which www.chewy.com/careers redirects to; DoorDash: its Greenhouse board page).
  - Workday (9): Salesforce 1,426, Cisco 1,467, HP Inc. 868, Global Payments 546 (tenant `tsys`), Mastercard 476, PayPal 463,
    Adobe 287 (site `external_experienced`, which also carries the 40 university roles), Expedia Group 135, Zoom 49.
    No total reached the 2,000 cap; each equals its timeType facet sum. `jobs_early` = worker sub-type intern/apprentice values.
  - Oracle HCM (2): Dell Technologies 691 (Dell's own host `enterpriseplatform.dell.com`, site CX_1), Nokia 623
    (`fa-evmr-saasfaprod1`, CX_1; 5 of 5 sampled posting details name Nokia).
  - Greenhouse (5): Wiz 80 (`wizinc`), Brex 280, Addepar 108 (`addepar1`), DoorDash 396 (`doordashusa`), Deliveroo 183;
    every posting on each board names the firm.
  - Jibe (4, `/api/jobs` totalCount): Paychex 454, Docusign 275, Cvent 134, GitHub 91.
  - Own job systems (7): IBM 4,985 (www-api.ibm.com search API, scope careers2; early = Internship 176 + Entry Level 89;
    `jobs_by_city` holds countries because the API only aggregates by country), Intuit 618 (Radancy jobs.intuit.com),
    Electronic Arts 297 (Avature jobs.ea.com), Atlassian 213 (www.atlassian.com/endpoint/careers/listings), Chewy 213
    (Phenom totalHits), Wise 351 (wise.jobs), Wolt 274 (careers.wolt.com).
- `review.jsonl`: 0 records (`check.py review.jsonl tech`: 0 issues). The only office candidates (2+ postings in a city we
  lack) were field roles: Wiz Delhi (regional sales), DoorDash Charlotte/Morrow (DashMart sites), Deliveroo Parma
  (territory business development); Addepar's 'Poland' is a country. Workday/Oracle/Jibe give no on-site flag, so no
  candidates came from them.
- `rejected.tsv`: 54 rows.

## Borderline calls for a human

- Boards not linked from a page we could read, kept on the 60%+ name rule: Salesforce, HP Inc. (4 of 5), Cisco, Mastercard,
  Adobe, Global Payments, PayPal, Zoom (Workday, 5 of 5 sampled posting details), Nokia (Oracle HCM), Brex, DoorDash,
  Deliveroo (Greenhouse, 100%). Expedia's Workday and Wiz's and Addepar's Greenhouse boards are linked from their careers pages.
- PayPal's careers site now points at Eightfold (paypal.eightfold.ai, whose robots.txt denies the jobs API); the 463 count
  is PayPal's Workday board, which still lists live postings naming PayPal. It may lag the Eightfold site.
- Zoom 49 and Expedia 135 look low for their size, but they are what the boards list.
- Adobe's count is its experienced-hire site only (it includes 40 university roles); Adobe may run other sites.
- Global Payments' Workday tenant is `tsys` (its acquired TSYS business); 5 of 5 sampled postings name Global Payments.
- IBM's 4,985 comes from the public search API behind ibm.com/careers/search; round 2's attempt got HTTP 400 with another payload.

## Blocked or not reached

- Own site robots.txt bars us, so left out even with a working board: eBay, Hewlett Packard Enterprise, FIS, Netflix,
  Instacart, Pinterest, Reddit, Figma, Airbnb, SumUp, Vinted, ServiceNow, Amazon.
- No count found: Microsoft (round 2 dead end, not retried), Apple, Lenovo (Avature shows '999+'), Ericsson (403 and
  Eightfold denied), Huawei, ByteDance, Alibaba, Booking Holdings, Epic Systems (JS-rendered), Adyen, Wix, Grab, Nutanix,
  Tyler Technologies, Klarna, Toast (Jibe API denied by robots.txt), Take-Two, Worldline, Autodesk (Workday 'Ext' lists 3).
- Not reached: most of the 166 targets (Asian firms such as JD.com, Xiaomi, Naver, Kakao, Meituan; most mid-size firms).
  Workday tenant/site guesses that missed are listed in rejected.tsv so they need not be retried.
- Processes: probe.py (PID 40184), probe2.py (48568), probe3.py (first launch 48076 crashed on a NameError before any
  request; relaunched once as 50028), probe4.py (15016). Each ran once to completion ("DONE"); none needed stopping.
