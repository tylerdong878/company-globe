# ai_cov29, wave 30 (2026-12-20, 08:06-08:12 UTC)

Output: `raw.jsonl` 0 records; `rejected.tsv` 11 rows. Checker `python ../check_raw_ai.py raw.jsonl` run on the
empty file. Web searches used: 4 (Netic funding, Ello funding, V7 funding, Basis funding). Fetcher tools/t.py
(robots-aware); scripts in work/ (f.py, ld.py keyword/JSON-LD extractor, pf.py portfolio-vs-known diff, ch.py and
ch2.py Companies House filing reader). No geocoder used. Raw downloads deleted (dl/ch is empty).

## Sources (read 2026-12-20)
- YC profiles (reliable for team size): ycombinator.com/companies/ello (Team Size 45, founded 2020, SF),
  ycombinator.com/companies/undermind (founded 2023, S24, SF, no team size).
- v7labs.com/news/v7-raises-33m-series-a (firm's release, 28 Nov 2022). Companies House: V7 LTD 11499928
  (inc. 3 Aug 2018, 60 Margaret Street, London W1W 8TF); its accounts to 31 Dec 2024 (filed 3 Oct 2025) are an
  image-only PDF (as are the 2022 and 2023 accounts), so no headcount could be read without OCR.
- joinhandshake.com/about and /ai (Handshake's own pages). automata.tech/about-us. windbornesystems.com.
- Portfolio pages: airstreet.com/portfolio (parsed; 60+ names not in our lists), khoslaventures.com/portfolio
  (parsed), indexventures.com/companies (script-rendered: no names in the HTML).
- News via search only for leads: techfundingnews.com and tbpndigest.com (Netic $23M Series B, Nov 2025);
  voicebot.ai / maginative (Ello $15M Series A, 2023); fintech.global 2026-02-25 (Basis $100M Series B).

## Blocked / dead ends (don't repeat)
- scite.ai, fintechfutures.com and www.getbasis.ai bar our crawler in robots.txt; labgenius.com and
  excelsiorsciences.com gave no robots answer (stay away).
- ello.com/press 404; undermind.ai/about serves the home page; v7labs.com/about and /company 404;
  joinhandshake.com/ai-research 404; windbornesystems.com/about 404; jackandjill.ai/about 404;
  intelligence360.news Basis release 404.
- The a16z list "after Inductive Bio" (prior-tools/w1.json in wave 15 notes) is not in prior-tools/ any more.

## Calls for a human
- V7 (London, AI document-work platform V7 Go, formerly V7 Darwin labelling): may pass criterion 2 if its
  Companies House accounts (11499928, year to 31 Dec 2024) state 50+ average employees; news says about 80 people.
  Funding about $36M (Series A 2022), so criterion 3 fails.
- Basis (New York, AI accounting agents): clearly notable ($100M Series B Feb 2026, about $138M total) but its own
  site's robots.txt bars ClaudeBot, so left out per the task rule.
- Handshake AI: a business line of Handshake (careers marketplace), not a distinct AI lab of a big diversified
  company; left out on scope.
- Netic stays out: about $43M total (two rounds 2025), under USD 50m.

## Not reached
- Ada Health, Aqemia, VinAI, VUNO (carried from wave 26); Enter (domain unknown); Letta; EloElo; Monaco is
  already listed as Monaco GTM.
- Air Street names not checked: CellVoyant, Chroma, Delian AI, Embo Robotics, Flow Engineering, Gandeeva,
  General Reasoning, Interloom, Jack & Jill, Kradle, Macrodata, Modern Intelligence, Ndea, Onodrim, Patina Systems,
  Perceptic, Polar Mist, Quest, Samaya AI, Studio Atelico, Tachyon.
- Khosla names not checked: Sagence AI, Tolan (Portola), Vayu Robotics, Reflex Robotics, Terra AI, Curai, Limbic,
  Cellino, Inkitt, Ellipsis.
- General Catalyst portfolio page; Index portfolio needs a script-free source.
