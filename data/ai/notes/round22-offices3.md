# Wave 19, ai_offices3: offices for AI firms held at their HQ only (round 3), 2026-12-19 UTC

## Method
- New angle versus waves 12/15 (job boards): read the firms' own homepages plus up to 3 linked about/contact/company
  pages (`work/site19.py`, robots.txt first via `tools/t.py`, 1.1 s per host) and pulled short text windows around
  office words (office, branch, 办公/分公司/研发中心, 本社/拠点, 지사/연구소) and JSON-LD addresses. Extracts in
  `work/site19*.jsonl`; no pages saved. Firms still at 1 office in `../known_ai.tsv`, biggest first, skipping
  wave 12/15 output and rejections and barred sites.
- Pins: city centres from `../known_pins.tsv`, else the city's English Wikipedia page (Ulsan, Zhongshan).
- Web searches: 0. Deadline was moved to 07:57 UTC; wrapped up then.

## Results
- review.jsonl: 3 records, 5 offices: Saltlux (Ulsan), Synyi (Beijing, Changchun, Zhongshan), DataCanvas (Shanghai).
  Checker: 0 issues.
- rejected.tsv: 26 firms checked with nothing added (reasons per line).

## Sources and reliability
- Synyi company page: states HQ Pudong plus Southern Center (Zhongshan) and Northern Center (Changchun); Beijing branch
  is from the same page's history (Nov 2017): good.
- Saltlux history page: Ulsan branch 'Saltlux Bio AI Center' founding entry (around 2020-21); a history entry, so a
  human may want to confirm it is still open.
- DataCanvas about page: office-city selector names Beijing, Shanghai, Shandong, Sichuan; addresses for the other
  tabs load by script, so Shandong/Sichuan cities (perhaps Jinan/Chengdu) are not stated: left out.

## Decisions for a human
- Saltlux also has a Vietnam subsidiary (Saltlux Technology JSC), US subsidiary Goover (ex DeepSignal LLC) and a
  Gwangju subsidiary (Gwangju AI Center) per its history page: no cities / separate companies, not added.
- Ubie: offices 'Japan and USA', US city not stated.

## Blocked / not reached
- Robots bars our agents: iMotion, CloudWalk, Joinsilicon. 403: Enflame, Inception (G42). No answer: Moore Threads.
  202 empty: Standard AI.
- A third batch (`work/firms3.tsv`, next 18 targets after row 70) was started at 07:51 (bounded by a 50 s timeout,
  background task b11wiokko); its results were not reviewed or used.
- Not reached: the China frontier-lab units (Qwen, Hunyuan, MiMo etc.), JS-rendered sites, Workday facets, and the
  remaining ~250 targets.
