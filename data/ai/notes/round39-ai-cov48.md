# ai_cov48, wave 37 (2026-12-22; 12:03-12:15 UTC, stopped on the coordinator's wrap-up call)

## Outcome
- `raw.jsonl`: 3 records (Veritone, SuperAnnotate, Miso Robotics). `python -I ../check_raw_ai.py raw.jsonl` -> 0 issues.
- `rejected.tsv`: 57 lines plus header (52 rejected, 5 held for a human: Zilliz, Unstructured, Defined.ai, Palladyne AI, BigBear.ai).
- Web searches used: 0 of 3. No barred host fetched; no archive used. `dl/` holds only robots files (pages parsed in memory).
- Scripts in `work/`: pr.py (site probe), jb.py (Ashby/Greenhouse/Lever), rd.py (keyword windows from pages, args `url@@regex`),
  fs.py (FinSMEs WordPress REST search, excerpts only), scr.py + cand.txt (name screen against known_*.tsv and all
  prior/sibling outputs; written but not run), wr1.py/wr2.py (record writers). Outputs `*_out.txt`.

## Sources and reliability
- Veritone: veritone.com/about-us ("Veritone has over 400 employees"; same page also says "over five hundred employees";
  founded 2014 by Chad and Ryan Steelberg; HQ Irvine, offices London, Israel, Australia); investors.veritone.com
  (NASDAQ: VERI; HQ 5291 California Ave. Suite 350, Irvine, CA 92617, US Census match). Workday board has 3 jobs, no cities.
- SuperAnnotate: superannotate.com/company (Aug 2018, brothers Tigran and Vahan; Series B "now stands at $50M" with $13.5M from
  Dell Technologies Capital after a $36M round in Nov 2024; co-founders Vahan Petrosyan, Davit Badalyan, Jason Liang);
  FinSMEs REST excerpt 2024-11-18: "a San Francisco, CA-based"; careers page: three featured roles in San Francisco.
- Miso Robotics: misorobotics.com/about-miso (founded 2016 by Caltech engineers; "crowdsourcing over $130M"; Innovation Lab in
  Los Angeles; 650 E Green Street, Pasadena, US Census match); FinSMEs REST 2023-05-19: Ecolab multi-million-dollar investment.
- FinSMEs REST (www.finsmes.com/wp-json) was reliable for round dates and HQ cities; GLEIF records for Veritone and
  DefinedCrowd are LAPSED (Veritone's gives Denver; the firm's own pages say Irvine, used).

## Borderline calls for a human
- Veritone employees: the firm gives both 400+ and 500+ on one page; 400 used. Israel and Australia offices have no city: left out.
  GLEIF (lapsed) puts HQ in Denver.
- SuperAnnotate HQ: the firm says only "Silicon Valley"; San Francisco comes from FinSMEs plus its SF roles. Tigran's surname
  (Petrosyan) is from "brothers Tigran and Vahan" with Vahan Petrosyan; Jason Liang and Davit Badalyan are called co-founders.
- Miso Robotics: scope (AI-controlled fry robot plus workforce software; the project decision puts robotics businesses that add
  AI as a layer out, e.g. Gecko). Its page says founded 2016 in prose but 2017 in its timeline; 2016 used. Founders not named.
  Notability rests on the firm's "over $130M" crowdfunding total plus the May 2023 Ecolab investment.
- Held: Zilliz (no round since 2022, no headcount), Unstructured (Sacramento contact address may be a mail address; remote team),
  Defined.ai ($85M+ but no round since 2023 read), Palladyne AI (listed, no headcount read), BigBear.ai (scope).
- Blocks this wave: robots no answer: monarchtractor.com, lamini.ai, predibase.com, hourone.ai, play.ht; robots deny:
  bardeen.ai/about; bot check: burro.ai; lovo.ai 402 (deployment disabled).
- Rejections for E2B, HoneyHive, ClearML, Valohai, Deepdub, DeepBrain, WellSaid, Picovoice, Pixelcut, Supernormal, Avoma,
  Copy.ai, Anyword, Colossyan, Rask, Hyperbolic, Lindy rest on site reads; the FinSMEs REST batch for them was still running
  when stopped (results partly in work/fs_out.txt, not reviewed).

## Not reached
- FinSMEs results for the AI-software names after Lindy (stopped mid-run).
- A second FinSMEs query for Unstructured's Series B date and HQ city; Zilliz headcount; Palladyne AI investor pages.
- The broad name screen (work/cand.txt, ~300 well-known AI firms) against known_*.tsv: written, not run.
- Bessemer, Index and Lightspeed unknown portfolio slugs; ~177 non-AI-looking Sequoia slugs (from wave 35).
