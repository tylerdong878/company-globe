# ai_cov27, wave 30 (2026-12-20, 08:06-08:14 UTC)

Output: `raw.jsonl` (3 records: Chef Robotics, Osmo, Fiddler AI), `rejected.tsv` (30 lines plus header).
`python -I ../check_raw_ai.py raw.jsonl` -> 0 issues. Web searches: 4 of 4. No barred hosts used; no raw pages
kept (only robots files in dl/robots). Scripts in `work/`: a.py, d.py (copied from wave29, tools path changed, VC
hosts added to d.py's skip list), g.py (keyword snippets from pages), b.py (Greenhouse/Lever/Ashby location counts),
c.py (AI-mention count + title), s.py/s2.py (portfolio slug diff against ../known_*.tsv and prior rejects).
work/cands.txt holds the external-domain diffs for Khosla fintech/sustainability, Kleiner Perkins, Lux, BVP, Radical.

## Sources and reliability
- Portfolio pages: khoslaventures.com/category/{fintech,sustainability}, kleinerperkins.com/partnerships/ (242 new
  external domains), luxcapital.com/companies (27 slugs), radical.vc/portfolio/ (61 slugs), lsvp.com/companies.md
  (Lightspeed's markdown list, 686 entries, 578 not in our data). greylock.com and accel.com: robots.txt bars us.
  bvp.com/portfolio links no company pages or domains in its HTML (JS-built). lsvp.com/portfolio/ is 404.
- Chef Robotics: PR Newswire release by the firm (2025-03-31): SAN FRANCISCO dateline, "$43.1M" Series A led by
  Avataar Ventures, "total capital raised to $65.6M which consists of $38.8M in equity and $26.75M in equipment
  financing"; "Rajat Bhageria, Founder and CEO". chefrobotics.ai home: ChefOS, AI Food Assembly Robot, RaaS.
- Osmo: osmo.ai/about (2026-12-20): "spun out of Google Brain in 2022", "$60 million Series A", "2026 Osmo raised
  $70M in Series B funding, grew to more than 100 employees across New Jersey and Boston, and built a 58,000 sq ft
  ... facility in Elizabeth, New Jersey"; "Alex Wiltschko, Founder & CEO". Ashby board `osmo`: 42 postings, all
  Elizabeth, NJ. Elizabeth pin from en.wikipedia.org/wiki/Elizabeth,_New_Jersey (40.663, -74.214).
- Fiddler AI: fiddler.ai/press-releases/fiddler-raises-30m-series-c (2026-01-27): PALO ALTO dateline, "Founded in
  2018", "brings Fiddler's total funding to $100M"; fiddler.ai/about: Krishna Gade "Founder and CEO", Amit Paka
  "Founder and COO". No job board found (greenhouse/lever/ashby slugs fiddler, fiddlerlabs 404). apnews.com bars us.
- Viz.ai: viz.ai/our-story, viz.ai/news Series C release (2021-03-17), en.globes.co.il (2022-04-07). Reliable but
  dated (see Borderline).

## Borderline calls for a human
- Viz.ai (rejected): AI stroke/disease detection, founded 2016 by Chris Mansi and David Golan (viz.ai/our-story);
  total funding "over $150 million" after the 2021 Series C (viz.ai/news); $100M Series D at $1.2B valuation in
  April 2022 with offices in San Francisco, Tel Aviv, Portugal and Amsterdam (Globes). No solid-news round since 2023
  and no firm-stated headcount found (only aggregators, which we don't use), so the bar was not met as written. If
  the owner accepts a 2022 round, it is a ready record.
- Chef Robotics: the $65.6M total includes $26.75M equipment financing (equity $38.8M). Included under criterion 3
  as the firm states it as "total capital raised"; drop if debt should not count. Founded year not stated.
- Osmo: HQ set to Elizabeth, NJ because all 42 postings and the new facility are there; the site does not say
  "headquarters" (Boston kept as a second office, from the about page). employees = 100 from "more than 100
  employees" (2026). Category model_builder (olfaction models); funding_usd_bn null (no stated total).
- Upstart (rejected): home page never mentions AI; the firm is known for AI credit models. Human call.

## Not reached
- Radical Ventures new slugs not probed: artificial-agency, attuned-intelligence, centml (reportedly acquired),
  chemix, delphina, emerald-ai, generalist, intrepid-labs, mantic, nabla-bio, orbital-materials, p-1-ai,
  promise-robotics, signal-1, solver, spara, synex, unblocked, untether-ai (reportedly acquired), vizcom, yutori.
- Lightspeed list (lsvp.com/companies.md): only Eightfold, Aquant, Composio, Fiddler checked; AI-looking names left:
  Big Sur AI, doubleAI, Elementum AI, Dialogue AI, CommandK, and others in the 578-name diff (rerun s.py logic).
- Kleiner Perkins AI-looking domains not probed: litellm.ai, okayhq.com, summation.com, tracedata.io, withforge.com,
  terrafirma.inc, mai.co, superblocks.com. Lux: valthos, nominal, aera not probed.
- Index Ventures and General Catalyst portfolios (JS-built), Bessemer (JS-built), Greylock/Accel (robots-barred).
