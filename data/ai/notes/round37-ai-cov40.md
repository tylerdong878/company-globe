# ai_cov40, wave 34 (2026-12-21; 05:14-05:27 UTC)

Output: `raw.jsonl` (6 records: Ora AI, Optimal Dynamics, Recall.ai, Aaru, Subtle Medical, New Lantern),
`rejected.tsv` (31 lines plus header). `python -I ../check_raw_ai.py raw.jsonl` -> 0 issues.
Web searches: 2 of 3 (Ora HQ; Aaru Series A size). Search-result summaries were used only to find pages; every
figure in a record comes from a page fetched with t.py (robots checked). No barred hosts fetched.
Raw downloads deleted (portfolio HTML in dl/pf); `dl/` holds only robots files. Scripts in `work/`: p.py (site
probe, copied from wave 33), kw.py (keyword contexts plus JSON-LD), g.py, lk.py, pf.py (portfolio parser that flags
names against known_*.tsv, prior outputs/rejects and sibling ai_cov* outputs), gc.py.

## Sources and reliability
- Ora AI: techfundingnews.com (Dec 3 2026): "San Francisco-based Ora", "Founded in May 2026", "25 employees split
  between San Francisco and Tel Aviv" (employees left null: news, not the firm). $75M total and founders from
  ora.ai/blog/we-raised-75m and /about (wave 33 reading). Pins from known_pins.tsv.
- Optimal Dynamics: own site. /about "Headquartered in New York City ... we've raised $95M to date"; Series C
  release "[New York, May 12, 2025] ... $40 million Series C financing round led by Koch Disruptive Technologies";
  /our-team names co-founders Daniel Powell and Warren Powell. 12 W 27th St, New York, NY 10001 matched by the US
  Census geocoder (Public_AR_Current). Founded year not stated (left null).
- Recall.ai: recall.ai/about "+$50M total raised, Series B led by Bessemer"; blog post "Recall.ai Series B"
  published September 1, 2025; YC profile: Team Size 30, Location San Francisco, founders David Gu and Amanda Zhu.
  YC shows "Founded: 2022" next to "Batch: Winter 2020", which conflict, so founded is null.
- Aaru: aaru.com/about "Our offices New York Headquarters San Francisco London Singapore"; redpoint.com post dated
  April 22, 2026: "Redpoint is leading Aaru's $80M Series A". Founders are not named on the pages read (founders []).
- Subtle Medical: subtlemedical.com/about-us "has raised more than $85 million, and employs more than 75 people";
  founders Greg Zaharchuk and Enhao Gong; HQ from its Dec 17 2026 release dateline "Menlo Park, CA".
- New Lantern: newlantern.ai blog "SAN FRANCISCO (November 30, 2026) ... raised $55 million in Series B funding led
  by Bessemer Venture Partners"; "Founded in 2021 and headquartered in San Francisco"; founder and CEO Shiva Suri.

## Borderline calls for a human
- Name "Ora AI": the plain name "Ora" repeats the alias "ORA" of ORA Traders in known_quant.tsv, so the record uses
  "Ora AI" (alias ora.ai). Rename if the merge allows a same-name firm in another vertical.
- Employees: Subtle Medical 75 is the firm's lower bound ("more than 75 people"); Recall.ai 30 is YC's Team Size.
- Funding lower bounds: Recall.ai 0.05 ("+$50M"), Subtle Medical 0.085 ("more than $85 million"). Aaru and New
  Lantern have no stated total; the single round (>= $50M, since 2023) meets criterion 3, as with Albert Invent.
- AI-native calls: New Lantern (AI-powered radiology reading platform that replaces the PACS/reporting stack),
  Recall.ai (meeting-recording API sold as infrastructure for AI products and agents; filed ai_infra) and Optimal
  Dynamics (its own "Artificial Decision Intelligence" engine, stochastic optimisation from Princeton research) are
  the least clear-cut.
- Held in rejected.tsv as leads that meet a figure bar but need an AI-native call: Excelsior Sciences ($95M, NYC,
  automated chemistry for AI-driven drug discovery), Flagler Health ($50M Series B, New York, "AI operating system
  for MSK care"), Fieldguide ($125M total, SF, audit platform now selling AI agents; round date not read), Valence
  ($50M Series B Sept 2025, AI coach Nadia; offices New York, London, Toronto).
- Ada (ada.cx): "raised more than $200M" but no round since 2023 and no stated headcount; /careers, /press and
  /newsroom answer 403.

## Portfolio pages
- Khosla (khoslaventures.com/portfolio): server-rendered cards (name, site, tagline); 115 cards, 51 not known.
  Most new ones are health, biotech, energy or consumer; AI-looking ones probed (see rejected.tsv).
- Bessemer (bvp.com/portfolio): Sanity JSON in the page with sector tags; 541 names, 474 not known, about 190 tagged
  AI. Probed about 25 of the likeliest.
- General Catalyst (generalcatalyst.com/portfolio): Webflow list; only the first 125 items (A to C) are in the
  served HTML, and the `?..._page=N` links return the same items (client-side paging), so D to Z is not reachable
  this way. A to C AI-sector names not known: 1001 AI, Aaru (written), Accordance, AgentMail, Arga Labs, Aries,
  Autoscience, Beacon, beautiful.ai, Bindwell, Bolna, Bridge Neurotech.

## Not reached
- Behavox headcount (scanned Companies House PDFs; needs a human).
- Bessemer AI-tagged names not probed: Anything (createanything.com answered 429; not retried), Twin1, Seam AI,
  Sett AI, Trajectory, Paraglide, Statespace, Sweep, Graph AI, Noded AI, AIMon, Aivar, Modelcode, TensorZero,
  Hunters, Halter, plus acquired names (Supermaven, Qwak,
  SmarterDx, CopilotIQ) that need an acquisition check before any line is written.
- General Catalyst names after C; the GC company pages carry no external links in plain HTML.
- Khosla: Tolan, Limbic (already handled earlier), Bold, Sabi; Air Street portfolio not opened.
