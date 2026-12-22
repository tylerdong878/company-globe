# Wave 12, ai_offices: offices for AI firms held at their HQ only (2026-12-17)

## Method (new angle versus rounds 7, 10, 11, 13 and wave 9)

1. `tools/ats12.py`: for each of the 310 targets, read the firm's own homepage (robots.txt first, via t.py), follow up
   to two careers links on the firm's own host (or `/careers`), and pick out the job-board URL the site links to
   (Greenhouse, Lever, Ashby, Workable, Recruitee, Personio, SmartRecruiters, Rippling, BambooHR, Breezy, Pinpoint,
   Workday, Teamtailor, HRMOS, Moka, Feishu). Earlier rounds guessed board slugs from names; this reads the slug the
   firm itself links, then reads that board's public API and counts postings per location and workplace type.
   Extracts only, in `work/ats12.jsonl`; no pages saved. PID in `work/pids.txt`.
2. A city counts as an office with 2+ on-site or hybrid postings there (remote roles left out).
3. Pins: the pin already in our offices tables (`data/ai/ai_offices.csv` and the other datasets' office tables) for
   that city, else the city centre from the city's English Wikipedia page, `precision: "city"`.

## Results (wrapped up early at the coordinator's request, 11:16 UTC)

The scan finished for all 309 rows with a site: 90 linked job boards found, 50 rows skipped (no website, a barred
host, or the firm's own robots.txt bars ClaudeBot), 169 sites with no board link found in the homepage/careers HTML.
`review.jsonl`: 8 update records (offices from 2+ on-site/hybrid postings on the board each firm's own site links), city
pins from our office tables; see the checker output. `rejected.tsv`: 15 leads left out, with reasons. Web searches: 0.

## Sources and reliability

- Ashby/Greenhouse/Workable boards linked from the firms' own pages: high for the presence of postings; Ashby
  workplaceType (OnSite/Hybrid/Remote) separates remote roles. Greenhouse names give no workplace type (Kai New York).

## Decisions for a human

- Brain Co.: Abu Dhabi, Dubai, London, New York and Doha are hybrid postings; Brain Co. works with Gulf governments,
  so some may be client-site roles. Dyna Robotics Austin could also be a customer site (2 postings only).
- TensorWave, Gimlet Labs (possible data centres), Coco Robotics (field ops), Mind Robotics (Normal IL plant), AMP
  (Portsmouth VA facility), Scout AI (Paso Robles, possible test site): left out, see rejected.tsv.
- Robots.txt bars ClaudeBot on 21 targets' own sites (list in `work/ats12.jsonl`, "skip"), e.g. Flapping Airplanes,
  K Health, Laurel, Tabnine, Contextual AI, Boltz, Reactor, Wabi, depthfirst, Verge Genomics, LightOn, Lexroom.

## Not reached

- Posting titles were not read (Coco, TensorWave, Gimlet need titles to tell office from field/data-centre roles).
- Boards that gave no answer: Moka (Astribot), Feishu (01.AI, EngineAI, ShengShu), HRMOS (PKSHA, ABEJA; the
  script's API path is wrong for HRMOS), Ashby 'essentialai' and 'Gray' (a bad slug match for Gray Swan).
- The 169 firms with no board link in static HTML (JS-rendered careers pages), and any Chinese recruiting sites.
