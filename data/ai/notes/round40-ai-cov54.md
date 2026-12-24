# ai_cov54, wave 38 (2026-12-22; 12:31-12:46 UTC)

## Outcome
- `raw.jsonl`: 3 records (Iambic Therapeutics, Feedzai, Netomi). `python -I ../check_raw_ai.py raw.jsonl` -> 0 issues.
- `rejected.tsv`: 37 lines plus header (incl. 5 HELD for a human: Zilliz, Unstructured, Defined.ai unchanged; Torq, Terray Therapeutics new holds; Druid AI flagged).
- Palladyne AI: still held (not re-checked; its only headcount would come from a 10-K, which I did not use).
- Web searches used: 0 of 2. No barred host fetched; no archive or cache used. `dl/` holds only robots files (pages parsed in memory).
- Scripts in `work/`: scr.py (name screen of cand*.txt against ../known_*.tsv, all prior-rejected/prior-output files and sibling
  wave-38 raw/rejected files), rd.py (keyword windows from pages, `url@@regex@@width`), fs.py (FinSMEs WordPress REST, excerpts only),
  jb.py (Ashby/Greenhouse/Lever), wr1.py (record writer). Outputs `r*.txt`, `f*.txt`, `j1.txt`.

## Name screen
- ~620 names written from knowledge in three batches (work/cand1.txt = batch 1, 426 lines incl. repeats; batch 2 and 3 in the
  command history, last batch left in work/cand.txt). Most well-known AI firms are already in known_ai.tsv or prior rejected files.
- Unscreened-by-fetch NEW names from batch 1/2 were mostly acquired (MosaicML, OctoAI, Run:ai, Deci, Lepton AI, Tabular, Robust
  Intelligence, Protect AI, Prompt Security, Lakera, Aim Security, CalypsoAI, Rivos, Enfabrica, Celestial AI, Kakao Brain, Moveworks,
  Featurespace, Cylance, Tessian, Iguazio, Tecton, TruEra, Ultimate, Cognigy, Graphite, Jina AI, Gretel, Hazy, Paige, Rewind/Limitless,
  Humane, Builder.ai, Sana Labs, Peak AI, Uizard) or not AI-native (Pigment, Alan, Hex, Hightouch, Dialpad, Outreach, Clari, Seismic,
  LivePerson, Verint, Intercom, Gorgias, SingleStore, Neon, Supabase, Temporal, Fly.io, Render, Bright Data, Apify, Socket, Semgrep):
  these are prior knowledge, not re-checked this wave, so they are not in rejected.tsv.

## Sources and reliability
- Iambic Therapeutics: iambic.ai/about (co-founders Tom Miller and Fred Manby, co-founded October 2019); iambic.ai/news (NeuralPLexer3
  paper, Takeda milestone 2026-12-17); FinSMEs REST excerpts: San Diego-based, $100M Series B 2023-10-06 (formerly Entos), $50M Series B
  extension 2024-06-19, "over $100M" 2025-11-11. No job board found on Ashby/Greenhouse/Lever.
- Feedzai: en.wikipedia.org/wiki/Feedzai (founded 2011 by Nuno Sebastião, Pedro Bizarro and Paulo Marques; HQ Coimbra; US HQ San Mateo;
  infobox employees "500+", a floor, so null); FinSMEs REST: $75M 2025-10-02 ("Lisbon, Portugal-based ... AI-native RiskOps platform"),
  $200M Series D 2021-03-27. Greenhouse 'feedzai': 14 jobs, 6 'Portugal' without city, single postings in Lisbon, London, Berlin.
- Netomi: FinSMEs REST: $110M 2026-05-01 (San Francisco-based), $30M Series B 2021-11-19 (San Mateo, "AI-first customer service
  platform"); Lever 'netomi': 18 jobs, San Mateo 4, Gurugram 3, Toronto 3. Its site is JavaScript-only (476 chars): no founders/founding year.
- FinSMEs REST was reliable for round dates and HQ cities, as in wave 37.

## Borderline calls for a human
- Feedzai HQ: Wikipedia says Coimbra; FinSMEs (2025) calls it Lisbon-based. Coimbra used as HQ, Lisbon and San Mateo as offices.
- Netomi HQ: FinSMEs 2026 says San Francisco; its Lever board lists San Mateo (4), no San Francisco postings. SF used as HQ; San Mateo
  added as an office. Founders and founding year left empty (confidence low).
- Iambic: category model_builder (own NeuralPLexer models for drug discovery); funding total not stated, so funding_usd_bn null.
- Torq (agentic AI security operations, $140M Series D 2026-01): scope question, not written.
- Terray Therapeutics ($157M Series C 2026-12-16, Pasadena): terraytx.com -> terraytx.ai answered HTTP 202 with an empty body
  (treated as a bot check, not retried); founders/founding year and scope unconfirmed, not written.
- Druid AI: $30M (2023) + $31M (2025) rounds but no stated total; not written.
- Unbabel: now part of TransPerfect; EvolutionaryScale: now part of Biohub (rejected).

## Blocks this wave
- tempus.com 429, ada.cx 403 (refusals, not retried); syntiant.com and terraytx.ai answered 202 with empty bodies (not retried).

## Not reached
- Palladyne AI headcount (held; only source found so far is its 10-K).
- Site reads for the batch-3 names (HEROZ, Vuno, Liner, Scatter Lab, Wysa, CoRover, Niramai, Stravito, Mostly AI, Synthesis AI,
  Datagen, Absci, Valo Health, Cellarity) beyond FinSMEs excerpts.
- Founders/founding year for Netomi; Feedzai street address; Iambic street address.
