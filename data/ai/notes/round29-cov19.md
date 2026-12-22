# ai_cov19, wave 26 (2026-12-20, 03:19-03:23 UTC)

Output: `raw.jsonl` 3 records (Prewave, SpotDraft, Domyn); `rejected.tsv` 8 rows. Checker
`python ../check_raw_ai.py raw.jsonl`: 0 issues. Web searches used: 2 (Prewave Series B; SpotDraft total funding).
Fetcher tools/t.py (robots-aware); scripts in work/ (f.py, txt.py, links.py, w*.py). All pins are city-level rows
from ../known_pins.tsv (region matched); street addresses kept in `address`. No geocoder used.

## Sources (read 2026-12-20)
- Prewave: ventechvc.com/stories/prewave-raises-67-5m-series-b (investor's copy of the release, "Vienna, Austria,
  25th June 2024", $67.5m Series B led by Hedosophia, "Founded in 2017"); tech.eu 2024-06-25 (EUR 63m, Harald
  Nitschinger "co-founder"); prewave.com/company/our-story (Lisa Smith "Chair of the Board & Co-founder", Harald
  Nitschinger "CEO & Co-founder"); prewave.com home (product names). Its own release page is script-rendered.
- SpotDraft: spotdraft.com blog release (12 Feb 2025: $54m Series B, "over 250 employees across its offices in
  Bengaluru and New York", co-founded 2017 by Shashank Bijapur and Madhav Bhagat, HQ Bengaluru, $26m Series A
  March 2023); spotdraft.com/about-us (office addresses New York, Cambridge UK, Bengaluru).
- Domyn: domyn.com/company ("2016 Founding year", "150+ Team members", Uljan Sharka "Founder and CEO", Milan HQ
  Piazza Gae Aulenti 8, North America HQ 115 Broadway New York; press quotes name it iGenius and its "Italia" LLM).

## Calls for a human
- Prewave: notability rests on one EUR 63m / USD 67.5m round (June 2024), no stated total; funding_usd_bn left
  null. Scope: AI supplier-risk platform (applied_ai) is a judgement. Vienna pinned at city level; street
  address not read (imprint is script-rendered). No headcount read.
- SpotDraft: scope borderline (contract lifecycle management SaaS marketed as "AI CLM"); notability by 250+
  employees (Feb 2025) and the $54m round. A Jan 2026 Series B extension appears only on an aggregator (not used).
- Domyn: category model_builder is a judgement (it builds LLMs, e.g. "Italia", for regulated industries; could be
  frontier_lab). employees 150 from "150+". No funding total read. Check iGenius is not already listed under
  another spelling (not in known_ai.tsv as of this wave).
- Netic: $20m (June 2025) plus a Nov 2025 Founders Fund item; a total near/over $50m may exist in news. Fortell:
  investors Thrive and Founders Fund; funding not on its pages.
- ko.wikipedia VUNO page returned only ~1 KB of text (no infobox facts).

## Dead ends (don't repeat)
- letta.com/about 404; enter.ai is a domain-for-sale page (Enter's real domain unknown); prewave.com/imprint and
  the prewave.com/news/... release render no body text; ko.wikipedia.org/wiki/뷰노 has no infobox facts.

## Not reached
- Ada Health (human call stands), Aqemia, VinAI (ownership), VUNO (headcount); wave 15 leftovers Ello,
  Undermind, Scite, Monaco, EloElo, Handshake AI, the a16z list after "Inductive Bio", and the Index, Khosla,
  General Catalyst and Air Street portfolio pages.
