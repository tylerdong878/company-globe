# Wave 12: ai_profiles (products, founders, founded for AI targets)

Sources read 2026-12-17. Script `tools/p12.py` (python -I, UA company-globe-research/0.1, via `tools/t.py`, which
fetches and obeys robots.txt per host before any page). Pass 1 (one background run, PID recorded in the log below):
for the first 230 rows of `targets.tsv`, English Wikipedia `/wiki/<name>` then `/wiki/<name> (company)` (an infobox
counts only if it links our website's domain), and each firm's homepage plus one linked about/company/team page
(JSON-LD `founder`/`foundingDate`, product/platform menu links, "founded"/"co-founder" sentences). Only compact
extracts were saved (`work/x_wiki.jsonl`, `work/x_site.jsonl`); no raw HTML kept. Web searches used: 0.

Barred and robots-barred hosts in TASK.md were skipped in code (substring list in p12.py).

## Result (stopped early on the coordinator's wrap-up call, about 11:16 UTC)

- `review.jsonl`: 42 update records (41 `products`, 1 `founders`: XVERSE Technology, Forrest Yao from xverse.cn/en).
  `python ../check.py review.jsonl ai` result is at the end of this section's run (0 issues expected; see final reply).
- `rejected.tsv`: candidates checked and left out, with reasons.
- Products come from each firm's own homepage menus and headings (`tools/nav.py`, `work/x_nav.jsonl`: 160 homepages
  re-read for anchor texts and h1-h3), plus English Wikipedia infobox `Products` for Google DeepMind and Aleph Alpha.
  check.py caps `products` at 5 items, so longer lists were cut to their first 5 (emit.py does this).
- No `founded` values were set: the site and Wikipedia extracts gave no year for the firms missing one.

## Borderline calls for a human

- **Founders held back on records with a parent.** TASK.md says acquired firms keep their founders, but check.py flags
  `founders` on any record with a `parent`. Sourced lists I held back (all English Wikipedia infobox or lead, read
  2026-12-17; firm sites allow us): Google DeepMind (Demis Hassabis, Shane Legg, Mustafa Suleyman); Zoox (Tim
  Kentley-Klay, Jesse Levinson); SpaceX Super Intelligence (Elon Musk, Kyle Kosic, and others: "founded in March 2023
  as xAI by Musk and 11 researchers, including Kyle Kosic"); Graphcore (Nigel Toon, Simon Knowles); Mobileye (Amnon
  Shashua, Norio Ichihashi, Ziv Aviram); DeepSeek (Liang Wenfeng). Also in `work/held.jsonl`.
- **Product names that are module or tool names** (kept as written on the firm's menu): Photoroom (Background Remover,
  Virtual Try-On...), H Company (Agents API, Models API), Instabase (AI Hub, SuperApp), Conveo (StoryLines,
  Foundations), Mythic (M1, Starlight, Vanguard, Mead: menu items under "Products"), Aurora (FirstLight lidar is the
  Aurora Driver's lidar).
- **Translated or romanised names:** NAVER Cloud (NAVER WORKS for 네이버웍스, CLOVA for 클로바, NAVER Cloud Platform for
  네이버 클라우드 플랫폼); Kunlunxin, Cambricon, Denglin, UISEE use the Latin model codes printed in their Chinese menus.
- **Cambricon's** product menu looks dated (MLU370/270/220 era); newer chips may be missing.
- **Luma AI:** English Wikipedia's "Luma AI" page is about Dream Machine; I used the site's Ray3.2 and Uni-1 instead.

## Not reached

- The Wikipedia pass (`work/x_wiki.jsonl`) was stopped at about row 110 of 230 and only rows 0-107 were reviewed.
- The second site pass over targets rows 231-516 (`tools/p12b.py`, `work/x_site2.jsonl`) was stopped early and not
  reviewed; a founder-line peek (`tools/fpeek.py`, `work/x_fpeek.jsonl`) over firms missing founders was still
  finishing and was not reviewed. Both files hold compact extracts for the next round.
- Founders for most "False False" targets without a parent (team pages name people with titles on separate lines;
  fpeek.py captures the preceding line for that).
- Processes: p12.py (PID 1565) and p12b.py (PID 3014) were started once each and stopped by PID at wrap-up.
