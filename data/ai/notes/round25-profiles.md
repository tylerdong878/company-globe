# profiles_ai, wave 22 (founders / products for AI firms)

Deadline was moved to 11:35 UTC, so only the first ~56 of 448 targets (biggest first) were scanned.

## Method
- `tools/wikiscan.py`: en.wikipedia.org `/wiki/<name>` then `/wiki/<name> (company)`, robots-aware via t.py, >=1.25 s per request;
  parsed the infobox (Founders, Founded, Products) and checked the infobox website against our website. Raw HTML never saved.
- `tools/xscan.py`: same for zh/ja/ko Wikipedia using `native_name` (51 firms scanned). Gave only DeepSeek's founder (already from en) and Saltlux's products (already filled).
- `tools/sitescan.py`: JSON-LD `founder`/`foundingDate` and "founded by" snippets on firm homepage, /about, /company (13 firms). Nothing usable; low yield.
- All three scans were stopped by PID at 11:30 UTC when the deadline moved. Scan outputs: `dl/wiki.jsonl`, `dl/wiki_x.jsonl`, `dl/site.jsonl` (parsed extracts only).

## Records (review.jsonl, 4)
- Google DeepMind, Zoox, SpaceX Super Intelligence, DeepSeek: founders from en.wikipedia infoboxes (read 2026-12-19).

## For a human
- The checker flags all 4 as "founders on a division" because each has a `parent`. TASK says acquired firms keep their founders:
  DeepMind (bought by Google 2014), Zoox (bought by Amazon 2020), SpaceX Super Intelligence (formerly X.AI Corp., founded 2023 by Elon Musk,
  then merged into SpaceX), DeepSeek (own company founded by Liang Wenfeng and funded by High-Flyer, not a High-Flyer division). Accept or drop.
- Waymo's infobox lists Sebastian Thrun and Anthony Levandowski as founders, but Waymo grew out of a Google project, so I left founders out.
- Prometheus: "Prometheus (company)" on en.wikipedia (Nov 2025, Jeff Bezos and Vik Bajaj) is probably our firm, but it has no products row and no website to confirm the match.
- Inception Labs homepage shows "Max Brunsfeld, Co-founder": that's a customer quote (Zed), not an Inception founder. Same-name trap.

## Not reached
- Targets from about row 57 down in targets.tsv (~390 firms). Many top targets are big-company AI units with no Wikipedia page of their own
  (Amazon AGI, ByteDance Seed, LG AI Research, Huawei Noah's Ark Lab and others); those need the parent's own pages, and they get no founders anyway.
- Next round: run wikiscan.py again (it resumes from dl/wiki.jsonl), and try aliases from known_ai.tsv as more titles.
