# ai_cov42, wave 34 (2026-12-21; 05:14-05:30 UTC)

Output: `raw.jsonl` (6 records: Standard Intelligence, Trajectory, Ora AI, Rowspace, Onyx Security, Sunday Robotics),
`rejected.tsv` (38 lines plus header). `python -I ../check_raw_ai.py raw.jsonl` -> 0 issues.
Web searches: 3 of 3 (Rowspace round, Sable round, Magentic round). No barred hosts fetched. No raw downloads kept;
`dl/` holds only robots files. Scripts in `work/`: sm.py (robots + sitemaps of the five VC sites), scr.py (slug
screen against known_*.tsv names/aliases/website tokens and every prior output/reject file), sq.py (Sequoia company
pages: meta description, Founded/Partnered years), p.py (site pattern probe), jb.py / ab.py (Ashby/Greenhouse/Lever
boards with funding/location extracts), plus small one-off readers.

## Portfolio sources
- **Sequoia**: sequoiacap.com/sitemap.xml lists 441 `/companies/<slug>/` pages (server-rendered: meta description plus
  "Founded YYYY / Partnered YYYY"). 300 slugs were neither known nor in prior files; most are non-AI (fintech, security,
  consumer, older portfolio). About 50 AI-looking ones were read on Sequoia's pages; those with a website or job board
  were probed. Many company pages have only generic text ("X is a Sequoia-backed company since ..."); not all got
  rejected.tsv lines (only AI-looking ones).
- **Founders Fund**: foundersfund.com/company-sitemap.xml (64 slugs). Every AI-looking one was already known or handled
  (Netic, Fortell, Monaco, Enter in prior files); the rest are non-AI (Postmates, Credit Karma, Traba, Solugen, Impulse...).
- **Conviction**: conviction.com/portfolio is a 404 and there is no sitemap, but the home page links portfolio sites
  (baseten, cartesia, cognition, corridor, distributedspectrum, harvey, heygen, keenable, listenlabs, mistral, onyx.security,
  openevidence, quadrillion, runsybil, sierra, sola-solutions, sunday.ai, trajectory.ai, watneyrobotics...). Unknown ones were all probed.
- **Thrive Capital**: thrivecap.com is a Framer site; /companies is 404 and the sitemap holds 5 pages: no list (skipped as JS-only).
- **a16z**: the sitemap index has no portfolio sitemap; the wave-15 a16z list was already worked through in earlier waves (Larridin, Mirelo, Keycard, Oboe... in prior rejects).

## Sources and reliability
- Standard Intelligence: si.inc/posts/a/ (April 30, 2026): "We've raised $75M in new funding from Sequoia and Spark
  Capital"; "We're a team of 6 people in San Francisco". si.inc/posts/fdm1/ (Feb 23, 2026) on FDM-1; home page on
  hertz-dev. Founded 2024 from Sequoia's company page. Founders not named on any page read (left empty).
- Trajectory: trajectory.ai (JSON-LD name and alternate names; links its Ashby board); Ashby postings: "We've raised $60M
  in a Sequoia-led Series A, alongside Conviction, Bessemer, NVIDIA, Jeff Dean, and Fei-Fei Li"; all roles on-site in
  San Francisco. Founded 2025 from Sequoia's page. Founders not named.
- Ora AI: ora.ai/blog/we-raised-75m (Dec 2 2026, read in wave 33) for the $75M total; HQ from its Ashby board 'ora':
  all 8 roles (exactly the 8 role slugs on ora.ai/careers) are in Tel Aviv, one marked OnSite. Founded 2026 per Sequoia.
- Rowspace: fintech.global 2026-02-26: "$50m in funding across a seed round and Series A", "scale quickly across its San
  Francisco and New York offices"; Ashby board 'rowspace' (11 San Francisco, 8 New York City roles). Founded 2024 per Sequoia.
- Onyx Security: onyx.security blog (Jul 29, 2026): "Onyx has raised $113 million in Series B funding led by Bessemer";
  /about names Maxim Bar Kogan (CEO & Co-Founder) and Gil Elbaz (Chief AI Officer & Co-Founder); footer/JSON-LD give
  "TLV: HaArba'a St 28, Tel Aviv-Yafo" and "US: 1460 Broadway, New York, NY 10036" (US Census street match, Public_AR_Current).
- Sunday Robotics: sunday.ai/blog/series-b (dated March 12, 2026 on the blog index): "$165M Series B at a $1.15B
  valuation", led by Coatue; sunday.ai/company names Tony Zhao (CEO, Co-Founder) and Cheng Chi (CTO, Co-Founder);
  Ashby board 'sunday': 33 of 35 roles in Redwood City, CA.
- Pins: San Francisco, New York, Tel Aviv (Tel Aviv District) and Redwood City from ../known_pins.tsv.

## Borderline calls for a human
- **Ora AI name**: the firm calls itself "Ora", but known_quant.tsv's ORA Traders carries the alias "ORA", so the record is
  named "Ora AI" (alias "Ora"). HQ Tel Aviv rests on its job board only (no HQ statement anywhere).
- **Onyx Security HQ**: no page says "headquarters"; Tel Aviv is listed first in the footer and JSON-LD, New York second.
  HQ set to Tel Aviv; a human may prefer New York.
- **Onyx Security scope**: an AI-agent security/governance platform, filed ai_infra as tooling built for AI.
- **Trajectory funding**: postings say both "$60M in a Sequoia-led Series A" and "raised $60M from Sequoia, Conviction..."
  (an older posting mentions "$15M led by Conviction"); unclear whether $60M is the round or the total, so
  funding_usd_bn left null and the note gives the round.
- **Standard Intelligence**: meets criterion 3 on a single $75M round (firm's own post; no total stated, funding_usd_bn
  null). Filed model_builder (computer-use and speech models) although it describes its mission as aligned AGI.
- **Kumo**: kumo.ai pages are titled "NVIDIA Kumo" and its robots lookup redirected to docs.nvidia.com, which suggests
  NVIDIA acquired it; rejected, not verified.
- Process slip: my first site-probe run imported the fetcher from the wave-33 folder (copied path) and wrote 11 robots
  cache files into wv33/ai_cov38/dl/robots; I found and deleted exactly those 11 files (no other files were touched there).

## Not reached
- Sequoia slugs whose pages give only generic text (unreal-labs, telescope, meeno, blockit-ai's funding, querypal/CtrlStack,
  nxyz, wirescreen, studeo, twain, revmap, synativ, arcwise): websites not identified.
- Watney Robotics (24 SF roles) and Firetiger (site answers 402): funding not found; worth a news check.
- Founders for Standard Intelligence, Trajectory and Rowspace (news names Rowspace's CEO Michael Manapat but co-founder names disagree across outlets).
- Thrive Capital portfolio (no parseable list); General Catalyst, Khosla and Bessemer portfolios.
- Behavox headcount (scanned Companies House PDFs) carried over from wave 33.
