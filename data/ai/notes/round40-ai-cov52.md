# ai_cov52, wave 38 (2026-12-22; 12:31-12:48 UTC)

## Outcome
- `raw.jsonl`: 3 records (Modular, Deploy [formerly Hive], Otter.ai). `python -I ../check_raw_ai.py raw.jsonl` -> 0 issues.
- `rejected.tsv`: 27 lines plus header.
- Web searches: 2 of 2 ("Hive AI rebrands as Deploy thehive.ai funding"; "Otter.ai company employees headcount 2026
  funding round"). Search summaries were used only to find pages; every fact in the records comes from pages fetched
  with t.py (robots checked). Tracker headcounts in the Otter search (Tracxn, Revelio, Crustdata) were not used.
- Background processes (each launched once from this folder, the first four exited on their own; fs.py was stopped by its PID at 12:47): probe.py PID 538, p2.py 1217,
  p3.py 1437, p4.py 2198, fs.py 2709. No raw downloads kept (`dl/` holds only robots files); `work/` holds scripts and
  short extracts.

## Sources and reliability
- Modular: own pages. /company/about (JSON-LD foundingDate 2022, founders Chris Lattner and Tim Davis; "headquartered in
  Silicon Valley"; "offices in San Francisco, Los Altos, Boston, and Edinburgh"; "Modular was acquired by Qualcomm in
  July 2026"); /company/careers ("onboarding ... onsite at our Los Altos, CA office"; footer "Modular Inc, A Qualcomm
  Company"); blog "Modular Raises $250M" (September 24, 2025: $250M third round, "total capital raised to $380M across
  three rounds", $1.6B valuation, "more than 130 people" - a floor, so employees null). Now a Qualcomm subsidiary that
  still runs its own brand and site, so parent "Qualcomm" and funding_usd_bn null (schema: null for subsidiaries'
  parents' units); the $380M is in funding_note. Los Altos pin from en.wikipedia.org/wiki/Los_Altos,_California.
- Deploy (formerly Hive): own post thehive.ai/blog/hive-is-now-deploy (October 26, 2026): renamed to Deploy, >20
  proprietary models, "raised more than $200M" (no exact total, so funding_usd_bn null), "more than 250 employees
  across offices in San Francisco, Seattle, New York, and Delhi" (meets the 50+ bar; floor, so employees null).
  deploy.com/careers lists the same four locations (New Delhi). Lever board `hive` (76 postings: SF 58, Seattle 17,
  New York 1) carries "About Deploy" in its postings. Founders and SF HQ from en.wikipedia.org/wiki/Hive_(artificial_
  intelligence_company) (also $85M in April 2021 at a $2B valuation). Founded year not stated anywhere fetched: null.
- Otter.ai: own careers page (offices Mountain View and San Francisco; 800 W. El Camino Real, Suite 170, Mountain View,
  CA 94040 - Census geocoded, street-and-number match), own press list and blog post (October 20, 2026: "$320 million in
  growth financing from General Catalyst's Customer Value Fund"; "headquartered in Mountain View, California"),
  press list (February 25, 2021: $50M Series B led by Spectrum Equity). Founded 2016 and founders Sam Liang and Yun Fu
  from en.wikipedia.org/wiki/Otter.ai. Greenhouse board `otter` (22 roles: Seattle 7, Los Angeles 6, SF 3, Austin 2,
  others 1 each) - not added as offices because the firm's careers page names only Mountain View and San Francisco.
- FinSMEs WordPress REST search (excerpts only; article pages not opened) used to screen the remaining GC candidates.

## Borderline calls for a human
- Otter.ai notability: rests on criterion 3 with the October 2026 $320M General Catalyst CVF "growth financing", which
  is customer-value (revenue-based) financing rather than equity; equity alone is about $73M with the last equity round
  in 2021. If CVF money should not count, Otter.ai drops out (no firm-stated headcount found).
- Modular: listed as its own record with parent Qualcomm (still a distinct brand, "SVP & GM of Modular, Qualcomm"). HQ
  set to Los Altos (onboarding office; about page says only "Silicon Valley"; the 2025 post says "San Francisco Bay
  Area").
- Deploy: category ai_infra (now pitched as an inference platform) though it also builds its own classification models
  (could be model_builder). Website set to deploy.com; old domain thehive.ai still serves.
- PathAI: rejected for now. Roche agreed to acquire it (May 7, 2026, to join Roche Diagnostics; closing expected 2H 2026)
  and pathai.com/about-us lists Roche titles, so it has probably closed. PathAI still runs its own brand (offices Boston
  HQ 1325 Boylston St, Memphis lab 3495 Hacks Cross Rd, New York); no firm-stated headcount or post-2023 round found.
- Langfuse: acquired by ClickHouse; rejected (no notability figure). Its JSON-LD gives Langfuse GmbH, Oranienburger
  Strasse 91, 10178 Berlin, if a human prefers to list it as a ClickHouse unit.
- FinSMEs REST same-name hits ignored: Nurix (Nurix Therapeutics, 2014), Spiral (Spiral Therapeutics), Soff (Soffi),
  Luel (Cluely), Highlight (unrelated press items), Ethos (Ethosphere), Melius (Melius Cyber).

## Not reached / not judged
- Of the 68 GC candidates, these were not judged (no FinSMEs hit or the scan was stopped at 12:47; own sites are mostly
  JS with no facts): Different, Dryft, Endo Health, Genios AI, Graylark, Highlight, Human Behavior, Hyde, Inner Logic,
  Lanesurf, Latent Space, Loci, Lume, Manas AI, Mandl, Mostik, NewDays, Nexus, Numos, Nurix (nurix.ai now redirects to
  nuplay.ai), Octane AI, Pallet, Paradigm, Pelico (FinSMEs: $18.5M 2022, strategic AE Ventures investment July 2026; no
  total), Please, RamAIn, Ranger, Rezonant, Safari AI, Spiral (spiraldb), Stilla, Story Health, Strawberry, The
  Interaction Company of California (Poke), Tiyaro, Transfyr, Tsuga, and any rows before "Different" in gc_cand.tsv.
  fs.py (PID 2709) was stopped by PID at 12:47 before reaching Stilla onward.
- GC A-C names from wave 35's list (Accordance, AgentMail, Arga Labs, Aries, Autoscience, Beacon, beautiful.ai,
  Bindwell, Bolna, Bridge Neurotech) still not re-checked.
- Rossum: coupa.com answered a 403 bot check (refusal; not retried).
