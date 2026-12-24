# ai_cov47, wave 37 (2026-12-22, 12:03-12:15 UTC; earlier session at 10:11 wrote nothing)

## Outcome
- `raw.jsonl`: 3 records (AMD Silo AI, Dreamfold, Prescient Design). `python -I ../check_raw_ai.py raw.jsonl` -> 0 issues.
- `rejected.tsv`: 35 rows (310.ai, Refact.ai, Earth Species Project and 32 out-of-scope or already-held Epoch orgs).
- Web searches: 1 of 3 (Prescient Design location). No barred hosts and no archives used. Pages were parsed in memory and
  only robots files were saved, in dl/robots.
- Scripts are in `work/`: ep4.py (Epoch orgs with 2023+ models not in known_*.tsv), ep5.py (orgs that the loose name match
  hid), gl.py (GLEIF fulltext search), prh.py (Finnish PRH/YTJ open-data register), wd.py (Workday), ph.py (Phenom search
  page), df.py (Dreamfold team JSON), w1-w3.py (record writers). It also holds copies of the wave-35 helpers.

## Sources and how reliable they were
- Epoch all_ai_models.csv (robots OK) has 3,746 rows. After 35 waves almost every 2023+ org not in our data has already
  been rejected somewhere. Grep the scratchpad's `*rejected*.tsv` files before probing an org.
- AMD Silo AI: silo.ai now redirects to amd.com/en/solutions/ai/silo-ai.html ("over 300 AI scientists and 125+ PhDs",
  read 2026-12-22). The Finnish PRH open-data API (avoindata.prh.fi/opendata-ytj-api/v3) lists Silo AI Oy, business ID
  2862495-8, registered 2017-10-19, at Lapinlahdenkatu 1, 00180 Helsinki. This is a good new register source for Finnish
  firms. The record uses a city pin, because Finland has no allowed geocoder. The AMD blog (2026) covers Poro 2.
- Dreamfold: the dreamfold.ai footer gives "Stanford Research Park, Palo Alto". The page's embedded team JSON names Maksym
  Korablyov as "CEO and Co-founder". Epoch has FoldFlow2 (2024-05). There are no figures for founding year, headcount or
  funding.
- Prescient Design: two gene.com stories (2021: "a company originating in New York City", "in August 2021, Genentech
  acquired Prescient Design"). A careers.gene.com search page (read 2026-12-22) shows a current posting: "Scientific
  Reasoning & Agents is a team within Prescient Design, Genentech's machine learning..." (South San Francisco). The Roche
  Workday search found only 2 Basel/Welwyn "AI for Drug Discovery" postings, which may not belong to Prescient.
- GLEIF: the "Small Magellanic Cloud AI Ltd" (Refact.ai) address, 1 Beauchamp Court, 10 Victors Way, Barnet, is shared by
  many unrelated LEIs, so it is a registered-office address.

## Borderline calls for a human
- Prescient Design (confidence low): the only office in the record is New York (HQ, city pin). The evidence is the 2021
  "originating in New York City" line plus a search-result title for a 2027 NYC intern posting whose page now returns 410.
  The one current Prescient posting read is in South San Francisco (Genentech HQ city), and the record leaves that city
  out. Parent is set to "Genentech" (Roche group). Both items need checking.
- AMD Silo AI: employees=300 comes from "over 300 AI scientists" on AMD's page. Category model_builder, parent "AMD" (AMD
  is held only in known_semi). It has no founders, because it is a division.
- Dreamfold (confidence low): one Epoch model; the record is thin.
- Samsung SAIT AI Lab (Montreal, TRM 2025-10) was rejected because Samsung Research is held. A separate division record
  is a human call.
- Zero Gravity Labs (0G): rejected as crypto-AI. Its site now also lists its own 0GM-1.0 models; a human may revisit.

## Not reached
- Epoch orgs whose names matched the institute/foundation filter (the ep6 run was stopped at wrap-up), for example
  corporate "Institute"/"International" names.
- BioMap (HQ still unresolved), BioGeometry, and TigerBot (its robots.txt gave no answer before) were not re-probed.
- Wave-35 not-reached leads that aren't in ai_cov48/49/50's slices: GC 1001 Ai, Afori, Aurelius Systems, Brainly,
  Cambridge Mobile Telematics; Air Street Hedera, Villa, Unit, Optimal, Clove; Index Alta, Worldover, Valdera; a16z
  General Translation, ConductorAI, Infinite Machine; Founders Fund Netic, Fortell, Monaco, Enter; Letta, Ello,
  Undermind, Scite, Handshake AI.
