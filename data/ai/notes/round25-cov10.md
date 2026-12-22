# ai_cov10, wave 22 (2026-12-19, 11:26-11:35 UTC; deadline moved from 12:05 to 11:35)

Output: `raw.jsonl` (0 records), `rejected.tsv` (duplicates only: candidates already held under our exact name or an
alias). No web searches, no web fetches at all: the time went on reading the brief/task and a held-name check
(`work/held.py`, candidate lists `work/cands.txt` and `work/cands2.txt`; cands2 was not run).

## Calls for a human
- `held.py` strips words like "Labs"/"AI", so "Latent Labs" matched "Latent Health" falsely: Latent Labs (London,
  protein design) is probably NOT held; it is left out of rejected.tsv and should be checked next.
- "CloudWalk" matched CloudWalk Technology (the Chinese firm); Brazil's CloudWalk is a payments firm (out of scope anyway).
- "Dream Security" partly matches held "Dream": likely the same Israeli firm, confirm.

## Not reached (start here next time): unheld non-US leads from the check, none researched
- Likely to clear the bar: Tractable (London), Shift Technology (Paris), Flexion Robotics (Zurich), Prewave (Vienna),
  Latent Labs (London), Aqemia (Paris), Tractian (Sao Paulo/Atlanta: HQ check), ExaWizards (Tokyo, listed),
  Trax (Singapore), VUNO (Seoul, listed), Domyn (formerly iGenius, Milan), Rossum (Prague), SpotDraft (Bengaluru/NY:
  HQ check), Yellow.ai (HQ check), Nota AI, Makinarocks, Liner (Korea).
- Scope calls: n8n (workflow automation repositioned as AI agents), Cognigy (now owned by NICE), Fractal Analytics
  (largely analytics services), LayerX (back-office SaaS), Glance (InMobi), Wandercraft, Exotec, Cleo, Sword Health,
  Translated, NotCo, Unico, Patsnap, Rainbow Robotics (Samsung).
- Not yet checked against known_*.tsv (cands2.txt): Harmattan AI, Torq, Navina, HyperVerge, Northern Data,
  DataCrunch/Verda, NC AI, Manus, Mentee Robotics, Pixis, Kognic, Highreso, SB Intuitions, Ada Health, Tessl, Huma,
  LegalOn Technologies, StradVision, VinAI, Yalo and others in that file.
- Likely under the bar (small rounds): Giskard, D-ID, Pillar Security, Imagry, Composio, Gnani.ai, Kotoba, Synthflow,
  Juna.ai, Mimic, Treefera, Genie AI, Definely, Unique AI, DeepJudge, Nexos.ai, Zapia, Darwin AI.
