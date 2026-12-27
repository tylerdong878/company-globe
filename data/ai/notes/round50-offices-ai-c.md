# offices_ai_c (wave 48) notes

Method: reviewed wave 47's unreviewed scan extracts (prior-data/scan_0..5.jsonl: the firms' own pages and the
Greenhouse/Lever/Ashby/Workday boards linked from them, read 2026-12-26) offline, better-known firms first. Office rule:
a city the firm's own page lists as an office, or 2+ non-remote postings in one city on a firm-linked board. City pins
from ../known_pins.tsv (precision "city"; Washington pinned at the District of Columbia row). No street geocoding.
Reused wave 47's tools (tools/s.py: no automatic redirects, robots per hop, BRIEF barred list incl. wave 48 additions,
whole-domain refusal memory in refused.txt; tools/scan.py; tools/mk.py).

## Results (wrapped up on coordinator's order)
- review.jsonl: 7 records, 12 added offices (checker: 0 issues).
  - Centific: Singapore, Taipei, Suzhou, Shenzhen, Beijing (addresses on centific.com/company/locations).
  - Darrow: Tel Aviv (contact page: "Two offices ... New York and Tel Aviv").
  - Code Metal: San Francisco, Washington (company page: "Our offices are in Boston, San Francisco, and Washington, D.C.").
  - Ellipsis Health: New York (4 hybrid postings). Gimlet Labs: Santa Clara (2 on-site, the minimum).
  - Armadin: Washington (2 "District of Columbia" + 1 on-site "Washington, DC"). ai&: Tokyo (20 "Yokohama; Tokyo" postings).
- rejected.tsv: 42 rows.
- The wave-48 scan of not_reached.txt ran briefly in the background (one process, task b30j2zc8z, stopped by ID at
  wrap-up): scan_0.jsonl holds extracts for Mind Robotics, Nixtla, Nuance Labs, Playground, Radical AI, Reach
  Security, not reviewed.

## For a human to check
- Centific: its locations page names the headquarters as 14980 NE 31st Way, Redmond, WA 98052; we hold Seattle as HQ.
  I did not change the HQ (no geocode sent before wrap-up). The page may list more offices than the scan captured (it
  kept 6 address lines); a confirmation fetch was cancelled by the wrap-up.
- ai& Tokyo: postings give "Yokohama; Tokyo" as one location string; the site's about page names only the Yokohama HQ.
- Gimlet Labs Santa Clara rests on exactly 2 postings.
- AMP: Portsmouth, Virginia (3+1 postings) looks like an operated sortation facility; held.
- Coco Robotics: still on hold (TASK).

## Refusals met
- None this wave. Nixtla's Workable board was skipped (apply.workable.com barred). pangram.com (wave 47 no answer) not
  contacted; Town and Unconventional AI added to skipnames.

## Not reached
- Scanned but not reviewed this wave: Mind Robotics, Nixtla, Nuance Labs, Playground, Radical AI, Reach Security (scan_0.jsonl).
- Not scanned: Remedy Robotics, Reve, RoboForce, Sail Research, Scout AI, Siro, Straiker, Sunday Robotics, Tala Health,
  Tenzai, Theker, Trajectory, Traversal, TypeSafe AI, Volantis, Watney Robotics, Zyphra.
- From scanned_unreviewed.txt, firms whose extracts showed nothing beyond HQ were not listed one by one in rejected.tsv
  (e.g. Yalo, Galbot, Fourier, Deep Robotics, Neolix, OrionStar, SoundAI, Kyutai, KARAKURI, ShengShu, LimX, Noetix,
  Lingxin, PharMolix, XBOW, Healthee, Elucid, Forterra, Chemify, Pactum, BigHat and other small firms); a rescan of their
  sites might find more.
