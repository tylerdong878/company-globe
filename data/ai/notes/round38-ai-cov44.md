# ai_cov44, wave 35 (2026-12-21; 05:48-05:53 UTC, then 09:21-09:32 UTC after the deadline moved to 09:55)

Output: `raw.jsonl` (5 records: Axion, Neo, Stuut, Ellipsis Health, Edison Scientific), `rejected.tsv` (83 lines plus
header). `python -I ../check_raw_ai.py raw.jsonl` -> 0 issues.
Web searches: 2 of 3 (Bessemer-led AI Series B rounds, Dec 2026; Ellipsis Health $70M Series B). Search summaries
were used only to find pages; every figure in a record comes from a page fetched with t.py (robots checked).
Raw downloads: none kept (`dl/` holds only robots files); `work/` holds scripts and short keyword extracts
(p2.py site probe, kw.py, g.py, left.py, kn.py, lk*.py, pidx.py).

## Sources and reliability
- Bessemer company pages (bvp.com/companies/<slug>): server-rendered, give the site link (third link; the first two
  are bvpforge.com and an FIS login, which the probe now skips) and a Status/acquisition line. Reliable for
  acquisition status. bvpforge.com answered 429 after the first probe run hit it by mistake; not used again.
- Axion: own Series B release (axion.com/news/..., "NEW YORK, NY - December 15, 2025", $37M led by Salesforce
  Ventures; banner "Axion raises venture funding total to $64M"); JSON-LD: legalName "Axion Ray Inc.", alternateName
  "Axion Ray", founder Daniel First, foundingDate 2021, addresses New York and London (plus India with no city, left
  out).
- Neo (neo.ai): own press release "Boston - July 20, 2026 - Neo ... emerged from stealth with $100M in funding from
  Andreessen Horowitz and Bessemer"; /about names co-founders Nick Warner, Shlomi Salem, Eran Shirazi. Offices from
  /careers: Boston (3 on-site roles; also the dateline) and Tel Aviv - Jaffa (4 R&D roles). Single field-sales roles
  in other US cities not counted.
- Stuut: own blog post "Why we raised $52.5M" (Tarek Alaruri, October 7, 2026), Series B led by Insight Partners;
  "Based in NYC"; founders from /about JSON-LD (Tarek Alaruri, Ben Winter, Adam Chaarawi).
- Ellipsis Health: Medtech Insight (insights.citeline.com, Dec 18 2026): "announced Dec. 17 that it has raised $70m in
  a Series B round ... co-led by CVS Health Ventures and Salesforce"; own /about-us: "Founded in San Francisco",
  Mainul Mondal Founder & CEO, Michael Aratow Co-Founder & CMO. mobihealthnews.com robots-denies us.
  Wave 34 had rejected it for "bar not shown"; the December round now meets criterion 3.
- Edison Scientific: own post "We Raised $70M to Accelerate Science" (Sam Rodriques, Andrew White, December 18,
  2025, "$70M seed"); /team: both are co-founders; JSON-LD foundingDate 2025; "San Francisco-based" from
  en.wowtale.net (Dec 18 2026).
- Lead lists: savethislead.com Series B AI list (71 rounds, Oct 5 - Dec 20 2026) and en.wowtale.net AI category
  pages. Used only to find names; not cited for any figure.
- City pins from known_pins.tsv (New York NY, London England, Boston MA, Tel Aviv District, San Francisco CA).

## Borderline calls for a human
- Funding: Axion 0.064 (firm-stated total); Neo 0.1 ("emerged from stealth with $100M in funding"). Stuut, Ellipsis
  Health and Edison Scientific have no stated total, so funding_usd_bn is null; their single round (>= $50M, since
  2023) meets criterion 3, as with Aaru and New Lantern in wave 34.
- AI-native calls: Neo (security control layer for AI agents, filed ai_infra) and Axion (AI platform for
  manufacturing quality, applied_ai) are the least clear-cut.
- "Neo" is a short name; known_quant has "Neo Ivy Capital Management" (different name). Alias neo.ai added.
- Held in rejected.tsv, meeting a figure bar but needing a scope call: Halter (US$255M Series F, 800+ staff,
  Auckland; smart cattle collars with ML), Rundoo (90 staff in JSON-LD; POS/ERP that added AI), Polyphron ($82M
  Series A, total $101M, New York; engineered-tissue data for AI), Hyperagent ($60M seed; spun out of Airtable, HQ
  and separation unclear), Manifest ($60M seed, Harbor/Terminal-Bench evals; HQ and founders not found).
- Fin (Intercom) and Sweep: Bessemer pages say acquired by Salesforce (Sept 2026) and ServiceNow (Sept 2026).
- One slip: the Manifest probe passed a LinkedIn link from manifest.sh to t.get, which fetched linkedin.com's
  robots.txt and stopped (ROBOTS_DENY); no LinkedIn page was requested or used.

## Not reached
- Bessemer: the remaining AI-tagged names are mostly established software (Box, Zapier, PagerDuty, Gainsight,
  Yotpo, etc.) and were not probed. Seismic Therapeutic and House Rx have no site link on their Bessemer pages.
- Lead-list names not probed: Reach Security ($50M Series B, Oct 2026), Method Security, Daylight, Karta, Scarlet,
  Oolka ($45M; total not found). More names on savethislead.com's Series A / seed AI lists and wowtale pages.
- Manifest HQ/founders (try its careers board or a news article); Harmonic Security Series B amount (own timeline
  says October 2026, no amount on its pages).
- General Catalyst names after C; Khosla done except names already handled; Air Street: all unheld names probed or
  known.
- Behavox headcount (from wave 34) not attempted.
