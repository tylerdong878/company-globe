# ai_cov3, wave 13 (2026-12-17, stopped at about 14:12 UTC on the coordinator's wrap-up call)

Output: `raw.jsonl` (see final reply for count), `rejected.tsv` (17 lines, 7 HOLDs). Scripts in `work/`: `w1.py` (held/rejected
check of leads + Wikipedia unicorn list), `f2.py` (FinSMEs REST excerpts, crawl-delay 10 s; results in `work/f2_0.txt`),
`s3.py` (firm pages), `c1.py` (Wikipedia AI/robotics categories, new names in `work/c1_*.json`), `w2.py` (infoboxes),
`build.py`. No web searches, no barred hosts, no raw pages kept. Background f2 (PID 1846) stopped by PID at wrap-up.

## Sources and reliability
- Wikipedia List_of_unicorn_startup_companies: 0 AI rows not already held or rejected (earlier rounds covered it).
- Wikipedia Category:Artificial_intelligence_companies, Generative_AI_companies, Neoclouds, Robotics_companies_of_the_US,
  Self-driving_car_companies: about 140 unheld names, mostly small/defunct/out of scope. NB my name matcher misses
  "X Group"/"X Intelligence" variants (MiniMax, Nebius, Ricursive are held): grep before using `c1_*.json`.
- FinSMEs REST: reliable for rounds; most a16z/KP/Index/Khosla leads are under the $50M bar.
- Firm sites: neurotechnology.com/about.html ("more than 100 employees"), vectra.ai JSON-LD, ycombinator.com profile.

## Calls for a human
- Neurotechnology (if written): founded 1990 is from the Wikipedia infobox (the site's history text was cut off in my
  read); scope as `applied_ai` (biometrics/AI software since 1990) is a judgment call; Vilnius pin is the English-Wikipedia
  city centre read this round; address not added.
- HOLDs in rejected.tsv (Vectra AI, Symbotic, Berkshire Grey, Palladyne AI, aiMotive, Copyleaks, Dyno) each need a
  firm-stated headcount or an IR-site annual report figure.

## Not reached
- FinSMEs checks still pending for: /dev/agents (search returned no match; known $56M seed, worth a direct check),
  Resistant AI, ArthurAI, nexos.ai, DeepScribe, EthonAI, Bunkerhill Health, Sagence AI, Curai, Reflex Robotics,
  Vayu Robotics, Nexusflow, Brightwave, Distributional, ValidMind, Percepta, Autoscience, Arphie, 1001 AI, V7,
  General Reasoning, Samaya AI (check `work/f2_0.txt` for any lines written before the stop), plus the ~86 remaining
  a16z names in `work/w1.json` (Comma.ai, DoNotPay, Freenome, KoBold Metals, Series Entertainment, Salt AI, Vals AI ...).
  Relace, Conway, Toma, Lotus Health AI, Summation: FinSMEs gave no match.
- Portfolio pages of Sequoia, Lightspeed, Accel, Thrive, Founders Fund, Greylock, Conviction, Radical, Balderton,
  Atomico, Northzone: not reached (prior notes: accel/greylock robots-disallowed; several URLs 404).
- Wikipedia category candidates not checked: Replika, Knightscope, CreateAI, Neurotechnology's offices, IREN (scope).
