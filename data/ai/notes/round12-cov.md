# ai_cov, wave 9: new AI companies from 2026 funding news (2026-12-15)

Output: `raw.jsonl` (4 records, 9 offices; `python ../check_raw_ai.py raw.jsonl` reports 0 issues), `rejected.tsv`
(56 candidates checked and left out, with reasons; HOLD marks ones that likely qualify but lack an HQ or a notability
figure). Scripts and short extracts are in `work/` (`u1.py` unicorn list, `n1.py`/`n2.py`/`n5.py` WP REST news pulls,
`n3.py`/`n4.py` article reads, `w1.py`/`w2.py` Wikipedia pages, `build.py`/`build2.py` write the outputs). No raw
pages kept. City pins are English-Wikipedia city centres (`prior-tools/dl/cities.json`, plus Beijing read this round);
no geocoder used.

## Sources and reliability

- **Wikipedia, List of unicorn startup companies** (942 rows parsed): 73 AI rows; 51 already held, 19 in
  rejected_before, 3 new. Only Prometheus qualified (its own Wikipedia page cites NYT, FT, Fortune and a Semafor
  interview). Gong (software with AI features; row cites only barred Calcalist/TechCrunch) and Argo AI (defunct) out.
- **TechNode WP REST** (2026 posts, about 2,000 titles across 15 queries): good, dated, but most 2026 AI funding names
  are already held or were rejected in earlier rounds. Chinese rounds are often "hundreds of millions of yuan", which
  does not show the USD 50m threshold.
- **BetaKit WP REST**: reliable for Canada; nearly all 2026 AI rounds are below USD 50m.
- **Wikipedia categories** (AI companies, AI laboratories, Robotics companies of China, Self-driving car companies):
  161 unheld members, mostly institutes, small firms or acquired brands. Xiao-i came from here.
- Firm sites: gumloop.com JSON-LD gives legal name AgentHub Inc.; synsense.ai footer lists Zurich, Ningbo, Shanghai,
  Chengdu; sunmmio.com, lejurobot.com and plus.ai pages are JS shells with no figures.

## Blocked or skipped

- tech.eu and pandaily.com have no WP REST (404); eu-startups.com and techfundingnews.com answer 403 (Cloudflare
  challenge): stopped after the first tries. kr-asia.com robots.txt disallows us. sand.ai and huixi-tech.com robots.txt
  gave no answer: stayed away.
- Wikipedia answered 429 to about 18 page requests in my first category pass (`w1.py` waited about 1.25 s between
  requests and did not back off on 429; those pages were skipped, not retried). Later passes waited 2 s and backed off.
- No web searches, nothing sent to sec.gov or any barred host, no background processes.

## Borderline calls for a human

- **Prometheus**: `funding_usd_bn` 14.0 is Jeff Bezos's statement in a November 2026 Semafor interview (YouTube,
  cited by Wikipedia; not watched); launch funding $6.2bn (Nov 2025, NYT/Fortune). Employees left null: the infobox
  says 250 with no citation; the text says "over 120" as of December 2025 (FT/NYT/Bloomberg, paywalled, unread). The
  $41bn valuation (June 2026) is sourced only to TechCrunch/GeekWire (barred) and not used. Website unknown (null).
  Category `model_builder`. The West Oakland lease (bizjournals, robots-barred) was not added as an office.
- **Gumloop**: 24 employees as the CEO told BetaKit (2026-03-12). Notability rests on the $50m Series B alone.
  Category `ai_infra` (agent-building platform); `applied_ai` is also arguable.
- **SUNMMIO**: TechNode's "nearly RMB 2 billion in total over the past year" is a one-year total, so `funding_usd_bn`
  is null and the figure is in `funding_note`. Founded year and founders not found.
- **Xiao-i**: employees 600 from the infobox's "600+", cited to Xiao-i's own IR press release (archived 2024-05-24),
  so the figure dates from 2024. Founders not named in the sources read. Its US branch is given only as "Delaware"
  (not pinned).
- **Sand.ai (rejected before, w3, on notability)**: TechNode 2026-11-06 says a $200m Series A+ brought its 2026
  fundraising to $300m across three rounds, which meets criterion 3 now. Not re-checked or recorded, per the task
  rule; worth reopening (HQ still needs a source).
- **HOLD lines in rejected.tsv** likely qualify with one more fact: Kairos Materials (HQ), Huixi Technology (HQ),
  Fangqing Technology (amount raised), Youibot (HKEX prospectus headcount), Cerence (headcount outside SEC),
  Ricursive Intelligence (Series A amount), Niantic Spatial (funding), Plus (post-2023 funding; plus.ai says it is
  becoming listed via a business combination with Texas Ventures Acquisition III Corp), Leju Robot.
- XPeng robotics unit and Xilect stay HOLD as in rejected_before (nothing new found).

## Not reached

Wikipedia pages that answered 429 (CloudMinds, Berkshire Grey, Furhat Robotics, IREN, Northern Data, Magnific,
ICarbonX, Core Scientific and others); the remaining unheld category members after the first 45; HKEXnews filings;
US 2026 funding news beyond BetaKit (SiliconANGLE, Fortune and VentureBeat were closed to earlier rounds).
